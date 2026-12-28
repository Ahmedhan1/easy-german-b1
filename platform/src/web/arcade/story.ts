import type { Language } from "../../shared/languages";

/** A German text with its meaning. */
export interface Translated {
  de: string;
  ar: string;
  en: string;
}
export interface Line extends Translated {
  who: string;
  audio?: string;
}

/** The language of translations: who uses the site in German gets English ones. */
export const helpLanguage = (language: Language) => (language === "de" ? "en" : language);
export const meaningIn = (language: Language, text: Partial<Translated> | undefined): string =>
  text?.[helpLanguage(language)] || text?.en || "";
/** A text in the language of the page. */
export const ownText = (language: Language, text: Partial<Translated> | undefined): string =>
  text?.[language] ?? text?.en ?? text?.de ?? "";

export function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}

/** "der Bahnhof" is found in a text as "Bahnhof". */
export const withoutArticle = (noun: string) => noun.replace(/^(?:der|die|das|den|dem)\s+/i, "");
