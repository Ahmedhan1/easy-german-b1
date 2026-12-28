import type { BuilderPrices, CoursePackage } from "../../lib/config-types";

export const COURSE_LEVELS = ["A1", "A2", "B1", "B2", "C1"];

const CATEGORIES = ["level", "bundle", "kids", "special", "builder"] as const;
export type Category = (typeof CATEGORIES)[number];

export const inCategory = (offers: CoursePackage[], category: Category) =>
  offers.filter((offer) => (offer.category || "bundle") === category);

/** The tabs that hold something; putting a package together is always possible. */
export const categoriesOf = (offers: CoursePackage[]): Category[] =>
  CATEGORIES.filter((category) => category === "builder" || inCategory(offers, category).length > 0);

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
  price_new && price_old > price_new ? Math.round((1 - price_new / price_old) * 100) : 0;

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
