import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  dialogueTest,
  type HandIn,
  isUnitOpen,
  leastWords,
  linesOf,
  openSteps,
  phraseTest,
  sentencesOf,
  spokenAt,
  TASKS,
  type Unit,
  type UnitProgress,
  weekTest,
  withScore,
  wordAt,
  wordTest,
} from "../../src/web/features/hire/hire";

const { units } = JSON.parse(
  readFileSync(new URL("../../../10_platform/public/learn/lv/paid/hire.json", import.meta.url), "utf8"),
) as { units: Unit[] };
const [first, second] = units as [Unit, Unit];
/** The order of the things does not matter here. */
const keeper = { shuffled: (parts: string[]) => parts.map((part, number): [string, number] => [part, number]) };

const text: HandIn = { unit: first.id, part: "w", status: "submitted" };
const voice: HandIn = { unit: first.id, part: "s", status: "submitted" };

describe("the steps of a unit", () => {
  const scores: UnitProgress["st"] = {
    video: 60,
    words: 70,
    dialog: 60,
    phrases: 70,
    grammar: 70,
    translate: 1,
    dict: 1,
    shadow: 1,
    role: 1,
  };

  it("are open until the score is enough", () => {
    expect(openSteps(first.id, undefined, [])).toEqual(TASKS);
    expect(openSteps(first.id, { st: { video: 59, words: 70 } }, [])).toContain("video");
    expect(openSteps(first.id, { st: { video: 59, words: 70 } }, [])).not.toContain("words");
  });

  it("count the text and the voice message when the trainer has them, not by the score", () => {
    const all = { st: { ...scores, test: 70, write: 1, speak: 1 } };
    expect(openSteps(first.id, all, [])).toEqual(["write", "speak"]);
    expect(openSteps(first.id, all, [text, { ...voice, unit: second.id }])).toEqual(["speak"]);
    expect(openSteps(first.id, all, [text, voice])).toEqual([]);
  });

  it("finish the unit once, with the last one", () => {
    const before = withScore(first.id, { st: scores }, [text], "test", 80, 5);
    expect(before.done).toBeUndefined();
    const finished = withScore(first.id, before, [text, voice], "speak", 1, 6);
    expect(finished.done).toBe(6);
    expect(withScore(first.id, finished, [text, voice], "test", 90, 7).done).toBe(6);
  });

  it("keep the best score and what else is known", () => {
    const now = withScore(first.id, { st: { words: 90 }, heard: 1, sh: { 0: 50 } }, [], "words", 40);
    expect(now).toEqual({ st: { words: 90 }, heard: 1, sh: { 0: 50 } });
  });
});

it("a unit opens when the one before it is finished", () => {
  expect(isUnitOpen(units, first, {}, false)).toBe(true);
  expect(isUnitOpen(units, second, { [first.id]: { st: { video: 100 } } }, false)).toBe(false);
  expect(isUnitOpen(units, second, { [first.id]: { done: 1 } }, false)).toBe(true);
  expect(isUnitOpen(units, units[9] as Unit, {}, true)).toBe(true);
});

describe("the text that follows the voice", () => {
  const lines = [
    { t: 4, e: 6, x: "Guten Tag Frau Krüger", w: [0, 500, 900, 1200] },
    { t: 10, e: 12, x: "Hallo", w: [300] },
  ];

  it("shows the line and the word of the video", () => {
    expect(spokenAt(lines, 1)).toEqual({ line: -1, word: -1 });
    expect(spokenAt(lines, 4)).toEqual({ line: 0, word: 0 });
    expect(spokenAt(lines, 4.95)).toEqual({ line: 0, word: 2 });
    // it stays a moment after the last word, but not through a silence
    expect(spokenAt(lines, 7)).toEqual({ line: 0, word: 3 });
    expect(spokenAt(lines, 8)).toEqual({ line: -1, word: -1 });
    expect(spokenAt(lines, 10)).toEqual({ line: 1, word: 0 });
  });

  it("gives a longer word more of a recording", () => {
    const words = ["Ja", "selbstverständlich", "gern"];
    expect([0, 0.2, 0.7, 0.9, 1].map((part) => wordAt(words, part))).toEqual([0, 1, 1, 2, 2]);
  });

  it("knows where the sentences of a dialogue are in its lines", () => {
    const split = (line: string) => line.split(/(?<=[.?!]) /);
    const sentences = sentencesOf(
      [
        ["A", "Guten Tag. Wie geht es Ihnen?", ""],
        ["B", "Gut!", ""],
      ],
      split,
    );
    expect(sentences.map(({ line, before, words }) => [line, before, words.length])).toEqual([
      [0, 0, 2],
      [0, 2, 4],
      [1, 0, 1],
    ]);
  });
});

describe("the questions", () => {
  it("have one right answer, which is the first option", () => {
    for (const unit of units)
      for (const language of ["ar", "en", "de"] as const) {
        const questions = [
          ...wordTest(keeper, unit, language, "today"),
          ...phraseTest(keeper, unit, language),
          ...weekTest(keeper, unit, language, "today"),
        ];
        for (const { q, o, a } of questions) {
          expect(q, unit.id).toBeTruthy();
          expect(a).toBe(0);
          const texts = o?.map((option) => (Array.isArray(option) ? option[0] : option)) ?? [];
          expect(texts.length, `${unit.id}: ${q}`).toBeGreaterThan(1);
          expect(texts.slice(1), `${unit.id}: ${q}`).not.toContain(texts[0]);
        }
      }
  });

  it("are twelve in the test of the week", () => {
    for (const unit of units) expect(weekTest(keeper, unit, "ar", "today")).toHaveLength(12);
  });

  it("end with lines of the dialogue to put in order", () => {
    expect(dialogueTest(first).at(-1)).toMatchObject({ t: "order", o: { length: 5 } });
  });
});

it("every sentence to write or repeat is in the dialogue, and the model texts are long enough", () => {
  for (const unit of units) {
    expect(linesOf(unit, unit.dict)).toHaveLength(unit.dict.length);
    expect(linesOf(unit, unit.shadow)).toHaveLength(unit.shadow.length);
    expect(unit.model.join(" ").split(/\s+/).length, unit.id).toBeGreaterThanOrEqual(leastWords(unit));
  }
});
