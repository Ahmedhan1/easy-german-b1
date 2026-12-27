export const LANGUAGES = ["ar", "en", "de"] as const;
/** Every language under its own name. */
export const LANGUAGE_NAMES = { ar: "العربية", en: "English", de: "Deutsch" };
export type Language = (typeof LANGUAGES)[number];
/** An editable setting, in every language it was written in. */
export type Localized = Partial<Record<Language, string>> | string;

/** A text of the settings: plain, or one per language after it was edited there. */
export const localized = (value: Localized | undefined, language: Language): string =>
  typeof value === "object" ? value[language] || value.en || value.ar || value.de || "" : (value ?? "");
