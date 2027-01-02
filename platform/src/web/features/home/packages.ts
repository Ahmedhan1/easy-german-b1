import type { Language } from "../../../shared/languages";
import type { BuilderPrices, CoursePackage } from "../../lib/config-types";

export const COURSE_LEVELS = ["A1", "A2", "B1", "B2", "C1"];

/** The groups of the page in their order: what holds the most first. */
const CATEGORIES = ["bundle", "level", "kids", "special", "builder"] as const;
export type Category = (typeof CATEGORIES)[number];

/** A group of the page: the highlighted package first, bundles from the largest to the smallest. */
export function inCategory(offers: CoursePackage[], category: Category): CoursePackage[] {
  const group = offers.filter((offer) => (offer.category || "bundle") === category);
  if (category !== "bundle") return group;
  const rank = ({ highlight, coming_soon }: CoursePackage) => (highlight && !coming_soon ? 1 : 0);
  return group.sort((one, other) => rank(other) - rank(one) || other.price_new - one.price_new);
}

/** The groups that hold something; putting a package together is always possible. */
export const categoriesOf = (offers: CoursePackage[]): Category[] =>
  CATEGORIES.filter((category) => category === "builder" || inCategory(offers, category).length > 0);

const canBeBought = ({ coming_soon, active, price_new }: CoursePackage) =>
  !coming_soon && active !== false && active !== 0 && price_new > 0;

/** What the levels of a large package cost one by one, with as many sessions as in it; 0 when that is not more. */
export function partsPrice(offers: CoursePackage[], { ent = {}, price_new }: CoursePackage): number {
  const { levels = [], pick, sessions = 0, trainer } = ent;
  if (!trainer || pick?.length || levels.length < 2) return 0;
  const sold = offers.filter((offer) => canBeBought(offer) && !offer.ent?.manual);
  const parts = levels.map(
    (level) =>
      sold.find(({ category, ent: part }) => category === "bundle" && part?.trainer && part.pick?.includes(level)) ??
      sold.find(({ category, ent: part }) => category === "level" && part?.levels?.join() === level),
  );
  const sum = parts.reduce((total, part) => total + (part?.price_new ?? 0), 0);
  const sessionsInParts = parts.reduce((total, part) => total + (part?.ent?.sessions ?? 0), 0);
  return parts.every(Boolean) && sessionsInParts <= sessions && sum > price_new ? sum : 0;
}

export const percentBelow = (price: number, full: number) => Math.round((1 - price / full) * 100);

/** The price of a month, for packages that run for several. */
export const monthlyPrice = ({ ent, price_new }: CoursePackage): number =>
  (ent?.months ?? 0) > 1 ? Math.round(price_new / (ent?.months ?? 1)) : 0;

export const featuresOf = ({ features }: CoursePackage, language: Language): string[] =>
  features?.[language] ?? features?.ar ?? features?.en ?? [];

/** The lines that every package of a group has: said once for all of them. */
export function sharedFeatures(offers: CoursePackage[], language: Language): string[] {
  const [first, ...others] = offers
    .filter(({ coming_soon }) => !coming_soon)
    .map((offer) => featuresOf(offer, language));
  return others.length ? (first ?? []).filter((line) => others.every((lines) => lines.includes(line))) : [];
}

/** The levels a package opens, or the ones a student can choose from. */
export const levelsOf = ({ ent = {} }: CoursePackage): string[] => (ent.pick?.length ? ent.pick : (ent.levels ?? []));

const canBeFound = (offer: CoursePackage) =>
  offer.ent !== undefined && !offer.coming_soon && !offer.ent.manual && offer.active !== false;

export const findableLevels = (offers: CoursePackage[]): string[] => {
  const levels = new Set(offers.filter(canBeFound).flatMap(levelsOf));
  return COURSE_LEVELS.filter((level) => levels.has(level));
};

/** How somebody wants to study, in the order of the list on the page. */
export const MODES = ["alone", "trainer", "several"] as const;
export type Mode = (typeof MODES)[number];

/** The packages for a level and a way of studying, the cheapest first. */
export function matchingPackages(offers: CoursePackage[], level: string, mode: Mode): CoursePackage[] {
  const fits = (offer: CoursePackage) => {
    const { ent = {}, category } = offer;
    if (!levelsOf(offer).includes(level) || category === "special" || category === "kids") return false;
    const isSeveral = !ent.pick?.length && (ent.levels?.length ?? 0) > 1;
    if (mode === "several") return isSeveral;
    return !isSeveral && (mode === "trainer" ? ent.trainer === true : !ent.trainer && !ent.sessions);
  };
  return offers
    .filter((offer) => canBeFound(offer) && fits(offer))
    .sort((one, other) => one.price_new - other.price_new);
}

/** The saving in percent, 0 without one. */
export const savingOf = ({ price_old = 0, price_new }: CoursePackage): number =>
  price_new && price_old > price_new ? percentBelow(price_new, price_old) : 0;

/** The price list of the builder; C1 has none of its own as long as the shop does not list it, then it is the package's. */
export function builderLevels(prices: BuilderPrices, offers: CoursePackage[]): Record<string, number> {
  const levels = prices.levels ?? {};
  const c1 = offers.find((offer) => offer.id === "c1" && !offer.coming_soon && Number(offer.price_new) > 0);
  return c1 && !levels.C1 ? { ...levels, C1: Number(c1.price_new) } : levels;
}

interface Selection {
  levels: string[];
  extras: string[];
}
export function builderTotal(prices: BuilderPrices, levelPrices: Record<string, number>, selection: Selection) {
  const count = selection.levels.length;
  const extras = (prices.addons ?? [])
    .filter(({ id }) => selection.extras.includes(id))
    .map((extra) => ({ ...extra, sum: extra.price * (extra.per_level ? Math.max(1, count) : 1) }));
  const levels = selection.levels.reduce((sum, level) => sum + Number(levelPrices[level] ?? 0), 0);
  const list = extras.reduce((sum, extra) => sum + extra.sum, levels);
  const discount = Number(prices.discounts?.[Math.min(count, 4)] ?? 0);
  return { extras, list, discount, total: Math.round((list * (100 - discount)) / 100) };
}
