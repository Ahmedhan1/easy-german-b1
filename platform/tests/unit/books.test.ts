import { describe, expect, test } from "vitest";
import { type BookMap, bookWeeks, currentBook } from "../../src/web/features/books/books";
import { calendarDay, type PlanDay, volumeLevel } from "../../src/web/features/plan/volume";

const MAP: BookMap = {
  lv: { A1: [1, 2], C1: ["C1"] },
  b: { 1: ["A1.1", "Erste Schritte"], 2: ["A1.2", "Alltag"], C1: ["C1", "Interaktiv"] },
  gram: {},
  pub: { A1: [["NW-A1", "Netzwerk", "Klett", "/band101/"]] },
  ch: { 1: [["Hallo!"], ["Tschüss!"]], 2: [["Morgen"]], C1: [["Arbeit"], ["Stadt"]] },
};
const at = (states: Parameters<typeof currentBook>[2], level = "A1", isTrial = false) =>
  currentBook(MAP, level, states, isTrial);

describe("the book a student is in", () => {
  test("is the first chapter of the level for a new student", () => {
    const start = at([]);
    expect(start).toMatchObject({ isNew: true, book: { code: "A1.1", chapter: { number: 1, title: "Hallo!" } } });
    expect(start?.book.href).toBe("/api/me/books?to=%2Fband1%2F%23k1");
    expect(start?.shelf.map(({ title }) => title)).toEqual(["Alltag", "Netzwerk"]);
  });
  test("is the one opened last; the others are listed", () => {
    const states = [
      { band: 2, kap: 1, done: 0 },
      { band: 101, kap: 0, done: 4 },
      { band: 7, kap: 3, done: 2 },
    ];
    expect(at(states)).toMatchObject({
      isNew: false,
      chapters: 1,
      book: { code: "A1.2" },
      others: [{ title: "Netzwerk" }],
    });
  });
  test("moves on to the next book of the level when it is finished", () => {
    expect(at([{ band: 1, kap: 2, done: 2 }])?.book).toMatchObject({ code: "A1.2", chapter: { number: 1 } });
    const all = [
      { band: 2, kap: 1, done: 1 },
      { band: 1, kap: 2, done: 2 },
    ];
    expect(at(all)?.book.code).toBe("A1.2");
  });
  test("has units instead of chapters when it comes from a publisher", () => {
    const current = at([{ band: 101, kap: 0, done: 4 }]);
    expect(current).toMatchObject({ done: 4, chapters: 0, book: { title: "Netzwerk" } });
    expect(current?.book.chapter).toBeUndefined();
  });
  test("is part of the app for C1", () => {
    expect(at([{ band: "C1", kap: 2, done: 1 }], "C1")?.book).toMatchObject({ href: "#book/2", place: ["book", 2] });
  });
  test("is one of our own in the free trial", () => {
    expect(at([{ band: 101, kap: 0, done: 4 }], "A1", true)).toMatchObject({ isNew: true, book: { code: "A1.1" } });
  });
  test("does not exist for a level without books", () => expect(at([], "C2")).toBeNull());
});

const day = (n: number, w: number, ...books: string[]): PlanDay => ({
  ...{ n, w, kind: "study", title: "", goal: "", img: "", min: 0, out: [] },
  tasks: [{ k: "gram", s: "", t: "Artikel", m: 5 }, ...books.map((t) => ({ k: "book", s: "", t, m: 5 }))],
});

describe("the chapters of the plan", () => {
  const volume = { d: [day(1, 1, "Kapitel 1"), day(2, 1, "Kapitel 2", "Kapitel 3"), day(8, 2, "Kapitel 4")] };
  const state = { ok: true, v: "a1-60-8", n: 2, pos: 2, map: [{ n: 1, d: 1 }, { n: 2 }] };
  test("are sorted by week and know what is done", () => {
    const plan = bookWeeks(volume, {
      ...state,
      day: { w: 1, tasks: [{ t: "Kapitel 2", ok: true }, { t: "Kapitel 3" }] },
    });
    expect(plan).toMatchObject({ week: 1, today: 2 });
    expect(plan?.weeks.map(([week, chapters]) => [week, chapters.map(({ t, isDone }) => `${t} ${isDone}`)])).toEqual([
      [1, ["Kapitel 1 true", "Kapitel 2 true", "Kapitel 3 false"]],
      [2, ["Kapitel 4 false"]],
    ]);
  });
  test("are left out for a plan without books", () => {
    expect(bookWeeks({ d: [day(1, 1)] }, { ...state, day: { w: 1, tasks: [] } })).toBeNull();
  });
});

describe("the volumes of a plan", () => {
  test("have a level", () => {
    expect(["a1-60-8", "exam-b1", "club-c1", "career", "kids"].map(volumeLevel)).toEqual([
      "A1",
      "B1",
      "C1",
      undefined,
      undefined,
    ]);
  });
  test("follow each other in the calendar", () => {
    const volumes = ["a1-60-8", "a2-90-12", "career"];
    const now = Date.parse("2026-03-07T12:00:00Z");
    expect(calendarDay(volumes, "a1-60-8", "2026-01-01", now)).toBe(66);
    expect(calendarDay(volumes, "a2-90-12", "2026-01-01", now)).toBe(6);
    expect(calendarDay(volumes, "career", "2026-01-01", now)).toBe(-84);
    expect(calendarDay(volumes, "a1-60-8", null, now)).toBe(0);
  });
});
