import { expect, it } from "vitest";
import { ask, change, compareWorkers, type Json, onBoth, PAYING, saveSetting } from "./two-workers";

/** /api/config: texts, prices and packages of the school, worked out by the old and the new server. */
compareWorkers({
  tables: [],
  beforeEachTest: () =>
    onBoth(async (side) => {
      side.bindings = { AI_MOCK: "1" };
    }),
});

/** Without Jordan, Iraq, Libya, Tunisia, Algeria and Morocco: they have new prices of their own (prices.test.ts). */
const COUNTRIES = ["EG", "XX", "", "SA", "AE", "QA", "KW", "BH", "SY", "OM", "DE", "AT", "US", "GB"];
const configIn = (country: string) => ask("/api/config", { headers: { "X-Test-Market": country } });
const inEveryCountry = async () => {
  for (const country of COUNTRIES) expect((await configIn(country)).status).toBe(200);
};
const savePackage = (id: string, data: Json, { sort = 1, active = 1 } = {}) =>
  change(
    "INSERT OR REPLACE INTO packages2 (id, active, sort, data) VALUES (?, ?, ?, ?)",
    id,
    active,
    sort,
    JSON.stringify(data),
  );

it("answers with our own texts and packages until the team changes them", async () => {
  await inEveryCountry();
  const { body } = await configIn("EG");
  expect(body.packages).toHaveLength(13);
  expect((body.phones as Json).sales).toHaveLength(2);
  expect(JSON.stringify(body)).not.toContain("groq");
});

it("takes over what the team saved", async () => {
  await saveSetting("phones", { sales: [{ label: "x", number: "1" }] });
  await saveSetting("faqs", [
    { q: { ar: "س" }, a: { ar: "InstaPay" } },
    { q: { ar: "س" }, a: { ar: "ج" } },
  ]);
  await saveSetting("builder", {
    levels: { A1: 900, B2: "1700", C1: 0 },
    addons: [{ id: "x", price: 250 }, { id: "y" }],
  });
  await saveSetting("shop", { fx: { egp: 60, pct: 20, rates: { SAR: 4 }, plan: { SAR: [100, 200, 900] } } });
  await saveSetting("hero", null);
  await change("INSERT INTO settings (key, value) VALUES ('stats', 'no json')");
  await saveSetting("ai", { enabled: false });
  await saveSetting("ai_keys", { groq: [{ key: "gsk_secret" }] });
  await saveSetting("reading", { enabled: false });
  await saveSetting("arcade", { enabled: true, staff_only: false, tiers: { entry: { daily: 2 }, top: { games: [] } } });
  await saveSetting("plan_access", {
    sections: { interview: { pkgs: ["a1"] }, read: { pkgs: [] }, hire: { pkgs: "*" } },
  });
  await inEveryCountry();
  expect(JSON.stringify((await configIn("DE")).body)).not.toContain("gsk_secret");
});

it("describes the packages of the team", async () => {
  const name = { ar: "باقة", en: "Plan", de: "Paket" };
  await savePackage("c1", { name, category: "level", price_new: 1999, price_old: "2500" }, { sort: 9 });
  await savePackage(
    "b2",
    { name, category: "level", price_new: "1799", ent: { months: 0.5, sessions: 1 } },
    { sort: 2 },
  );
  await savePackage("a1", {
    name,
    category: "level",
    price_new: 999,
    intro: { de: "Eigener Satz" },
    extras: { de: ["Extra"], ar: "x" },
  });
  await savePackage(
    "komplett",
    { name, category: "bundle", ent: { levels: ["A1", "A2"], months: 13, trainer: 0 } },
    { sort: 3 },
  );
  await savePackage(
    "pro",
    { name, category: "bundle", ent: { pick: ["A1", "Z9"], sessions: "7.6", months: "x" } },
    { sort: 4 },
  );
  await savePackage("kids", { name, features: { ar: ["للأطفال"] }, price_new: 1499 }, { sort: 5 });
  await savePackage("Sommer", { name, category: "bundle", features: { en: ["Own line"] }, tagline: name }, { sort: 6 });
  await savePackage("hire", { name, category: "work", coming_soon: 1, price_new: 10 }, { sort: 7 });
  await savePackage("club", { name, category: "work", ent: { manual: 0, levels: "A1" } }, { sort: 8 });
  await savePackage("off", { name }, { sort: 0, active: 0 });
  await inEveryCountry();
  const { body } = await configIn("EG");
  const ids = (body.packages as Json[]).map((plan) => plan.id);
  expect(ids).toEqual(["a1", "b2", "c1", "komplett", "pro", "kids", "Sommer", "hire", "club"]);
  await change("UPDATE packages2 SET active = 0");
  expect((await configIn("EG")).body.packages).toEqual([]);
});

it("counts the first page of a visit", async () => {
  await ask("/api/config?visit=1");
  await ask("/api/config?visit=2");
  const counted = await onBoth((side) => side.sql("SELECT n FROM hits WHERE k LIKE 'm:activity_visit%'").first("n"));
  expect(counted).toEqual([1, 1]);
});

it("comes with the first screen of the student app", async () => {
  await change("DELETE FROM packages2");
  const [before, after] = await onBoth(async (side) => {
    const { pre } = (await (await side.send("/api/me?pre=1&c=1", { user: PAYING })).json()) as {
      pre: Record<string, Json>;
    };
    return pre["/api/config"];
  });
  expect(after).toEqual({ ...before, renewal: 10 });
  expect(after?.packages).toHaveLength(13);
});
