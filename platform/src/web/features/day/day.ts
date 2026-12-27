/** How far a step in a book is: pages and their questions, or exercises of a chapter. */
export interface BookProgress {
  pg?: [done: number, all: number];
  /** The result of the page questions; `null` as long as they are open. */
  q?: number | null;
  n?: number;
  of?: number;
  miss?: number[];
  /** Percent of right answers. */
  pc?: number;
}
interface Step {
  /** The kind: words, grammar, a chapter of the book … */
  k: string;
  t: string;
  /** Its place in the app or in a book. */
  go?: string[] | null;
  u?: string | null;
  pr?: BookProgress | null;
}
export interface DayStep extends Step {
  i: number;
  /** What to do, a remark and a tip. */
  s: string;
  x?: string;
  h?: string;
  /** Minutes. */
  m: number;
  /** An extra step. */
  o?: unknown;
  ok?: boolean;
  /** Seen by the platform itself, not ticked by the student. */
  auto?: boolean;
  /** No exercise behind it: the student says when it is done. */
  man?: boolean;
  /** Who counted it as done; "1" is the trainer without a name. */
  giv?: string;
  /** Chapters that open with it. */
  xc?: unknown[];
}
export interface LeftOver extends Step {
  /** Its day, and its level when that is an earlier one. */
  n: number;
  lv?: string;
}
export interface TrainerTask {
  id: number;
  title: string;
  note?: string | null;
  by?: string | null;
  due?: string | null;
  go?: string | null;
  done?: string | null;
}
export interface DayPlan {
  ok: true;
  day: { title: string; goal: string; img: string; min: number; tasks: DayStep[] };
  /** Volume, level, the day shown, the number of days. */
  v: string;
  lv: string;
  n: number;
  N: number;
  /** The day the student is at; 0 after the last one. */
  pos: number;
  /** The last day with own work, the last day that is open, the number of finished days. */
  far: number;
  reach: number;
  done: number;
  /** The day of the calendar and the day reached, counted over all volumes. */
  due: number;
  all: number;
  open?: LeftOver[];
  openN?: number;
  tasks: TrainerTask[];
  hw: { redo: { id: number; t: string; to?: string; hire?: unknown }[] };
}
type DayAnswer = DayPlan | { ok: true; day: null } | { ok: false };

/** The part of the day that is still kept by the app, because the bar above every lesson uses it too (today.js). */
export interface DayKeeper {
  load: () => Promise<DayAnswer>;
  tick: (step: number, done: boolean) => Promise<void>;
  open: (step: DayStep) => void;
  openLeftOver: (step: LeftOver) => void;
  /** The student comes back from a lesson: once. */
  cameBack: () => boolean;
  /** The start page without a plan of the day. */
  overview: () => Promise<void>;
}

/** The volume and the day on the screen, with the date it was opened. */
export interface SeenDay {
  d: string;
  v: string;
  n: number;
}
/** The day that was finished today, to say so before the next one starts. */
export function finishedToday(seen: SeenDay | null, plan: DayPlan, today: string): SeenDay | undefined {
  if (!seen?.v || seen.d !== today) return undefined;
  return seen.v !== plan.v || seen.n < plan.n ? seen : undefined;
}

export function sortSteps({ day: { tasks } }: DayPlan) {
  const steps = tasks.filter(({ o }) => !o);
  const optional = tasks.filter(({ o }) => o);
  return {
    steps,
    optional,
    current: steps.find(({ ok }) => !ok),
    done: steps.filter(({ ok }) => ok).length,
    optionalMinutes: optional.reduce((sum, { m }) => sum + m, 0),
  };
}

/** Days behind (above 0) or ahead (below 0) of the calendar. Today itself is no delay. */
export function daysBehind({ due, all }: DayPlan): number {
  const difference = due - all;
  return difference > 0 ? difference - 1 : difference;
}
