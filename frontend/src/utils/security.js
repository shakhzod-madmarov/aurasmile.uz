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
 * Returns true if the invisible bot-trap honeypot field has any characters.
 */
export const isHoneypotTriggered = (trapValue) => {
  return Boolean(String(trapValue || "").trim());
};
