import type { SpeakingFeedbackData, WritingFeedbackData } from "../../student/feedback-data";
import type { AnsweredQuestion, StaffNote } from "../work-place";

export interface Marks {
  writing?: WritingFeedbackData | null;
  speaking?: SpeakingFeedbackData | null;
}
/** A book the student opened. The keys are chapters, exercises ("1:e4") or places in a course book ("A1-021:59:A1"). */
export interface OpenedBook {
  /** The volume; "C1" for the book inside the app. */
  band: number | "C1";
  code: string;
  title: string;
  /** Chapters; 0 for a course book. */
  ch: number;
  /** The page reached. */
  at?: string | number | null;
  updated: number;
  opened: Record<string, number>;
  done: Record<string, unknown>;
  ex: [key: string, got: number, max: number, at?: number][];
  /** Finished exercises of a course book. */
  kbDone: number;
  ans: [key: string, text: string][];
}
export interface FiledHomework {
  id: number;
  created: string;
  title: string | null;
  task: string | null;
  text: string | null;
  audio_key: string | null;
  ai: Marks | null;
  grade: number | null;
  feedback: string | null;
  status: string | null;
  late: unknown;
}
export interface FiledExam {
  id: number;
  level: string;
  created: string;
  score: number | null;
  /** 2: a trainer still has to mark it. */
  passed: number;
  detail: { detail?: Record<string, number>; writing?: string; audio_key?: string; ai?: Marks | null };
}
export interface FiledWork {
  /** "o…" for work from before single answers were kept. */
  id: number | string;
  k: string;
  t: string | null;
  lv: string | null;
  item: string;
  score: number | null;
  at: string | null;
}
/** The answers of one exercise (/api/admin/follow?work=). */
export interface WorkAnswers {
  ok: boolean;
  data: {
    task?: string;
    text?: string;
    q?: AnsweredQuestion[];
    ai?: WritingFeedbackData | null;
    sum?: string;
    better?: string;
  };
}
/** What was done in a level before it was started again. */
export interface Cycle {
  level: string;
  since: string;
  hw: number;
  ex: number;
  les: [kind: string, item: string, best: number | null, last: string | null, title: string][];
  books: { band: number; code: string; title: string; done: number; ch: number; ex: number; pc: number | null }[];
}
export interface StudentFile {
  ok: boolean;
  user: { id: number; name: string };
  cycles?: Cycle[];
  /** By "source/id". */
  notes: Record<string, StaffNote[] | undefined>;
  books: OpenedBook[];
  work: FiledWork[];
  subs: FiledHomework[];
  exams: FiledExam[];
  official?: {
    level: string;
    inst: string;
    day: string;
    score: number | null;
    passed: unknown;
  }[];
  reading: { title: string; lv: string; opened: string | null; done: unknown; best: number | null }[];
  words: { bank: number; saved: number; known: number | null; course: number };
}

/** The number printed in the book: the two exercises to the film are 1 and 2. 0 for every other key. */
function exerciseNumber(id: string): number {
  const [, kind, number] = /^([ew])(\d+)$/.exec(id) ?? [];
  return kind ? Number(number) + (kind === "e" ? 2 : 0) : 0;
}
const isNumber = (text: string | undefined) => /^\d+$/.test(text ?? "");

/** Where something was written, in words. */
export function placeOf(key: string): string {
  const [place = "", second = "", third = ""] = key.split(":");
  if (!isNumber(place)) {
    const parts = [
      `الوحدة ${place.replace(/^.*?-0*/, "")}`,
      isNumber(second) && `صفحة ${second}`,
      third && third !== "n" && third !== "w" && `تمرين ${third}`,
    ];
    return parts.filter(Boolean).join(" · ");
  }
  if (!second) return `الفصل ${place} · ملاحظاته`;
  const number = exerciseNumber(second);
  if (!number) return `الفصل ${place}`;
  return `الفصل ${place} · تمرين ${number}${isNumber(third) ? `، سؤال ${Number(third) + 1}` : ""}`;
}

export interface OpenedChapter {
  chapter: string;
  state: "done" | "exercises" | "opened";
  at: number | undefined;
  exercises: { id: string; number: number; got: number; max: number }[];
}
const REAL_TIME = 1e12;
export function chaptersOf({ opened, done, ex }: OpenedBook): OpenedChapter[] {
  const exercises = new Map<string, OpenedChapter["exercises"]>();
  for (const [key, got, max] of ex) {
    const [chapter = "", id = key] = key.split(":");
    exercises.set(chapter, [...(exercises.get(chapter) ?? []), { id, number: exerciseNumber(id), got, max }]);
  }
  const finished = Object.keys(done).filter((chapter) => done[chapter]);
  return [...new Set([...Object.keys(opened), ...finished, ...exercises.keys()])]
    .sort((one, other) => Number(one) - Number(other))
    .map((chapter) => {
      const time = opened[chapter] ?? 0;
      return {
        chapter,
        state: done[chapter] ? "done" : exercises.has(chapter) ? "exercises" : "opened",
        // the C1 book keeps no time
        at: time > REAL_TIME ? time : undefined,
        exercises: (exercises.get(chapter) ?? []).sort((one, other) => (one.number || 99) - (other.number || 99)),
      };
    });
}
/** The result of all exercises of a book, in percent. */
export function shareOf({ ex }: OpenedBook): number {
  const [got, max] = ex.reduce(([sum, all], [, points, most]) => [sum + (points || 0), all + (most || 0)], [0, 0]);
  return Math.round((got / Math.max(1, max)) * 100);
}

const LESSONS: Record<string, string> = {
  gram: "gram",
  read: "read",
  hear: "hear",
  write: "write",
  dict: "dict",
  fun: "fun",
  test: "prep",
  speak: "speak",
};
/** The page of the app an exercise belongs to. */
export function lessonOf({ k, item, lv }: FiledWork): string | undefined {
  if (k === "book")
    return `#book/${item
      .replace("-", "/")
      .replace(/memo|write$/, "speak")
      .replace(/exam$/, "ex")}`;
  if (k === "kids") return `#kids/${item.replace(/-read$/, "/read")}`;
  return LESSONS[k] && lv ? `#${LESSONS[k]}/${lv}/${item}` : undefined;
}
