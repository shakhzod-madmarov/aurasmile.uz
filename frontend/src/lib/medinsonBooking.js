import { CLINIC } from "../constants/clinic";
import { addDaysIso, getClinicTodayStr, getWeekdayKey } from "../utils/date";
import { sanitizeInput, toE164Phone } from "./medinsonHelpers";

const STORAGE_SLOTS_KEY = "aurasmile_booked_slots_v1";

export const CLINIC_OPEN_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const CLINIC_SLOT_HOURS = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

const getRelayConfig = () => {
  const apiUrl = (import.meta.env?.VITE_MEDINSON_API_URL || "").replace(/\/+$/, "");
  const siteId = (import.meta.env?.VITE_MEDINSON_SITE_ID || "").trim();
  const domain = (import.meta.env?.VITE_MEDINSON_DOMAIN || "aura-smile.uz").trim();
  return { apiUrl, siteId, domain, isConfigured: Boolean(apiUrl && siteId) };
};

/**
 * Returns local Asia/Tashkent `HH:MM` clock string for filtering expired slots today.
 */
const getTashkentClockTime = () => {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tashkent",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "09:00";
  }
};

const readLocalReservedSlots = () => {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_SLOTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const saveLocalReservedSlot = (date, time) => {
  if (typeof window === "undefined" || !date || !time) return;
  try {
    const existing = readLocalReservedSlots();
    const list = Array.isArray(existing[date]) ? existing[date] : [];
    if (!list.includes(time)) list.push(time);
    existing[date] = list;
    window.localStorage.setItem(STORAGE_SLOTS_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota / privacy mode errors cleanly.
  }
};

/**
 * Removes past hours for today and locally booked slots from any availability list.
 */
export const filterAvailabilitySchedule = (scheduleDays = []) => {
  const today = getClinicTodayStr();
  const nowClock = getTashkentClockTime();
  const localBooked = readLocalReservedSlots();

  return scheduleDays
    .filter((entry) => entry && entry.date >= today)
    .map((entry) => {
      const takenSet = new Set(Array.isArray(localBooked[entry.date]) ? localBooked[entry.date] : []);
      const filteredSlots = (entry.slots || []).filter((slot) => {
        if (takenSet.has(slot)) return false;
        if (entry.date === today && slot <= nowClock) return false;
        return true;
      });
      return {
        ...entry,
        slots: filteredSlots,
      };
    })
    .filter((entry) => entry.slots.length > 0);
};

/**
 * Builds deterministic 7-day-a-week Aura Smile clinic schedule for the next `days` days.
 */
export const buildWorkingHoursSchedule = (days = 14) => {
  const today = getClinicTodayStr();
  const generated = [];
  for (let i = 0; i < days; i += 1) {
    const date = addDaysIso(today, i);
    const weekday = getWeekdayKey(date);
    if (!CLINIC_OPEN_DAYS.includes(weekday)) continue;
    generated.push({
      date,
      weekday,
      slots: [...CLINIC_SLOT_HOURS],
    });
  }
  return {
    dates: filterAvailabilitySchedule(generated),
    fallbackMode: true,
    timezone: "Asia/Tashkent",
  };
};

/**
 * FuTib relay has shipped availability as `dates`, `days` or `availableDates`,
 * with slot lists under `slots`, `times` or `availableSlots`. Normalize all of them.
 */
const normalizeRelayDates = (data) => {
  const list = [data?.dates, data?.days, data?.availableDates].find((v) => Array.isArray(v) && v.length) || [];
  return list
    .filter((entry) => entry && typeof entry === "object" && entry.date)
    .map((entry) => ({
      date: entry.date,
      weekday: entry.weekday || getWeekdayKey(entry.date),
      slots: (entry.slots || entry.times || entry.availableSlots || [])
        .map((slot) => (typeof slot === "string" ? slot : slot?.time))
        .filter(Boolean),
    }));
};

/**
 * Fetches live slot availability from MedInson Relay when configured, otherwise
 * serves Aura Smile's built-in 24/7 Jizzakh schedule cleanly.
 */
export const fetchDentistAvailability = async (days = 14) => {
  const { apiUrl, siteId, isConfigured } = getRelayConfig();
  if (!isConfigured) {
    return buildWorkingHoursSchedule(days);
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${apiUrl}/api/public/booking/availability?siteId=${encodeURIComponent(siteId)}&days=${days}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return buildWorkingHoursSchedule(days);
    const data = await res.json();
    const liveDates = normalizeRelayDates(data);
    // FuTib returns an empty list until the desktop app syncs its schedule (`stale: true`).
    if (liveDates.length === 0) {
      return buildWorkingHoursSchedule(days);
    }
    return {
      dates: filterAvailabilitySchedule(liveDates),
      fallbackMode: false,
      publicKeyPem: data.publicKey || null,
      timezone: data.timezone || "Asia/Tashkent",
    };
  } catch {
    return buildWorkingHoursSchedule(days);
  }
};

/**
 * Seals sensitive patient PII with AES-GCM + RSA-OAEP when relay encryption key is active.
 */
const sealBookingEnvelope = async (payload, publicKeyPem) => {
  if (!publicKeyPem || typeof window === "undefined" || !window.crypto?.subtle) {
    return null;
  }
  try {
    const pemClean = publicKeyPem
      .replace(/-----BEGIN PUBLIC KEY-----/g, "")
      .replace(/-----END PUBLIC KEY-----/g, "")
      .replace(/\s+/g, "");
    const binaryDer = Uint8Array.from(atob(pemClean), (c) => c.charCodeAt(0));
    const rsaKey = await window.crypto.subtle.importKey(
      "spki",
      binaryDer.buffer,
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["encrypt"],
    );
    const aesKey = await window.crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(JSON.stringify(payload));
    const encryptedData = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, encoded);
    const rawAes = await window.crypto.subtle.exportKey("raw", aesKey);
    const encryptedKey = await window.crypto.subtle.encrypt({ name: "RSA-OAEP" }, rsaKey, rawAes);

    const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
    return {
      encryptedKey: toB64(encryptedKey),
      iv: toB64(iv),
      ciphertext: toB64(encryptedData),
    };
  } catch {
    return null;
  }
};

const createBookingRef = () => {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  return `AS-${stamp}-${rand}`;
};

export const buildPatientSummaryText = ({ name, phone, serviceLabel, doctorName, date, time, notes, lang = "uz" }) => {
  const headings = {
    uz: "Aura Smile — Qabulga yozilish so'rovi",
    ru: "Aura Smile — Заявка на приём",
    en: "Aura Smile — Appointment Request",
  };
  return [
    headings[lang] || headings.uz,
    `Bemor / Пациент: ${name}`,
    `Tel: ${phone}`,
    `Xizmat / Услуга: ${serviceLabel}`,
    doctorName ? `Shifokor / Врач: ${doctorName}` : null,
    `Sana / Дата: ${date} | ${time}`,
    notes ? `Izoh: ${notes}` : null,
    `Manzil: ${CLINIC.address.uz}`,
  ]
    .filter(Boolean)
    .join("\n");
};

/**
 * Submits an Aura Smile appointment request via MedInson Relay when enabled,
 * with verified local reservation state and instant Telegram `@Jizzaxstoma` + phone fallback.
 */
export const submitDentistBooking = async ({
  name,
  phone,
  serviceId,
  serviceLabel,
  doctorId = "",
  doctorName = "",
  date,
  time,
  notes = "",
  lang = "uz",
  publicKeyPem = null,
}) => {
  const cleanName = sanitizeInput(name, 100);
  const cleanPhone = toE164Phone(phone) || sanitizeInput(phone, 30);
  const cleanNotes = sanitizeInput(notes, 400);
  const bookingRef = createBookingRef();
  const summaryText = buildPatientSummaryText({
    name: cleanName,
    phone: cleanPhone,
    serviceLabel,
    doctorName,
    date,
    time,
    notes: cleanNotes,
    lang,
  });
  // Put the requested doctor at the front of the note too, so it shows in FuTib
  // even if the app ignores the dedicated `doctor` field.
  const relayNotes = doctorName ? `Shifokor: ${doctorName}${cleanNotes ? `. ${cleanNotes}` : ""}` : cleanNotes;

  const payload = {
    bookingRef,
    name: cleanName,
    phone: cleanPhone,
    serviceId,
    service: serviceLabel,
    doctorId,
    doctor: doctorName,
    date,
    time,
    notes: relayNotes,
    lang,
    clinic: "Aura Smile",
    domain: "aura-smile.uz",
  };

  const { apiUrl, siteId, isConfigured } = getRelayConfig();
  if (isConfigured) {
    try {
      const sealed = await sealBookingEnvelope(payload, publicKeyPem);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(`${apiUrl}/api/public/booking/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId,
          ...(sealed ? { envelope: sealed, date, time, serviceId } : payload),
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.ok) {
        const result = await res.json();
        saveLocalReservedSlot(date, time);
        return {
          ok: true,
          mode: "relay",
          bookingRef: result.bookingRef || bookingRef,
          summaryText,
          telegramChannelUrl: CLINIC.social.telegram,
        };
      }
    } catch {
      // Fall through cleanly to clinic direct handoff result.
    }
  }

  saveLocalReservedSlot(date, time);
  return {
    ok: true,
    mode: "direct",
    bookingRef,
    summaryText,
    telegramChannelUrl: CLINIC.social.telegram,
  };
};
