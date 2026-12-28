import { describe, expect, it } from "vitest";
import {
  chapterToGoOn,
  isRightSentence,
  isSameSentence,
  mixedParts,
  PAGES,
  shownWord,
  spokenWord,
  withResult,
} from "../../src/web/features/c1-book/book";

describe("the progress in the C1 book", () => {
  it("keeps the best score of a page", () => {
    const first = withResult(undefined, "text", 80, 1);
    expect(withResult(first, "text", 40, 2)).toEqual({ st: { text: 80 }, at: 2 });
    expect(withResult(first, "text", 100, 2).st).toEqual({ text: 100 });
  });

  it("finishes a chapter with its sixth page, once", () => {
    let chapter = withResult(undefined, "start", 100, 1);
    for (const page of PAGES.slice(1, -1)) chapter = withResult(chapter, page, 60, 2);
    expect(chapter.done).toBeUndefined();
    chapter = withResult(chapter, "speak", 100, 3);
    expect(chapter.done).toBe(3);
    expect(withResult(chapter, "text", 90, 9).done).toBe(3);
  });

  it("goes on where the student was last, then with the first open chapter", () => {
    expect(chapterToGoOn({}, 16)).toBe(1);
    expect(chapterToGoOn({ 2: { st: { start: 100 }, at: 5 }, 7: { st: { start: 100 }, at: 9 } }, 16)).toBe(7);
    expect(chapterToGoOn({ 1: { st: { start: 100 }, done: 5, at: 5 } }, 16)).toBe(2);
    expect(chapterToGoOn({ 1: { st: { start: 1 }, done: 1, at: 1 } }, 1)).toBe(1);
  });
});

describe("the exercises of the C1 book", () => {
  it("never shows the parts of a sentence in the right order", () => {
    const parts = ["Der Umgang", "ist", "entscheidend"];
    const asWritten = { shuffled: (texts: string[]) => texts.map((text, index): [string, number] => [text, index]) };
    expect(mixedParts(asWritten, parts, "1b0")).toEqual([2, 1, 0]);
  });

  it("accepts other word orders that are correct German", () => {
    const parts = ["Man hätte", "den Akku", "auch", "verschrauben können"];
    expect(isRightSentence(parts, [0, 1, 2, 3])).toBe(true);
    expect(isRightSentence(parts, [0, 2, 1, 3])).toBe(true);
    expect(isRightSentence(parts, [1, 0, 2, 3])).toBe(false);
  });

  it("counts a rephrased sentence with extra words as another one", () => {
    expect(isSameSentence("Trotz des Regens kam er.", "Trotz des Regens kam er.", 100)).toBe(true);
    expect(isSameSentence("Trotz des Regens kam er.", "Trotz des starken Regens kam er.", 100)).toBe(false);
  });

  it("says nouns with their article", () => {
    const noun: [string, string, string, string] = ["Ablauf", "der Ablauf, Abläufe", "", ""];
    expect([spokenWord(noun), shownWord(noun)]).toEqual(["der Ablauf", "der Ablauf, Abläufe"]);
    expect(spokenWord(["haften", "haften, haftete", "", ""])).toBe("haften");
  });
});
