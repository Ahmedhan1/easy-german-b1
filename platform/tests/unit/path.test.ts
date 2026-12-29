import { describe, expect, it } from "vitest";
import { chaptersOfWeek, homeworkByWeek } from "../../src/web/features/path/path";

const chapters = (count: number): [string][] => Array.from({ length: count }, (_, index) => [`Kapitel ${index + 1}`]);
const map = {
  lv: { A1: [1, 2], C1: ["C1" as const] },
  b: { 1: ["A1.1", "Erste Schritte"], 2: ["A1.2", "Alltag"], C1: ["C1.1", "Horizonte"] } as Record<
    string,
    [string, string]
  >,
  gram: {},
  pub: {},
  ch: { 1: chapters(5), 2: chapters(5), C1: chapters(12) },
};

describe("the chapters of the interactive books in the weeks of the course", () => {
  it("spreads them in reading order and leaves none out", () => {
    const weeks = [1, 2, 3, 4].map((week) => chaptersOfWeek({ map, states: [] }, "A1", week, 4));
    expect(weeks.map((week) => week?.count)).toEqual([2, 3, 2, 3]);
    expect(weeks[2]?.parts).toEqual([{ code: "A1.2", from: 1, to: 2 }]);
  });

  it("names both books of a week that lies across them", () => {
    const [week] = [chaptersOfWeek({ map, states: [] }, "A1", 2, 3)];
    expect(week?.parts).toEqual([
      { code: "A1.1", from: 4, to: 5 },
      { code: "A1.2", from: 1, to: 1 },
    ]);
  });

  it("goes on with the first chapter that is not finished", () => {
    const states = [{ band: 1, kap: 2, done: 1, dk: [1] }];
    const week = chaptersOfWeek({ map, states }, "A1", 1, 4);
    expect(week).toMatchObject({ done: 1, count: 2 });
    expect(decodeURIComponent(week?.next.href ?? "")).toContain("/band1/#k2");
  });

  it("opens the C1 book inside the app", () => {
    expect(chaptersOfWeek({ map, states: [] }, "C1", 3, 12)?.next.place).toEqual(["book", 3]);
  });

  it("has nothing for a level without books, or with fewer chapters than weeks", () => {
    expect(chaptersOfWeek({ map, states: [] }, "B2", 1, 12)).toBeNull();
    expect(chaptersOfWeek({ map, states: [] }, "A1", 1, 12)).toBeNull();
  });
});

it("counts the required homework of each week, and what is handed in", () => {
  const weeks = homeworkByWeek([
    { week: 1, required: 1, status: "submitted" },
    { week: 1, required: 1, status: "open" },
    { week: 1, required: 0, status: "open" },
    { week: 2, required: 1, status: "reviewed" },
    { required: 1, status: "open" },
  ]);
  expect([...weeks]).toEqual([
    [1, { done: 1, all: 2 }],
    [2, { done: 1, all: 1 }],
  ]);
});
