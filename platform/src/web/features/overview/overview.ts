import type { Homework, HomeworkAnswer } from "../homework/plan";
import { isDone } from "../homework/plan";

export interface Enrollment {
  package: string;
  levels?: string[];
  end?: string | null;
  sessions_used?: number | null;
  sessions_total?: number | null;
}

/** What the server opens for this account (`ent` of /api/me). */
export interface Access {
  /** A subscription, as opposed to the free trial. */
  paid?: unknown;
  /** Everything is open: trainers and preview accounts. */
  all?: unknown;
  /** The free trial is running, or has been used. */
  trial?: unknown;
  used?: unknown;
  pkg?: string | null;
  levels?: string[];
  /** The end: a date for a subscription, milliseconds for the trial. */
  until?: string | number | null;
  /** The subscription has ended and stays open until this day. */
  grace?: string | null;
  /** The day a subscription ended, and its levels. */
  expired?: string | null;
  was?: string[];
  /** Open sections, and those that open with a later level. */
  sec?: string[];
  secAt?: Record<string, string>;
}

/** The sales name of a package promises its last level; a student who has fewer levels reads the last one they have. */
export function ownPackageName(name: string, access: Access): string {
  const last = (access.levels ?? [])
    .filter((level) => /^[ABC]\d$/.test(level))
    .sort()
    .pop();
  if (!last || access.all) return name;
  return name.replace(/(→ )([ABC]\d)/, (range, arrow, level) => (level > last ? arrow + last : range));
}

export type TrialState = { kind: "offer" } | { kind: "ended" } | { kind: "running"; days?: number; hours: number };

export function trialState(access: Access, lastTrial: number | null, now: number): TrialState {
  const end = access.trial ? new Date(access.until ?? now).getTime() : lastTrial;
  if (access.used || (end && end <= now)) return { kind: "ended" };
  if (!access.trial || !end) return { kind: "offer" };
  const hours = Math.max(1, Math.round((end - now) / 3_600_000));
  return { kind: "running", hours, ...(hours >= 48 && { days: Math.round(hours / 24) }) };
}

const DAY = 86_400_000;

/** Three weeks to eight months after the level exam here, a student may have taken the official one. */
export const mayHaveOfficialResult = (issued: string, now: number) => {
  const age = now - Date.parse(issued);
  return age > 21 * DAY && age < 240 * DAY;
};

export interface Week {
  number: number;
  weeks: number;
  items: Homework[];
  late: number;
  /** What to do first: a correction, then late homework, then the open homework of the week. */
  next: Homework | undefined;
}

export function thisWeek({ items, week }: Pick<HomeworkAnswer, "items" | "week">): Week {
  const weekOf = (item: Homework) => item.week || 1;
  const weeks = Math.max(1, ...items.map(weekOf));
  const number = Math.min(week || 1, weeks);
  const own = items.filter((item) => weekOf(item) === number);
  const late = items.filter((item) => item.required && item.status === "late");
  const next = items.find(({ status }) => status === "redo") ?? late[0] ?? own.find((item) => !isDone(item));
  return { number, weeks, items: own, late: late.length, next };
}
