export const LANGUAGES = ["ar", "en", "de"] as const;
export type Language = (typeof LANGUAGES)[number];
/** An editable setting, in every language it was written in. */
export type Localized = Partial<Record<Language, string>> | string;
