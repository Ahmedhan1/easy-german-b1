import { type Answer, aboveChance, LEVELS, type Level } from "../../../placement/level";
import { GRAMMAR, type GrammarItem, type Item } from "./bank";

export const MAX_STEPS = 8;
const PER_STEP = 3;

export type Question<T extends Item = Item> = T & {
  lv: Level /** the options in the order they are shown */;
  order: number[];
};

function shuffle<T>(list: readonly T[]): T[] {
  return list
    .map((value) => ({ value, at: Math.random() }))
    .sort((a, b) => a.at - b.at)
    .map(({ value }) => value);
}

/** Options in a new order each time, so the place of the right one tells nothing; richtig/falsch stays as it is. */
export function ask<T extends Item>(item: T, lv: Level): Question<T> {
  const order = item.o.map((_, index) => index);
  return { ...item, lv, order: order.length > 2 ? shuffle(order) : order };
}

export const answerOf = ({ lv, a, o }: Question, chosen: number | null): Answer => ({
  lv,
  ok: chosen === a,
  n: o.length,
});

export interface GrammarPath {
  questions: Question<GrammarItem>[];
  /** Steps done so far. */
  step: number;
  /** After the adaptive steps: the lower levels that were not checked yet. */
  checking: boolean;
  floor: number[];
  level: number;
  unused: Record<Level, GrammarItem[]>;
  answers: Answer[];
}

const at = (level: number): Level => LEVELS[level] ?? "A1";

function askAt(path: Omit<GrammarPath, "questions">): GrammarPath {
  const lv = at(path.level);
  const unused = path.unused[lv];
  return {
    ...path,
    questions: unused.slice(0, PER_STEP).map((item) => ask(item, lv)),
    unused: { ...path.unused, [lv]: unused.slice(PER_STEP) },
  };
}

export function startGrammar(level: number): GrammarPath {
  const unused = Object.fromEntries(LEVELS.map((lv) => [lv, shuffle(GRAMMAR[lv])])) as GrammarPath["unused"];
  return askAt({ step: 0, checking: false, floor: [], level, unused, answers: [] });
}

/**
 * Three questions per step: harder after three right answers, easier after one or none. Then the floor: every level below the
 * highest one asked gets three questions of its own, so "B1" is never given to someone who was not checked at A1 and A2.
 * Returns null when the part is finished.
 */
export function nextGrammar(path: GrammarPath, given: Answer[]): GrammarPath | null {
  const answers = [...path.answers, ...given];
  let { level } = path;
  if (!path.checking) {
    const right = given.filter((answer) => answer.ok).length;
    if (right === PER_STEP && level < LEVELS.length - 1) level++;
    else if (right <= 1 && level > 0) level--;
    const step = path.step + 1;
    if (step < MAX_STEPS && path.unused[at(level)].length) return askAt({ ...path, step, level, answers });
  }
  const floor = path.checking ? path.floor : uncheckedLevels(path.unused, answers);
  const [lowest, ...rest] = floor;
  return lowest === undefined ? null : askAt({ ...path, checking: true, floor: rest, level: lowest, answers });
}

function uncheckedLevels(unused: GrammarPath["unused"], answers: Answer[]): number[] {
  const highest = Math.max(0, ...answers.map((answer) => LEVELS.indexOf(answer.lv)));
  return LEVELS.flatMap((lv, level) => {
    const asked = answers.filter((answer) => answer.lv === lv).length;
    return level < highest && asked < PER_STEP && unused[lv].length >= PER_STEP ? [level] : [];
  });
}

/** The level the tasks after the grammar are set at; the result itself comes from decideLevel. */
export function taskLevel(answers: Answer[]): number {
  const passed = LEVELS.map((lv) => {
    const own = answers.filter((answer) => answer.lv === lv);
    return own.length >= PER_STEP && aboveChance(own) >= 0.5;
  });
  return Math.max(0, passed.lastIndexOf(true));
}

const harder = (level: number) => Math.min(LEVELS.length - 1, level + 1);
export const readingLevels = (level: number): Level[] => [...new Set([level, harder(level)])].map(at);
export const listeningLevels = (level: number): Level[] =>
  [...new Set([level > 1 ? level - 1 : level, level, harder(level)])].map(at).slice(-2);
