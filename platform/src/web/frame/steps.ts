import type { LessonPlace, NextStep } from "../features/lessons/lessons";
import { currentStep, type OwnDay, type OwnStep, type Place, requiredSteps, stepAfter, stepAt } from "./day-rules";
import type { DayStore } from "./day-store";
import { rememberView } from "./open-view";
import type { PageNeed } from "./page-needs";
import type { ProgressStore } from "./progress";

declare global {
  interface WindowEventMap {
    /** An exercise was marked. */
    "dd:quiz": CustomEvent<{ lv: string; k: string; id: string; score: number; pass: boolean }>;
    /** Something was practised; `v` is its result. */
    "dd:done": CustomEvent<{ k: string; id: string | number; v?: number }>;
  }
}

export interface StepOptions {
  isOn: boolean;
  /** The team may leave an exercise out. */
  isPreview: boolean;
  day: DayStore;
  progress: Pick<ProgressStore, "data" | "flush">;
  /** What the open page still asks for, and the way there; false when there is nothing on it. */
  need: () => PageNeed;
  showWork: () => boolean;
  /** Says what is missing. */
  remind: (need: PageNeed) => void;
  /** Says that a step which was left stays open in the day. */
  sayKept: () => void;
}

/** The steps of the day while the student works through them. */
export interface Steps {
  isOn: boolean;
  isPreview: boolean;
  day: () => OwnDay | null;
  /** The step behind the open place, and the steps of the day when it is a required one. */
  at: (place: Place) => { step: OwnStep | undefined; required: OwnStep[] };
  /** Reads the day once, and again when something was handed in. */
  prepare: () => Promise<unknown>;
  /** The last result of its exercise when that was not enough. */
  scoreOf: (step: OwnStep) => number | undefined;
  /** On to the next step: one without an exercise is ticked here, a lesson has to be passed. */
  next: (step: OwnStep, skip?: boolean) => Promise<void>;
  /** On with the day; this step stays open. */
  leaveOpen: (step: OwnStep) => void;
  back: () => void;
  /** The way on inside a lesson: null without a plan of the day. */
  nextStep: (place: LessonPlace) => NextStep | null;
  subscribe: (listener: () => void) => () => void;
  version: () => number;
}

/** A slow connection never holds the student longer than this. */
const BEFORE_BOOK = 4000;
const BEFORE_DAY = 8000;
const atMost = (work: Promise<unknown>, milliseconds: number) =>
  Promise.race([work, new Promise((resolve) => setTimeout(resolve, milliseconds))]);
/** Exercises without questions: they count as soon as they are finished. */
const PRACTICE = new Set(["dict", "speak", "write", "mock"]);

export function createSteps(options: StepOptions): Steps {
  const { isOn, isPreview, day, progress, need, showWork, remind, sayKept } = options;
  const scores = new Map<string, number>();
  const listeners = new Set<() => void>();
  let version = 0;
  const changed = () => {
    version++;
    for (const listener of listeners) listener();
  };
  const pass = (step: OwnStep) => {
    step.ok = step.auto = step.okL = true;
  };
  const passAll = (isMeant: (lesson: [string, string, string]) => boolean) => {
    for (const step of day.current()?.day.tasks ?? []) if (step.p && isMeant(step.p)) pass(step);
    changed();
  };
  window.addEventListener("dd:quiz", ({ detail }) => {
    const lesson = [detail.lv, detail.k, detail.id].join("/");
    scores.set(lesson, detail.score);
    passAll((own) => detail.pass && own.join("/") === lesson);
  });
  window.addEventListener("dd:done", ({ detail }) => {
    if (PRACTICE.has(detail.k)) passAll(([, kind, id]) => kind === detail.k && String(id) === String(detail.id));
    else if (detail.k === "book") changed();
  });

  /** Pages of the C1 book count one by one. */
  const passPages = (step: OwnStep | undefined) => {
    if (!step?.bp || step.ok) return;
    const read: Record<string, number> = progress.data.book?.[Number(step.go?.[1])]?.st ?? {};
    if (step.bp.every((page) => (read[page] ?? 0) > 0)) pass(step);
  };
  const at = (place: Place) => {
    const own = day.current();
    const step = isOn ? stepAt(own, place) : undefined;
    passPages(step);
    return { step, required: own && step && !step.o ? requiredSteps(own) : [] };
  };
  const goOn = async (own: OwnDay, step: OwnStep, isHere: () => boolean) => {
    // passed on the server already: on at once, saving goes on behind it
    const following = stepAfter(own, step);
    const saving = progress.flush();
    if (!following) await atMost(saving, BEFORE_DAY);
    else if (following.u) await atMost(saving, BEFORE_BOOK);
    if (!isHere()) return;
    if (following) day.open(following);
    else day.back();
  };
  const next: Steps["next"] = async (step, skip = false) => {
    const own = day.current();
    if (!own) return;
    // whoever has opened another page meanwhile stays there
    const isHere = rememberView();
    if (step.ok) return goOn(own, step, isHere);
    const mayPass = skip && isPreview;
    if (step.man || mayPass) {
      step.ok = true;
      await day.tick(step.i, true);
    } else await day.sync();
    await day.load().catch(() => null);
    if (!isHere()) return;
    const now = day.current();
    if (!now || now.v !== own.v || now.n !== own.n) return day.back();
    const fresh = now.day.tasks.find(({ i }) => i === step.i);
    if (fresh && (step.p || step.bp) && !fresh.ok && !mayPass) {
      changed();
      remind(need());
      if (!showWork()) day.back();
      return;
    }
    const open = currentStep(now);
    if (open) day.open(open);
    else day.back();
  };

  return {
    isOn,
    isPreview,
    day: day.current,
    at,
    prepare: async () => {
      if (!isOn) return;
      if (day.wasRead() && !day.isOutdated()) return;
      await day.load().catch(() => null);
      changed();
    },
    scoreOf: ({ p }) => (p ? scores.get(p.join("/")) : undefined),
    next,
    leaveOpen: (step) => {
      const own = day.current();
      const following = own && stepAfter(own, step);
      if (!following) return day.back();
      void day.sync().catch(() => undefined);
      sayKept();
      day.open(following);
    },
    back: day.back,
    nextStep: ({ k, lv, id }) => {
      if (!isOn || k === ("hire" as string)) return null;
      const { step, required } = at({ v: k, lv, id });
      if (!step || step.o) return { label: "day", go: async () => day.back() };
      const isLast = !required.some((other) => other !== step && !other.ok);
      return { label: isLast ? "last" : "next", go: () => next(step) };
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    version: () => version,
  };
}
