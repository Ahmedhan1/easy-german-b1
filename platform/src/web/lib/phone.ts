/** The number as WhatsApp wants it: 05######## is Saudi Arabia, any other number with a leading 0 is Egypt. */
export function internationalNumber(number: string): string {
  const digits = number.replace(/\D/g, "").replace(/^00/, "");
  if (/^05\d{8}$/.test(digits)) return `966${digits.slice(1)}`;
  return digits.startsWith("0") ? `20${digits.slice(1)}` : digits;
}
