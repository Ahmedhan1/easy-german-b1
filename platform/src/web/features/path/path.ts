import { type BookId, type BookMap, type BookState, chapterAddress } from "../books/books";

type Go = (string | null)[];

/** Why a lesson is closed: the lesson before it, or the week before it. */
type Closed = { r: "prev"; t: string } | { r: "week"; w: number };

export type StepKind =
  "gram" | "voc" | "read" | "hear" | "fun" | "dict" | "speak" | "write" | "test" | "mock" | "exam" | "hw";

/** A lesson with what the server says about it. */
export interface Step {
  k: StepKind;
  id: string;
  t: string;
  st: "open" | "pass" | "todo" | "wait" | "low" | "redo";
  /** The mark, and who gave it. */
  g?: number | null;
  by?: "staff" | "ai" | "trainer" | string | null;
}
export interface CourseLesson extends Step {
  go: Go;
  done: boolean;
  /** Extra practice, which closes nothing. */
  opt?: unknown;
  hw?: unknown;
  /** Its homework, when there is one. */
  asg?: unknown;
  best?: number | null;
  lock?: Closed | null;
}
export interface CourseWeek {
  w: number;
  items: CourseLesson[];
  /** The lessons that count, and how many of them are done. */
  core: CourseLesson[];
  nd: number;
  open: boolean;
  /** Everything is done, the homework included. */
  wdone: boolean;
  /** What is still missing. */
  miss: Step[];
  extra: unknown[];
}
export interface Course {
  weeks: CourseWeek[];
  percent: number;
  current: number;
  next: (Step & { w: number; go: Go }) | null;
  /** The lessons open one after the other; the team and the preview see everything. */
  inOrder: boolean;
  /** All lessons of this week are done, its homework is not. */
  waiting: { w: number } | null;
}

/** One skill of the level with all its lessons. */
interface Skill {
  k: string;
  t: string;
  x: string;
  items: { id: string; t: string; done: boolean; go: Go }[];
  /** An address outside the app, or a place in it. */
  link?: string;
  go?: Go;
  /** Words that are due. */
  n?: number;
  /** Titles a trial only sees locked. */
  lock?: string[];
}
export interface LearningPath {
  level: string;
  /** The level that comes before this one. */
  previous?: string;
  course: Course | null;
  skills: Skill[];
  percent: number;
  next: { k: string; t: string; st: string; go: Go } | null;
  advice: { t: string; it: { t: string; go: Go } }[];
  homework: { week?: number; required?: unknown; status: string }[];
  books: { map: BookMap; states: BookState[] } | null;
  isTrial: boolean;
  /** Lessons the student has put aside. */
  saved: { t: string; go: Go }[];
  today: { goal: number; done: number; streak: number; due: number };
}

export interface WeekChapters {
  done: number;
  count: number;
  /** The first chapter that is not finished. */
  next: ReturnType<typeof chapterAddress>;
  parts: { code: string; from: number; to: number }[];
}

/** The chapters of the interactive books are spread evenly over the weeks of the course, in reading order. */
export function chaptersOfWeek(
  { map, states }: NonNullable<LearningPath["books"]>,
  level: string,
  week: number,
  weeks: number,
): WeekChapters | null {
  const all = (map.lv[level] ?? []).flatMap((book) =>
    (map.ch[book] ?? []).map((_, index): [BookId, number] => [book, index + 1]),
  );
  const part = all.slice(Math.floor(((week - 1) * all.length) / weeks), Math.floor((week * all.length) / weeks));
  const isDone = ([book, chapter]: [BookId, number]) =>
    states.findLast(({ band }) => band === book)?.dk?.includes(chapter) ?? false;
  const next = part.find((one) => !isDone(one)) ?? part[0];
  if (!next) return null;
  return {
    done: part.filter(isDone).length,
    count: part.length,
    next: chapterAddress(...next),
    parts: [...new Set(part.map(([book]) => book))].map((book) => {
      const chapters = part.filter(([other]) => other === book).map(([, chapter]) => chapter);
      return { code: map.b[book]?.[0] ?? "", from: chapters[0] ?? 0, to: chapters.at(-1) ?? 0 };
    }),
  };
}

/** The required homework of each week: how much there is, and how much of it is handed in. */
export function homeworkByWeek(homework: LearningPath["homework"]): Map<number, { done: number; all: number }> {
  const weeks = new Map<number, { done: number; all: number }>();
  for (const { week, required, status } of homework) {
    if (!week || !required) continue;
    const count = weeks.get(week) ?? { done: 0, all: 0 };
    count.all++;
    if (["submitted", "reviewed", "done"].includes(status)) count.done++;
    weeks.set(week, count);
  }
  return weeks;
}
