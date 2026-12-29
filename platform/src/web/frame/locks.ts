import type { Step } from "../features/path/path";
import type { Closed, CourseState } from "./course-state";
import { hasCourse, lockedAt } from "./course-state";
import type { CourseStore } from "./course-store";
import type { DayLock } from "./day-rules";
import type { DayStore } from "./day-store";
import type { ProgressStore } from "./progress";

export type Go = (string | null | undefined)[];
type Target = { t: string; go: (string | null)[] };

/** Why a lesson does not open yet. */
export type LessonLock =
  /** The plan has it on a later day or in a later level. */
  | { by: "plan"; lock: DayLock }
  /** The lesson or the week before it in the course is not done. */
  | { by: "course"; lesson: Step; lock: Closed; state: CourseState }
  /** Without a course the lessons of a skill open one after the other. */
  | { by: "order"; first: Target };

export interface Locks {
  /** Why this place is closed, as far as it is known; the reason that counts comes first. */
  at: (go: Go) => LessonLock[];
  /** Loads what decides about this place; null when it is known already. */
  prepare: (go: Go) => Promise<unknown> | null;
  /** Something has opened or closed. */
  changed: () => void;
  subscribe: (listener: () => void) => () => void;
  /** Changes with every change, for React. */
  version: () => number;
}

const SKILLS = new Set(["gram", "read", "hear", "write", "speak", "dict", "fun"]);
/** The skill and the lesson behind an address, as the progress names them. */
function skillAt([view, , id]: Go): [kind: string, id: string] | null {
  if (!view || id == null) return null;
  if (view === "words") return id.startsWith("t:") ? ["voc", id.slice(2)] : null;
  if (view === "prep") return ["test", id];
  return SKILLS.has(view) ? [view, id] : null;
}

/** The lessons of a level by skill, in their order. */
export type Sequence = Record<string, { id: string; t: string; go: (string | null)[] }[]>;

export interface LockOptions {
  progress: Pick<ProgressStore, "has">;
  day: Pick<DayStore, "lockOf" | "loadDays" | "current">;
  hasDayPlan: boolean;
  course: CourseStore;
  /** The course of this level locks its lessons for this account. */
  runsCourse: (level: string) => boolean;
  /** The lessons open in order; not for the team. */
  isInOrder: boolean;
  loadSequence: (level: string) => Promise<Sequence>;
}

export function createLocks(options: LockOptions): Locks {
  const { progress, day, hasDayPlan, course, runsCourse, isInOrder, loadSequence } = options;
  const listeners = new Set<() => void>();
  const sequences = new Map<string, Sequence>();
  const asked = new Map<string, Promise<unknown>>();
  let version = 0;
  const changed = () => {
    version++;
    for (const listener of listeners) listener();
  };
  /** Asked once for each level; whoever waits for it gets the same answer. */
  const once = (name: string, load: () => Promise<unknown>): Promise<unknown> => {
    const known = asked.get(name);
    if (known) return known;
    const answer = load()
      .catch(() => null)
      .then(changed);
    asked.set(name, answer);
    return answer;
  };

  const orderLock = (go: Go): LessonLock | null => {
    const [, level] = go;
    const skill = skillAt(go);
    if (!isInOrder || !level || !skill || course.known(level)?.gate) return null;
    const [kind, id] = skill;
    const list = sequences.get(level)?.[kind];
    const at = list?.findIndex((lesson) => lesson.id === id) ?? -1;
    if (!list || at <= 0 || progress.has(kind, id)) return null;
    const first = list.findIndex((lesson) => !progress.has(kind, lesson.id));
    const open = list[first];
    return open && at > first ? { by: "order", first: open } : null;
  };
  const courseLock = (go: Go): LessonLock | null => {
    const [, level] = go;
    const state = level && runsCourse(level) ? course.known(level) : undefined;
    const lesson = state && lockedAt(state, go as (string | null)[]);
    return lesson ? { by: "course", lesson, lock: lesson.lock, state } : null;
  };

  return {
    at: (go) => {
      const [view, level, id] = go;
      if (!view || !level || id == null) return [];
      const lock = day.lockOf(go as (string | null)[]);
      return [lock && { by: "plan" as const, lock }, orderLock(go), courseLock(go)].filter((one) => one !== null);
    },
    prepare: (go) => {
      const [view, level, id] = go;
      if (!view || !level || id == null) return null;
      const missing: Promise<unknown>[] = [];
      if (hasDayPlan && skillAt(go) && !asked.has("days")) missing.push(once("days", day.loadDays));
      if (isInOrder && skillAt(go) && !sequences.has(level))
        missing.push(
          once(`order/${level}`, async () => {
            sequences.set(level, await loadSequence(level));
          }),
        );
      // its new state after a passed lesson is on the way: nothing is called locked before it is there
      const renewal = course.onItsWay(level);
      if (renewal && courseLock(go)) missing.push(renewal);
      if (runsCourse(level) && hasCourse(level) && !course.known(level))
        missing.push(once(`course/${level}`, () => course.load(level)));
      return missing.length ? Promise.all(missing) : null;
    },
    changed,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    version: () => version,
  };
}
