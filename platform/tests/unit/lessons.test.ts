import { describe, expect, test } from "vitest";
import { compareWords } from "../../src/web/features/lessons/compare-words";
import { findPassage, germanRuns, markedWords, transformations } from "../../src/web/features/lessons/german-runs";
import { answerForServer, countOf, isRight, type Question } from "../../src/web/features/lessons/lessons";

const marks = (wanted: string, given: string, spoken?: boolean) =>
  compareWords(wanted, given, spoken).words.map(({ is }) => is);

describe("comparing a dictation", () => {
  test("full stops do not count, capitals do", () => {
    expect(compareWords("Ich wohne in Köln.", "Ich wohne in Köln").score).toBe(100);
    expect(marks("Meine Familie ist groß.", "Meine familie ist groß")).toEqual(["right", "case", "right", "right"]);
  });
  test("a word left out does not make the following ones wrong", () => {
    expect(marks("Ich habe zwei Brüder", "Ich habe Brüder")).toEqual(["right", "right", "missing", "right"]);
  });
  test("a word said once counts once", () => {
    expect(compareWords("die Mutter und die Tante", "die Mutter").score).toBe(40);
  });
  test("nothing written is 0, and capitals cannot be heard", () => {
    expect(compareWords("Guten Tag", "").score).toBe(0);
    expect(compareWords("Guten Tag", "guten tag", true).score).toBe(100);
  });
});

describe("German inside Arabic explanations", () => {
  const german = (text: string) => germanRuns(text).flatMap((run) => (run.german ? [run.text] : []));
  test("is found with its endings, and nothing gets lost", () => {
    const text = "الفعل في المركز الثاني: Ich komme (aus Ägypten). النهاية -en";
    expect(german(text)).toEqual(["Ich komme (aus Ägypten).", "-en"]);
    expect(
      germanRuns(text)
        .map((run) => run.text)
        .join(""),
    ).toBe(text);
  });
  test("a text without Arabic stays whole", () => {
    expect(germanRuns("Der Mann kommt.")).toEqual([{ text: "Der Mann kommt.", german: false }]);
  });
  test("a changed sentence is a line of its own", () => {
    expect(transformations("مثال: Ich kaufe den Mantel. ← Ich kaufe ihn.")).toEqual([
      "مثال: ",
      { from: "Ich kaufe den Mantel.", to: "Ich kaufe ihn." },
    ]);
  });
});

test("the words of the rule are marked, and the passage is found in its text", () => {
  expect(markedWords("Er [[hat]] Zeit")).toEqual([
    { text: "Er ", marked: false },
    { text: "hat", marked: true },
    { text: " Zeit", marked: false },
  ]);
  expect(findPassage("Heute kommt sie nicht.", "Kommt [[sie]] nicht.")).toEqual({
    before: "Heute ",
    passage: "kommt [[sie]] nicht.",
    after: "",
  });
  expect(findPassage("Heute.", "Morgen.")).toBeNull();
});

describe("questions", () => {
  const order: Question = {
    t: "order",
    o: [
      ["die", 0],
      ["Frau", 1],
      ["und", 2],
      ["die", 3],
    ],
  };
  test("two equal parts of a sentence may change places", () => {
    expect(isRight(order, [3, 1, 2, 0])).toBe(true);
    expect(isRight(order, [1, 0, 2, 3])).toBe(false);
    expect(isRight(order, [0, 1, 2])).toBe(false);
  });
  test("the server gets texts, because the places differ from page to page", () => {
    expect(answerForServer(order, [0, 1])).toEqual(["die", "Frau"]);
    expect(answerForServer({ o: ["ja", "nein"] }, 1)).toBe("nein");
    expect(answerForServer({ t: "rf" }, 1)).toBe(1);
    expect(answerForServer({ o: ["ja"] }, undefined)).toBeNull();
  });
  test("right or wrong comes without options", () => {
    const question: Question = { t: "rf", q: "Karim wohnt in Köln.", a: 0 };
    expect([isRight(question, 0), isRight(question, 1), isRight(question, undefined)]).toEqual([true, false, false]);
    expect(answerForServer(question, 1)).toBe(1);
  });
  test("a lesson that opens later knows how many questions it has", () => {
    expect(countOf({ cnt: { q: 6 } }, "q")).toBe(6);
    expect(countOf({ q: [1, 2] } as { cnt?: undefined }, "q")).toBe(2);
  });
});
