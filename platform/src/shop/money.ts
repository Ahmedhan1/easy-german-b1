import type { Language } from "../shared/languages";
import { MOST_RENEWAL_PERCENT, RENEWAL_PERCENT } from "../shared/renewal";

type Labels = Record<Language, string>;

/** Exchange rates and margin, editable in the admin area (shop settings, `fx`). */
export interface ExchangeSettings {
  egp?: unknown;
  pct?: unknown;
  rates?: Record<string, unknown>;
  plan?: Record<string, unknown[]>;
  /** What a renewal costs less, in percent. */
  renewal?: unknown;
}

export const POUNDS_PER_DOLLAR = 54.3;
export const MARGIN_PERCENT = 15;
const PER_DOLLAR: Record<string, number> = {
  USD: 1,
  SAR: 3.75,
  AED: 3.6725,
  QAR: 3.64,
  BHD: 0.376,
  OMR: 0.3845,
  JOD: 0.709,
  IQD: 1310,
  LYD: 6.53,
  TND: 3.06,
  DZD: 135,
  MAD: 9.2,
};
/** Prices are rounded up to a multiple of these: a book, a plan. */
const STEPS: Record<string, { book: number; plan: number }> = {
  BHD: { book: 0.25, plan: 1 },
  OMR: { book: 0.25, plan: 1 },
  JOD: { book: 0.25, plan: 1 },
  IQD: { book: 250, plan: 1000 },
  DZD: { book: 10, plan: 100 },
};
const USUAL_STEPS = { book: 1, plan: 5 };
/** What something costs abroad when the team fixed it: a price in dollars and one in riyals. */
export type OwnPrices = Record<string, number | undefined>;

type PlanPrices = [number, number, number];
/**
 * Our packages have prices of their own in dollars and riyals (default-packages.json; why: docs/business/PRICING.md). A
 * package the team adds without them gets what this line says for 999, 2,999 and 9,999 pounds and everything between.
 */
const PLAN_POUNDS: PlanPrices = [999, 2999, 9999];
export const PLAN_PRICES: Record<string, PlanPrices> = { SAR: [179, 369, 939], USD: [49, 99, 249] };

const CURRENCY_OF: Record<string, string> = {
  SA: "SAR",
  AE: "AED",
  QA: "QAR",
  BH: "BHD",
  OM: "OMR",
  JO: "JOD",
  IQ: "IQD",
  LY: "LYD",
  TN: "TND",
  DZ: "DZD",
  MA: "MAD",
};
/** Arab countries whose own currency moves too much to be used here: prices in dollars. */
const ARAB_IN_DOLLARS = ["KW", "SY", "LB", "PS", "YE", "SD", "MR", "SO", "DJ", "KM"];
/** They pay the middle between the price in Egypt and the one in dollars (the owner, 2 January 2027). */
const MIDDLE_PRICE = ["JO", "IQ", "LY", "TN", "DZ", "MA"];
const ARABIC_NAMES: Record<string, string> = {
  EGP: "ج.م",
  USD: "دولار",
  SAR: "ر.س",
  AED: "د.إ",
  QAR: "ر.ق",
  BHD: "د.ب",
  OMR: "ر.ع",
  JOD: "د.أ",
  IQD: "د.ع",
  LYD: "د.ل",
  TND: "د.ت",
  DZD: "د.ج",
  MAD: "د.م",
};
/** Hides the error of floating point sums before rounding up. */
const TINY = 1e-9;

export const currencyLabels = (code: string): Labels => ({ ar: ARABIC_NAMES[code] ?? code, en: code, de: code });

/** A setting typed in by hand counts only within a sane range. */
function within(value: unknown, low: number, high: number, usual: number): number {
  const number = Number(value);
  return number >= low && number <= high ? number : usual;
}
const near = (value: unknown, usual: number) => within(value, usual / 5, usual * 5, usual);

const poundsPerDollar = (settings: ExchangeSettings | undefined) => within(settings?.egp, 10, 1000, POUNDS_PER_DOLLAR);
const marginOf = (settings: ExchangeSettings | undefined) => within(settings?.pct, 0, 100, MARGIN_PERCENT);

const renewalOf = (settings: ExchangeSettings | undefined) =>
  within(settings?.renewal ?? undefined, 0, MOST_RENEWAL_PERCENT, RENEWAL_PERCENT);

export function rateOf(settings: ExchangeSettings | undefined, code: string): number {
  const usual = PER_DOLLAR[code] ?? 1;
  return code === "USD" ? 1 : near(settings?.rates?.[code], usual);
}

/** All rates as the shop uses them: what was typed in by hand, where it is sane. */
export const exchangeRates = (settings: ExchangeSettings | undefined) => ({
  egp: poundsPerDollar(settings),
  pct: marginOf(settings),
  renewal: renewalOf(settings),
  rates: Object.fromEntries(Object.keys(PER_DOLLAR).map((code) => [code, rateOf(settings, code)])),
  plan: Object.fromEntries(Object.keys(PLAN_PRICES).map((code) => [code, planPrices(settings, code)])),
});

function planPrices(settings: ExchangeSettings | undefined, code: string): PlanPrices | undefined {
  const usual = PLAN_PRICES[code];
  if (!usual) return;
  const own = usual.map((price, index) => near(settings?.plan?.[code]?.[index], price)) as PlanPrices;
  return own[0] < own[1] && own[1] < own[2] ? own : usual;
}

function onPlanLine(pounds: number, prices: PlanPrices, step: number): number {
  const exact = PLAN_POUNDS.indexOf(pounds);
  if (exact >= 0) return prices[exact] ?? prices[0];
  const [low, middle] = PLAN_POUNDS;
  const segment = pounds < middle ? 0 : 1;
  const [fromPounds, toPounds] = [PLAN_POUNDS[segment] ?? low, PLAN_POUNDS[segment + 1] ?? middle];
  const [from, to] = [prices[segment] ?? prices[0], prices[segment + 1] ?? prices[1]];
  const price =
    pounds < low ? (pounds / low) * from : from + ((pounds - fromPounds) / (toPounds - fromPounds)) * (to - from);
  return Math.max(step, Math.ceil(price / step - TINY) * step);
}

export interface Market {
  currency: string;
  /** null in Egypt, where the currency's name comes from the site settings. */
  labels: Labels | null;
  bookPrice: (pounds: number) => number;
  /** `own`: the prices abroad that belong to this package. */
  planPrice: (pounds: number, own?: OwnPrices) => number;
  /** What a renewal costs less, in percent. */
  renewal: number;
}

/** The currency and prices for the country a request comes from. */
export function marketOf(country: string, settings: ExchangeSettings | undefined): Market {
  const abroad = /^[A-Z]{2}$/.test(country) && !["EG", "XX"].includes(country);
  const renewal = renewalOf(settings);
  if (!abroad)
    return { currency: "EGP", labels: null, bookPrice: (pounds) => pounds, planPrice: (pounds) => pounds, renewal };

  const currency = CURRENCY_OF[country] ?? "USD";
  // the Emirates pay the same numbers as Saudi Arabia
  const priced = currency === "AED" ? "SAR" : currency;
  const step = STEPS[priced] ?? USUAL_STEPS;
  const perPound = (rateOf(settings, priced) * (1 + marginOf(settings) / 100)) / poundsPerDollar(settings);
  const converted = (pounds: number, unit: number) =>
    pounds > 0 ? Math.max(unit, Math.round(Math.ceil((pounds * perPound) / unit - TINY) * unit * 100) / 100) : 0;
  const ownLine = ARAB_IN_DOLLARS.includes(country) && country !== "KW" ? undefined : planPrices(settings, priced);
  const planPrice = (pounds: number, own: OwnPrices = {}) => {
    if (!(pounds > 0)) return 0;
    const fixed = own[priced];
    if (fixed) return fixed;
    if (own.USD) {
      const egyptian = pounds / poundsPerDollar(settings);
      const dollars = MIDDLE_PRICE.includes(country) ? (Math.min(egyptian, own.USD) + own.USD) / 2 : own.USD;
      return Math.ceil((dollars * rateOf(settings, priced)) / step.plan - TINY) * step.plan;
    }
    return ownLine ? onPlanLine(pounds, ownLine, step.plan) : converted(pounds, step.plan);
  };
  return {
    currency,
    labels: currencyLabels(currency),
    bookPrice: (pounds) => converted(pounds, step.book),
    planPrice,
    renewal,
  };
}
