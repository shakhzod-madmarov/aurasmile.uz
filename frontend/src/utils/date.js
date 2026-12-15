const WEEKDAY_KEYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTH_NAMES = {
  uz: [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentyabr",
    "Oktyabr",
    "Noyabr",
    "Dekabr",
  ],
  ru: [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

const WEEKDAY_LABELS = {
  uz: { Mon: "Du", Tue: "Se", Wed: "Ch", Thu: "Pa", Fri: "Ju", Sat: "Sh", Sun: "Ya" },
  ru: { Mon: "Пн", Tue: "Вт", Wed: "Ср", Thu: "Чт", Fri: "Пт", Sat: "Сб", Sun: "Вс" },
  en: { Mon: "Mon", Tue: "Tue", Wed: "Wed", Thu: "Thu", Fri: "Fri", Sat: "Sat", Sun: "Sun" },
};

/**
 * Returns today's ISO date (`YYYY-MM-DD`) pinned to Uzbekistan (`Asia/Tashkent`, UTC+5).
 */
export const getClinicTodayStr = () => {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    if (map.year && map.month && map.day) {
      return `${map.year}-${map.month}-${map.day}`;
    }
  } catch {
    // Fallback below if Intl fails in constrained runtimes.
  }
  const now = new Date();
  const tashkentOffsetMs = 5 * 60 * 60 * 1000;
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + tashkentOffsetMs).toISOString().slice(0, 10);
};

/**
 * Adds a number of calendar days to an ISO `YYYY-MM-DD` string safely in UTC.
 */
export const addDaysIso = (isoStr, days) => {
  const [y, m, d] = isoStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
};

/**
 * Returns English 3-letter weekday key (`Mon`..`Sun`) for an ISO date string.
 */
export const getWeekdayKey = (isoStr) => {
  const [y, m, d] = isoStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return WEEKDAY_KEYS[dt.getUTCDay()];
};

/**
 * Returns localized short weekday label (`Du`, `Пн`, `Mon`).
 */
export const getLocalizedWeekday = (isoStr, lang = "uz") => {
  const key = getWeekdayKey(isoStr);
  return (WEEKDAY_LABELS[lang] || WEEKDAY_LABELS.uz)[key] || key;
};

/**
 * Formats ISO `YYYY-MM-DD` into compact human-readable label (e.g., `15 Dekabr, Se`).
 */
export const formatReadableDate = (isoStr, lang = "uz") => {
  if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return "";
  const [, month, day] = isoStr.split("-").map(Number);
  const months = MONTH_NAMES[lang] || MONTH_NAMES.uz;
  const weekday = getLocalizedWeekday(isoStr, lang);
  return `${day} ${months[month - 1]} (${weekday})`;
};

/**
 * Validates `DD.MM.YYYY` display dates strictly without rolling invalid dates forward.
 */
export const isValidDisplayDate = (displayStr) => {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(displayStr || "").trim());
  if (!match) return false;
  const [, dd, mm, yyyy] = match;
  const day = Number(dd);
  const month = Number(mm);
  const year = Number(yyyy);
  if (year < 1920 || year > 2100 || month < 1 || month > 12) return false;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return dt.getUTCFullYear() === year && dt.getUTCMonth() === month - 1 && dt.getUTCDate() === day;
};
