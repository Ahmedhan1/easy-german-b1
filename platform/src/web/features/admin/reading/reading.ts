export type ArticleState = "" | "active" | "expired" | "draft" | "archived";
export interface ArticleRow {
  id: number;
  lv: string;
  cat: string | null;
  title: string;
  status: "draft" | "published" | "archived";
  published_at: string | null;
  /** Published, and its days are not over. */
  active: boolean;
}
export interface ArticleList {
  ok: boolean;
  days: number;
  enabled: boolean;
  active: number;
  cats: string[];
  items: ArticleRow[];
}

export interface Quiz {
  q: string;
  o: string[];
  /** The place of the right answer. */
  a: number;
  x?: string;
}
export interface Source {
  name?: string;
  url?: string;
  lic?: string;
  lic_url?: string;
}
export interface Article extends Omit<ArticleRow, "active"> {
  summary: string | null;
  /** A text, or a word with what the dictionary knows about it. */
  paras: (string | [string, ...unknown[]])[][];
  quiz: Quiz[];
  src: Source;
  img: string | null;
  alt: string | null;
  checks?: { words?: number; known?: number; issues?: string[] };
}

export const stateName = ({ status, active }: Pick<ArticleRow, "status" | "active">) => {
  if (status === "published") return active ? "منشورة" : "انتهت";
  return status === "draft" ? "مسودة" : "مؤرشفة";
};

/** The text as it is written in the editor: an empty line between two paragraphs. */
export const textOf = (paragraphs: Article["paras"]) =>
  paragraphs.map((parts) => parts.map((part) => (Array.isArray(part) ? part[0] : part)).join("")).join("\n\n");

const ANSWERS = 3;
export const EMPTY_QUESTION: Quiz = { q: "", o: ["", "", ""], a: 0, x: "" };
export const questionToEdit = ({ q, o, a, x }: Quiz): Quiz => ({
  ...{ q, a, x: x ?? "" },
  o: [...o, ...Array<string>(ANSWERS).fill("")].slice(0, Math.max(ANSWERS, o.length)),
});
/** Without empty questions and answers. The right answer stays the right one when an empty one before it is left out. */
export const questionsToSave = (questions: Quiz[]): Quiz[] =>
  questions
    .map(({ q, o, a, x = "" }) => {
      const answers = o.map((answer) => answer.trim());
      return {
        ...{ q: q.trim(), x: x.trim(), o: answers.filter(Boolean) },
        a: answers.slice(0, a).filter(Boolean).length,
      };
    })
    .filter(({ q }) => q);

export interface Topic {
  key: string;
  /** Who wrote it. */
  by: "ai" | string;
  /** When it was the topic of a day. */
  used: string | null;
  /** How many of the five levels are there. */
  n: number;
  /** Not held back. */
  ok: number;
  title: string | null;
  ar: string | null;
  cat: string | null;
  /** How many levels have a recording. */
  au: number;
}
export interface Magazine {
  ok: boolean;
  days: { day: string; key: string }[];
  rows: Topic[];
  topics: { key: string; title: string; status: string; tries: number; reason: string | null }[];
  /** When the automation last ran. */
  tick?: { at: string } | null;
  reads: { day: string; readers: number; opened: number; done: number }[];
}
export interface MagazineText {
  lv: string;
  title: string;
  ar?: string;
  summary?: string;
  paras: string[];
  quiz: Quiz[];
  gloss?: { g?: string; l: string; ar: string }[];
}

const LEVEL_COUNT = 5;
/** The topic of today, those that come next, in order, and those that were there, the last one first. */
export function planOf({ days, rows }: Magazine, today: string) {
  const key = days[0]?.day === today ? days[0].key : undefined;
  return {
    key,
    today: key && (rows.find((row) => row.key === key)?.ar || key),
    next: rows.filter(({ used, n }) => !used && n === LEVEL_COUNT),
    past: rows.filter(({ used }) => used).sort((a, b) => (b.used ?? "").localeCompare(a.used ?? "")),
  };
}
/** Whether the automation has not run for an hour. */
export const isLate = ({ tick }: Magazine, now: number) => !tick || now - Date.parse(tick.at) > 3_600_000;

export interface Briefs {
  ok: boolean;
  auto: boolean;
  daily: boolean;
  target: number;
  briefs: {
    id: number;
    topic: string;
    cat: string | null;
    lv: string;
    status: string;
    reason: string | null;
    article_id: number | null;
  }[];
  runs: {
    day: string;
    state: { made?: number; published?: number; drafts?: number; short?: number; why_short?: string };
  }[];
}

export interface WordReport {
  id: number;
  /** The article, the paragraph and the word: "12:3:4". */
  ref: string;
  note: string | null;
  name: string | null;
  created: string;
}

export interface DoubtedFilm {
  id: number;
  /** The film and the second of the question: "dQw4w9WgXcQ:52". */
  ref: string;
  note: string | null;
  students: number;
  created: string;
}

/** The settings of the module; the server keeps more, which is sent back as it was. */
export interface ReadingSettings {
  enabled: boolean;
  who: "enrolled" | "all";
  days: number;
  pass: number;
  auto: boolean;
  daily: boolean;
  target: number;
  mag?: boolean;
  mag_ai?: boolean;
  practice?: boolean;
}
export const READING_DEFAULTS: ReadingSettings = {
  ...{ enabled: true, who: "enrolled", days: 7, pass: 60, auto: false, daily: false, target: 5 },
  ...{ mag: true, mag_ai: true, practice: true },
};
/** A number inside its limits; without one, the usual one. */
const within = (value: number, least: number, most: number, usual: number) =>
  Math.max(least, Math.min(most, value || usual));
export const checkedSettings = (settings: ReadingSettings): ReadingSettings => ({
  ...settings,
  days: within(settings.days, 1, 30, READING_DEFAULTS.days),
  pass: within(settings.pass, 30, 100, READING_DEFAULTS.pass),
  target: within(settings.target, 1, 10, READING_DEFAULTS.target),
});
