const MEMORY_RATE_LIMITS = new Map();

/**
 * Strips angle brackets and control characters from patient form inputs to prevent injection.
 */
export const sanitizeInput = (value = "", maxLength = 300) => {
  const withoutControls = [...String(value)]
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code < 32 || code === 127 ? " " : ch;
    })
    .join("");
  return withoutControls
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
};

/**
 * Lightweight client-side submission cooldown guard against rapid repeated submissions.
 */
export const isRateLimited = (actionKey, cooldownMs = 15000) => {
  const now = Date.now();
  const storageKey = `aurasmile_rl_${actionKey}`;
  if (typeof window !== "undefined") {
    try {
      const prev = Number(window.sessionStorage.getItem(storageKey) || "0");
      if (now - prev < cooldownMs) return true;
      window.sessionStorage.setItem(storageKey, String(now));
      return false;
    } catch {
      // Fallback to in-memory map if sessionStorage is restricted.
    }
  }
  const prevMem = MEMORY_RATE_LIMITS.get(storageKey) || 0;
  if (now - prevMem < cooldownMs) return true;
  MEMORY_RATE_LIMITS.set(storageKey, now);
  return false;
};

/**
 * Returns true if the invisible bot-trap honeypot field has any characters.
 */
export const isHoneypotTriggered = (trapValue) => {
  return Boolean(String(trapValue || "").trim());
};

/**
 * Ensures external anchor hrefs use safe HTTP(S), tel:, or mailto: schemes only.
 */
export const safeExternalHref = (url = "") => {
  const trimmed = String(url).trim();
  if (/^(https?:\/\/|tel:|mailto:|\/)/i.test(trimmed)) return trimmed;
  return "#";
};
