import { expect, test } from "vitest";
import { heardPercent, isPassed, shuffled } from "../../src/web/content/pronunciation-lessons";

test("what was heard is compared word by word, without punctuation and case", () => {
  expect(heardPercent("Wie schreibt man das?", "wie schreibt man das")).toBe(100);
  expect(heardPercent("Wie schreibt man das?", "Wie bleibt man")).toBe(50);
  expect(heardPercent("Schöne Grüße!", "")).toBe(0);
});

test("one wrong answer is allowed", () => {
  expect(isPassed(5, 6)).toBe(true);
  expect(isPassed(4, 6)).toBe(false);
});

test("shuffling keeps every answer", () => {
  expect(shuffled(["a", "b", "c"], () => 0)).toEqual(["b", "c", "a"]);
  expect(shuffled([])).toEqual([]);
});
