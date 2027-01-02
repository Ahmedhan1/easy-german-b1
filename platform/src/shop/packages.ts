import { asc, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { packages2 } from "../db/schema";
import type { Language, Localized } from "../shared/languages";
import { parseJson, toInteger } from "../shared/values";
import defaultPackages from "./default-packages.json";
import type { OwnPrices } from "./money";

const USUAL_MONTHS = 3;
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

/** What a subscription gives: fixed levels or one the student picks; `manual`: the team decides when approving. */
interface Entitlement {
  levels: string[];
  pick: string[] | null;
  months: number;
  sessions: number;
  trainer: boolean;
  manual: boolean;
}

export interface Package {
  id: string;
  name: Localized;
  /** in Egyptian pounds */
  price: number;
  /** in dollars and riyals */
  prices?: OwnPrices | undefined;
  gives: Entitlement;
}

type Texts = Partial<Record<Language, string>>;
/** A package as the admin area writes it (packages2.data); the pages get it with `ent` completed. */
interface SavedPackage {
  name?: Localized;
  category?: string;
  tagline?: Localized;
  /** One sentence instead of our own. */
  intro?: Texts;
  features?: Partial<Record<Language, string[]>>;
  /** Added to what the platform says about the package itself. */
  extras?: Partial<Record<Language, string[]>>;
  duration?: Localized;
  price_new?: unknown;
  price_old?: unknown;
  /** Fixed prices abroad; without them they are worked out from the pounds. */
  prices?: OwnPrices | undefined;
  coming_soon?: unknown;
  ent?: Partial<Record<keyof Entitlement, unknown>>;
}
export interface SoldPackage extends SavedPackage {
  id: string;
  active: number | null;
  ent: Entitlement;
}

/** Sold until the team saves its own list in the admin area. */
const DEFAULTS: (SavedPackage & { id: string })[] = defaultPackages;
/** What each of our packages is for, in a sentence. */
export const PLAN_INTROS: Record<string, Texts> = Object.fromEntries(
  DEFAULTS.flatMap(({ id, intro }) => (intro ? [[id, intro]] : [])),
);

const levelList = (value: unknown): string[] | null =>
  Array.isArray(value) ? value.filter((level) => LEVELS.includes(level)) : null;

/** What a package opens: as saved, the rest as usual for a package of this name. */
function entitlementOf(id: string, saved: SavedPackage["ent"]): Entitlement {
  const usual: SavedPackage["ent"] = DEFAULTS.find((item) => item.id === id)?.ent ?? { manual: true };
  const own = saved ?? {};
  // sold as A1 → C1: a list saved before C1 existed never closes it
  const levels = levelList(own.levels) && id === "komplett" ? LEVELS : levelList(own.levels);
  const months = Number(own.months) > 0 ? Number(own.months) : Number(usual.months ?? USUAL_MONTHS);
  return {
    levels: levels ?? levelList(usual.levels) ?? [],
    pick: levelList(own.pick) ?? levelList(usual.pick),
    months: Math.max(1, months),
    sessions: Math.max(0, toInteger(own.sessions, toInteger(usual.sessions))),
    trainer: Boolean(own.trainer ?? usual.trainer),
    manual: Boolean(own.manual ?? usual.manual),
  };
}
const fromSaved = (id: string, saved: SavedPackage): Package => ({
  ...{ id, name: saved.name ?? id, price: Number(saved.price_new) || 0, prices: saved.prices },
  gives: entitlementOf(id, saved.ent),
});

export const packagesQuery = (db: Database) => db.select().from(packages2).orderBy(asc(packages2.sort));
type PackageRow = Awaited<ReturnType<typeof packagesQuery>>[number];

const usualPackages = (): SoldPackage[] =>
  DEFAULTS.map(({ intro: _, ...item }) => ({ ...item, active: 1, ent: entitlementOf(item.id, item.ent) }));
/** Every package as it is stored, also those that are not sold now. */
export const allPackages = (rows: PackageRow[]): SoldPackage[] =>
  rows.length
    ? rows.map(({ id, data, active }) => {
        const saved = JSON.parse(data) as SavedPackage;
        return { ...saved, id, active, ent: entitlementOf(id, saved.ent) };
      })
    : usualPackages();

/** Everything on sale, in the order of the page. */
export function packagesOnSale(rows: PackageRow[]): SoldPackage[] {
  const sold = allPackages(rows).filter(({ active }) => active === 1);
  if (!rows.length) return sold;
  // C1 came after the first packages were saved, so its row is the last one; it belongs to the other levels, behind B2
  const place = (name: string) => sold.findIndex(({ id }) => id === name);
  if (place("b2") >= 0 && place("c1") > place("b2") + 1) {
    sold.splice(place("b2") + 1, 0, ...sold.splice(place("c1"), 1));
  }
  return sold;
}

/** The names of all packages; `name` is JSON, because it can be a text or one text per language. */
export const packageNamesQuery = (db: Database) =>
  db
    .select({ id: packages2.id, active: packages2.active, name: sql<string>`${packages2.data} -> '$.name'`.as("name") })
    .from(packages2);

/** What a package is called on the page; empty when it is no longer sold. */
export function packageName(id: string | null, rows: Awaited<ReturnType<typeof packageNamesQuery>>): Localized {
  if (!rows.length) return DEFAULTS.find((item) => item.id === id)?.name ?? "";
  const row = rows.find((candidate) => candidate.id === id && candidate.active === 1);
  return parseJson<Localized>(row?.name) ?? "";
}

/** The package with this id, if it can be bought now. `rows` is the whole table packages2. */
export function findPackage(id: string, rows: { id: string; data: string; active: number | null }[]) {
  const row = rows.find((candidate) => candidate.id === id);
  if (!rows.length) {
    const usual = DEFAULTS.find((item) => item.id === id);
    return usual && fromSaved(id, usual);
  }
  if (row?.active !== 1) return;
  const saved = JSON.parse(row.data) as SavedPackage;
  const found = fromSaved(id, saved);
  return saved.coming_soon || !(found.price > 0) ? undefined : found;
}

const isForChildren = (id: string | null) => /^kids(_|$)/i.test(id ?? "");
/** A children's package opens only the children's course, so it cannot share an account with a package for adults. */
export const excludeEachOther = (running: string | null, wanted: string) =>
  isForChildren(running) !== isForChildren(wanted);
export { isForChildren };

export const daysOf = (months: number) =>
  Math.max(1, Math.min(1100, Math.round(months * 30) + 5 * Math.floor(months / 12)));
