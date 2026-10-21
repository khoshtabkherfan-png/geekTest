const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizeDigits(value: string): string {
  return value
    .split("")
    .map((char) => {
      const persianIndex = PERSIAN_DIGITS.indexOf(char);
      if (persianIndex !== -1) return String(persianIndex);

      const arabicIndex = ARABIC_DIGITS.indexOf(char);
      if (arabicIndex !== -1) return String(arabicIndex);

      return char;
    })
    .join("");
}

const IRAN_MOBILE_PATTERN = /^09(1[0-9]|2[0-9]|3[0-9])\d{7}$/;

export function isValidIranMobile(rawValue: string): boolean {
  const normalized = normalizeDigits(rawValue.trim()).replace(/\s|-/g, "");
  return IRAN_MOBILE_PATTERN.test(normalized);
}

export function toApiMobileFormat(rawValue: string): string {
  return normalizeDigits(rawValue.trim()).replace(/\s|-/g, "");
}

export function isValidFullName(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 3) return false;
  // حداقل یک فاصله (نام + نام‌خانوادگی)
  return trimmed.split(/\s+/).filter(Boolean).length >= 2;
}

export function isValidCity(value: string): boolean {
  return value.trim().length >= 2;
}
