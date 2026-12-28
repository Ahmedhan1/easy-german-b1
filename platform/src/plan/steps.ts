import { isHomeworkKind } from "../course/state";
import type { Evidence, LearnData } from "./evidence";
import { type PlanDay, type PlanStep, type PlanVolume, stepKey, volumeLevel } from "./volumes";

const PASSED = 80;
/** Plans with lessons and books; the others (children, club, last month) are ticked by hand. */
const isCourse = (volume: string) => /^[abc]\d-\d|^exam-/.test(volume);
const isLevelCourse = (volume: string) => /^[abc]\d-\d/.test(volume);

/** The chapter of one of our own books that a step opens. */
export function chapterOf(step: PlanStep): { band: number; chapter: string } | null {
  const [, band, chapter] = /band(\d+)\/#k(\d+)/.exec(step.u ?? "") ?? [];
  return band && chapter ? { band: Number(band), chapter } : null;
}

/** How much of a chapter is done, with the numbers of the missing exercises. */
export function chapterState({ books, bookExercises }: Evidence, band: number, chapter: string) {
  const needed = (bookExercises[band]?.[chapter] ?? "")
    .split(" ")
    .filter(Boolean)
    .map((exercise) => exercise.split(":") as [id: string, number: string]);
  const book = books.get(band);
  if (!book) return { isDone: false, n: 0, of: needed.length, miss: [] };
  const miss = needed.filter(([id]) => !book.exercises[`${chapter}:${id}`]?.max).map(([, number]) => Number(number));
  const isDone = Boolean(book.done[chapter]) || (needed.length > 0 && miss.length === 0);
  return { isDone, n: needed.length - miss.length, of: needed.length, miss };
}

/** The finished pages from `from` to `to` of a course book. */
function pagesRead(evidence: Evidence, band: number, from: number, to: number): Set<number> {
  const pages = Object.entries(evidence.books.get(band)?.pages ?? {}).flatMap(([key, isRead]) => {
    const page = Number(/:(\d+):page$/.exec(key)?.[1]);
    return isRead && page >= from && page <= to ? [page] : [];
  });
  return new Set(pages);
}

const isMark = (value: unknown): value is number | string => value !== null && value !== undefined;

/** What is begun of a step in a book, not finished. */
export function bookProgressOf(evidence: Evidence, step: PlanStep) {
  if (step.kb) {
    const [band, from, to, hasQuestions] = step.kb;
    const book = evidence.books.get(band);
    const mark = book?.marks[`${from}-${to}`];
    return {
      pg: [pagesRead(evidence, band, from, to).size, to - from + 1],
      ...(hasQuestions && { q: isMark(mark) ? Number(mark) : null }),
      ...(book?.at ? { at: book.at } : {}),
    };
  }
  const place = chapterOf(step);
  const book = place && evidence.books.get(place.band);
  if (!book) return null;
  const solved = Object.entries(book.exercises).flatMap(([key, exercise]) =>
    key.startsWith(`${place.chapter}:`) && exercise?.max ? [{ got: exercise.got ?? 0, max: exercise.max }] : [],
  );
  if (!solved.length) return null;
  const state = chapterState(evidence, place.band, place.chapter);
  const sum = (key: "got" | "max") => solved.reduce((total, exercise) => total + exercise[key], 0);
  return {
    n: state.of ? state.n : solved.length,
    ...(state.of > 0 && { of: state.of, miss: state.miss.slice(0, 12) }),
    pc: Math.round((sum("got") / sum("max")) * 100),
  };
}

/** Lessons that come a second time later in the volume: repetition the student ticks, never a sign of being further on. */
const repetitions = new WeakMap<PlanVolume, ReadonlySet<PlanStep>>();
function repetitionsOf(volume: PlanVolume): ReadonlySet<PlanStep> {
  const known = repetitions.get(volume);
  if (known) return known;
  const seen = new Set<string>();
  const again = new Set<PlanStep>();
  for (const step of volume.d.flatMap((day) => day.tasks)) {
    if (!step.p || step.o) continue;
    const place = step.p.join("/");
    if (seen.has(place)) again.add(step);
    seen.add(place);
  }
  repetitions.set(volume, again);
  return again;
}

const resultIn = (learn: LearnData, kind: string, id: string) => learn[kind]?.[id];

/** What kind of step it is and whether it is done: everything a day is worked out from. */
export class Steps {
  readonly isCourse: boolean;
  /** Weeks of this level the team counted as complete. */
  private readonly countedWeeks: number;
  private readonly again: ReadonlySet<PlanStep>;
  private readonly ticks: Record<string, unknown>;

  constructor(
    private readonly name: string,
    volume: PlanVolume,
    private readonly evidence: Evidence,
    /** Live sessions that belong to the volumes before this one. */
    private readonly sessionsBefore: number,
  ) {
    this.isCourse = isCourse(name);
    this.countedWeeks = evidence.countedWeeks.get(volumeLevel(name)) ?? 0;
    this.again = repetitionsOf(volume);
    const { plan } = evidence.learn;
    this.ticks = plan && typeof plan === "object" ? plan : {};
  }

  isRepetition = (step: PlanStep) => this.again.has(step);
  isBook = (step: PlanStep) =>
    (step.k === "kb" && Boolean(step.kb)) ||
    (step.k === "book" && (chapterOf(step) !== null || step.go?.[0] === "book"));
  isSession = (step: PlanStep) => step.k === "sess" && step.go?.[0] === "sess";
  /** A lesson of the plan, required or not, the exam too. */
  isOwnLesson = (step: PlanStep) => Boolean(step.p) && !step.o && !this.isRepetition(step);
  /** A lesson that a day needs. */
  isRequiredLesson = (step: PlanStep) =>
    this.isOwnLesson(step) && step.k !== "exam" && !this.evidence.extras.has(step.p?.join("/") ?? "");
  /** Nothing the platform can see: the student ticks it. */
  isTickedByHand = (step: PlanStep) =>
    this.isRepetition(step) || !(step.p || this.isBook(step) || (this.isSession(step) && this.isCourse));

  /** What the platform sees by itself. */
  isSeenDone(step: PlanStep, day: PlanDay): boolean {
    if (this.isRepetition(step)) return false;
    if (step.p) return this.isLessonDone(step.p);
    if (this.isBook(step)) return this.isBookDone(step, day);
    if (!this.isSession(step) || !this.isCourse || !day.live) return false;
    const { sessions } = this.evidence;
    return sessions > 0 && sessions >= this.sessionsBefore + day.live.n;
  }

  /** The trainer who counted a step as done. */
  allowedBy = (day: PlanDay, index: number) => this.evidence.allowed.get(`${this.name}/${stepKey(day, index)}`);

  isDone(day: PlanDay, index: number, step: PlanStep): boolean {
    if (this.isSeenDone(step, day) || this.allowedBy(day, index) !== undefined) return true;
    return (this.isTickedByHand(step) || this.evidence.isPreview) && this.isTicked(day, index);
  }

  /** Days ticked as a whole, as the plans without a course allow. */
  isDayTicked = (day: PlanDay) => !this.isCourse && Boolean(this.ticks[`${this.name}/${day.n}`]);

  /** The last day ticked in the earlier form of the plan. */
  lastDayOfOldTicks(): number {
    if (!this.isCourse) return 0;
    const start = `${this.name}/`;
    const days = Object.entries(this.ticks).flatMap(([key, isTicked]) => {
      const [, day] = (key.startsWith(start) && /^(\d+)(?:_\d+)?$/.exec(key.slice(start.length))) || [];
      return isTicked && day ? [Number(day)] : [];
    });
    return Math.max(0, ...days);
  }

  /** Weeks the team counted as complete are not the student's own work. */
  isCountedByTeam(step: PlanStep, day: PlanDay): boolean {
    if (!step.p) return this.isBook(step) && this.countedWeeks > 0 && day.w <= this.countedWeeks;
    const place = step.p.join("/");
    const { passed, homeworkByPlace, learn } = this.evidence;
    const [, kind, id] = step.p;
    const hasOwnWork = passed.has(place) || homeworkByPlace.has(place) || isMark(resultIn(learn, kind, id));
    return this.isInCountedWeek(step.p) && !hasOwnWork;
  }

  private isTicked(day: PlanDay, index: number): boolean {
    const tick = this.ticks[`${this.name}/${stepKey(day, index)}`];
    if (isMark(tick)) return Boolean(tick);
    return this.isDayTicked(day) || (!this.isCourse && Boolean(this.ticks[`${this.name}/${day.n}_${index}`]));
  }

  private isInCountedWeek(lesson: NonNullable<PlanStep["p"]>): boolean {
    const counted = this.evidence.countedWeeks.get(lesson[0]) ?? 0;
    const week = this.evidence.weekOfLesson.get(lesson.join("/"));
    return counted > 0 && week !== undefined && week <= counted;
  }

  private isLessonDone(lesson: NonNullable<PlanStep["p"]>): boolean {
    const { homeworkByPlace, passed, learn, extras, weekOfLesson, isPreview } = this.evidence;
    const [, kind, id] = lesson;
    const place = lesson.join("/");
    const homework = homeworkByPlace.get(place);
    if (homework) return homework.status !== "redo";
    if (passed.has(place) || this.isInCountedWeek(lesson)) return true;
    const result = resultIn(learn, kind, id);
    if (isPreview && isMark(result) && (result === 1 || Number(result) >= PASSED || isHomeworkKind(kind))) return true;
    // what the course does not ask for counts as soon as it is worked on
    return (!weekOfLesson.has(place) || extras.has(place)) && isMark(result);
  }

  private isBookDone(step: PlanStep, day: PlanDay): boolean {
    if (this.countedWeeks && isLevelCourse(this.name) && day.w <= this.countedWeeks) return true;
    if (step.kb) return this.arePagesDone(step.kb);
    const place = chapterOf(step);
    if (place) {
      const homework = this.evidence.homeworkByPlace.get(`${place.band}/book/k${place.chapter}`);
      return homework ? homework.status !== "redo" : chapterState(this.evidence, place.band, place.chapter).isDone;
    }
    const chapter = this.evidence.learn.book?.[step.go?.[1] ?? ""] as
      | { done?: unknown; st?: Record<string, number> }
      | undefined;
    return Boolean(chapter?.done || (chapter && step.bp?.every((name) => (chapter.st?.[name] ?? 0) > 0)));
  }

  private arePagesDone([band, from, to, hasQuestions]: NonNullable<PlanStep["kb"]>): boolean {
    for (const [place, homework] of this.evidence.homeworkByPlace) {
      const pages = /^(\d+)\/book\/(\d+)-(\d+)$/.exec(place);
      const isCovered = pages && Number(pages[1]) === band && Number(pages[2]) <= from && Number(pages[3]) >= to;
      if (isCovered && homework.status !== "redo") return true;
    }
    if (pagesRead(this.evidence, band, from, to).size < to - from + 1) return false;
    return !hasQuestions || Number(this.evidence.books.get(band)?.marks[`${from}-${to}`]) >= PASSED;
  }
}
