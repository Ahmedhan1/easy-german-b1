/** أحمد = احمد, ة = ه, ى = ي, ٠١٢ = 012: the list of the students and its search on the server read a name the same way. */
export const folded = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/\s+/g, " ")
    .trim();

/** The last digits of a phone number somebody looks for, however it was typed; empty when the text is no number. */
export function digitsOf(wanted: string): string {
  const digits = /^[\d\s+()-]{5,}$/.test(wanted) ? wanted.replace(/\D/g, "").replace(/^0+/, "").slice(-9) : "";
  return digits.length > 4 ? digits : "";
}
