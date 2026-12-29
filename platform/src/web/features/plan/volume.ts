import type { Language } from "../../../shared/languages";

/** One step of a day, as tools/milestones/daily.py writes it. */
export interface PlanStep {
  k: string;
  /** What to do, the title, a remark, a tip. */
  s: string;
  t: string;
  x?: string;
  h?: string;
  /** Minutes. */
  m: number;
  /** An extra step. */
  o?: unknown;
  /** Its place in the app or in a book. */
  go?: string[];
  u?: string;
}
type WordPair = [german: string, translation: string, picture?: string];
export interface PlanDay {
  n: number;
  /** Week, or unit for children. */
  w: number;
  kind: string;
  title: string;
  goal: string;
  img: string;
  min: number;
  tasks: PlanStep[];
  out: string[];
  words?: WordPair[];
  pics?: WordPair[];
  sents?: WordPair[];
  rule?: { t: string; ok: string[]; x: [wrong: string, right: string, why?: string] };
  say?: { t: string; q: string[]; st: string[] };
  quiz?: { q: string; o: string[]; a: string }[];
  live?: { n: number; of: number; t: string; p: string[] };
}
export interface PlanVolume {
  d: PlanDay[];
}

const volumes = new Map<string, Promise<PlanVolume>>();
export function loadVolume(volume: string, language: Language): Promise<PlanVolume> {
  // an account without a course has no volume: nothing to ask the server for
  if (!volume) return Promise.reject(new Error("no plan"));
  const address = `/learn/daily/${volume}.${language}.json`;
  const known = volumes.get(address);
  if (known) return known;
  const loading = fetch(address).then((response) => {
    if (!response.ok) throw new Error(`plan ${response.status}`);
    return response.json() as Promise<PlanVolume>;
  });
  volumes.set(address, loading);
  loading.catch(() => volumes.delete(address));
  return loading;
}

export const isKidsVolume = (volume: string) => volume.startsWith("kids");
/** The level a volume is for ("A1"); the last month and the volumes for children have none. */
export const volumeLevel = (volume: string): string | undefined => /[abc]\d/.exec(volume)?.[0].toUpperCase();
/** A course carries its length in its name ("a1-60-8"). */
function volumeDays(volume: string): number {
  const days = /^[abc]\d-(\d+)/.exec(volume)?.[1];
  if (days) return Number(days);
  return isKidsVolume(volume) ? 180 : volume.startsWith("exam") ? 60 : 30;
}

/** Which day of this volume it is by the calendar, counted from the first day of the subscription. */
export function calendarDay(volumes: string[], volume: string, start: string | null, now: number): number {
  if (!start) return 0;
  const before = volumes.slice(0, volumes.indexOf(volume)).reduce((sum, name) => sum + volumeDays(name), 0);
  return Math.floor((now - Date.parse(start)) / 86_400_000) + 1 - before;
}

/** One day of a volume, with what the student has done. */
export interface PlanState {
  volume: string;
  n: number;
  days: PlanDay[];
  /** For every day: finished. */
  finished: boolean[];
  /** The day the student is at; 0 after the last one. */
  pos: number;
  /** The steps of the day: done, and ticked by the student instead of the platform. */
  steps: { ok: boolean; byHand: boolean }[];
}
/** What is ticked stays with the lessons of the app (daily.js), which know what has been practised. */
export interface PlanKeeper {
  volumes: string[];
  /** The first day of the subscription. */
  started: string | null;
  /** Without a volume: the day the student is at. */
  load: (volume?: string, n?: number) => Promise<PlanState>;
  tick: (volume: string, n: number, step: number, done: boolean) => Promise<PlanState>;
  reopen: (volume: string, n: number) => Promise<PlanState>;
}

/** The minutes of a day, and those of its extra steps. */
export const minutesOf = ({ min, tasks }: PlanDay): [number, number] => [
  min,
  tasks.reduce((sum, { o, m }) => sum + (o ? m : 0), 0),
];
