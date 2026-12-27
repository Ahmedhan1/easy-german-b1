import type { Language } from "./language";

/** Arabic month names with the digits 0–9 the site uses everywhere. */
const LOCALES: Record<Language, string> = { ar: "ar-EG-u-nu-latn", en: "en", de: "de" };

function format(iso: string | number | null, language: Language, options: Intl.DateTimeFormatOptions): string {
  const date = new Date(iso ?? Number.NaN);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(LOCALES[language], options);
}

export const longDate = (iso: string | number | null, language: Language) =>
  format(iso, language, { day: "numeric", month: "long", year: "numeric" });
export const shortDay = (iso: string | null, language: Language) =>
  format(iso, language, { day: "numeric", month: "short" });
export const mediumDate = (iso: string | null, language: Language) => format(iso, language, { dateStyle: "medium" });
export const dateAndTime = (iso: string | null, language: Language) =>
  format(iso, language, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
/** With the day of the week, for what happens soon or lately. */
export const weekdayAndTime = (iso: string | null, language: Language) =>
  format(iso, language, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
/** With the year, for dates that can lie far back or ahead. */
export const fullDateAndTime = (iso: string | null, language: Language) =>
  format(iso, language, { dateStyle: "medium", timeStyle: "short" });
export const timeOfDay = (iso: string) => format(iso, "de", { hour: "2-digit", minute: "2-digit" });
/** Without a year, for deadlines and what was handed in. */
export const dayAndMonth = (iso: string | null, language: Language) =>
  format(iso, language, { day: "numeric", month: "long" });
export const hourAndMinute = (iso: string, language: Language) =>
  format(iso, language, { hour: "2-digit", minute: "2-digit" });
export const weekdayAndDay = (iso: string, language: Language) =>
  format(iso, language, { weekday: "long", day: "numeric", month: "long" });
