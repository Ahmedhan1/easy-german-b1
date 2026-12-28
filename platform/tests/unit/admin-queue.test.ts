import { describe, expect, test } from "vitest";
import { bookPlaces } from "../../src/web/features/admin/book-places";
import { gradeOf, type LevelExam, partsNotReady } from "../../src/web/features/admin/queue";
import { placeInText } from "../../src/web/features/admin/work-place";

describe("the place of a comment", () => {
  const text = "Ich heiße Nour.\nIch bin gestern  Pizza gegessen – sie sagt’s.";

  test("a tap takes the whole word, also with ß and an apostrophe", () => {
    expect(placeInText(text, text.indexOf("iße"))?.quote).toBe("heiße");
    expect(placeInText(text, text.indexOf("sagt") + 2)?.quote).toBe("sagt’s");
    expect(placeInText(text, 0)).toEqual({ part: "t", a: 0, b: 3, quote: "Ich" });
  });

  test("a tap after a word belongs to it, between two signs to nothing", () => {
    expect(placeInText(text, 3)?.quote).toBe("Ich");
    expect(placeInText(text, text.indexOf("–") + 1)).toBeUndefined();
  });

  test("a marked part loses the spaces around it", () => {
    const from = text.indexOf("gestern") + 7;
    const place = placeInText(text, from, from + 8);
    expect(place?.quote).toBe("Pizza");
    expect(text.slice(place?.a, place?.b)).toBe("Pizza");
    expect(placeInText(text, from, from + 2)).toBeUndefined();
  });
});

describe("where a homework is in a book", () => {
  test("our own books: every exercise with its score, the first two are about the film", () => {
    const places = bookPlaces(
      '["book",3,"u4","b1"]',
      "■ Übung 3 Artikel 7/9\n   ✓ der Tisch\n■ Übung 1 Film 5/5\nÜbung 12 Brief\n■ Übung 3 noch einmal 9/9",
    );
    expect(places?.page).toBe("/band3/#u4/practice");
    expect(places?.exercises).toEqual([
      { number: 1, score: "5/5", share: 1, address: "/band3/#u4/video/w1" },
      { number: 3, score: "7/9", share: 7 / 9, address: "/band3/#u4/practice/e1" },
      { number: 12, score: "", share: undefined, address: "/band3/#u4/practice/e10" },
    ]);
  });

  test("a page of the printed book, and other volumes, open as a whole", () => {
    expect(bookPlaces(["book", 2, "17-a", "kb"], "Übung 3 1/2")).toEqual({ page: "/band2/#u=kb&p=17", exercises: [] });
    expect(bookPlaces(["book", 104, "u1"], "Übung 3 1/2")).toEqual({ page: "/band104/#u1", exercises: [] });
  });

  test("a homework from somewhere else has none", () => {
    for (const other of [null, undefined, "", "{", '["lessons","A1"]', 5])
      expect(bookPlaces(other, "")).toBeUndefined();
  });
});

test("a grade is a number from 0 to 100, and an empty field is not 0", () => {
  expect(["0", "85", "100"].map(gradeOf)).toEqual([0, 85, 100]);
  for (const typed of ["", " ", "101", "-1", "gut"]) expect(gradeOf(typed)).toBeUndefined();
});

test("passed, but not ready for the official exam: every part under 60, and parts without points", () => {
  const exam = { detail: { detail: { Lesen: 80, Hören: 59, Schreiben: 60 } } } as LevelExam;
  expect(partsNotReady(exam)).toEqual(["Hören", "Sprechen"]);
  expect(partsNotReady({ detail: null } as LevelExam)).toHaveLength(4);
});
