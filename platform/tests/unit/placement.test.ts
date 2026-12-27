import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { type Answer, decideLevel, LEVELS, type Level, type WritingTask } from "../../src/placement/level";
import { GRAMMAR } from "../../src/web/features/placement/bank";
import {
  answerOf,
  type GrammarPath,
  MAX_STEPS,
  nextGrammar,
  startGrammar,
  taskLevel,
} from "../../src/web/features/placement/question-path";
import { recordingName, sentences } from "../../src/web/lib/recordings";

interface OldRules {
  decide: (input: object) => ReturnType<typeof decideLevel> & { writing: unknown };
}
// the same decisions as the test page of the existing site, until that one is gone
const old = createRequire(import.meta.url)("../../../10_platform/public/test/score.js") as OldRules;

const BOOKS = { A1: 5, A2: 6, B1: 7, B2: 5 };
const TEXTS = [
  "",
  "Homeoffice ist gut. Ich mag es.",
  "Ich finde, dass Homeoffice viele Vorteile hat, weil man Zeit spart. Außerdem kann man flexibel arbeiten. ".repeat(3),
  "Meiner Meinung nach ist eine Mischung am besten, obwohl nicht jeder Chef das gut findet, denn man arbeitet allein. ".repeat(
    8,
  ),
];

function pseudoRandom(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0;
    return state / 2 ** 32;
  };
}

describe("placement level", () => {
  it("decides like the existing test for 3,000 random runs", () => {
    const random = pseudoRandom(7);
    const seen = new Set<string>();
    for (let run = 0; run < 3000; run++) {
      const skill = LEVELS.map((_, level) => Math.min(1, random() * 1.6 - level * 0.1));
      const answers = (perLevel: number, options: number): Answer[] =>
        LEVELS.flatMap((lv, level) =>
          Array.from({ length: Math.floor(random() * (perLevel + 1)) }, () => ({
            lv,
            ok: random() < (skill[level] ?? 0),
            n: options,
          })),
        );
      const [g, r, h] = [answers(9, 3), answers(4, 2), answers(4, 3)];
      const writing: WritingTask = {
        text: TEXTS[Math.floor(random() * TEXTS.length)] ?? "",
        min: [30, 50, 80, 120][Math.floor(random() * 4)] ?? 50,
        taskLevel: Math.floor(random() * 4),
        mins: [30, 50, 80, 120],
      };
      const { writing: _, ...expected } = old.decide({ g, r, h, writing, books: BOOKS });
      const decision = decideLevel({ grammar: g, reading: r, listening: h }, writing, BOOKS);
      expect(decision).toEqual(expected);
      seen.add(decision.label);
    }
    expect([...seen].sort()).toEqual(["A1", "A1 (Einstieg)", "A1+", "A2", "A2+", "B1", "B1+", "B2", "unter A1"]);
  });
});

describe("questions", () => {
  const walk = (start: number, right: (lv: Level) => boolean) => {
    let path: GrammarPath | null = startGrammar(start);
    let steps = 0;
    let answers: Answer[] = [];
    while (path) {
      steps++;
      const given = path.questions.map((question) => answerOf(question, right(question.lv) ? question.a : null));
      answers = [...path.answers, ...given];
      path = nextGrammar(path, given);
    }
    return { steps, answers };
  };

  it("climb to B2 when everything is right, then check the levels below", () => {
    const { answers } = walk(1, () => true);
    for (const lv of LEVELS) expect(answers.filter((answer) => answer.lv === lv).length).toBeGreaterThanOrEqual(3);
    expect(taskLevel(answers)).toBe(3);
  });

  it("stay at A1 when nothing is right, and never repeat a question", () => {
    const { answers, steps } = walk(1, () => false);
    expect(steps).toBeLessThanOrEqual(MAX_STEPS + 3);
    expect(answers.filter((answer) => answer.lv === "A1").length).toBeLessThanOrEqual(GRAMMAR.A1.length);
    expect(taskLevel(answers)).toBe(0);
  });
});

describe("speech", () => {
  it("splits like the script that made the recordings", () => {
    expect(sentences("Hallo Dr. Weber! Wie geht es Ihnen?  Am 3. Mai ist z. B. frei.")).toEqual([
      "Hallo Dr. Weber!",
      "Wie geht es Ihnen?",
      "Am 3. Mai ist z. B. frei.",
    ]);
  });
  it("names the recordings after voice and text", () => {
    expect(recordingName("A", "Guten Tag!")).toMatch(/^f[0-9a-f]{8}$/);
    expect(recordingName("B", "Guten Tag!")).not.toBe(`h${recordingName("A", "Guten Tag!").slice(1)}`);
  });
});
