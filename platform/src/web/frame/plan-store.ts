import type { Language } from "../../shared/languages";
import { loadVolume, type PlanKeeper, type PlanState, type PlanVolume, volumeLevel } from "../features/plan/volume";
import type { CourseStore } from "./course-store";
import { type CourseMarks, isCourse, planTicks, type ServerDay, stepName, stepsOf } from "./plan-rules";
import type { ProgressStore } from "./progress";
import { part } from "./progress-data";

export interface PlanOptions {
  language: Language;
  volumes: string[];
  /** The first day of the subscription. */
  started: string | null;
  level: string;
  progress: ProgressStore;
  /** The course of a level this account may open. */
  courseOf: (level: string) => ReturnType<CourseStore["load"]>;
  /** The day as the server sees it; without a subscription there is none. */
  askServer: ((address: string) => Promise<ServerDay | null>) | null;
}

/** The daily plan of the package: a page for every day. */
export function createPlanKeeper(options: PlanOptions): PlanKeeper {
  const { language, volumes, started, level, progress, courseOf, askServer } = options;
  const marks: CourseMarks = { passed: new Map(), extra: new Set() };
  let server: ServerDay | null = null;

  const ask = async (volume?: string, n = 0): Promise<ServerDay | null> => {
    const address = `/api/me/day?l=${language}${volume ? `&v=${volume}&n=${n}` : ""}`;
    const day = (await askServer?.(address).catch(() => null)) ?? null;
    server = day?.day && (!volume || day.v === volume) ? day : null;
    return server;
  };
  /** Without the server: what the course knows about the lessons of this volume. */
  const learn = async (volume: PlanVolume) => {
    await progress.ready;
    const levels = new Set(volume.d.flatMap((day) => stepsOf(day).flatMap(({ p }) => (p ? [p[0]] : []))));
    for (const name of levels)
      for (const { items } of (await courseOf(name))?.weeks ?? [])
        for (const { k, id, st, opt } of items) {
          marks.passed.set(`${name}/${k}/${id}`, st === "pass" || st === "wait");
          if (opt) marks.extra.add(`${name}/${k}/${id}`);
        }
  };
  const ticksOf = (name: string, volume: PlanVolume) => planTicks(name, volume, progress.data, marks, server);

  const stateOf = (name: string, volume: PlanVolume, n: number): PlanState => {
    const ticks = ticksOf(name, volume);
    const day = volume.d[n - 1];
    return {
      volume: name,
      n,
      days: volume.d,
      finished: volume.d.map(ticks.isFinished),
      pos: ticks.position(),
      steps: day
        ? day.tasks.map((_, index) => ({ ok: ticks.isTicked(day, index), byHand: ticks.byHand(day, index) }))
        : [],
    };
  };
  /** The day the student is at, from the volume of their level on. */
  const current = async (): Promise<PlanState> => {
    const said = await ask();
    if (said) return stateOf(said.v, await loadVolume(said.v, language), said.n);
    const own = level.slice(0, 2).toUpperCase();
    const first = Math.max(
      0,
      volumes.findIndex((name) => volumeLevel(name) === own),
    );
    for (const name of volumes.slice(first)) {
      const volume = await loadVolume(name, language);
      await learn(volume);
      const n = ticksOf(name, volume).position();
      if (n) return stateOf(name, volume, n);
    }
    const last = volumes.at(-1) ?? "";
    const volume = await loadVolume(last, language);
    return stateOf(last, volume, volume.d.length);
  };
  const load: PlanKeeper["load"] = async (name, n) => {
    if (!name || !volumes.includes(name)) return current();
    const volume = await loadVolume(name, language);
    if (!(await ask(name, n))) await learn(volume);
    const at = n || ticksOf(name, volume).position() || 1;
    return stateOf(name, volume, Math.max(1, Math.min(volume.d.length, at)));
  };
  const saved = async (name: string, n: number) => {
    if (server) await progress.flush();
    return load(name, n);
  };

  return {
    volumes,
    started,
    load,
    tick: async (name, n, step, done) => {
      const volume = await loadVolume(name, language);
      const day = volume.d[n - 1];
      if (!day) return stateOf(name, volume, n);
      const plan = part(progress.data, "plan");
      const { byHand } = ticksOf(name, volume);
      const closed = `${name}/${n}`;
      if (!done && !isCourse(name) && plan[closed]) {
        // a day that was closed as a whole: its other steps stay done
        for (const index of day.tasks.keys())
          if (index !== step && byHand(day, index)) plan[stepName(name, day, index)] = 1;
        plan[closed] = 0;
      }
      plan[stepName(name, day, step)] = done ? 1 : 0;
      progress.save();
      const { isTicked } = ticksOf(name, volume);
      if (!done || !day.tasks.every(({ o }, index) => o || isTicked(day, index))) return stateOf(name, volume, n);
      progress.countForToday();
      return saved(name, n);
    },
    reopen: async (name, n) => {
      const volume = await loadVolume(name, language);
      const day = volume.d[n - 1];
      const plan = part(progress.data, "plan");
      const { byHand } = ticksOf(name, volume);
      for (const index of day?.tasks.keys() ?? []) if (day && byHand(day, index)) plan[stepName(name, day, index)] = 0;
      if (!isCourse(name)) plan[`${name}/${n}`] = 0;
      progress.save();
      return saved(name, n);
    },
  };
}
