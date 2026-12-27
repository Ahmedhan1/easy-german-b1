export const LANGUAGES = ["ar", "en", "de"] as const;
/** Every language under its own name. */
export const LANGUAGE_NAMES = { ar: "العربية", en: "English", de: "Deutsch" };
export type Language = (typeof LANGUAGES)[number];
/** An editable setting, in every language it was written in. */
export type Localized = Partial<Record<Language, string>> | string;
