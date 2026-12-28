import type { Language } from "../shared/languages";
import { clamp, timestamp } from "../shared/values";
import type { Evidence } from "./evidence";
import { bookProgressOf, Steps } from "./steps";
import {
  loadVolume,
  type PlanDay,
  type PlanOwner,
  type PlanStep,
  type PlanVolume,
  stepKey,
  volumeLength,
  volumeLevel,
  volumeSessions,
  volumesOf,
} from "./volumes";

const OPEN_STEPS_SHOWN = 60;

/** A step that was left out on the way, with its day. */
interface OpenStep {
  n: number;
  k: string;
  t: string;
  [more: string]: unknown;
}

interface Situation {
  evidence: Evidence;
  sessionsBefore: number;
  wantedDay?: number;
  /** Which steps of every day are done as well: "1011". */
  withSteps?: boolean;
}

/**
 * One student in one volume: the day they are at, or `wantedDay`.
 *
 * A day is done when every required step of it is really done: lessons passed, the chapter of the book solved, the pages
 * worked through. Nobody is locked out: `reach` is the last open day, always the next one with lessons beyond the
 * student's own work; what was left out stays listed (`open`).
 */
function positionIn(
  name: string,
  volume: PlanVolume,
  { evidence, sessionsBefore, wantedDay = 0, withSteps = false }: Situation,
) {
  const days = volume.d;
  const length = days.length;
  const steps = new Steps(name, volume, evidence, sessionsBefore);
  const { isBook, isOwnLesson, isRequiredLesson, isRepetition, isSession } = steps;
  const course = steps.isCourse;
  const results = days.map((day) => day.tasks.map((step, index) => steps.isDone(day, index, step)));
  const isOk = (dayIndex: number, index: number) => results[dayIndex]?.[index] === true;
  const some = (dayIndex: number, test: (step: PlanStep, isDone: boolean) => boolean) =>
    days[dayIndex]?.tasks.some((step, index) => test(step, isOk(dayIndex, index))) ?? false;
  const every = (dayIndex: number, test: (step: PlanStep, isDone: boolean) => boolean) =>
    !some(dayIndex, (step, isDone) => !test(step, isDone));

  // the last day with a lesson or a book step of the student's own; before it a card game or a session nobody ticked
  // holds nobody back
  const isOwnWork = (step: PlanStep, isDone: boolean) => isDone && (isOwnLesson(step) || (isBook(step) && !step.o));
  const furthestIndex = days.findLastIndex((_, index) => some(index, isOwnWork));
  const far = days[furthestIndex]?.n ?? 0;
  const oldTicks = steps.lastDayOfOldTicks();
  const holdsNobodyBack = (step: PlanStep, day: PlanDay) =>
    course &&
    !isRequiredLesson(step) &&
    !isBook(step) &&
    step.k !== "exam" &&
    step.k !== "mock" &&
    (day.n < far || day.n <= oldTicks);
  const isDayDone = days.map(
    (day, index) =>
      steps.isDayTicked(day) || every(index, (step, isDone) => Boolean(step.o) || isDone || holdsNobodyBack(step, day)),
  );

  // never pulled back to an earlier day whose lessons are all done: what is left there (book pages, mostly) stays listed
  const isBehind = (day: PlanDay, index: number) =>
    course && day.n < far && every(index, (step, isDone) => !isRequiredLesson(step) || isDone);
  const lastDone = course ? 0 : isDayDone.lastIndexOf(true) + 1;
  const position =
    days.find(
      (day, index) =>
        !isDayDone[index] && (day.n > lastDone || day.tasks.some(isRequiredLesson)) && !isBehind(day, index),
    )?.n ?? 0;
  const n = Math.min(length, Math.max(0, wantedDay)) || position || length;
  const ahead = Math.max(position || length, far);
  const nextOwn = days.find((day) => day.n > ahead && day.tasks.some(isOwnLesson))?.n ?? length;
  const openedByTrainer = Math.min(length, evidence.openedUpTo.get(name) ?? 0);
  const reach = Math.max(course ? nextOwn : Math.min(length, ahead + 1), openedByTrainer);
  /** The lessons and the exam of the volume are behind the student, whatever is left of the books. */
  const isThrough =
    course &&
    days.every(
      (day, index) =>
        !day.tasks.some(isOwnLesson) || day.n < far || some(index, (step, isDone) => isOwnLesson(step) && isDone),
    ) &&
    days.every((_, index) => every(index, (step, isDone) => step.k !== "exam" || Boolean(step.o) || isDone));

  const shown = days[n - 1] as PlanDay;
  const shownIndex = n - 1;
  const open = course ? openSteps() : null;
  return {
    v: name,
    ...(withSteps && { each: results.map((day) => day.map(Number).join("")) }),
    sofar: stepsSoFar(),
    thru: isThrough,
    ...(open && (open.length > 0 || shown.kind === "final" || !position)
      ? { open: open.slice(0, OPEN_STEPS_SHOWN), openN: open.length }
      : {}),
    lv: volumeLevel(name),
    n,
    N: length,
    pos: position,
    far,
    reach,
    done: isDayDone.filter(Boolean).length,
    fin: isDayDone[shownIndex],
    map: days.map((day, index) => ({
      n: day.n,
      w: day.w,
      k: day.live ? "live" : day.kind,
      d: isDayDone[index] ? 1 : 0,
      ...(!isDayDone[index] && day.n <= far && day.tasks.some((step) => steps.isSeenDone(step, day)) && { h: 1 }),
    })),
    day: { ...shown, tasks: shownSteps(steps, evidence, shown) },
  };

  /**
   * [done, all] of the required steps up to now. Of the days before, only what the platform can see: a card game nobody
   * ticked is not missing.
   */
  function stepsSoFar(): [number, number] {
    let done = 0;
    let all = 0;
    days.forEach((day, dayIndex) => {
      if (position && day.n > ahead) return;
      day.tasks.forEach((step, index) => {
        const isDone = isOk(dayIndex, index);
        const isVisible = isRequiredLesson(step) || isBook(step) || day.n === position;
        if (step.o || steps.isCountedByTeam(step, day) || (!isDone && !isVisible)) return;
        all++;
        if (isDone) done++;
      });
    });
    return [done, all];
  }

  function openSteps(): OpenStep[] {
    return days.flatMap((day, dayIndex) => {
      const isShown = day.n === n && !isThrough;
      if (isShown || day.n > ahead || (day.n === ahead && day.n > far)) return [];
      return day.tasks.flatMap((step, index) => {
        const isCounted = isRequiredLesson(step) || isBook(step) || isSession(step);
        if (step.o || isOk(dayIndex, index) || isRepetition(step) || !isCounted) return [];
        const { k, t, go, u, kb } = step;
        const inBook = isBook(step) && {
          pr: bookProgressOf(evidence, step),
          i: index,
          q: stepKey(day, index),
          ...(kb && { kb }),
        };
        return [{ n: day.n, k, t, go, u, ...inBook }];
      });
    });
  }
}

/** The steps of a day as the pages show them. */
export function shownSteps(steps: Steps, evidence: Evidence, day: PlanDay) {
  return day.tasks.map((step, index) => {
    const { p, ...rest } = step;
    const allowedBy = steps.allowedBy(day, index);
    const isBook = steps.isBook(step) && !step.o;
    return {
      ...rest,
      ...(p && !steps.isRepetition(step) && { p }),
      i: index,
      q: stepKey(day, index),
      ...(isBook && { pr: bookProgressOf(evidence, step) }),
      ok: steps.isDone(day, index, step),
      auto: steps.isSeenDone(step, day),
      ...(allowedBy !== undefined && { giv: allowedBy }),
      man: steps.isTickedByHand(step),
      must: steps.isRequiredLesson(step) || isBook,
    };
  });
}
type PositionInVolume = Omit<ReturnType<typeof positionIn>, "open" | "openN"> & { open?: OpenStep[]; openN?: number };

const DAY_MS = 86_400_000;
/** This many lessons in a level mean that somebody really worked there and was not just placed above it. */
const REAL_WORK = 5;
const dayNumber = (since: number) => Math.floor((Date.now() - since) / DAY_MS) + 1;
const sum = (numbers: number[]) => numbers.reduce((total, number) => total + number, 0);

/** The live sessions of the volumes before this one. */
export const sessionsBefore = (volumes: string[], name: string) =>
  sum(volumes.slice(0, volumes.indexOf(name)).map(volumeSessions));

export interface Owner extends PlanOwner {
  currentLevel: string | null;
  start: string;
}

/** Where a student is in the plan of the package: the volume and the day; `wanted` asks for one certain day. */
export async function planPosition(
  assets: Fetcher,
  owner: Owner,
  evidence: Evidence,
  language: Language,
  wanted: { volume?: string | undefined; day?: number; withSteps?: boolean } = {},
) {
  const volumes = volumesOf(owner);
  const currentLevel = (owner.currentLevel ?? "").slice(0, 2).toUpperCase();
  const first = Math.max(
    0,
    volumes.findIndex((volume) => volumeLevel(volume) === currentLevel),
  );
  const lengthOf = (some: string[]) => sum(some.map(volumeLength));
  const found = (await wantedPosition()) ?? (await ownPosition());
  if (!found) return null;

  const before = lengthOf(volumes.slice(0, volumes.indexOf(found.v)));
  const total = lengthOf(volumes);
  const nextDay =
    found.pos && found.n < found.N ? (await loadVolume(assets, found.v, language))?.d[found.n] : undefined;
  return {
    ...found,
    vols: volumes.map((volume) => ({ v: volume, lv: volumeLevel(volume), n: volumeLength(volume) })),
    all: before + (found.pos || found.N),
    lead: before + Math.max(found.pos || found.N, found.far),
    total,
    due: clamp(dayOfCalendar(), 1, Math.max(1, total)),
    next: nextDay
      ? {
          n: nextDay.n,
          title: nextDay.title,
          goal: nextDay.goal,
          min: nextDay.min,
          k: nextDay.tasks.filter((step) => !step.o).map((step) => step.k),
        }
      : null,
  };

  async function positionOf(name: string, wantedDay?: number): Promise<PositionInVolume | null> {
    const volume = await loadVolume(assets, name, language);
    if (!volume) return null;
    const { withSteps = false } = wanted;
    const before = sessionsBefore(volumes, name);
    return positionIn(name, volume, { evidence, sessionsBefore: before, wantedDay: wantedDay ?? 0, withSteps });
  }

  async function wantedPosition() {
    return wanted.volume && volumes.includes(wanted.volume) ? positionOf(wanted.volume, wanted.day) : null;
  }

  /**
   * A level whose lessons and exam are behind the student does not hold back the next one; what is left of its books stays
   * listed there.
   */
  async function ownPosition(): Promise<PositionInVolume | null> {
    const left: OpenStep[] = [];
    let position: PositionInVolume | null = null;
    for (const volume of volumes.slice(first)) {
      position = await positionOf(volume);
      if (!position) return null;
      const isLast = volume === volumes.at(-1);
      if (position.pos && (isLast || !position.thru)) break;
      const { lv, open = [] } = position;
      if (position.pos) left.push(...open.map((step) => ({ ...step, lv })));
    }
    if (!position || !left.length) return position;
    const open = [...left, ...(position.open ?? [])].slice(0, OPEN_STEPS_SHOWN);
    return { ...position, open, openN: (position.openN ?? 0) + left.length };
  }

  /**
   * The day the calendar is at. Who joins at A2 did not skip sixty days: the levels before the one they were placed in are
   * not on their calendar. Who really worked there and moved on without the exam counts from the first lesson of the new
   * level.
   */
  function dayOfCalendar(): number {
    const since = Date.parse(owner.start);
    const skipped = volumes.slice(0, first).filter((volume) => {
      const level = volumeLevel(volume);
      return !evidence.passed.has(`${level}/exam/${level}`);
    });
    const lessonsOf = (volume: string) =>
      (evidence.passedAt.get(volumeLevel(volume)) ?? []).filter((at) => Date.parse(at) >= since).sort();
    const days = lengthOf(skipped);
    const hasWorked = days > 0 && sum(skipped.map((volume) => lessonsOf(volume).length)) >= REAL_WORK;
    const start = hasWorked ? Date.parse(lessonsOf(volumes[first] ?? "")[0] ?? timestamp()) : since;
    return days + dayNumber(start);
  }
}
export type PlanPosition = NonNullable<Awaited<ReturnType<typeof planPosition>>>;

/** The lessons of a level that the plan has opened so far: the plan leads, so the order of the course never locks them. */
export async function openedByPlan(
  assets: Fetcher,
  owner: Owner,
  evidence: Evidence,
  level: string,
): Promise<ReadonlySet<string>> {
  const opened = new Set<string>();
  const volumes = volumesOf(owner);
  const position = volumes.length ? await planPosition(assets, owner, evidence, "ar") : null;
  if (!position) return opened;
  const current = volumes.indexOf(position.v);
  for (const [index, name] of volumes.slice(0, current + 1).entries()) {
    if (volumeLevel(name) !== level) continue;
    const volume = await loadVolume(assets, name, "ar");
    const isReached = (day: PlanDay) => index < current || !position.pos || day.n <= position.reach;
    for (const { p } of (volume?.d ?? []).filter(isReached).flatMap((day) => day.tasks)) {
      if (p?.[0] === level) opened.add(`${p[1]}|${p[2]}`);
    }
  }
  return opened;
}
