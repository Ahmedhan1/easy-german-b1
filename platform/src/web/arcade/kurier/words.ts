import data from "../../../../../10_platform/public/arcade/kurier/words.json";
import type { Language } from "../../../shared/languages";

export type Article = "der" | "die" | "das";
export const ARTICLES: readonly Article[] = ["der", "die", "das"];
/** White text on them has a contrast of at least 4.5 : 1. */
export const COLOURS: Record<Article, string> = { der: "#1D4ED8", die: "#C62828", das: "#15803D" };
export const DARK_COLOURS: Record<Article, string> = { der: "#1E3A8A", die: "#7F1D1D", das: "#14532D" };

export interface Noun {
  article: Article;
  noun: string;
  ar: string;
  en: string;
}
export interface District {
  id: string;
  name: Record<Language, string>;
  theme: Record<Language, string>;
  sky: [string, string];
  words: Noun[];
}
/** The same list is used to record the voices (10_platform/tools/arcade_voices.py). */
export const DISTRICTS: District[] = data.d.map(({ id, de, ar, en, theme, sky, w }) => ({
  id,
  name: { de, ar, en },
  theme,
  sky: sky as District["sky"],
  words: w.map((row) => {
    const [article, noun, arabic, english] = row as [Article, string, string, string];
    return { article, noun, ar: arabic, en: english };
  }),
}));
export const keyOf = ({ article, noun }: Noun) => `${article} ${noun}`;
export const meaningOf = (word: Noun, language: Language) => (language === "ar" ? word.ar : word.en);
