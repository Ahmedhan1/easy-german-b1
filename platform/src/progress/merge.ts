import type { CourseIndex } from "../course/lessons";
import type { Level } from "../shared/levels";
import { today } from "../shared/values";

/**
 * The progress of the app (learn_progress.data). Every device keeps a copy and sends it back whole, so a saved copy is
 * joined with what other devices, an old tab or a book saved in the meantime.
 */
export type Progress = Record<string, unknown>;

type Fields = Record<string, unknown>;
const DAY_MS = 86_400_000;
const isObject = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);
export const fieldsOf = (value: unknown): Fields =>
  typeof value === "object" && value !== null ? (value as Fields) : {};

/** The parts of the progress that a page may save. */
const PARTS = [
  ...["read", "test", "write", "fun", "words", "days", "srs", "dict", "speak", "hear", "beruf", "goal", "gram", "voc"],
  ...["mock", "hire", "kids", "bm", "book", "plan", "rw"],
];
export const savedParts = (sent: Progress): Progress =>
  Object.fromEntries(
    PARTS.filter((part) => sent[part] !== null && sent[part] !== undefined).map((part) => [part, sent[part]]),
  );

/** The higher number, the newer value of everything else, field by field. */
function best(before: unknown, sent: unknown): unknown {
  if (typeof before === "number" && typeof sent === "number") return Math.max(before, sent);
  if (!isObject(before) || !isObject(sent)) return sent ?? before;
  const added = Object.entries(sent).map(([key, value]) => [key, key in before ? best(before[key], value) : value]);
  return { ...before, ...Object.fromEntries(added) };
}

/** The words read and heard in each week (2026-12-28/read/a2-konzert): weeks of long ago are not kept. */
const WEEKS = "rw";
const WEEKS_KEPT = 9;
const withoutOldWeeks = (weeks: unknown) => {
  const oldest = new Date(Date.now() - WEEKS_KEPT * 7 * DAY_MS).toISOString().slice(0, 10);
  return Object.fromEntries(Object.entries(fieldsOf(weeks)).filter(([name]) => name >= oldest));
};

/** Parts where 0 has a meaning: taken off the list, unticked by the student. */
const NEWEST_COUNTS = new Set(["words", "bm", "fun", "plan"]);
/** Word cards: the one that was looked at last counts. */
const CARDS = "srs";
const seenAt = (card: Fields) => Number(card.t) || 0;

function newerCards(before: Fields, sent: Fields): Fields {
  const cards = { ...before };
  for (const [word, card] of Object.entries(sent)) {
    const old = before[word];
    if (!isObject(old) || !isObject(card) || seenAt(card) >= seenAt(old)) cards[word] = card;
  }
  return cards;
}

export function mergeProgress(before: Progress, sent: Progress): Progress {
  const joined = Object.entries(sent).map(([part, value]) => {
    const old = before[part];
    if (part === WEEKS) return [part, withoutOldWeeks(best(old, value))];
    if (!isObject(old) || !isObject(value)) return [part, value];
    if (NEWEST_COUNTS.has(part)) return [part, { ...old, ...value }];
    return [part, part === CARDS ? newerCards(old, value) : best(old, value)];
  });
  return { ...before, ...Object.fromEntries(joined) };
}

const PARTS_OF_LEVEL = ["gram", "voc", "read", "dict", "hear", "speak", "write", "fun", "test", "mock"];
const PARTS_OF_COURSE = [...PARTS_OF_LEVEL, "kids", "book", "plan"];

/** Whether an entry of the progress belongs to a level; usually the children's course goes with the A levels. */
function belongsTo(index: CourseIndex, level: string, withKids = level.startsWith("A")) {
  const inName = new RegExp(`(^|[-./])${level}([-./#]|$)`, "i");
  const videos = new Set((index.fun?.items ?? []).filter((video) => video.lv === level).map((video) => video.id));
  return (part: string, id: string) => {
    if (part === "kids") return withKids;
    if (part === "book") return level === "C1";
    if (part === "plan") return inName.test(id) || (withKids && id.startsWith("kids"));
    return PARTS_OF_LEVEL.includes(part) && (inName.test(id) || (part === "fun" && videos.has(id)));
  };
}

/** When the team let a student start a level again: level → a mark that every device takes over. */
export type Restarts = Partial<Record<Level, unknown>>;
export const restartsOf = (progress: Progress): Restarts | null => (progress.rst ? fieldsOf(progress.rst) : null);

/** A page opened before a new start does not bring the old marks of that level back. */
export function withoutOldMarks(sent: Progress, restarts: Restarts, known: unknown, index: CourseIndex): Progress {
  const mine = fieldsOf(known);
  const stale = Object.entries(restarts).filter(([level, mark]) => mine[level] !== mark);
  const isOld = stale.map(([level]) => belongsTo(index, level));
  if (!isOld.length) return sent;
  const cleaned = Object.entries(sent).map(([part, value]) => {
    if (!PARTS_OF_COURSE.includes(part) || !isObject(value)) return [part, value];
    return [part, Object.fromEntries(Object.entries(value).filter(([id]) => !isOld.some((test) => test(part, id))))];
  });
  return Object.fromEntries(cleaned);
}

/** Splits the progress for a new start of a level: what stays, and the marks and ticks of that level. */
export function takeLevel(progress: Progress, index: CourseIndex, level: Level, withKids: boolean) {
  const isOfLevel = belongsTo(index, level, withKids);
  const kept = { ...progress };
  const taken: Progress = {};
  for (const part of PARTS_OF_COURSE) {
    const { old = [], rest = [] } = Object.groupBy(Object.entries(fieldsOf(progress[part])), ([id]) =>
      isOfLevel(part, id) ? "old" : "rest",
    );
    if (!old.length) continue;
    taken[part] = Object.fromEntries(old);
    kept[part] = Object.fromEntries(rest);
  }
  return { kept, taken };
}

const RECORDED = [...PARTS_OF_LEVEL, "beruf", "hire", "kids", "book"];
const MAX_CHANGES = 25;
/** [part, lesson, score or null] */
type Change = [string, string, number | null];

/** What is new since the last save, for the list of activities the team sees. */
export function changesIn(before: Progress, after: Progress): Change[] {
  const changes: Change[] = [];
  for (const part of RECORDED) {
    const old = fieldsOf(before[part]);
    for (const [id, value] of Object.entries(fieldsOf(after[part]))) {
      if (changes.length >= MAX_CHANGES) return changes;
      if (JSON.stringify(value) === JSON.stringify(old[id])) continue;
      const score = typeof value === "number" && value > 1 ? Math.min(100, Math.round(value)) : null;
      changes.push([part, id.slice(0, 60), score]);
    }
  }
  return changes;
}

const LONGEST_RUN = 401;
const dayBefore = (day: string) => new Date(Date.parse(day) - DAY_MS).toISOString().slice(0, 10);

/** Days of study in a row up to today or yesterday. */
export function streakOf(isStudied: (day: string) => boolean): number {
  let day = isStudied(today()) ? today() : dayBefore(today());
  let length = 0;
  for (; isStudied(day) && length < LONGEST_RUN; day = dayBefore(day)) length++;
  return length;
}

const countOf = (value: unknown) => Object.keys(fieldsOf(value)).length;
const countSet = (value: unknown) => Object.values(fieldsOf(value)).filter(Boolean).length;
const isDone = (value: unknown) => Boolean(fieldsOf(value).done);

/** The units of Train to Hire whose exercises are done. */
export const finishedUnits = (progress: Progress) =>
  Object.entries(fieldsOf(progress.hire)).flatMap(([unit, result]) =>
    /^(b1|b2|c1)-\d\d$/.test(unit) && isDone(result) ? [unit] : [],
  );

/** The numbers the team sees in its lists, saved next to the progress. */
export function summaryOf(progress: Progress) {
  const marks = Object.values(fieldsOf(progress.test)).filter((mark) => typeof mark === "number");
  const days = fieldsOf(progress.days);
  return {
    read: countOf(progress.read),
    tests: marks.length,
    avg: marks.length ? Math.round(marks.reduce((sum, mark) => sum + mark, 0) / marks.length) : null,
    write: countOf(progress.write),
    fun: countSet(progress.fun),
    words: countSet(progress.words),
    dict: countOf(progress.dict),
    speak: countOf(progress.speak),
    hear: countOf(progress.hear),
    beruf: countOf(progress.beruf),
    gram: countOf(progress.gram),
    voc: countOf(progress.voc),
    hire: finishedUnits(progress).length,
    kids: Object.values(fieldsOf(progress.kids)).filter(isDone).length,
    streak: streakOf((day) => Boolean(days[day])),
    last: Object.keys(days).sort().at(-1) ?? null,
  };
}
