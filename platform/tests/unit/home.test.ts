import { describe, expect, test } from "vitest";
import { byDay, timeOf } from "../../src/web/features/contact/slots";
import {
  builderLevels,
  builderTotal,
  categoriesOf,
  findableLevels,
  inCategory,
  matchingPackages,
  partsPrice,
  savingOf,
  sharedFeatures,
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
    expect(categoriesOf(OFFERS)).toEqual(["bundle", "level", "kids", "builder"]);
    expect(categoriesOf([])).toEqual(["builder"]);
  });
  test("show a saving only when there is one", () => {
    expect(OFFERS.slice(0, 2).map(savingOf)).toEqual([33, 0]);
  });
});

describe("the bundles", () => {
  const trainer = { trainer: true, sessions: 12 };
  const one = offer("one", 4000, { category: "bundle", ent: { pick: ["A1", "A2"], ...trainer } });
  const c1 = offer("c1", 2000, { category: "level", ent: { levels: ["C1"], sessions: 0 } });
  const large = (price: number, rest: object = {}) =>
    offer("large", price, { highlight: 1, ent: { levels: ["A1", "A2", "C1"], ...trainer, sessions: 24, ...rest } });

  test("come with the highlighted one first, then from the largest to the smallest", () => {
    const offers = [one, offer("two", 9000), large(7000), c1];
    expect(inCategory(offers, "bundle").map(({ id }) => id)).toEqual(["large", "two", "one"]);
  });
  test("name the price of their levels one by one only when that is true", () => {
    expect(partsPrice([one, c1], large(8000))).toBe(10_000);
    expect(partsPrice([one, c1], large(10_000))).toBe(0);
    expect(partsPrice([one], large(8000)), "a level nobody can buy alone").toBe(0);
    expect(partsPrice([one, c1], large(8000, { sessions: 20 })), "fewer sessions than the parts").toBe(0);
    expect(partsPrice([one, c1], one)).toBe(0);
  });
  test("say what all have in common once", () => {
    const withLines = (...en: string[]) => offer("x", 1, { features: { en } });
    expect(sharedFeatures([withLines("a", "b"), withLines("b", "c")], "en")).toEqual(["b"]);
    expect(sharedFeatures([withLines("a")], "en")).toEqual([]);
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
