import type { Language } from "../../../shared/languages";
import type { LessonKeeper } from "../lessons/lessons";
import type { NewWord } from "../lessons/vocabulary";

/** Every chapter has the same six pages, like the books of the other levels. */
export const PAGES = ["start", "text", "words", "gram", "ex", "speak"] as const;
export type PageName = (typeof PAGES)[number];
export const isPage = (name: string | undefined): name is PageName => PAGES.includes(name as PageName);

type Translated = [german: string, arabic: string, english: string];
/** An explanation in the languages of the page. */
export type Why = [arabic: string, english: string, german: string];

/** Exam training: one part of an examination with our own text. */
export interface ExamTask {
  /** words and sentences: gaps in a text; people: who says it; listen and notes: the text is heard. */
  k: "words" | "sentences" | "people" | "listen" | "notes";
  /** The part of the examination it is built like. */
  like: string;
  t: string;
  min: number;
  /** The text; [1] is the first gap. */
  p: string[];
  /** Sentences or persons with their letter. */
  b: [letter: string, text: string][];
  who: Record<string, string>;
  lines: [speaker: string, text: string][];
  q: [label: string, options: string[], right: number, why: Why][];
}

/** A chapter as tools/c1_ebook.py writes it. */
export interface Chapter {
  /** The reading text it belongs to. */
  id: string;
  t: string;
  ar: string;
  en: string;
  img: string;
  /** What it is about. */
  i: string;
  /** What the student can do after it. */
  k: Translated[];
  /** The paragraphs of the text. */
  p: string[];
  voc: NewWord[];
  vid: [id: string, title: string, seconds: number][];
  /** Life in Germany: title and text. */
  L: [string, string];
  /** Gaps: the text before, the word, the text after, the wrong words, what the word means. */
  gap: [string, string, string, string[], Why][];
  /** Words to sort: the name of a group and its words. */
  M: [string, string[]][];
  /** Words and their meaning in German. */
  D: [string, string][];
  /** Sentences in parts, in the right order. */
  S: string[][];
  /** Sentences to rephrase: the sentence, what to use, the solution, why it looks like that. */
  U: [string, string, string, Why][];
  /** Some chapters train a part of an examination. */
  E?: ExamTask;
  /** Quick questions and their answers. */
  Q: [string, string][];
  /** The speaking task, useful phrases, and what to look at afterwards. */
  P: [title: string, task: string];
  A: string[];
  C: string[];
  /** Questions about the student's own view. */
  T: string[];
  /** A writing task of the book, or else the writing lesson `w`. */
  V: string;
  w?: string;
  /** The speaking lesson and its title. */
  s?: string;
  st?: string;
  g: {
    id: string;
    de: string;
    ar: string;
    en: string;
    r: { ar: string; en: string; de: string };
    f: string[][];
    x: [wrong: string, right: string, arabic: string, english: string, german: string][];
  };
  h: {
    id: string;
    t: string;
    who?: Record<string, string>;
    lines: [speaker: string, text: string][];
    words?: Translated[];
  };
}

/** An explanation in the language of the page. */
export const whyIn = ([ar, en, de]: Why, language: Language) => ({ ar, en, de })[language];

/** The best score of each page of a chapter, when it was finished and when it was last worked on. */
export interface ChapterProgress {
  st?: Partial<Record<PageName, number>>;
  done?: number;
  at?: number;
}
export type BookProgress = Record<string, ChapterProgress | undefined>;

export const pageDone = (chapter: ChapterProgress | undefined, page: PageName) => (chapter?.st?.[page] ?? 0) > 0;

/** The chapter with a new result: only a better one counts, and with all six pages the chapter is finished. */
export function withResult(
  chapter: ChapterProgress | undefined,
  page: PageName,
  score: number,
  now = Date.now(),
): ChapterProgress {
  const st = { ...chapter?.st, [page]: Math.max(chapter?.st?.[page] ?? 0, score) };
  const done = chapter?.done || (PAGES.every((name) => (st[name] ?? 0) > 0) ? now : undefined);
  return { ...chapter, st, ...(done && { done }), at: now };
}

/** Where the student goes on: the chapter opened last, or the first open one when that is finished. */
export function chapterToGoOn(progress: BookProgress, count: number): number {
  const begun = Object.entries(progress)
    .filter(([number, chapter]) => Number(number) > 0 && Object.keys(chapter?.st ?? {}).length > 0)
    .sort(([, one], [, other]) => (other?.at ?? 0) - (one?.at ?? 0));
  const [last, chapter] = begun[0] ?? [];
  if (last && !chapter?.done) return Number(last);
  for (let number = 1; number <= count; number++) if (!progress[number]?.done) return number;
  return 1;
}

/** Nouns are said with their article. */
export const spokenWord = ([word, grammar]: NewWord) => {
  const article = /^(der|die|das) /.exec(grammar)?.[0];
  return article ? article + word : word;
};
export const shownWord = ([word, grammar]: NewWord) => (/^(der|die|das) /.test(grammar) ? grammar : word);

/** The parts of a sentence in a mixed order, which is never the right one. */
export function mixedParts(keeper: Pick<LessonKeeper, "shuffled">, parts: string[], name: string): number[] {
  const order = keeper.shuffled(parts, name).map(([, number]) => number);
  return order.every((number, place) => number === place) ? order.reverse() : order;
}

/** Other word orders that are correct German too, read by a person. */
const ALSO_RIGHT = new Set([
  "Versiegelte Flächen lassen sich wieder nur mit großem Aufwand öffnen",
  "Das Regenwasser ist vor Ort möglichst zu speichern",
  "Der Politiker soll nie diesen Satz gesagt haben",
  "Bis morgen wird die Meldung sich überall verbreitet haben",
  "Während sich die einen langfristig binden, bevorzugen andere kurze Projekte",
  "Ungeachtet der hohen Belastung bleiben dem Verein viele treu",
  "Die Politik sollte wirksame Maßnahmen endlich ergreifen",
  "Infolge des Schlafmangels nimmt spürbar die Konzentration ab",
  "Innerhalb weniger Tage stellt der Körper sich um",
  "Man hätte auch den Akku verschrauben können",
  "Auf das Auto verzichten können nur wenige auf dem Land",
  "Gefahren wird nur, wenn jemand vorher anruft",
  "Neue Wirkstoffe zu entwickeln, lohnt sich kaum für viele Firmen",
  "Wer Neues im Alter lernt, hält sein Gehirn fit",
  "Er hat die Prüfung bestanden, worüber alle sich freuten",
  "Die Lücke lässt sich mit guten Worten nicht allein schließen",
]);
export const isRightSentence = (parts: string[], order: number[]) => {
  const built = order.map((number) => parts[number]).join(" ");
  return built === parts.join(" ") || ALSO_RIGHT.has(built);
};

/** A rephrased sentence is right with all words of the solution in their order and nothing more. */
export const isSameSentence = (solution: string, given: string, score: number) =>
  score === 100 && given.split(/\s+/).length <= solution.split(/\s+/).length;

let chapters: Promise<Chapter[]> | undefined;
/** The server gives the book to accounts with level C1 only. */
export function loadChapters(): Promise<Chapter[]> {
  chapters ??= fetch("/learn/lv/C1/book.json")
    .then(async (response) => {
      if (!response.ok) throw new Error(`book ${response.status}`);
      return ((await response.json()) as { ch: Chapter[] }).ch;
    })
    .catch((error: unknown) => {
      chapters = undefined;
      throw error;
    });
  return chapters;
}
