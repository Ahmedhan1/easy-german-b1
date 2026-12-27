import type { Language } from "./language";

/** Arabic month names with the digits 0–9 the site uses everywhere. */
const LOCALES: Record<Language, string> = { ar: "ar-EG-u-nu-latn", en: "en", de: "de" };

function format(iso: string | null, language: Language, options: Intl.DateTimeFormatOptions): string {
  const date = new Date(iso ?? Number.NaN);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(LOCALES[language], options);
}

export const longDate = (iso: string | null, language: Language) =>
  format(iso, language, { day: "numeric", month: "long", year: "numeric" });
export const dateAndTime = (iso: string | null, language: Language) =>
  format(iso, language, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
