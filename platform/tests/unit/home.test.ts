import { describe, expect, test } from "vitest";
import { byDay, timeOf } from "../../src/web/features/contact/slots";
import {
  builderLevels,
  builderTotal,
  categoriesOf,
  findableLevels,
  matchingPackages,
  savingOf,
} from "../../src/web/features/home/packages";

const offer = (id: string, price_new: number, rest: object = {}) => ({ id, name: id, price_new, ...rest });
const OFFERS = [
  offer("a1", 999, { category: "level", price_old: 1500, ent: { levels: ["A1"] } }),
  offer("a1-trainer", 2199, { category: "level", ent: { levels: ["A1"], trainer: true, sessions: 12 } }),
  offer("choose", 1899, { ent: { pick: ["A1", "A2"], levels: [], trainer: true } }),
  offer("all", 3999, { ent: { levels: ["A1", "A2", "B1"] } }),
  offer("kids", 499, { category: "kids", ent: { levels: ["A1"] } }),
  offer("c1", 1999, { category: "level", ent: { levels: ["C1"] } }),
  offer("later", 100, { coming_soon: true, ent: { levels: ["B2"] } }),
];

describe("the packages on the home page", () => {
  const found = (level: string, mode: "alone" | "trainer" | "several") =>
    matchingPackages(OFFERS, level, mode).map(({ id }) => id);

  test("are found by level and way of studying, the cheapest first", () => {
    expect(found("A1", "alone")).toEqual(["a1"]);
    expect(found("A1", "trainer")).toEqual(["choose", "a1-trainer"]);
    expect(found("A2", "several")).toEqual(["all"]);
    expect(found("B2", "alone")).toEqual([]);
  });
  test("offer only levels and tabs that hold something", () => {
    expect(findableLevels(OFFERS)).toEqual(["A1", "A2", "B1", "C1"]);
    expect(categoriesOf(OFFERS)).toEqual(["level", "bundle", "kids", "builder"]);
    expect(categoriesOf([])).toEqual(["builder"]);
  });
  test("show a saving only when there is one", () => {
    expect(OFFERS.slice(0, 2).map(savingOf)).toEqual([33, 0]);
  });
});

describe("a package put together", () => {
  const prices = {
    levels: { A1: 1000, A2: 2000 },
    addons: [
      { id: "trainer", name: "", price: 500, per_level: true },
      { id: "exam", name: "", price: 300 },
    ],
    discounts: { 2: 10 },
  };
  test("costs its levels and extras, less the discount for several levels", () => {
    const total = (levels: string[], extras: string[]) => {
      const { list, discount, total } = builderTotal(prices, prices.levels, { levels, extras });
      return [list, discount, total];
    };
    expect(total([], [])).toEqual([0, 0, 0]);
    expect(total([], ["trainer"])).toEqual([500, 0, 500]);
    expect(total(["A1"], ["exam"])).toEqual([1300, 0, 1300]);
    expect(total(["A1", "A2"], ["trainer", "exam"])).toEqual([4300, 10, 3870]);
  });
  test("takes the price of C1 from its package while it has none of its own", () => {
    expect(builderLevels(prices, OFFERS)).toEqual({ A1: 1000, A2: 2000, C1: 1999 });
    expect(builderLevels({ levels: { C1: 5 } }, OFFERS)).toEqual({ C1: 5 });
  });
});

test("free times stand under their day in Cairo", () => {
  const slots = [
    { id: 1, starts_at: "2026-12-28T16:00:00Z" },
    { id: 2, starts_at: "2026-12-28T22:30:00Z" },
  ];
  expect(byDay(slots, "en").map(([day, times]) => [day, times.length])).toEqual([
    ["Monday 28 December", 1],
    ["Tuesday 29 December", 1],
  ]);
  expect(slots.map((slot) => timeOf(slot, "en"))).toEqual(["18:00", "0:30"]);
});
