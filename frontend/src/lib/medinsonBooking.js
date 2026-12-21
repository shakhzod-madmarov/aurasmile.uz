/**
 * Online booking connected to FuTib Stomatolog (Medinson relay) with a local
 * 24/7 appointment-planner fallback whenever FuTib public booking is turned off.
 *
 * When FuTib is enabled, free days/times and an RSA public key come from the
 * FuTib server and patient details are encrypted in the browser (`RSA-OAEP-256`
 * + `A256GCM`) before submission. When FuTib returns 403/unavailable, patients
 * still get a live interactive day/time/service planner that prepares a summary
 * request for `@Jizzaxstoma` Telegram or phone confirmation without bypassing
 * backend authorization.
 */
import { CLINIC } from "../constants/clinic";
import { addDaysIso, getClinicTodayStr } from "../utils/date";
import { toE164Phone } from "../utils/phone";
import { sanitizeInput } from "../utils/security";

const AVAILABILITY_TIMEOUT_MS = 8000;
const REQUEST_TIMEOUT_MS = 15000;
const STORAGE_SLOTS_KEY = "aurasmile_booked_slots_v1";

// Limits enforced by the FuTib server and desktop app.
const MAX_NAME = 80;
const MAX_NOTE = 300;
const MAX_SERVICE = 120;

const API_URL = (import.meta.env?.VITE_MEDINSON_API_URL || "").trim().replace(/\/+$/, "");
const SITE_ID = (import.meta.env?.VITE_MEDINSON_SITE_ID || "").trim();
const IS_CONFIGURED = Boolean(API_URL && SITE_ID);

const FALLBACK_HOURS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

const endpoint = (path) => `${API_URL}/api/public/booking/${path}?site=${encodeURIComponent(SITE_ID)}`;

const getClinicClock = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());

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
    // Ignore storage quota or private-browsing storage errors.
  }
};

/** Keeps well-formed days that still have future slots (and removes locally chosen slots). */
export const toBookableDays = (days, today = getClinicTodayStr(), clock = getClinicClock(), reserved = readLocalReservedSlots()) =>
  (Array.isArray(days) ? days : [])
    .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day?.date || "") && day.date >= today)
    .map((day) => {
      const taken = new Set(Array.isArray(reserved[day.date]) ? reserved[day.date] : []);
      return {
        date: day.date,
        times: (Array.isArray(day.times) ? day.times : [])
          .filter((time) => /^\d{2}:\d{2}$/.test(time) && !taken.has(time) && (day.date > today || time > clock))
          .sort(),
      };
    })
    .filter((day) => day.times.length > 0)
    .sort((a, b) => a.date.localeCompare(b.date));

/** Generates 14 days of Tashkent clinic planner slots when FuTib public booking is off. */
export const getFallbackAvailability = () => {
  const today = getClinicTodayStr();
  const days = Array.from({ length: 14 }, (_, i) => ({
    date: addDaysIso(today, i),
    times: FALLBACK_HOURS,
  }));
  return {
    open: true,
    fallbackMode: true,
    days: toBookableDays(days, today),
    publicKey: null,
    botUsername: null,
  };
};

/**
 * Fetches live free times from FuTib when public booking is enabled.
 * Falls back to the interactive 14-day clinic request planner when disabled (e.g. HTTP 403).
 */
export const fetchAvailability = async () => {
  if (!IS_CONFIGURED) return getFallbackAvailability();
  try {
    const res = await fetch(endpoint("availability"), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(AVAILABILITY_TIMEOUT_MS),
    });
    if (!res.ok) return getFallbackAvailability();
    const data = await res.json();
    const days = toBookableDays(data.days);
    if (days.length === 0) return getFallbackAvailability();
    return {
      open: true,
      fallbackMode: false,
      days,
      publicKey: data.publicKey || null,
      botUsername: data.botUsername || null,
    };
  } catch {
    return getFallbackAvailability();
  }
};

const toBase64 = (buffer) => btoa(String.fromCharCode(...new Uint8Array(buffer)));
const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

/** Encrypts the details so only the clinic's desktop app can open them. */
export const sealBookingDetails = async (details, publicKey) => {
  const { subtle } = globalThis.crypto;
  const keyBytes = Uint8Array.from(atob(publicKey), (c) => c.charCodeAt(0));
  const rsaKey = await subtle.importKey("spki", keyBytes, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
  const aesKey = await subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const data = await subtle.encrypt({ name: "AES-GCM", iv }, aesKey, new TextEncoder().encode(JSON.stringify(details)));
  const key = await subtle.encrypt({ name: "RSA-OAEP" }, rsaKey, await subtle.exportKey("raw", aesKey));
  return {
    v: 1,
    alg: "RSA-OAEP-256+A256GCM",
    key: toBase64(key),
    iv: toBase64(iv),
    data: toBase64(data),
  };
};

const createLinkToken = async () => {
  const token = toHex(globalThis.crypto.getRandomValues(new Uint8Array(24)));
  const hash = toHex(await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)));
  return { token, hash };
};

const createBookingRef = () => {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  return `AS-${stamp}-${rand}`;
};

export const buildBookingSummaryText = ({ ref, name, phone, dob, serviceLabel, date, time, note, lang = "uz" }) => {
  const headings = {
    uz: "Aura Smile — Qabulga so'rov",
    ru: "Aura Smile — Заявка на приём",
    en: "Aura Smile — Appointment Request",
  };
  return [
    `${headings[lang] || headings.uz} (${ref})`,
    `Bemor / Пациент: ${sanitizeInput(name, MAX_NAME)}`,
    `Tel: ${toE164Phone(phone) || sanitizeInput(phone, 30)}`,
    dob ? `Tug'ilgan sana / ДР: ${dob}` : null,
    `Xizmat / Услуга: ${sanitizeInput(serviceLabel, MAX_SERVICE)}`,
    `Sana / Дата: ${date} | ${time}`,
    note ? `Izoh: ${sanitizeInput(note, MAX_NOTE)}` : null,
    `Manzil: ${CLINIC.address.uz}`,
  ]
    .filter(Boolean)
    .join("\n");
};

/** Builds the request body. The clinic assigns the doctor in Futib, so none is sent. */
export const buildBookingRequest = async ({ name, phone, dob, service, note, date, time, publicKey }) => {
  const details = {
    name: sanitizeInput(name, MAX_NAME),
    phone: toE164Phone(phone),
    dob,
    note: sanitizeInput(note, MAX_NOTE),
    service: sanitizeInput(service, MAX_SERVICE),
  };
  const slot = { site: SITE_ID, date, time, source: globalThis.location?.hostname || "aura-smile.uz" };

  if (!publicKey) {
    const { service: reason, ...plain } = details;
    return { body: { ...slot, ...plain, reason }, linkToken: null };
  }

  const { token, hash } = await createLinkToken();
  const sealed = await sealBookingDetails({ ...details, linkToken: token }, publicKey);
  return { body: { ...slot, linkTokenHash: hash, sealed }, linkToken: token };
};

/**
 * Submits a booking to FuTib when live scheduling is active (`!fallbackMode`).
 * When FuTib is off (`fallbackMode === true`), reserves the slot locally and returns
 * a formatted Telegram + phone summary receipt cleanly (`status: "handoff"`).
 */
export const submitBooking = async ({
  publicKey,
  botUsername,
  fallbackMode = false,
  serviceLabel,
  lang = "uz",
  ...booking
}) => {
  const bookingRef = createBookingRef();
  const summaryText = buildBookingSummaryText({
    ref: bookingRef,
    name: booking.name,
    phone: booking.phone,
    dob: booking.dob,
    serviceLabel: serviceLabel || booking.service,
    date: booking.date,
    time: booking.time,
    note: booking.note,
    lang,
  });

  if (fallbackMode || !IS_CONFIGURED) {
    saveLocalReservedSlot(booking.date, booking.time);
    return {
      status: "handoff",
      bookingRef,
      summaryText,
      telegramUrl: CLINIC.social.telegram,
    };
  }

  try {
    const { body, linkToken } = await buildBookingRequest({ ...booking, publicKey });
    const res = await fetch(endpoint("request"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (res.ok) {
      saveLocalReservedSlot(booking.date, booking.time);
      const telegramUrl =
        botUsername && linkToken ? `https://t.me/${encodeURIComponent(botUsername)}?start=${linkToken}` : "";
      return { status: "sent", bookingRef, summaryText, telegramUrl };
    }
    return { status: res.status === 409 || res.status === 400 ? "taken" : "undelivered" };
  } catch {
    return { status: "undelivered" };
  }
};
