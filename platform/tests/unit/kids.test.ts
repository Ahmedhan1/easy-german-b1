import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  choicesFor,
  isPageDone,
  isRightSentence,
  isSameWord,
  type KidsWord,
  PAGES,
  type StepName,
  secondsOf,
  starsOf,
  stepsOf,
  type Unit,
  withStep,
  wordsForMemory,
} from "../../src/web/features/kids/kids";

const read = (folder: string) =>
  JSON.parse(readFileSync(new URL(`../../../10_platform/public/learn/lv/${folder}/kids.json`, import.meta.url), "utf8"))
    .units as Unit[];
const units = read("paid");
const unit = units[0] as Unit;
/** Keeps the order, or turns it round for names that end with "x". */
const keeper = {
  shuffled: (parts: string[], name: string) => {
    const pairs = parts.map((part, number): [string, number] => [part, number]);
    return name.endsWith("x") ? pairs.reverse() : pairs;
  },
};

describe("the kids' course", () => {
  it("has every part the pages show, in every unit", () => {
    expect(units).toHaveLength(30);
    for (const { id, n, w, s, d, c, r, rh, more, v } of units) {
      expect(units[n - 1]?.id).toBe(id);
      expect([w.length, r.length, c.length, more.e.length > 0, rh.length > 0]).toEqual([10, 10, 3, true, true]);
      expect(w.every((word) => word[4]) && s.every((sentence) => sentence[3])).toBe(true);
      expect(d.every(([speaker]) => "ABCD".includes(speaker))).toBe(true);
      expect(v.length).toBeGreaterThanOrEqual(5);
    }
  });
  it("gives an account without the package only the first unit", () => {
    expect(read("teaser").map((one) => "w" in one)).toEqual(units.map((_, number) => number === 0));
  });

  it("asks the younger children for no writing", () => {
    expect(stepsOf(unit, undefined, true)).toContain("spell");
    expect(stepsOf(unit, undefined, false)).not.toContain("spell");
    expect(isPageDone("write", { st: { build: 80 } }, stepsOf(unit, undefined, false))).toBe(true);
    expect(isPageDone("write", { st: { build: 80 } }, stepsOf(unit, undefined, true))).toBe(false);
  });
  it("keeps a unit finished that was finished before the second story existed", () => {
    expect(stepsOf(unit, { done: 1, st: { words: 100 } }, true)).not.toContain("read");
    expect(stepsOf(unit, { done: 1, st: { read: 40 } }, true)).toContain("read");
  });
  it("counts the best result and finishes the unit with the last step", () => {
    const steps = stepsOf(unit, undefined, true);
    let progress = withStep(undefined, "words", 100, steps, 5);
    progress = withStep(progress, "words", 40, steps, 6);
    expect(progress).toEqual({ st: { words: 100 } });
    expect(withStep(undefined, "quiz", 0, steps).st?.quiz).toBe(1);
    for (const step of steps) progress = withStep(progress, step, 90, steps, 7);
    expect(progress.done).toBe(7);
    expect(withStep(progress, "story", 100, steps, 9).done).toBe(7);
  });
  it("gives stars for half, for all, and for good results", () => {
    const steps = stepsOf(unit, undefined, true);
    const st = (count: number, score: number) =>
      Object.fromEntries(steps.slice(0, count).map((step) => [step, score])) as Record<StepName, number>;
    expect([st(0, 0), st(4, 100), st(6, 50), st(11, 80), st(11, 90)].map((one) => starsOf({ st: one }, steps))).toEqual(
      [0, 0, 1, 2, 3],
    );
  });
  it("has a page for every step", () => {
    const all = Object.values(PAGES).flat() as StepName[];
    expect(stepsOf(unit, undefined, true).every((step) => all.includes(step))).toBe(true);
  });

  it("never puts pictures side by side that look the same", () => {
    const german = (words: KidsWord[]) => words.map(([word]) => word);
    for (const word of unit.w) {
      const choices = choicesFor(keeper, unit.w, word, 4, word[0]);
      expect(choices).toContain(word);
      expect(new Set(choices).size).toBe(4);
    }
    const boy = unit.w.find(([word]) => word === "der Junge") as KidsWord;
    expect(german(choicesFor(keeper, unit.w, boy, 3, ""))).not.toContain("das Mädchen");
    expect(german(wordsForMemory(keeper, unit.w, ""))).not.toEqual(
      expect.arrayContaining(["der Junge", "das Mädchen"]),
    );
  });
  it("accepts the ways a child writes a word", () => {
    expect(isSameWord("Tschüss!", "tschuess")).toBe(true);
    expect(isSameWord("das Mädchen", " das  maedchen ")).toBe(true);
    expect(isSameWord("das Mädchen", "Mädchen")).toBe(false);
  });
  it("accepts another right order of a sentence", () => {
    expect(isRightSentence("Mach bitte die Tür zu!", "Mach die Tür bitte zu!")).toBe(true);
    expect(isRightSentence("Ich heiße Lina.", "Lina. heiße Ich")).toBe(false);
  });
  it("reads the length of a video", () => expect(["1:05", "0:58", "1:02:03"].map(secondsOf)).toEqual([65, 58, 3723]));
});
