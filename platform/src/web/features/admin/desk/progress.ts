import type { BookProgress } from "../../day/day";
import { addressOf, bookProgressText, type PlanDay, type Target } from "./student";

/** An answer that was wrong; `fixed` when it was right in a later try. */
type WrongAnswer = [question: string, written: string, right: string, fixed: 0 | 1];
interface Exercise {
  id: string;
  /** The number printed in the book; 0 for a grammar question. */
  no: number;
  got: number;
  max: number;
  /** Tries, and the points of the first one when they were others. */
  n: number;
  first: number | null;
  er: WrongAnswer[];
}
export interface ProgressTask extends Target {
  /** The key of the step in its day. */
  q: string;
  k: string;
  s: string;
  t: string;
  x?: string;
  ok: boolean;
  /** Extra; ticked by the student; needed for the day. */
  o: boolean;
  man: boolean;
  must: boolean;
  /** Who counted it as done. */
  giv: string;
  tries?: number;
  first?: number;
  best?: number | null;
  at?: string | null;
  /** The hand-in and its state. */
  hw?: number;
  st?: string;
  er?: WrongAnswer[];
  /** Done before single answers were kept. */
  noer?: 1;
  of?: number;
  n?: number;
  miss?: number[];
  exs?: Exercise[];
  txt?: string[];
  pg?: [done: number, all: number];
  qz?: number | null;
}
export interface Progress {
  ok: boolean;
  days: { n: number; title: string; fin: boolean; tasks: ProgressTask[] }[];
  v: string;
  N: number;
  pos: number;
  far: number;
  reach: number;
  /** The last day the team opened; 0 without such a decision. */
  open: number;
  due: number;
  all: number;
  sofar?: [done: number, all: number];
  vols: PlanDay["vols"];
}

export interface Mistake {
  /** The number of the exercise in the book. */
  exercise: number;
  question: string;
  written: string;
  right: string;
  fixed: boolean;
}
export function mistakesOf({ er = [], exs = [] }: ProgressTask): Mistake[] {
  const named =
    (exercise: number) =>
    (answer: WrongAnswer): Mistake => {
      const [question, written, right, fixed] = answer;
      return { exercise, question, written, right, fixed: Boolean(fixed) };
    };
  return [...er.map(named(0)), ...exs.flatMap((one) => one.er.map(named(one.no)))];
}
export const openMistakes = (task: ProgressTask) => mistakesOf(task).filter(({ fixed }) => !fixed).length;

export const FILTERS = [
  ["all", "كل الأيام"],
  ["miss", "ناقص عليه"],
  ["err", "فيها أخطاء"],
  ["again", "عادها أكتر من مرة"],
] as const;
export type Filter = (typeof FILTERS)[number][0];

/** Up to here a step that is not done is missing. */
const lastDue = ({ pos, N, far }: Progress) => Math.max(pos || N, far);
export function isShown(filter: Filter, progress: Progress, day: number, task: ProgressTask): boolean {
  if (filter === "miss") return !task.ok && task.must && day <= lastDue(progress);
  if (filter === "err") return mistakesOf(task).length > 0;
  if (filter === "again") return (task.tries ?? 0) > 1 || (task.exs ?? []).some(({ n }) => n > 1);
  return true;
}
export const countShown = (filter: Filter, progress: Progress) =>
  progress.days.reduce(
    (sum, { n, tasks }) => sum + tasks.filter((task) => isShown(filter, progress, n, task)).length,
    0,
  );

/** The needed steps so far, done and all; the server counts them, an older answer is counted here. */
export function stepsSoFar(progress: Progress): [done: number, all: number] {
  if (progress.sofar) return progress.sofar;
  const needed = progress.days
    .filter(({ n }) => n <= lastDue(progress))
    .flatMap(({ tasks }) => tasks.filter(({ must }) => must));
  return [needed.filter(({ ok }) => ok).length, needed.length];
}

/** How far a step in a book is; empty for every other step. */
export function inBook({ pg, qz, n, of, best, miss }: ProgressTask): string {
  const progress: BookProgress | undefined = pg
    ? { pg, ...(qz !== undefined && { q: qz }) }
    : of
      ? { of, pc: best ?? 0, ...(n !== undefined && { n }), ...(miss && { miss }) }
      : undefined;
  return progress ? bookProgressText(progress) : "";
}

/** One exercise of a chapter in the student's book; nothing when it has no page of its own. */
export function exerciseAddress(task: ProgressTask, id: string): string | undefined {
  const chapter = /^(\/band\d+\/#k\d+)/.exec(addressOf(task))?.[1];
  if (!chapter || !/^[ew]\d+$/.test(id)) return;
  return `${chapter}/${id.startsWith("w") ? "video" : "practice"}/${id}`;
}
