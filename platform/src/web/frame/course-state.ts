import type { Course, CourseLesson, Step } from "../features/path/path";

/** The weeks of a course, for the levels that have one. */
const WEEKS: Record<string, number> = { A1: 8, A2: 12, B1: 12, B2: 12, C1: 12 };
export const hasCourse = (level: string) => level in WEEKS;

export type Closed = NonNullable<CourseLesson["lock"]>;
type Go = (string | null)[];

export interface CourseWeekState {
  w: number;
  open: boolean;
  done: boolean;
  miss?: Step[];
  extra?: unknown[];
  items: Omit<CourseLesson, "done">[];
}
/** What the server says about the course of a level (/api/me/course). */
export interface CourseState {
  ok: true;
  /** The lessons open in order; not for the team and the preview. */
  gate: boolean;
  n: number;
  pct: number;
  cur: number;
  next: (Step & { w: number; go: Go }) | null;
  waiting: { w: number } | null;
  weeks: CourseWeekState[];
}

const LESSON_VIEWS = ["gram", "read", "hear", "write", "speak", "dict", "fun"];
/** Which lesson of the course an address of the app means: ["words", "A1", "t:x"] is the vocabulary of text x. */
export function lessonAt([view, level, id]: Go): { k: string; id: string } | null {
  if (!view || !level || id == null) return null;
  if (view === "words") return id.startsWith("t:") ? { k: "voc", id: id.slice(2) } : null;
  if (view === "prep") return id === "mock" ? { k: "mock", id: level } : { k: "test", id };
  return LESSON_VIEWS.includes(view) ? { k: view, id } : null;
}

export const findLesson = (
  state: CourseState,
  kind: string,
  id: string,
): CourseWeekState["items"][number] | undefined =>
  state.weeks.flatMap(({ items }) => items).find((lesson) => lesson.k === kind && lesson.id === String(id));

/** The locked lesson behind an address, or null when it is open or no part of the course. */
export function lockedAt(state: CourseState | undefined, go: Go) {
  const place = state?.gate ? lessonAt(go) : null;
  const lesson = state && place && findLesson(state, place.k, place.id);
  return lesson?.lock ? { ...lesson, lock: lesson.lock } : null;
}

/** Changes when a lesson opens or closes: then the contents are different ones, too. */
export const openingsOf = (state: CourseState): string =>
  JSON.stringify(state.weeks.map(({ open, items }) => [open, items.map(({ st, lock }) => st + (lock ? "L" : ""))]));

/** The course as the pages show it. `practised`: without the order of the course, a lesson that was practised is done. */
export function courseOf(
  state: CourseState,
  practised: (lesson: Step) => boolean,
  names: Record<string, string>,
): Course {
  const weeks = state.weeks.map(({ w, open, done, miss, extra, items: lessons }) => {
    const items = lessons.map((lesson) => ({
      ...lesson,
      t: names[lesson.k] ?? lesson.t,
      done: lesson.st === "pass" || (!state.gate && practised(lesson)),
    }));
    const core = items.filter(({ opt, k }) => !opt && k !== "exam");
    return {
      w,
      items,
      core,
      nd: core.filter((lesson) => lesson.done).length,
      open,
      wdone: done,
      miss: miss ?? [],
      extra: extra ?? [],
    };
  });
  const core = weeks.flatMap((week) => week.core.map((lesson) => ({ ...lesson, w: week.w })));
  const { gate, next: said } = state;
  const next = gate
    ? said && (core.find(({ k, id }) => k === said.k && id === said.id) ?? said)
    : core.find(({ done }) => !done);
  const share = core.length ? Math.round((core.filter(({ done }) => done).length / core.length) * 100) : 0;
  return {
    weeks,
    percent: gate ? state.pct : share,
    current: gate ? state.cur : (next?.w ?? state.n),
    next: next ?? null,
    inOrder: gate,
    waiting: state.waiting ?? null,
  };
}

/** Where a lesson stands in its course: its week and number, and the lessons before and after it. */
export function placeInCourse(course: Course, go: Go) {
  const place = lessonAt(go);
  if (!place) return null;
  const isIt = (lesson: Step) => lesson.k === place.k && String(lesson.id) === place.id;
  const lesson = course.weeks
    .flatMap((week) => week.items.map((item) => ({ ...item, w: week.w })))
    .find((item) => item.go[0] !== "exam" && isIt(item));
  if (!lesson) return null;
  const core = course.weeks.flatMap((week) => week.core.map((item) => ({ ...item, w: week.w })));
  const index = core.findIndex(isIt);
  const week = core.filter(({ w }) => w === lesson.w);
  return {
    lesson,
    /** An extra exercise has no number; it leads back to the next open lesson. */
    number: index < 0 ? null : { at: week.findIndex(isIt) + 1, of: week.length },
    before: index > 0 ? (core[index - 1] ?? null) : null,
    after: index < 0 ? course.next : (core[index + 1] ?? null),
  };
}

/** The lesson after a homework: the next open one that is not this homework itself. */
export function afterHomework(state: CourseState, homework: Step) {
  const isIt = ({ k, id }: Step) => k === homework.k && id === homework.id;
  if (state.next && !isIt(state.next)) return state.next;
  for (const { open, items } of state.weeks) {
    if (!open) return null;
    const next = items.find(
      (lesson) =>
        !lesson.opt && lesson.k !== "exam" && !lesson.lock && !["pass", "wait"].includes(lesson.st) && !isIt(lesson),
    );
    if (next) return next;
  }
  return null;
}
