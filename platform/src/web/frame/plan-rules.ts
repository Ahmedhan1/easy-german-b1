import type { PlanDay, PlanStep, PlanVolume } from "../features/plan/volume";
import { isCourseVolume } from "./day-rules";
import type { Progress } from "./progress-data";

/** A step of the plan with the lesson behind it: level, kind, number. */
export interface OwnPlanStep extends PlanStep {
  p?: [level: string, kind: string, id: string];
}
export const stepsOf = (day: PlanDay) => day.tasks as OwnPlanStep[];

/** One day as the server sees it (/api/me/day), and which days are finished. */
export interface ServerDay {
  v: string;
  n: number;
  pos: number;
  map: ({ d?: unknown } | undefined)[];
  day: { tasks: { ok?: boolean; auto?: boolean; man?: boolean }[] };
}

/** What the course knows about its lessons: passed or not, and which are extra. */
export interface CourseMarks {
  passed: Map<string, boolean>;
  extra: Set<string>;
}

/** The exam month belongs to a course as well. */
export const isCourse = (volume: string) => isCourseVolume(volume) || volume.startsWith("exam-");

/** The name of a step that is ticked by hand: its kind inside its day, the same as on the server. */
export function stepName(volume: string, day: PlanDay, step: number): string {
  const kind = day.tasks[step]?.k;
  const before = day.tasks.slice(0, step).filter(({ k }) => k === kind).length;
  return `${volume}/${day.n}.${kind}${before ? before + 1 : ""}`;
}

/** Which steps and days of a volume are done. The server knows best; without it: the course, this browser, the ticks. */
export function planTicks(
  volume: string,
  { d: days }: PlanVolume,
  progress: Progress,
  marks: CourseMarks,
  server: ServerDay | null,
) {
  const known = server?.v === volume ? server : null;
  const course = isCourse(volume);
  const ticks = progress.plan ?? {};
  const practised = ({ p }: OwnPlanStep): boolean => {
    if (!p) return false;
    const [, kind, id] = p;
    const name = p.join("/");
    const passed = marks.passed.get(name);
    if (passed) return true;
    if (passed === false && !marks.extra.has(name)) return false;
    return (progress[kind as "read"] as Record<string, unknown> | undefined)?.[id] != null;
  };
  const onServer = (day: PlanDay, step: number) => (known?.n === day.n ? known.day.tasks[step] : undefined);

  /** No exercise of the platform behind it: the student says when it is done. */
  const byHand = (day: PlanDay, index: number): boolean => {
    const said = onServer(day, index);
    if (said) return Boolean(said.man);
    const step = stepsOf(day)[index];
    if (!step || step.p) return false;
    return !course || !["kb", "book", "sess"].includes(step.k);
  };
  const isTicked = (day: PlanDay, index: number): boolean => {
    const tick = ticks[stepName(volume, day, index)];
    const said = onServer(day, index);
    if (said) return Boolean(said.auto || (said.man && tick != null ? tick : said.ok));
    const step = stepsOf(day)[index];
    if (step && practised(step)) return true;
    if (!byHand(day, index)) return false;
    if (tick != null) return Boolean(tick);
    // days that were closed as a whole, before the steps were kept one by one
    return !course && Boolean(ticks[`${volume}/${day.n}`] || ticks[`${volume}/${day.n}_${index}`]);
  };
  const isFinished = (day: PlanDay): boolean => {
    if (known) return Boolean(known.map[day.n - 1]?.d);
    const closed = ticks[`${volume}/${day.n}`];
    if (!course && closed != null) return Boolean(closed);
    const lessons = stepsOf(day).filter(({ p, o }) => p && !o && !marks.extra.has(p.join("/")));
    return lessons.length > 0 && lessons.every(practised);
  };
  /** The first day with an open lesson; days without a lesson count once a later day is finished. 0: after the last one. */
  const position = (): number => {
    if (known) return known.pos;
    const last = days.findLast(isFinished)?.n ?? 0;
    const at = days.find((day) => !isFinished(day) && (day.n > last || stepsOf(day).some(({ p, o }) => p && !o)));
    return at?.n ?? 0;
  };
  return { byHand, isTicked, isFinished, position };
}
