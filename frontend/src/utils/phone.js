/**
 * Extracts only the 9-digit local Uzbekistan subscriber number from arbitrary phone text.
 */
export const extractUzbekDigits = (value = "") => {
  const digits = String(value).replace(/\D/g, "");
  if (digits.startsWith("998")) return digits.slice(3, 12);
  return digits.slice(0, 9);
};

/**
 * Formats an Uzbekistan phone input progressively into `+998 (XX) XXX-XX-XX`.
 */
export const formatUzbekPhone = (value = "") => {
  const local = extractUzbekDigits(value);
  if (!local) return "+998 ";
  let formatted = "+998 (";
  formatted += local.slice(0, 2);
  if (local.length >= 2) formatted += ")";
  if (local.length > 2) formatted += ` ${local.slice(2, 5)}`;
  if (local.length > 5) formatted += `-${local.slice(5, 7)}`;
  if (local.length > 7) formatted += `-${local.slice(7, 9)}`;
  return formatted;
};

/**
 * Allows clean backspacing across punctuation characters in `+998 (XX) XXX-XX-XX`.
 */
export const handleUzbekPhoneKeyDown = (event, currentValue, setValue) => {
  if (event.key !== "Backspace") return;
  const target = event.target;
  if (target.selectionStart !== target.selectionEnd) return;
  const cursorPos = target.selectionStart ?? currentValue.length;
  if (cursorPos <= 5) {
    event.preventDefault();
    return;
  }
  const charBefore = currentValue[cursorPos - 1];
  if (charBefore && !/\d/.test(charBefore)) {
    event.preventDefault();
    const digits = extractUzbekDigits(currentValue);
    setValue(formatUzbekPhone(digits.slice(0, -1)));
  }
};

/**
 * Returns true only when all 9 local subscriber digits after `+998` are entered.
 */
export const isValidUzbekPhone = (value = "") => {
  return extractUzbekDigits(value).length === 9;
};

/**
 * Converts formatted phone input to canonical E.164 `+998XXXXXXXXX`.
 */
export const toE164Phone = (value = "") => {
  const local = extractUzbekDigits(value);
  return local.length === 9 ? `+998${local}` : "";
};
