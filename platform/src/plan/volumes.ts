import { contentFile } from "../shared/content";
import type { Language } from "../shared/languages";
import { isLevel, LEVELS, type Level } from "../shared/levels";
import { parseJson } from "../shared/values";

/** One step of a day, as tools/milestones/daily.py writes it. The fields only the app shows are passed on. */
export interface PlanStep {
  k: string;
  t: string;
  s?: string;
  /** The lesson of the course: level, kind, id. */
  p?: [level: string, kind: string, id: string];
  /** Minutes. */
  m?: number;
  /** An extra step. */
  o?: number;
  /** Pages of a course book; with a fourth number their questions belong to it. */
  kb?: [band: number, from: number, to: number, hasQuestions?: number];
  /** The parts of a chapter of the C1 book. */
  bp?: string[];
  /** More chapters of our own books that belong to it: book and chapter. */
  xc?: [band: number, chapter: number][];
  go?: string[];
  u?: string;
}
export interface PlanDay {
  n: number;
  /** The week. */
  w: number;
  kind: string;
  title: string;
  goal: string;
  min: number;
  tasks: PlanStep[];
  /** The live session of the day, with its topic. */
  live?: { n: number; t?: string };
  /** What is practised aloud, with example questions. */
  say?: { t?: string; q?: string[] };
}
export interface PlanVolume {
  d: PlanDay[];
}

export const loadVolume = (assets: Fetcher, volume: string, language: Language) =>
  contentFile<PlanVolume>(assets, `/learn/daily/${volume}.${language}.json`);

/** The volumes there are; a package only gets those that exist. */
const EXISTING = new Set([
  ...["a1-60-0", "a1-60-8", "a1-90-12", "a1-90-10p"],
  ...["a2", "b1", "b2", "c1"].flatMap((level) =>
    ["90-0", "90-12", "75-10", "90-10p"].map((name) => `${level}-${name}`),
  ),
  ...["exam-b1", "exam-b2"],
  ...["club-a1", "club-a2", "club-b1", "club-b2", "club-c1"],
]);

/** Whether there is such a volume, whoever it belongs to. */
export const isVolume = (name: unknown): name is string =>
  typeof name === "string" && (EXISTING.has(name) || ["career", "kids", "kids-pro"].includes(name));

export interface PlanOwner {
  package: string | null;
  levels: string | readonly string[] | null;
  sessionsTotal: number | null;
}
/** More levels than this make a package a complete one, fewer than this a single course. */
const MANY_LEVELS = 4;
const SESSIONS_OF_COMPLETE = 24;
const SESSIONS_OF_PRO = 8;

/** The volumes of the daily plan that belong to a package, in the order of the levels. */
export function volumesOf({ package: name, levels, sessionsTotal }: PlanOwner): string[] {
  const id = (name ?? "").toLowerCase();
  const saved = typeof levels === "string" ? parseJson<string[]>(levels) : levels;
  const own = LEVELS.filter((level) => saved?.includes(level));
  const sessions = sessionsTotal ?? 0;
  const forLevels = (volume: (level: string) => string) =>
    own.map((level) => volume(level.toLowerCase())).filter((one) => EXISTING.has(one));
  const course = (first: string, others: string) => forLevels((level) => level + (level === "a1" ? first : others));

  if (id.includes("kids")) return [id.includes("pro") || sessions > 0 ? "kids-pro" : "kids"];
  if (id.startsWith("exam")) return forLevels((level) => `exam-${level}`);
  if (id.startsWith("club")) return forLevels((level) => `club-${level}`).slice(0, 1);
  if (id.startsWith("private")) return forLevels((level) => `${level}-90-10p`);
  if (id.startsWith("ziel")) return [...course("-60-8", "-90-12"), "career"];
  const isComplete = own.length >= MANY_LEVELS && sessions >= SESSIONS_OF_COMPLETE;
  if (id.startsWith("komplett") || isComplete) return course("-60-8", "-75-10");
  const isPro = own.length < MANY_LEVELS && sessions >= SESSIONS_OF_PRO;
  if (id.startsWith("pro") || isPro) return forLevels((level) => `${level}-90-12`);
  return course("-60-0", "-90-0");
}

/** The level a volume is for; the last month and the volumes for children have none. */
export function volumeLevel(volume: string): Level | "" {
  const level = /[abc]\d/.exec(volume)?.[0].toUpperCase();
  return isLevel(level) ? level : "";
}

const KIDS_DAYS = 180;
const EXAM_DAYS = 60;
const OTHER_DAYS = 30;
/** How many days a volume has, known from its name. */
export function volumeLength(volume: string): number {
  const days = /^[abc]\d-(\d+)/.exec(volume)?.[1];
  if (days) return Number(days);
  if (volume.startsWith("kids")) return KIDS_DAYS;
  return volume.startsWith("exam") ? EXAM_DAYS : OTHER_DAYS;
}
/** How many live sessions belong to it. */
export const volumeSessions = (volume: string) => Number(/^[abc]\d-\d+-(\d+)/.exec(volume)?.[1] ?? 0);

/**
 * The name under which a step ticked by hand is stored: its kind inside its day ("7.words"), never its place in the list,
 * so a plan that is built anew keeps the ticks.
 */
export function stepKey(day: PlanDay, index: number): string {
  const kind = day.tasks[index]?.k ?? "";
  const before = day.tasks.slice(0, index).filter((step) => step.k === kind).length;
  return `${day.n}.${kind}${before ? before + 1 : ""}`;
}
