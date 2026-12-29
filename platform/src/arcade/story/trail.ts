import type { Life } from "./types";

/**
 * The steps of the last minutes, kept with the life they changed. They answer three questions without a row of their own
 * for every step (the free plan allows 100,000 written rows a day, and an episode has some thirty steps): was this very
 * action carried out before, is somebody playing faster than a person can, and what happened. When an episode ends or the
 * list is full, all of them go to the log together.
 */
interface Step {
  /** the key of the action */
  k: string;
  ep: string;
  beat: string;
  /** such as "decide:b" */
  act: string;
  delta: Record<string, unknown>;
  at: string;
}
export interface Trail {
  steps: Step[];
  /** Keys of steps that are in the log already. */
  logged?: string[];
  /** The ten minutes the uses are counted in, and how many there were. */
  window?: number;
  uses?: number;
}

const WINDOW_MS = 600_000;
const MAX_USES = 400;
const FULL = 60;
/** The browser repeats only its last action. */
const KEYS_KEPT = 10;

const currentWindow = () => Math.floor(Date.now() / WINDOW_MS);

export const wasPlayed = ({ steps, logged = [] }: Trail, key: string) =>
  logged.includes(key) || steps.some(({ k }) => k === key);

export const isTooFast = ({ window, uses = 0 }: Trail) => window === currentWindow() && uses >= MAX_USES;

/** The trail with one more step, and the steps that belong into the log now. */
export function withStep(trail: Trail, step: Step, ends: boolean): { trail: Trail; toLog: Step[] } {
  const window = currentWindow();
  const uses = (trail.window === window ? (trail.uses ?? 0) : 0) + 1;
  const steps = [...trail.steps, step];
  if (!ends && steps.length < FULL) return { trail: { ...trail, steps, window, uses }, toLog: [] };
  const logged = [...(trail.logged ?? []), ...steps.map(({ k }) => k)].slice(-KEYS_KEPT);
  return { trail: { steps: [], logged, window, uses }, toLog: steps };
}

/** Life and trail stand in one column; a life of the old site has no trail yet. */
export const stored = (life: Life, trail: Trail) => JSON.stringify({ ...life, trail });
export function fromStored(value: (Life & { trail?: Trail }) | null): { life: Life; trail: Trail } | null {
  if (!value) return null;
  const { trail = { steps: [] }, ...life } = value;
  return { life, trail };
}
