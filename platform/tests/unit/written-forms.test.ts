import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { answerForTrainer, answerKey, isRight, type Question, withoutAnswer } from "../../src/course/questions";
import { isWrittenRight } from "../../src/shared/typed-answer";
import { answerForServer, isAnswered, isRight as isRightHere } from "../../src/web/features/lessons/lessons";

const CONTENT = join(import.meta.dirname, "../../../10_platform");
interface Topic {
  id: string;
  q: (Question & { t?: string; q?: string; o?: string[] })[];
  n: Record<"ar" | "en" | "de", string>[];
  y: string;
}
const { topics } = JSON.parse(readFileSync(join(CONTENT, "public/learn/grammar.json"), "utf8")) as { topics: Topic[] };
const ARABIC = /[\u0621-\u064a]/;

describe("a form the student writes", () => {
  it("counts without German letters, with a point and with spaces around it", () => {
    for (const answer of ["fährt", " fährt ", "faehrt", "fährt.", "Fährt"])
      expect(isWrittenRight("Er ___ gern Rad.", ["fährt"], answer), answer).toBe(true);
    for (const answer of ["fahrt", "fähr", "", " ", "er fährt"])
      expect(isWrittenRight("Er ___ gern Rad.", ["fährt"], answer), answer).toBe(false);
  });

  it("needs the capital letter of a noun, but not at the start of a sentence", () => {
    expect(isWrittenRight("drei ___ (das Buch)", ["Bücher"], "bücher")).toBe(false);
    expect(isWrittenRight("drei ___ (das Buch)", ["Bücher"], "Buecher")).toBe(true);
    expect(isWrittenRight("___ kommst du?", ["Woher"], "woher")).toBe(true);
    expect(isWrittenRight("Hast du kein Rad? – ___, ich habe eins.", ["Doch"], "doch")).toBe(true);
  });

  const gap: Question = { t: "gap", q: "Es regnet, ___ bleibe ich hier.", o: ["deshalb", "daher"], x: { en: "why" } };

  it("is marked by the server, which does not give the answer away", () => {
    expect(withoutAnswer(gap, "seed")).toEqual({ t: "gap", q: gap.q });
    expect(isRight(gap, "daher")).toBe(true);
    for (const wrong of ["weil", "", null, undefined, 0, ["deshalb"], {}, "deshalb".padEnd(200, " ")])
      expect(isRight(gap, wrong), String(wrong)).toBe(false);
    expect(answerKey(gap)).toEqual({ a: "deshalb", x: { en: "why" } });
    expect(answerForTrainer(gap, "weil", "en")).toEqual([gap.q, "weil", 0, "deshalb"]);
  });

  it("is marked the same way in the browser and sent as it was written", () => {
    expect(isRightHere(gap, "Daher")).toBe(true);
    expect(isRightHere(gap, "weil")).toBe(false);
    expect(isAnswered("")).toBe(false);
    expect(isAnswered("x")).toBe(true);
    expect(answerForServer(gap, "daher")).toBe("daher");
    expect(answerForServer(gap, undefined)).toBeNull();
  });
});

describe("the grammar topics", () => {
  it("each have at least two forms to write, one gap each, explained in three languages", () => {
    for (const { id, q } of topics) {
      const gaps = q.filter(({ t }) => t === "gap");
      expect(gaps.length, id).toBeGreaterThanOrEqual(2);
      for (const { q: sentence = "", o = [], x } of gaps) {
        expect(sentence.split("___").length, sentence).toBe(2);
        expect(isWrittenRight(sentence, o, o[0] ?? ""), sentence).toBe(true);
        expect(ARABIC.test(sentence), sentence).toBe(false);
        expect(ARABIC.test(x?.ar ?? ""), sentence).toBe(true);
        expect(x?.en && x.de && !ARABIC.test(x.en + x.de), sentence).toBeTruthy();
      }
    }
  });

  it("each name at least two exceptions or distinctions and the difference from Arabic", () => {
    for (const { id, n, y } of topics) {
      expect(n.length, id).toBeGreaterThanOrEqual(2);
      for (const { ar, en, de } of n) {
        expect(ARABIC.test(ar), ar).toBe(true);
        expect(!!en && !!de && !ARABIC.test(en + de), en).toBe(true);
      }
      expect(ARABIC.test(y), id).toBe(true);
    }
  });
});
