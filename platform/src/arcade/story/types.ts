import type { Localized } from "../../shared/languages";

/**
 * The story engine serves two games: BUILD YOUR GERMAN LIFE (episodes sXXeYY, one life per player) and THE LAST 60
 * SECONDS from chapter 2 on (chapters cNN, one case file per player).
 */
export type StoryGame = "germanlife" | "last60";

/** Flags the life must have; `nflag`: one it must not have; `ev` and `nev`: a surprise of this episode. */
export type Condition = Record<string, unknown>;

/** What an action does to the life. */
export interface Effects {
  money?: number;
  /** Paid: `base`, or the price that belongs to a surprise of the episode. */
  price?: Record<string, number>;
  energy?: number;
  stress?: number;
  confidence?: number;
  /** Parts of the day that pass; a day has four. */
  time?: number;
  rel?: Record<string, number>;
  flags?: Record<string, unknown>;
  clues?: string[];
  /** "+key" is found, "-key" is gone */
  inv?: string[];
  deadline?: { id: string };
  housing?: string;
  employment?: string;
  journal?: object;
  learn?: { de: string }[];
  check?: Record<string, string>;
}
export interface ConditionalEffects {
  when?: Condition;
  fx?: Effects;
}

interface Option extends ConditionalEffects {
  id: string;
  /** talk: the conversation stays at this beat */
  keep?: boolean;
  goto?: string;
  /** quiz: the right one */
  ok?: boolean;
  need?: { money?: number };
  plus?: ConditionalEffects;
}

/** One moment of an episode. */
export interface Beat {
  id: string;
  kind: "shot" | "explore" | "talk" | "decide" | "timed" | "quiz" | "order" | "type" | "recap";
  when?: Condition;
  fx?: Effects;
  fx_if?: ConditionalEffects[];
  /** explore: how many places have to be looked at */
  need?: number;
  spots?: Option[];
  hot?: Option;
  opts?: Option[];
  /** order: the right order of the items */
  answer?: string[];
  /** type: every accepted text */
  accept?: string[];
  fx_wrong?: Effects;
  hint?: Localized;
  tag?: string;
  /** timed: the option that counts when the time is over */
  timeout?: string;
}

export interface LifeStart {
  day?: number;
  block?: number;
  money?: number;
  energy?: number;
  stress?: number;
  confidence?: number;
  housing?: string;
  employment?: string;
  rel?: Record<string, number>;
  inv?: string[];
  expenses?: object[];
}

export interface Episode {
  id: string;
  start?: LifeStart;
  /** Surprises, each with its probability. */
  events?: { id: string; p: number }[];
  beats: Beat[];
}

interface Question {
  tries: number;
  hint: boolean;
  revealed?: boolean;
  ok?: boolean;
  pts?: number;
  last?: string;
}

/** The place in one episode. */
export interface Progress {
  /** number of the current beat */
  i: number;
  /** "beat:place" */
  seen: string[];
  said: Record<string, string[]>;
  choice: Record<string, string>;
  done: boolean;
  started: string;
  finished?: string;
  q?: Record<string, Question>;
  pts?: number;
  /** topics to repeat */
  review?: string[];
  late?: string[];
}

/** The whole life of a player, as the browser gets it. Money, stress and energy are values of the game only. */
export interface Life {
  v: 1;
  seed: number;
  pts: number;
  day: number;
  block: number;
  money: number;
  energy: number;
  stress: number;
  confidence: number;
  level: string;
  housing: string;
  employment: string;
  rel: Record<string, number>;
  inv: string[];
  deadlines: { id: string; ep: string }[];
  flags: Record<string, unknown>;
  clues: string[];
  journal: object[];
  learned: { de: string }[];
  check: Record<string, string>;
  expenses: object[];
  ev: Record<string, Record<string, boolean>>;
  ep: Record<string, Progress>;
  prefs: { tr: boolean; speed: number };
}
