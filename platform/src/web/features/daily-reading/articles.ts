import type { Language } from "../../../shared/languages";
import { readText, writeText } from "../../lib/storage";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

type State = "new" | "open" | "done";

/** An article in the list. The articles of one topic, one for each level, have the same key `k`. */
export interface Article {
  id: number;
  k?: string;
  /** The topic in Arabic. */
  ar?: string;
  lv: string;
  title: string;
  summary?: string;
  cat?: string;
  img?: string;
  alt?: string;
  minutes?: number;
  published_at?: string;
  st: State;
  best?: number | null;
  /** There is a recording of the text. */
  au?: unknown;
  src?: { name?: string };
}

export interface ReadingList {
  ok: boolean;
  items: Article[];
  history: Article[];
  earned?: number;
  streak?: number;
}

/** What is known about a word: base form, article, plural, infinitive, kind of word, meanings, recording. */
export interface Word {
  l: string;
  g?: string;
  p?: string;
  pl?: string;
  inf?: string;
  /** The part of a separable verb that is split off. */
  sep?: string;
  ar?: string;
  en?: string;
  /** Checked by hand, automatic or not known. */
  src?: "lex" | "ai" | "";
  au?: string;
  /** One of the key words of the article. */
  k?: unknown;
}

/** A piece of a paragraph: plain text, or a word with its number in the list of words. */
type Piece = string | [text: string, word: number];

interface Question {
  q: string;
  o: string[];
  /** The answer and why; only after the article is finished. */
  a?: string;
  x?: string;
}

export interface FullArticle extends Omit<Article, "src"> {
  paras: Piece[][];
  words: Word[];
  quiz: Question[];
  xp: { read?: number; quiz?: number };
  expired?: boolean;
  /** The same topic at the other levels. */
  sib?: { id: number; lv: string }[];
  src?: {
    name?: string;
    url?: string;
    lic?: string;
    lic_url?: string;
    pic?: { page: string; by?: string; lic: string };
  };
  /** What only the articles of the magazine have. */
  pack?: {
    /** Recordings: the title, then one for each paragraph. */
    audio?: string[];
    sum_ar?: string;
    key?: Word[];
    gram?: { t: string; ar: string; en?: string; ex: string };
    /** The question the student answers in their own words. */
    talk?: string;
    /** Written automatically. */
    ai?: unknown;
  };
}

export interface SavedWord {
  id: number;
  lemma: string;
  info: Word;
  sentence?: string;
  title?: string;
}
export interface SavedWords {
  ok: boolean;
  total: number;
  due: number;
  learned: number;
  items: SavedWord[];
}

/** The articles of one topic, by level. */
export interface Topic {
  key: string;
  arabic: string | undefined;
  published: string | undefined;
  articles: Partial<Record<string, Article>>;
}

export function byTopic(articles: Article[]): { topics: Topic[]; single: Article[] } {
  const topics = new Map<string, Topic>();
  const single: Article[] = [];
  for (const article of articles) {
    if (!article.k) {
      single.push(article);
      continue;
    }
    const topic = topics.get(article.k) ?? {
      key: article.k,
      arabic: article.ar,
      published: article.published_at,
      articles: {},
    };
    topic.articles[article.lv] = article;
    topics.set(article.k, topic);
  }
  return { topics: [...topics.values()], single };
}

/** The article at the chosen level, or at the lowest there is. */
export const articleFor = (topic: Topic, level: string): Article | undefined =>
  topic.articles[level] ?? LEVELS.map((name) => topic.articles[name]).find(Boolean);

const LEVEL_KEY = "dd_rdlv";

export const chosenLevel = (level: string): string =>
  [readText(() => localStorage, LEVEL_KEY), level].find((name) => name && LEVELS.includes(name)) ?? "A1";

export const keepLevel = (level: string) => writeText(() => localStorage, LEVEL_KEY, level);

/** The meaning in the language of the student; there is none in German. */
export const meaningOf = (word: Word, language: Language): string =>
  (language === "ar" ? word.ar || word.en : word.en || word.ar) || "";
