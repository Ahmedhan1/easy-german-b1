import { DatabaseSync } from "node:sqlite";
import { describe, expect, test } from "vitest";
import { priceChange } from "../../scripts/price-change";
import packages from "../../src/shop/default-packages.json";
import { marketOf } from "../../src/shop/money";
import defaults from "../../src/site/defaults.json";
import { builderTotal } from "../../src/web/features/home/packages";

/** One country for every currency and every way a price is made. */
const COUNTRIES = ["EG", "US", "SA", "AE", "QA", "BH", "OM", "KW", "JO", "IQ", "LY", "TN", "DZ", "MA", "SY"];
/** What a trainer gets for a session, in pounds (the owner, 2 January 2027). */
const TRAINER_PAY = 200;
/** The lowest price of a session in Egypt, and abroad when it is turned back into pounds. */
const SESSION_FLOOR = 300;

const pounds = Object.fromEntries(packages.map(({ id, price_new }) => [id, price_new]));
const sessionsOf = Object.fromEntries(packages.map(({ id, ent }) => [id, ent.sessions ?? 0]));
const prices = (country: string) => {
  const market = marketOf(country, undefined);
  return {
    price: (id: string) => market.planPrice(pounds[id] ?? 0),
    /** In pounds at the rate of the shop without its margin. */
    inPounds: (id: string) => {
      const perPound = market.bookPrice(1_000_000) / 1_000_000 / (country === "EG" ? 1 : 1.15);
      return market.planPrice(pounds[id] ?? 0) / perPound;
    },
  };
};

describe.each(COUNTRIES)("the prices in %s", (country) => {
  const { price, inPounds } = prices(country);

  test("a bundle costs less than its parts", () => {
    expect(price("ziel")).toBeLessThan(3 * price("pro"));
    expect(price("komplett")).toBeLessThan(4 * price("pro") + price("c1"));
    expect(price("komplett")).toBeLessThan(price("ziel") + price("pro") + price("c1"));
  });

  test("the large package has the lowest price for a level with a trainer", () => {
    expect(price("komplett") / 5).toBeLessThan(price("ziel") / 3);
    expect(price("ziel") / 3).toBeLessThan(price("pro"));
  });

  test("more costs more", () => {
    for (const order of [
      ["a1", "a2", "b1", "b2", "c1", "pro", "ziel", "komplett"],
      ["kids", "kids_pro"],
      ["club", "exam", "private"],
    ]) {
      const list = order.map(price);
      expect(list).toEqual([...new Set(list)].sort((one, other) => one - other));
    }
  });

  test("the sessions are paid for, in the group already by one student", () => {
    for (const { id } of packages) {
      const sessions = sessionsOf[id] ?? 0;
      if (!sessions) continue;
      expect(inPounds(id), id).toBeGreaterThan(sessions * (id === "club" ? TRAINER_PAY : SESSION_FLOOR));
    }
  });

  test("a package put together costs more than the same one from the list", () => {
    const { bookPrice, planPrice } = marketOf(country, undefined);
    const builder = {
      discounts: defaults.builder.discounts,
      addons: defaults.builder.addons.map((extra) => ({ ...extra, price: bookPrice(extra.price) })),
    };
    const own = Object.fromEntries(["a1", "a2", "b1", "b2", "c1"].map((id) => [id.toUpperCase(), price(id)]));
    for (const [level, value] of Object.entries(defaults.builder.levels)) expect(planPrice(value)).toBe(own[level]);
    const total = (levels: string[]) => builderTotal(builder, own, { levels, extras: ["trainer", "speaking"] }).total;
    expect(total(["A1"])).toBeGreaterThan(price("pro"));
    expect(total(["A1", "A2", "B1"])).toBeGreaterThan(price("ziel"));
    expect(total(["A1", "A2", "B1", "B2", "C1"])).toBeGreaterThan(price("komplett"));
  });
});

test("the prices of the three bundles in every currency", () => {
  const table = Object.fromEntries(
    COUNTRIES.map((country) => [country, ["pro", "ziel", "komplett"].map(prices(country).price)]),
  );
  expect(table).toEqual({
    EG: [4499, 11999, 16999],
    US: [130, 350, 500],
    SA: [450, 1200, 1700],
    AE: [450, 1200, 1700],
    QA: [435, 1165, 1650],
    BH: [45, 120, 170],
    OM: [46, 123, 174],
    KW: [130, 350, 500],
    JO: [68, 181, 256],
    IQ: [125_000, 333_000, 472_000],
    LY: [625, 1660, 2355],
    TN: [295, 780, 1105],
    DZ: [12_900, 34_400, 48_700],
    MA: [880, 2340, 3315],
    SY: [100, 255, 365],
  });
});

test("no extra of the builder is sold below the sessions in it", () => {
  const speaking = defaults.builder.addons.find(({ id }) => id === "speaking");
  const highest = Math.max(...Object.values(defaults.builder.discounts));
  expect(((speaking?.price ?? 0) * (100 - highest)) / 100).toBeGreaterThan(12 * TRAINER_PAY);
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
  function database(own: { id: string; data: object }[] = [], shop?: object) {
    const db = new DatabaseSync(":memory:");
    db.exec("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
    db.exec("CREATE TABLE packages2 (id TEXT PRIMARY KEY, sort INTEGER, data TEXT NOT NULL, active INTEGER)");
    for (const [key, value] of Object.entries(shop ? { ...live, shop } : live))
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

  const cases = [
    { name: "before the release, no rows", oldSite: true, db: () => database() },
    { name: "before the release, own settings", oldSite: true, db: () => database([], { price_book: 85, fx: null }) },
    { name: "with the release, no rows", oldSite: false, db: () => database() },
    {
      name: "with rows of the team's own",
      oldSite: true,
      db: () => database([{ id: "pro", data: { name: "Mine", price_new: 2999, price_old: 4599 } }]),
    },
  ];
  test.each(cases)("$name: applied twice and taken back", ({ oldSite, db: create }) => {
    const db = create();
    const before = rows(db);
    const { apply, rollback } = priceChange("20270110", { oldSite });
    db.exec(apply);
    db.exec(apply);

    expect(setting(db, "builder")).toEqual(defaults.builder);
    expect(setting(db, "flash")).toMatchObject({ active: false, label: live.flash.label });
    expect(setting(db, "hero")).toEqual({ title: live.hero.title, sub: defaults.hero.sub });
    expect(setting(db, "stats")[3]).toEqual(defaults.stats[3]);
    expect(setting(db, "faqs")[5].a).toEqual(defaults.faqs[5]?.a);
    expect(setting(db, "faqs")[0].a).toEqual({ en: "old" });
    if (oldSite) expect(setting(db, "shop").fx.plan.USD).toEqual([49, 86, 291]);
    const sold = rows(db).packages;
    expect(sold.length).toBe(before.packages.length || (oldSite ? packages.length : 0));
    for (const { id, data } of sold) expect(JSON.parse(String(data)).price_new).toBe(pounds[String(id)]);

    db.exec(rollback);
    expect(rows(db)).toEqual(before);
  });
});
