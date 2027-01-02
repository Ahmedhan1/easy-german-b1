import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import packages from "./src/shop/default-packages.json" with { type: "json" };
import { PLAN_PRICES } from "./src/shop/money";
import defaults from "./src/site/defaults.json" with { type: "json" };

/**
 * Prices and sales texts change here only, while the existing Worker keeps those of 2026. In the tests it gets ours, so
 * that every answer of the two can still be compared; the rule for the small Gulf states is added as well.
 */
const PLAN_PRICE = "if (id && line && fx.plan[code])";
const GULF_PRICE = `if (id && line && ["QAR", "BHD", "OMR"].includes(code)) {
    return Math.max(step, Math.round((planLine(Number(n), fx.plan.SAR, 5) * fx.rates[code]) / fx.rates.SAR / step) * step);
  }`;
const { builder, flash, hero, stats, faqs, jobs } = defaults;
const ownPrices: Plugin = {
  name: "own-prices-for-the-existing-worker",
  transform(code, id) {
    if (!id.endsWith("/10_platform/public/_worker.js")) return;
    const sold = packages.map(({ intro: _, ...item }) => item);
    if (!code.includes(PLAN_PRICE)) throw new Error("The existing Worker makes its prices in another way now");
    return `${code.replace(PLAN_PRICE, `${GULF_PRICE}\n  ${PLAN_PRICE}`)}
DEFAULT_PACKAGES.splice(0, Infinity, ...${JSON.stringify(sold)});
Object.assign(DEFAULT_SETTINGS, ${JSON.stringify({ builder, flash, hero, stats, faqs, jobs })});
Object.assign(FX_PLAN, ${JSON.stringify(PLAN_PRICES)});`;
  },
};

export default defineConfig({
  plugins: [ownPrices],
  test: { include: ["tests/unit/**/*.test.ts", "tests/web/**/*.test.ts"], testTimeout: 30_000, hookTimeout: 60_000 },
});
