import type { readingArticles, readingProgress } from "../db/schema";
import { parseJson, today } from "../shared/values";
import type { ReadingRules } from "./rules";

export type Article = typeof readingArticles.$inferSelect;
type Progress = Pick<typeof readingProgress.$inferSelect, "done" | "best">;

/** A paragraph: plain text, and words with their place in the word list of the article. */
export type Paragraph = (string | [string, number])[];
/** The record of a word: l its basic form, k whether it is a key word of the text. */
export interface Word {
  l: string;
  k?: unknown;
}
/** The same as the word analysis makes it: article, plural, infinitive, separable prefix, meanings, and who gave them. */
export interface WordRecord extends Word {
  p: string;
  g: string;
  pl: string;
  inf: string;
  sep: string;
  ar: string;
  en: string;
  /** "lex", "ai", or empty without a meaning. */
  src: string;
  /** Its own recording. */
  au?: string;
}
export interface Question {
  q: string;
  o: string[];
  /** The place of the right answer in `o`. */
  a: number;
  x?: string;
}

const DAY = 86_400_000;
const MAGAZINE = /^mag:(.+)$/;
export const PRACTICE = "practice";

/** An article published after this moment is still open. */
export const openSince = (days: number) => new Date(Date.now() - days * DAY).toISOString();

export const isPublished = (article: Pick<Article, "status" | "publishedAt">, days: number) =>
  article.status === "published" && Boolean(article.publishedAt && article.publishedAt > openSince(days));

/** A practice text is for its day only. */
export const isOpen = (article: Article, { days, practice }: ReadingRules) =>
  isPublished(article, days) && (article.by !== PRACTICE || (practice && (article.publishedAt ?? "") >= today()));

export const paragraphsOf = ({ paras }: Pick<Article, "paras">) => JSON.parse(paras) as Paragraph[];
export const wordsOf = ({ words }: Pick<Article, "words">) => JSON.parse(words || "[]") as Word[];
export const questionsOf = ({ quiz }: Pick<Article, "quiz">) => JSON.parse(quiz || "[]") as Question[];

export const CATEGORIES = [
  "Wissenschaft",
  "Technologie",
  "KI",
  "Gesundheit",
  "Psychologie",
  "Wirtschaft",
  "Karriere",
  "Bildung",
  "Umwelt",
  "Geschichte",
  "Kultur",
  "Reisen",
  "Lifestyle",
  "Sport",
  "Gesellschaft",
  "Politik",
  "Unterhaltung",
  "Ernährung",
  "Natur",
  "Persönliche Entwicklung",
];
const PRACTICE_PLACES = ["bibliothek", "schule", "werkstatt", "musikschule", "sporthalle", "galerie", "kueche"];
const LATIN: Record<string, string> = { ü: "ue", ä: "ae", ö: "oe", ß: "ss" };

const fileName = (category: string) =>
  category
    .toLowerCase()
    .replace(/[üäöß]/g, (letter) => LATIN[letter] ?? letter)
    .replace(/[^a-z]+/g, "-");

export const practicePhoto = (day: number) =>
  `/learn/img/rd/practice-${PRACTICE_PLACES[day % PRACTICE_PLACES.length]}.webp`;

/** Its own photo, the place of a practice text, or the photo of its category. */
function photoOf({ id, img, cat }: Pick<Article, "id" | "img" | "cat">): string {
  if (id < 0 && (!img || img === "/assets/study.svg")) {
    return practicePhoto(-id);
  }
  return img || `/learn/img/rd/${fileName(cat && CATEGORIES.includes(cat) ? cat : "Gesellschaft")}.webp`;
}

export type CardArticle = Pick<
  Article,
  "id" | "lv" | "cat" | "title" | "summary" | "img" | "alt" | "minutes" | "publishedAt" | "src" | "topic"
> & {
  /** Only in lists: the Arabic title of a magazine text, and whether it is recorded. */
  ar?: string | null;
  recordings?: number | null;
};

/** An article in a list, with what the reader has done in it. */
export function cardOf(article: CardArticle, progress: Progress | null | undefined) {
  const source = parseJson<{ name?: string; url?: string }>(article.src);
  const topic = MAGAZINE.exec(article.topic ?? "")?.[1];
  return {
    id: article.id,
    lv: article.lv,
    cat: article.cat,
    title: article.title,
    summary: article.summary,
    img: photoOf(article),
    alt: article.alt,
    minutes: article.minutes,
    published_at: article.publishedAt,
    src: { name: source?.name || "", url: source?.url || "" },
    st: progress ? (progress.done ? "done" : "open") : "new",
    best: progress?.best ?? null,
    ...(topic && { k: topic, ar: article.ar || "", au: article.recordings ? 1 : 0 }),
  };
}
