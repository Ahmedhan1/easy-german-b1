const arabicDigit = /[\u0660-\u0669\u06F0-\u06F9]/g;

export const normalisePhone = (value: string): string =>
  value
    .trim()
    .slice(0, 30)
    .replace(arabicDigit, (digit) => String(digit.charCodeAt(0) & 15))
    .replace(/[^\d+]/g, "");

/** The ways one number is stored: 010…, +2010…, 002010…, 2010… for Egypt; +…, 00…, … for other countries. */
export function phoneForms(value: string): string[] {
  const number = normalisePhone(value);
  if (!number) return [];
  const digits = number.replace(/^(\+|00)/, "");
  const egyptian = /^(?:20|0)?(1[0125]\d{8})$/.exec(digits)?.[1];
  if (egyptian) {
    return [...new Set([number, `0${egyptian}`, `+20${egyptian}`, `0020${egyptian}`, `20${egyptian}`])];
  }
  const international = /^(\+|00)/.test(number) || digits.length > 11;
  return international ? [...new Set([number, `+${digits}`, `00${digits}`, digits])] : [number];
}

export const normaliseEmail = (value: string): string => value.trim().slice(0, 120).toLowerCase();
