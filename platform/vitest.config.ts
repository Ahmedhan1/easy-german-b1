import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import packages from "./src/shop/default-packages.json" with { type: "json" };
import { PLAN_PRICES } from "./src/shop/money";
import defaults from "./src/site/defaults.json" with { type: "json" };

/**
 * Prices and sales texts change here only, while the existing Worker keeps those of 2026. In the tests it gets ours, so
 * that every answer of the two can still be compared: the fixed prices abroad and the line about the games are added.
 */
const { builder, flash, hero, stats, faqs, jobs } = defaults;
const sold = packages.map(({ intro: _, ...item }) => item);
const { USD, SAR } = builder.abroad;
const fixed = (key: string, pounds: number) => ({
  EGP: pounds,
  USD: USD[key as keyof typeof USD],
  SAR: SAR[key as keyof typeof SAR],
});
const own = Object.fromEntries([
  ...sold.map(({ id, price_new, prices }) => [id, { EGP: price_new, ...prices }]),
  ...Object.entries(builder.levels).map(([level, price]) => [level, fixed(level, price)]),
  ...builder.addons.map(({ id, price }) => [`+${id}`, fixed(id, price)]),
]);
const CHANGES: [string, string][] = [
  [
    "const step = FX_STEP[code][id ? 1 : 0];",
    `const own = (${JSON.stringify(own)})[id];
  if (own && own.EGP === Number(n)) return own[code] ?? Math.ceil(own.USD * fx.rates[code] / FX_STEP[code][1] - 1e-9) * FX_STEP[code][1];
  if (id.startsWith("+")) id = "";
  const step = FX_STEP[code][id ? 1 : 0];`,
  ],
  ["price: region.price(a.price)", 'price: region.price(a.price, "+" + a.id)'],
  [
    "price_old: region.price(pk.price_old || 0, pk.id) }",
    "price_old: region.price(pk.price_old || 0, pk.id), prices: undefined }",
  ],
  [
    "pub.packages = products.map(",
    "if (pub.builder) pub.builder = { ...pub.builder, abroad: undefined };\n    pub.packages = products.map(",
  ],
  ['usd:fxPrice(x.price_new,"USD",fx,x.id)', 'usd:x.prices?.USD ?? fxPrice(x.price_new,"USD",fx,x.id)'],
  ['sar:fxPrice(x.price_new,"SAR",fx,x.id)', 'sar:x.prices?.SAR ?? fxPrice(x.price_new,"SAR",fx,x.id)'],
  [
    'parts.push(tri("جلسات لعب يوميًا بعد مهمة التعلّم"',
    `if (tier.daily >= 50) parts.push(tri("كل الألعاب مفتوحة يوميًا بعد مهمة التعلّم", "All games open every day after the learning mission", "Alle Spiele jeden Tag offen, nach der Lernaufgabe")[l]);
      else parts.push(tri("جلسات لعب يوميًا بعد مهمة التعلّم"`,
  ],
];
const ownPrices: Plugin = {
  name: "own-prices-for-the-existing-worker",
  transform(code, id) {
    if (!id.endsWith("/10_platform/public/_worker.js")) return;
    let changed = code;
    for (const [before, after] of CHANGES) {
      if (!changed.includes(before)) throw new Error(`The existing Worker was changed: ${before}`);
      changed = changed.replace(before, () => after);
    }
    return `${changed}
DEFAULT_PACKAGES.splice(0, Infinity, ...${JSON.stringify(sold)});
Object.assign(DEFAULT_SETTINGS, ${JSON.stringify({ builder, flash, hero, stats, faqs, jobs })});
Object.assign(FX_PLAN, ${JSON.stringify(PLAN_PRICES)});`;
  },
};

export default defineConfig({
  plugins: [ownPrices],
  test: { include: ["tests/unit/**/*.test.ts", "tests/web/**/*.test.ts"], testTimeout: 30_000, hookTimeout: 60_000 },
});
