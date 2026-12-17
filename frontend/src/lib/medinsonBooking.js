/**
 * Online booking through Futib Stomatolog, the clinic's management app.
 *
 * The clinic's desktop app publishes its free times and a public key to the
 * Futib server. This site reads those times, encrypts the patient's details in
 * the browser with that key, and posts a pending request. The desktop app
 * collects it, opens it, and finds or creates the patient by phone and date of
 * birth. The server itself never sees the details.
 *
 * Field names and the envelope layout must match `shared/bookingEnvelope.js`
 * and `routes/publicBooking.js` in the Futib repository.
 */
import { addDaysIso, getClinicTodayStr } from "../utils/date";
import { toE164Phone } from "../utils/phone";
import { sanitizeInput } from "../utils/security";

const AVAILABILITY_TIMEOUT_MS = 8000;
const REQUEST_TIMEOUT_MS = 15000;

// Limits enforced by the Futib server and desktop app.
const MAX_NAME = 80;
const MAX_NOTE = 300;
const MAX_SERVICE = 120;

const API_URL = (import.meta.env?.VITE_MEDINSON_API_URL || "").trim().replace(/\/+$/, "");
const SITE_ID = (import.meta.env?.VITE_MEDINSON_SITE_ID || "").trim();
const IS_CONFIGURED = Boolean(API_URL && SITE_ID);

const endpoint = (path) => `${API_URL}/api/public/booking/${path}?site=${encodeURIComponent(SITE_ID)}`;

const CLOSED = { open: false, days: [], publicKey: null, botUsername: null };

const getClinicClock = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());

/** Keeps well-formed days that still have a time left, soonest first. */
export const toBookableDays = (days, today = getClinicTodayStr(), clock = getClinicClock()) =>
  (Array.isArray(days) ? days : [])
    .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day?.date || "") && day.date >= today)
    .map((day) => ({
      date: day.date,
      times: (Array.isArray(day.times) ? day.times : [])
        .filter((time) => /^\d{2}:\d{2}$/.test(time) && (day.date > today || time > clock))
        .sort(),
    }))
    .filter((day) => day.times.length > 0)
    .sort((a, b) => a.date.localeCompare(b.date));

/** Sample times so the form can be worked on locally without the Futib settings. */
const getSampleAvailability = () => {
  const today = getClinicTodayStr();
  const times = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
  const days = Array.from({ length: 14 }, (_, i) => ({ date: addDaysIso(today, i), times }));
  return { ...CLOSED, open: true, days: toBookableDays(days) };
};

/**
 * Reads the clinic's free times. `open` is false when the clinic has not
 * published any (or cannot be reached): the server refuses every request then,
 * so the page should send people to the phone instead of showing a form.
 */
export const fetchAvailability = async () => {
  if (!IS_CONFIGURED) return import.meta.env?.DEV ? getSampleAvailability() : CLOSED;
  try {
    const res = await fetch(endpoint("availability"), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(AVAILABILITY_TIMEOUT_MS),
    });
    if (!res.ok) return CLOSED;
    const data = await res.json();
    const days = toBookableDays(data.days);
    return {
      open: days.length > 0,
      days,
      publicKey: data.publicKey || null,
      botUsername: data.botUsername || null,
    };
  } catch {
    return CLOSED;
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

/** Builds the request body. The doctor goes first in the note: Futib has no field for it. */
export const buildBookingRequest = async ({ name, phone, dob, service, doctor, note, date, time, publicKey }) => {
  const details = {
    name: sanitizeInput(name, MAX_NAME),
    phone: toE164Phone(phone),
    dob,
    note: sanitizeInput([doctor ? `Shifokor: ${doctor}.` : "", note].filter(Boolean).join(" "), MAX_NOTE),
    service: sanitizeInput(service, MAX_SERVICE),
  };
  const slot = { site: SITE_ID, date, time, source: globalThis.location?.hostname || "aura-smile.uz" };

  if (!publicKey) {
    // An older desktop app without a key. The server keeps the service only as a `reason`.
    const { service: reason, ...plain } = details;
    return { body: { ...slot, ...plain, reason }, linkToken: null };
  }

  const { token, hash } = await createLinkToken();
  const sealed = await sealBookingDetails({ ...details, linkToken: token }, publicKey);
  return { body: { ...slot, linkTokenHash: hash, sealed }, linkToken: token };
};

/**
 * Sends the request. Resolves to a `status`:
 *   "sent"         the clinic has it (`telegramUrl` is set when reminders are available)
 *   "taken"        the time has gone; pick another
 *   "undelivered"  not confirmed as received, so the patient should call
 */
export const submitBooking = async ({ publicKey, botUsername, ...booking }) => {
  if (!IS_CONFIGURED) return { status: "undelivered" };
  try {
    const { body, linkToken } = await buildBookingRequest({ ...booking, publicKey });
    const res = await fetch(endpoint("request"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (res.ok) {
      const telegramUrl =
        botUsername && linkToken ? `https://t.me/${encodeURIComponent(botUsername)}?start=${linkToken}` : "";
      return { status: "sent", telegramUrl };
    }
    return { status: res.status === 409 || res.status === 400 ? "taken" : "undelivered" };
  } catch {
    return { status: "undelivered" };
  }
};
