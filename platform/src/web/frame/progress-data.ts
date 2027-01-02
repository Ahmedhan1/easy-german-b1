import type { BookProgress } from "../features/c1-book/book";
import type { HireProgress } from "../features/hire/hire";
import type { KidsProgress } from "../features/kids/kids";

type Scores = Record<string, number>;
/** Lessons with a result; the best one counts. */
const SCORED = ["read", "test", "dict", "write", "speak", "hear", "gram", "voc", "mock", "beruf"] as const;
export type ScoredKind = (typeof SCORED)[number];
/** What starts again with a level: everything but the words, the days and German for work. */
const OF_A_LEVEL = [
  "read",
  "test",
  "dict",
  "write",
  "speak",
  "hear",
  "gram",
  "voc",
  "mock",
  "fun",
  "plan",
  "kids",
  "book",
] as const;

export interface SavedLesson {
  t: string;
  go: (string | null)[];
  at: number;
}
/** The repetition of a word: known how often in a row, due when, last seen when. */
export interface Repetition {
  b: number;
  d: number;
  t?: number;
}

/** What the student has learned, as it lies in the browser and on the server. */
export interface Progress extends Partial<Record<ScoredKind | "fun" | "plan" | "days", Scores>> {
  /** Saved words with grammar, Arabic and English; 0: taken out again. */
  words?: Record<string, [string, string, string] | 0>;
  srs?: Record<string, Repetition>;
  /** Lessons put aside; 0: taken out again. */
  bm?: Record<string, SavedLesson | 0>;
  /** Exercises for each day. */
  goal?: number;
  kids?: KidsProgress;
  book?: BookProgress;
  hire?: HireProgress;
  /** Words read and heard: the Monday of the week, the kind and the lesson (2026-12-28/read/a2-konzert). */
  rw?: Scores;
  /** When a level was started again. */
  rst?: Record<string, number>;
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const entries = (value: unknown): [string, unknown][] => (isObject(value) ? Object.entries(value) : []);

/** The part of the progress with this name; damaged content starts anew. */
export function part<Name extends keyof Progress>(progress: Progress, name: Name): NonNullable<Progress[Name]> {
  if (!isObject(progress[name])) progress[name] = {} as Progress[Name];
  return progress[name] as NonNullable<Progress[Name]>;
}

function takeBetter(mine: Scores, theirs: unknown) {
  for (const [id, score] of entries(theirs))
    if (typeof score === "number" && !((mine[id] ?? Number.NaN) >= score)) mine[id] = score;
  return mine;
}

interface Unit {
  st?: Scores;
  done?: number;
  at?: number;
}
function mergeUnits(mine: Record<string, unknown>, theirs: unknown, more?: (mine: Unit, theirs: Unit) => void) {
  for (const [id, value] of entries(theirs)) {
    if (!isObject(value)) continue;
    const given = value as Unit;
    const unit = (isObject(mine[id]) ? mine[id] : {}) as Unit;
    mine[id] = unit;
    unit.st = takeBetter(unit.st ?? {}, given.st);
    if (given.done && !unit.done) unit.done = given.done;
    more?.(unit, given);
  }
}

/**
 * Puts what the server has, perhaps from another device, into the progress of this browser: the best result, every word
 * (0: removed), the newest state of a repetition.
 */
export function mergeProgress(mine: Progress, theirs: unknown): void {
  if (!isObject(theirs)) return;
  const given = theirs as Progress;
  // A level that was started again: what this browser holds is from before, the server has the right record.
  if (entries(given.rst).some(([level, at]) => mine.rst?.[level] !== at)) {
    for (const kind of OF_A_LEVEL) delete mine[kind];
    mine.rst = given.rst;
  }
  // A part the server does not have is not begun here either: any difference to the server means another save.
  const has = (name: keyof Progress) => entries(given[name]).length > 0;
  for (const kind of [...SCORED, "days", "rw"] as const) if (has(kind)) takeBetter(part(mine, kind), given[kind]);
  for (const kind of ["fun", "words", "bm", "plan"] as const) {
    if (!has(kind)) continue;
    const own = part(mine, kind) as Record<string, unknown>;
    // A step taken back here and ticked on another device is ticked.
    for (const [id, value] of entries(given[kind]))
      if (!(id in own) || (kind === "plan" && value && !own[id])) own[id] = value;
  }
  const repetitions = has("srs") ? part(mine, "srs") : {};
  for (const [word, state] of Object.entries(given.srs ?? {}))
    if (state && (!repetitions[word] || (state.t || 0) > (repetitions[word]?.t || 0))) repetitions[word] = state;
  if (given.goal && !mine.goal) mine.goal = given.goal;

  if (has("kids")) mergeUnits(part(mine, "kids"), given.kids);
  if (has("book"))
    mergeUnits(part(mine, "book"), given.book, (unit, other) => {
      if (other.at && !((unit.at ?? 0) >= other.at)) unit.at = other.at;
    });
  if (!has("hire")) return;
  type HireUnit = NonNullable<HireProgress[string]>;
  mergeUnits(part(mine, "hire"), given.hire, (one, other) => {
    const unit = one as HireUnit;
    const { heard, sh, ty } = other as HireUnit;
    if (heard) unit.heard = 1;
    unit.sh = takeBetter({ ...unit.sh }, sh);
    if (!ty) return;
    const typed: Record<string, Scores> = { ...unit.ty };
    for (const [exercise, scores] of Object.entries(ty)) typed[exercise] = takeBetter({ ...typed[exercise] }, scores);
    unit.ty = typed;
  });
}

/** The day in the time of the device (2026-12-29). */
export const dayName = (date = new Date()) =>
  new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

const DAY = 86_400_000;
/** The Monday of the week of this day. */
const mondayOf = (date: Date) => dayName(new Date(date.getTime() - ((date.getDay() + 6) % 7) * DAY));

/** A text that was read or heard counts once a week; after about two months it is forgotten. */
export function countWords(progress: Progress, kind: string, id: string, words: number, now = new Date()): void {
  const counted = part(progress, "rw");
  counted[`${mondayOf(now)}/${kind}/${id}`] = words;
  const oldest = dayName(new Date(now.getTime() - 60 * DAY));
  for (const name of Object.keys(counted)) if (name < oldest) delete counted[name];
}

/** How many words in how many texts and recordings since Monday. */
export function wordsThisWeek({ rw }: Progress, now = new Date()): { words: number; texts: number } {
  const own = Object.entries(rw ?? {}).filter(([name]) => name.startsWith(`${mondayOf(now)}/`));
  return { words: own.reduce((sum, [, words]) => sum + words, 0), texts: own.length };
}
/** The days in a row on which something was learned; today may still be missing. */
export function daysInARow(days: Scores | undefined, now = new Date()): number {
  const learned = days ?? {};
  let date = learned[dayName(now)] ? now : new Date(now.getTime() - DAY);
  let count = 0;
  while (learned[dayName(date)] && count < 999) {
    count++;
    date = new Date(date.getTime() - DAY);
  }
  return count;
}
