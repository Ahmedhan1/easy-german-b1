import { describe, expect, test } from "vitest";
import { checkWriting, countWords } from "../../src/web/features/lessons/check-writing";
import { compareWords } from "../../src/web/features/lessons/compare-words";
import { levelsOf, partBefore, partsOf, playlistAddress } from "../../src/web/features/lessons/film-address";
import { questionsFor } from "../../src/web/features/lessons/film-questions";
import { findPassage, germanRuns, markedWords, transformations } from "../../src/web/features/lessons/german-runs";
import { answerForServer, countOf, isRight, type Question } from "../../src/web/features/lessons/lessons";
import {
  ankiFile,
  checkTyped,
  type DeckWord,
  type NewWord,
  newWords,
  withGap,
} from "../../src/web/features/lessons/vocabulary";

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

describe("the check while writing", () => {
  const task = { lv: "A1", words: [5, 40] as [number, number], model: "Liebe Frau Wagner,\nes tut mir leid." };
  const failed = (text: string, other = task) =>
    checkWriting(text, other).flatMap(({ what, ok }) => (ok ? [] : [what]));
  test("a complete letter has no open point", () => {
    expect(failed("Liebe Frau Wagner,\nich bin krank und komme nicht. Bis Montag!\nViele Grüße\nLina")).toEqual([]);
  });
  test("an empty text has every point open", () => {
    expect(failed("")).toEqual(["length", "greeting", "closing", "connectors", "capitals"]);
  });
  test("a sentence that starts small is found, and a text that is no letter needs no greeting", () => {
    expect(failed("Ich wohne hier und arbeite viel. ich mag das.", { ...task, model: "Ich finde, dass" })).toEqual([
      "capitals",
    ]);
  });
  test("higher levels need more connectors", () => {
    const text = "Ich komme nicht, weil ich krank bin.";
    expect(failed(text, { ...task, lv: "B2", model: "" })).toEqual(["connectors"]);
  });
  test("a word with a hyphen is one word", () => {
    expect(countWords("Ich schreibe eine E-Mail.")).toBe(4);
  });
});

describe("the vocabulary trainer", () => {
  const word = (de: string, g = ""): DeckWord => ({ de, g, ar: "حقيبة", en: "bag", s: { b: 0, d: 0 } });
  test("a typed word is right without umlauts, with or without its article", () => {
    const key = word("Schlüssel", "der Schlüssel, die Schlüssel");
    expect(checkTyped(key, "der Schlüssel")).toEqual({ right: true, solution: "der Schlüssel" });
    expect(checkTyped(key, " Schluessel. ")).toEqual({ right: true, solution: "der Schlüssel", hint: "capitals" });
    expect(checkTyped(key, "Schlüssel")).toEqual({ right: true, solution: "der Schlüssel", hint: "article" });
    expect(checkTyped(key, "die Schlüssel").right).toBe(false);
    expect(checkTyped(word("Guten Morgen!"), "Guten Morgen")).toEqual({ right: true, solution: "Guten Morgen!" });
  });
  test("the entry does not give the word away", () => {
    expect(withGap(word("Tasche", "die Tasche, die Taschen"))).toBe("die …, die …n");
  });
  test("new words come once, and only those that are not in the list", () => {
    const pool = ["a", "b", "a", "c", "d"].map((de): NewWord => [de, "", "", ""]);
    expect(newWords(pool, (de) => de === "b", 2).map(([de]) => de)).toEqual(["a", "c"]);
  });
  test("the file for Anki has one line for each word", () => {
    const lines = ankiFile([word("Tasche", "die Tasche\tdie Taschen")])
      .trim()
      .split("\n");
    expect(lines[0]).toBe("#separator:tab");
    expect(lines.at(-1)).toBe("Tasche\tحقيبة – bag\tdie Tasche die Taschen");
  });
});

describe("films", () => {
  test("a playlist runs in parts of 50, and belongs to every level of its range", () => {
    const vids = Array.from({ length: 120 }, (_, number) => `v${number}`);
    expect(partsOf(vids).map((part) => part.length)).toEqual([50, 50, 20]);
    expect(playlistAddress({ vids }, 1)).toMatch(/embed\/v50\?playlist=v50,.*,v99$/);
    expect(levelsOf({ lv: "B2", range: "B2–C1" })).toEqual(["B2", "C1"]);
    expect(levelsOf({ lv: "A1" })).toEqual(["A1"]);
  });
  test("a part is heard again from the last stop, but not more than 25 seconds", () => {
    expect([0, 1, 2].map((at) => partBefore([10, 30, 90], at))).toEqual([0, 10, 65]);
  });
  test("the questions: about what was said, else about words, else something to say", () => {
    const heard = questionsFor(
      100,
      [
        [5, "g", ["Haus", "Auto", "Hund"], "Das … ist groß."],
        [20, "s", ["Ja.", "Nein.", "Gut."], "Ja."],
      ],
      [],
      [],
      "ar",
    );
    expect(heard.map(({ second, kind, german }) => [second, kind, german])).toEqual([
      [5, "gap", "Das … ist groß."],
      [20, "sentence", undefined],
    ]);
    expect(heard[0]?.options?.find(({ right }) => right)?.text).toBe("Haus");
    const words = ["a", "b", "c"].map((de): [string, string, string] => [de, `ar ${de}`, `en ${de}`]);
    for (const { kind, german, options } of questionsFor(100, [], words, [], "en")) {
      expect(kind).toBe("meaning");
      expect(options).toHaveLength(3);
      expect(options?.find(({ right }) => right)?.text).toBe(`en ${german}`);
    }
    expect(questionsFor(100, [], [], [["Ich finde …"]], "en").map(({ german }) => german)).toEqual(
      Array(3).fill("Ich finde …"),
    );
  });
});
