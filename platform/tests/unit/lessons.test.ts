import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { checkWriting, countWords } from "../../src/web/features/lessons/check-writing";
import { compareWords } from "../../src/web/features/lessons/compare-words";
import { levelsOf, partBefore, partsOf, playlistAddress } from "../../src/web/features/lessons/film-address";
import { questionsFor, type WatchTask, watchTaskFor } from "../../src/web/features/lessons/film-questions";
import {
  examplesApart,
  findPassage,
  germanRuns,
  markedWords,
  transformations,
} from "../../src/web/features/lessons/german-runs";
import { answerForServer, countOf, isRight, type Question, type Word } from "../../src/web/features/lessons/lessons";
import {
  answersOf,
  contentsFor,
  enter,
  examOf,
  isWorkedOn,
  type MockContents,
  type Module,
  moveOn,
  newSheet,
  resultOf,
  wantedMock,
} from "../../src/web/features/lessons/mock-exam";
import {
  ankiFile,
  checkTyped,
  type DeckWord,
  type NewWord,
  newWords,
  withGap,
} from "../../src/web/features/lessons/vocabulary";
import { usedWords, wordQuestions } from "../../src/web/features/lessons/work-words";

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

describe("the tasks for watching a film whose spoken text nobody proved", () => {
  const levels = JSON.parse(
    readFileSync(join(import.meta.dirname, "../../../10_platform/public/app/watch.json"), "utf8"),
  ) as Record<string, WatchTask[]>;
  test("every level has at least six, each with its own check in three languages", () => {
    expect(Object.keys(levels)).toEqual(["A1", "A2", "B1", "B2", "C1"]);
    for (const tasks of Object.values(levels)) {
      expect(new Set(tasks.map(({ de }) => de)).size).toBe(tasks.length);
      expect(tasks.length).toBeGreaterThanOrEqual(6);
      for (const { de, ar, en, ck } of tasks)
        for (const text of [de, ar, en, ck.de, ck.ar, ck.en]) expect(text).toBeTruthy();
    }
  });
  test("a film always brings the same one, and the next film of the lesson another", () => {
    const tasks = levels.A1 ?? [];
    expect(watchTaskFor(tasks, "a1-markt", 0)).toBe(watchTaskFor(tasks, "a1-markt", 0));
    expect(watchTaskFor(tasks, "a1-markt", 1)).not.toBe(watchTaskFor(tasks, "a1-markt", 0));
    expect(watchTaskFor([], "a1-markt", 0)).toBeUndefined();
  });
});

describe("mock exams", () => {
  const lesson = (id: string, lv = "A1") => ({ id, lv });
  const contents = {
    texts: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
      ...lesson(`t${n}`),
      q: [
        { t: "mc", q: "Wer?", o: ["Ali", "Mona"], a: 1 },
        { t: "order", o: ["a", "b"] },
        { t: "rf", q: "Er ist da.", a: 0 },
      ],
    })),
    dialogues: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ ...lesson(`d${n}`), q: [["Wo?", ["Hier", "Dort"], 0]] })),
    writing: [1, 2, 3, 4].map((n) => ({ ...lesson(`w${n}`), t: "Schreib!", words: [20, 40] })),
    speaking: [1, 2, 3].map((n) => ({ ...lesson(`s${n}`), t: { de: "Sprich!", en: "Speak!" } })),
  } as unknown as MockContents;

  test("the four exams of a level share no text and no writing task", () => {
    const sheets = [1, 2, 3, 4].map((number) => newSheet("A1", number, contents, "seed").items);
    const used = sheets.flatMap(({ r, h, w }) => [...r, ...h, w]);
    expect(used).toHaveLength(20);
    expect(new Set(used).size).toBe(20);
  });

  test("only open lessons whose answers are here can be part of an exam", () => {
    const [first, second, ...others] = contents.texts;
    const texts = [{ ...first, lock: 1 }, { ...second, kx: 1 }, ...others] as MockContents["texts"];
    expect(contentsFor("A1", { ...contents, texts }).texts).toHaveLength(6);
    expect(contentsFor("B1", contents).writing).toEqual([]);
  });

  test("the result counts reading and listening only, and needs every dialogue to be heard", () => {
    const sheet = newSheet("A1", 1, contents, "seed");
    const exam = examOf(sheet, contents);
    if (!exam) throw new Error("no exam");
    expect(exam.questions.map(({ key }) => key)).toEqual(["r:t1:0", "r:t1:2", "r:t2:0", "r:t2:2", "h:d1:0", "h:d2:0"]);
    expect(resultOf(sheet, exam)).toEqual({ parts: { Lesen: 0, Hören: 0 }, total: 0, reached: false });
    expect(isWorkedOn(sheet, exam)).toBe(false);
    const ans = { "r:t1:0": 1, "r:t1:2": 0, "r:t2:0": 0, "r:t2:2": 0, "h:d1:0": 0, "h:d2:0": 0 };
    expect(resultOf({ ...sheet, ans, plays: { d1: 2 } }, exam)).toMatchObject({ total: 88, reached: false });
    expect(resultOf({ ...sheet, ans, plays: { d1: 2, d2: 1 } }, exam).reached).toBe(true);
    expect(isWorkedOn({ ...sheet, ans }, exam)).toBe(true);
    expect(answersOf({ ...sheet, ans: { "r:t1:0": 0 } }, exam).q[0]).toEqual(["Lesen: Wer?", "Ali", false, "Mona"]);
  });

  test("when the time of a module is over the exam goes on, and stays at the last one", () => {
    const modules: Module[] = ["Lesen", "Hören"];
    const sheet = enter(newSheet("A1", 1, contents, "seed"), "Lesen", 0);
    expect(sheet.end.Lesen).toBe(15 * 60_000);
    expect(moveOn(sheet, modules, 1000)).toBe(sheet);
    const later = moveOn(sheet, modules, 15 * 60_000);
    expect(later).toMatchObject({ mod: "Hören", end: { Hören: 25 * 60_000 } });
    expect(moveOn(later, modules, 26 * 60_000).mod).toBe("Hören");
    // opening a module again does not give new time
    expect(enter(later, "Lesen", 20 * 60_000).end.Lesen).toBe(15 * 60_000);
  });

  test("a link without a number opens the running exam, else the first open one", () => {
    const sheet = (done: boolean, started = true) => ({ ...newSheet("A1", 1, contents, "seed"), done, started });
    expect(wantedMock([null, null, null, null])).toBe(1);
    expect(wantedMock([sheet(true), null, sheet(false), null])).toBe(3);
    expect(wantedMock([sheet(true), null, null, null])).toBe(2);
    expect(wantedMock([sheet(true), sheet(true), sheet(true), sheet(true)])).toBe(1);
  });
});

describe("German for work", () => {
  const words: Word[] = ["eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht"].map((german) => [
    german,
    `ar-${german}`,
    german === "acht" ? "en-drei" : `en-${german}`,
  ]);

  test("each word is asked with the meanings of two others, never twice the same one", () => {
    const questions = wordQuestions(words, ([, , english]) => english);
    expect(questions[0]).toEqual({ t: "mc", q: "eins", o: ["en-eins", "en-vier", "en-drei"], a: 0 });
    // "drei" and "acht" mean the same here: a question with both would have two right answers
    expect(questions.every(({ o = [] }) => new Set(o).size === 3)).toBe(true);
    expect(wordQuestions(words, ([, arabic]) => arabic)).toHaveLength(8);
  });

  test("the wanted words of a text are found in capitals and inside of longer words", () => {
    expect(usedWords(["Urlaub", "weil", "passt"], "Ein Urlaubsantrag, WEIL ich reise")).toEqual(["Urlaub", "weil"]);
  });
});

describe("German examples in an Arabic explanation", () => {
  test("stand on lines of their own, whole and in their order", () => {
    expect(examplesApart("بلا تغيير: das Mädchen – die Mädchen. والعكس: zwei Bücher، وليس zwei Buch.")).toEqual([
      { text: "بلا تغيير:", example: false },
      { text: "das Mädchen – die Mädchen.", example: true },
      { text: "والعكس: zwei Bücher، وليس zwei Buch.", example: false },
    ]);
    expect(examplesApart("حوّل الظرف: Er reagierte schnell ← seine schnelle Reaktion.")[1]).toEqual({
      text: "Er reagierte schnell → seine schnelle Reaktion.",
      example: true,
    });
  });

  test("stay in the line when an Arabic note belongs to them, and other languages stay as they are", () => {
    for (const text of ["قارن: Ich hatte lange Zeit (ماضٍ) وغيره", "No ending: ich kann, er kann, wir können."])
      expect(examplesApart(text)).toEqual([{ text, example: false }]);
  });
});
