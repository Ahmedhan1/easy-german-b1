import { Preferences } from "../preferences";
import { DISTRICTS, keyOf, type Noun } from "./words";

export interface Bike {
  id: string;
  colour: string;
  price: number;
}
export const BIKES: [Bike, ...Bike[]] = [
  { id: "gelb", colour: "#F5B700", price: 0 },
  { id: "mint", colour: "#34D399", price: 15 },
  { id: "lila", colour: "#A78BFA", price: 30 },
  { id: "koralle", colour: "#FB7185", price: 45 },
  { id: "nacht", colour: "#1E293B", price: 70 },
];
export interface Progress {
  stars: Record<string, number>;
  best: Record<string, number>;
  bottles: number;
  bikes: string[];
  bike: string;
  sound: boolean;
  music: boolean;
  trans: boolean;
  /** How often a word still has to be right in the repair shop. */
  repair: Record<string, number>;
}
export const NEW_PROGRESS: Progress = {
  stars: {},
  best: {},
  bottles: 0,
  bikes: ["gelb"],
  bike: "gelb",
  sound: true,
  music: true,
  trans: true,
  repair: {},
};
/** Kept on this device. */
export const progress = new Preferences<Progress>("dd_kurier_v1", NEW_PROGRESS);

export const REPAIRS = 2;
export const isUnlocked = ({ stars }: Pick<Progress, "stars">, district: number) =>
  district === 0 || (stars[DISTRICTS[district - 1]?.id ?? ""] ?? 0) > 0;
export const wordsToRepair = ({ repair }: Pick<Progress, "repair">): Noun[] =>
  DISTRICTS.flatMap(({ words }) => words).filter((word) => repair[keyOf(word)]);

/** Right: once less to go. Wrong: from the beginning. */
export function repaired(repair: Progress["repair"], word: Noun, isRight: boolean): Progress["repair"] {
  const { [keyOf(word)]: left = REPAIRS, ...others } = repair;
  if (!isRight) return { ...others, [keyOf(word)]: REPAIRS };
  return left > 1 ? { ...others, [keyOf(word)]: left - 1 } : others;
}

export interface RideResult {
  isWon: boolean;
  score: number;
  right: number;
  bestCombo: number;
  bottles: number;
  wrong: Noun[];
}
export const starsFor = ({ isWon, wrong }: RideResult) =>
  !isWon ? 0 : wrong.length === 0 ? 3 : wrong.length <= 2 ? 2 : 1;

export function afterRide(before: Progress, district: string, result: RideResult): Progress {
  const next = {
    ...before,
    bottles: before.bottles + result.bottles,
    repair: { ...before.repair, ...Object.fromEntries(result.wrong.map((word) => [keyOf(word), REPAIRS])) },
  };
  if (!result.isWon) return next;
  const more = (all: Record<string, number>, value: number) => ({
    ...all,
    [district]: Math.max(all[district] ?? 0, value),
  });
  return { ...next, stars: more(before.stars, starsFor(result)), best: more(before.best, result.score) };
}
