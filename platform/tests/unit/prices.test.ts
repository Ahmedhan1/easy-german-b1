import { DatabaseSync } from "node:sqlite";
import { describe, expect, test } from "vitest";
import { priceChange } from "../../scripts/price-change";
import { MOST_RENEWAL_PERCENT, RENEWAL_PERCENT, renewalPrice } from "../../src/shared/renewal";
import packages from "../../src/shop/default-packages.json";
import { exchangeRates, marketOf } from "../../src/shop/money";
import defaults from "../../src/site/defaults.json";
import { builderTotal, partsPrice } from "../../src/web/features/home/packages";
import type { CoursePackage } from "../../src/web/lib/config-types";

/** One country for every currency and every way a price is made. */
const COUNTRIES = ["EG", "US", "SA", "AE", "QA", "BH", "OM", "KW", "JO", "IQ", "LY", "TN", "DZ", "MA", "SY"];

/** What a trainer gets for one student, in pounds (the owner, 2 January 2027): a session, and a week's homework. */
const SESSION = 200;
const HOMEWORK_WEEK = 100;
/** No price below what the trainer gets and 30 % more. */
const FLOOR = 1.3;
const WEEKS: Record<string, number> = { pro: 13, ziel: 39, komplett: 52, exam: 9, private: 13, kids_pro: 26 };
/** In the builder a level runs for 13 weeks: the trainer marks the homework, the speaking is 12 sessions. */
const EXTRA_COST: Record<string, number> = { trainer: 13 * HOMEWORK_WEEK, speaking: 12 * SESSION };

const byId = Object.fromEntries(packages.map((item) => [item.id, item]));
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const levelSets = Array.from({ length: 2 ** LEVELS.length - 1 }, (_, place) =>
  LEVELS.filter((_level, index) => ((place + 1) >> index) & 1),
);
const combinations = levelSets.flatMap((levels) =>
  [[], ["trainer"], ["speaking"], ["trainer", "speaking"]].map((extras) => ({ levels, extras })),
);

const { builder } = defaults;
type Abroad = Record<string, number>;
function shopIn(country: string) {
  const market = marketOf(country, undefined);
  const { egp, rates } = exchangeRates(undefined);
  const own = (name: string) => ({
    USD: (builder.abroad.USD as Abroad)[name],
    SAR: (builder.abroad.SAR as Abroad)[name],
  });
  const price = (id: string) => market.planPrice(byId[id]?.price_new ?? 0, byId[id]?.prices);
  const levelPrices = Object.fromEntries([
    ...Object.entries(builder.levels).map(([level, pounds]) => [level, market.planPrice(pounds, own(level))]),
    ["C1", price("c1")],
  ]);
  const addons = builder.addons.map((extra) => ({ ...extra, price: market.planPrice(extra.price, own(extra.id)) }));
  return {
    price,
    levelPrices,
    inPounds: (amount: number) => (country === "EG" ? amount : (amount / (rates[market.currency] ?? 1)) * egp),
    total: (levels: string[], extras: string[], discounts: Record<string, number> = builder.discounts) =>
      builderTotal({ addons, discounts }, levelPrices, { levels, extras }).total,
  };
}

describe.each(COUNTRIES)("the prices in %s", (country) => {
  const { price, levelPrices, inPounds, total } = shopIn(country);

  test("pay the trainer and leave 30 % at least", () => {
    for (const { id, ent } of packages) {
      const cost = (ent.sessions ?? 0) * SESSION + (WEEKS[id] ?? 0) * HOMEWORK_WEEK;
      expect(inPounds(price(id)), id).toBeGreaterThanOrEqual(cost * FLOOR);
    }
  });

  test("do so for a renewal as well, with the largest discount the team can set", () => {
    for (const percent of [RENEWAL_PERCENT, MOST_RENEWAL_PERCENT]) {
      for (const { id, ent } of packages) {
        const cost = (ent.sessions ?? 0) * SESSION + (WEEKS[id] ?? 0) * HOMEWORK_WEEK;
        expect(inPounds(renewalPrice(price(id), percent)), id).toBeGreaterThanOrEqual(cost * FLOOR);
      }
    }
  });

  test("do so for everything that can be put together, also with 20 % off for four levels", () => {
    for (const discounts of [builder.discounts, { 2: 10, 3: 15, 4: 20 }]) {
      for (const { levels, extras } of combinations) {
        const cost = extras.reduce((sum, id) => sum + (EXTRA_COST[id] ?? 0), 0) * levels.length;
        const paid = inPounds(total(levels, extras, discounts));
        expect(paid, [...levels, ...extras].join()).toBeGreaterThanOrEqual(cost * FLOOR);
      }
    }
  });

  test("make a bundle cheaper than its parts, from the list and from the builder", () => {
    expect(price("ziel")).toBeLessThan(3 * price("pro"));
    expect(price("komplett")).toBeLessThan(4 * price("pro") + price("c1"));
    expect(price("komplett")).toBeLessThan(price("ziel") + price("pro") + price("c1"));
    const withTrainer = (levels: string[]) => total(levels, ["trainer", "speaking"]);
    expect(price("pro")).toBeLessThan(withTrainer(["A1"]));
    expect(price("ziel")).toBeLessThan(withTrainer(["A1", "A2", "B1"]));
    expect(price("komplett")).toBeLessThan(withTrainer(["A1", "A2", "B1", "B2"]));
  });

  test("make a level cheapest in the large package", () => {
    expect(price("komplett") / 5).toBeLessThan(price("ziel") / 3);
    expect(price("ziel") / 3).toBeLessThan(price("pro"));
  });

  test("rise with what is in the package, and are the same in the builder", () => {
    for (const order of [
      ["a1", "a2", "b1", "b2", "c1", "pro", "ziel", "komplett"],
      ["kids", "kids_pro"],
      ["club", "exam", "private"],
    ]) {
      const list = order.map(price);
      expect(list).toEqual([...new Set(list)].sort((one, other) => one - other));
    }
    expect(LEVELS.map((level) => levelPrices[level])).toEqual(LEVELS.map((level) => price(level.toLowerCase())));
  });

  test("name the sum of the levels one by one as the page shows it", () => {
    const shown: CoursePackage[] = packages.map(({ id, name, category, ent }) => ({
      ...{ id, name, category, price_new: price(id) },
      ent: ent as CoursePackage["ent"],
    }));
    const parts = (id: string) => partsPrice(shown, shown.find((item) => item.id === id) as CoursePackage);
    expect(parts("komplett")).toBe(4 * price("pro") + price("c1"));
    expect(parts("ziel")).toBe(3 * price("pro"));
  });
});

test("the prices of the packages with a trainer in every currency", () => {
  const ids = ["pro", "ziel", "komplett", "kids_pro"];
  expect(Object.fromEntries(COUNTRIES.map((country) => [country, ids.map(shopIn(country).price)]))).toEqual({
    EG: [6499, 16_999, 23_999, 7999],
    US: [159, 429, 599, 189],
    SA: [599, 1599, 2249, 699],
    AE: [599, 1599, 2249, 699],
    QA: [580, 1565, 2185, 690],
    BH: [60, 162, 226, 72],
    OM: [62, 165, 231, 73],
    KW: [159, 429, 599, 189],
    JO: [99, 264, 370, 120],
    IQ: [183_000, 487_000, 682_000, 221_000],
    LY: [910, 2425, 3400, 1100],
    TN: [430, 1140, 1595, 515],
    DZ: [18_900, 50_100, 70_300, 22_800],
    MA: [1285, 3415, 4790, 1550],
    SY: [159, 429, 599, 189],
  });
});

test.each(["JO", "IQ", "LY", "TN", "DZ", "MA"])("%s pays the middle between Egypt and the dollar list", (country) => {
  const { price, inPounds } = shopIn(country);
  for (const { id, price_new, prices } of packages) {
    const middle = (price_new + prices.USD * 54.3) / 2;
    expect(inPounds(price(id)) / middle, id).toBeGreaterThanOrEqual(1 - 1e-9);
    // rounded up to a round number of the currency, never far
    expect(inPounds(price(id)) / middle, id).toBeLessThan(1.07);
  }
});

test("no package names an old price, one is highlighted, and no offer runs", () => {
  expect(packages.every(({ price_old }) => price_old === 0)).toBe(true);
  expect(packages.filter(({ highlight }) => highlight).map(({ id }) => id)).toEqual(["komplett"]);
  expect(defaults.flash.active).toBe(false);
});

describe("the change of the live rows", () => {
  const live = {
    builder: { levels: { A1: 1250 }, addons: [], discounts: { 2: 5 } },
    flash: { active: true, label: { en: "It's a launch offer" }, ends_at: "2027-01-09T22:00:00.000Z" },
    hero: { title: { en: "Own title" }, sub: { en: "24/7" } },
    stats: [{ n: "1" }, { n: "2" }, { n: "3" }, { n: "24/7" }],
    faqs: defaults.faqs.map((item) => ({ ...item, a: { en: "old" } })),
    jobs: { title: { en: "Jobs" }, text: { en: "partners" } },
  };
  function database(settings: object, own: { id: string; data: object }[]) {
    const db = new DatabaseSync(":memory:");
    db.exec("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
    db.exec("CREATE TABLE packages2 (id TEXT PRIMARY KEY, sort INTEGER, data TEXT NOT NULL, active INTEGER)");
    for (const [key, value] of Object.entries(settings))
      db.prepare("INSERT INTO settings VALUES (?, ?)").run(key, JSON.stringify(value));
    for (const { id, data } of own)
      db.prepare("INSERT INTO packages2 VALUES (?, 5, ?, 0)").run(id, JSON.stringify(data));
    return db;
  }
  const rows = (db: DatabaseSync) => ({
    settings: db.prepare("SELECT key, value FROM settings WHERE key NOT LIKE 'backup:%' ORDER BY key").all(),
    packages: db.prepare("SELECT * FROM packages2 ORDER BY id").all(),
  });
  const setting = (db: DatabaseSync, key: string) =>
    JSON.parse(String(db.prepare("SELECT value FROM settings WHERE key = ?").get(key)?.value ?? "null"));
  const { apply, rollback } = priceChange("20270110");

  test("applied twice and taken back", () => {
    const team = { name: "Mine", price_new: 2999, price_old: 4599 };
    const db = database(live, [
      { id: "pro", data: team },
      { id: "summer", data: team },
    ]);
    const before = rows(db);
    db.exec(apply);
    db.exec(apply);

    expect(setting(db, "builder")).toEqual(defaults.builder);
    expect(setting(db, "flash")).toMatchObject({ active: false, label: live.flash.label });
    expect(setting(db, "hero")).toEqual({ title: live.hero.title, sub: defaults.hero.sub });
    expect(setting(db, "stats")[3]).toEqual(defaults.stats[3]);
    expect(setting(db, "faqs")[5].a).toEqual(defaults.faqs[5]?.a);
    expect(setting(db, "faqs")[0].a).toEqual({ en: "old" });
    const [pro, summer] = rows(db).packages.map(({ data }) => JSON.parse(String(data)));
    expect(pro).toEqual({ name: "Mine", price_new: 6499, prices: { USD: 159, SAR: 599 }, price_old: 0 });
    expect(summer).toEqual(team);

    db.exec(rollback);
    expect(rows(db)).toEqual(before);
  });

  test("leaves alone what was never saved, and a way back without a change does nothing", () => {
    const db = database({ flash: live.flash }, []);
    const before = rows(db);
    db.exec(rollback);
    expect(rows(db)).toEqual(before);
    db.exec(apply);
    expect(rows(db).settings.map(({ key }) => key)).toEqual(["flash"]);
    db.exec(rollback);
    expect(rows(db)).toEqual(before);
  });
});
