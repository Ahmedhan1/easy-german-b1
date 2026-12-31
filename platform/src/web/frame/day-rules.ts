import type { DayPlan, DayStep } from "../features/day/day";
import type { PlanVolume } from "../features/plan/volume";
import { LEVELS } from "./contents";
import type { Progress } from "./progress-data";

/** The address of a view: its name, the level and the lesson. */
export interface Place {
  v: string;
  lv?: string | null;
  id?: string | null;
}
export const addressOf = ({ v, lv, id }: Place): string => [v, lv, id].filter((part) => part != null).join("/");

/** A step as the server sends it, with what only the frame needs. */
export interface OwnStep extends DayStep {
  /** A page of the site outside the app: its path. */
  l?: string;
  /** The lesson behind it: level, kind, number. */
  p?: [level: string, kind: string, id: string];
  /** The pages of the C1 book that belong to it. */
  bp?: string[];
  /** Its name in the progress. */
  q?: string;
  /** Passed on this page a moment ago, while it is still being saved. */
  okL?: boolean;
}
export type OwnDay = Omit<DayPlan, "day"> & { day: Omit<DayPlan["day"], "tasks"> & { tasks: OwnStep[] } };

export const requiredSteps = (day: OwnDay): OwnStep[] => day.day.tasks.filter(({ o }) => !o);
export const currentStep = (day: OwnDay): OwnStep | undefined => requiredSteps(day).find(({ ok }) => !ok);

/** The step that leads to this place. */
export function stepAt(day: OwnDay | null, place: Place): OwnStep | undefined {
  if (!day) return undefined;
  const { tasks } = day.day;
  const address = addressOf(place);
  return (
    tasks.find(({ go }) => go?.join("/") === address) ??
    (place.v === "book"
      ? tasks.find(({ go, bp }) => go?.[1] === String(place.lv) && bp?.includes(place.id || "start"))
      : undefined) ??
    (place.v === "words" && place.id && !place.id.startsWith("t:")
      ? tasks.find(({ go }) => go?.[0] === "words")
      : undefined)
  );
}

/** The step after this one: the next open one, or one that was left out before. */
export function stepAfter(day: OwnDay, step: OwnStep): OwnStep | undefined {
  const steps = requiredSteps(day);
  const at = steps.indexOf(step);
  return steps.find((other, index) => index > at && !other.ok) ?? steps.find((other) => other !== step && !other.ok);
}

/**
 * The day read again: the bar over an open lesson holds the steps it was drawn with, so the same day keeps those very
 * steps; and what was passed here stays passed while it is being saved.
 */
export function keepSteps(before: OwnDay | null, now: OwnDay): void {
  if (!before || before.v !== now.v || before.n !== now.n) return;
  now.day.tasks = now.day.tasks.map((fresh) => {
    const known = before.day.tasks.find(({ i, p }) => i === fresh.i && String(p) === String(fresh.p));
    if (!known) return fresh;
    const wasPassed = known.okL;
    Object.assign(known, fresh);
    if (wasPassed) known.ok = known.auto = true;
    return known;
  });
}

/** Lays the ticks of the last seconds, which the server may not have yet, over the day. */
export function layTicksOver(day: OwnDay, ticks: Progress["plan"]): void {
  for (const step of day.day.tasks) {
    const tick = ticks?.[`${day.v}/${step.q}`];
    if (step.man && !step.auto && tick != null) step.ok = Boolean(tick);
  }
}

/** Where a step outside the app opens: a page of the site, or a book; a chapter that is begun, at the first exercise that is still open. */
export function bookAddress(step: Pick<OwnStep, "u" | "l" | "ok" | "pr">, language: string): string {
  if (step.l) return step.l;
  if (!step.u) return "";
  const { pathname, hash } = new URL(step.u);
  const open = !step.ok && step.pr?.n ? step.pr.miss?.[0] : undefined;
  // exercises 1 and 2 stand under the video, the others in the practice part
  const part = open && /^#k\d+$/.test(hash) ? (open < 3 ? "/video" : "/practice") : "";
  return `/api/me/books?to=${encodeURIComponent(pathname + hash + part)}&lang=${language}`;
}

/** On which day of the plan a lesson and a chapter of a book come. */
export interface LessonDays {
  lessons: Map<string, number>;
  chapters: Record<string, number>;
}
interface VolumeStep {
  k: string;
  go?: string[];
  u?: string;
  p?: [string, string, string];
  bp?: string[];
  xc?: [book: number, chapter: number][];
}
export function lessonDays(volume: PlanVolume): LessonDays {
  const lessons = new Map<string, number>();
  const chapters: Record<string, number> = {};
  const remember = (address: string, day: number) => {
    if (!lessons.has(address)) lessons.set(address, day);
  };
  for (const { n, tasks } of volume.d)
    for (const step of tasks as VolumeStep[]) {
      // an extra beside the course is offered on this day, but open on every day
      if (step.k === "mis") continue;
      if (!step.bp && step.go && step.go.length > 2) remember(step.go.join("/"), n);
      if (step.p) remember([step.p[1], step.p[0], step.p[2]].join("/"), n);
      const [, book, chapter] = /band(\d+)\/#k(\d+)/.exec(step.u ?? "") ?? [];
      for (const [b, k] of [...(book ? [[book, chapter]] : []), ...(step.xc ?? [])]) chapters[`${b}/${k}`] ??= n;
    }
  return { lessons, chapters };
}

/** A volume of a course, as opposed to the last month and the plans for children. */
export const isCourseVolume = (volume: string) => /^[abc]\d-\d/.test(volume);
const LESSONS = new Set(["gram", "read", "hear", "fun", "dict", "speak", "write", "voc", "test"]);
const ofLevel = (level: string) => LEVELS.indexOf(level.slice(0, 2));

/** Why the plan keeps a lesson closed: it belongs to a later day or to a later level. */
export type DayLock = { day: number; reach: number } | { level: string };
/**
 * Lessons of later days stay closed in the lists, so that nobody has to choose between a hundred of them. Finished ones
 * and those of today are open; the next day opens when a day is finished.
 */
export function dayLock(
  go: (string | null)[],
  day: OwnDay | null,
  days: LessonDays | null,
  progress: Progress,
): DayLock | null {
  const [view, level, id] = go;
  if (!day?.pos || !isCourseVolume(day.v) || !view || !level || id == null || !LESSONS.has(view)) return null;
  const results = progress[view as "read"] as Record<string, unknown> | undefined;
  if (results?.[id] != null) return null;
  if (ofLevel(level) > ofLevel(day.lv)) return { level: level.slice(0, 2) };
  const reach = day.reach || day.pos;
  const own = days?.lessons.get(go.join("/")) ?? 0;
  return own > reach ? { day: own, reach } : null;
}
