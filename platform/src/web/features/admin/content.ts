import type { Language } from "../../../shared/languages";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

/** A text of the site, or a list of them, in the languages it was written in; a text alone is Arabic. */
export type Texts<T> = T | Partial<Record<Language, T>> | null;

const inLanguages = <T extends string | string[]>(value: Texts<T> | undefined): Partial<Record<Language, T>> => {
  if (!value) return {};
  return typeof value === "object" && !Array.isArray(value) ? value : { ar: value as T };
};
export const textIn = <T extends string | string[]>(value: Texts<T> | undefined, language: Language): T | undefined =>
  inLanguages(value)[language];

/** An empty text is taken out: the site then shows the Arabic one. */
export function withText<T extends string | string[]>(value: Texts<T> | undefined, language: Language, text: T) {
  const { [language]: _, ...others } = inLanguages(value);
  return (text.length ? { ...others, [language]: text } : others) as Partial<Record<Language, T>>;
}

export const linesOf = (text: string): string[] => text.split("\n").flatMap((line) => line.trim() || []);

/** The list with one entry a place further up. */
export const movedUp = <T>(list: T[], place: number): T[] =>
  list.map((one, at) =>
    at === place - 1 ? (list[place] ?? one) : at === place && place > 0 ? (list[place - 1] ?? one) : one,
  );
