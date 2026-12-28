import { sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { packages2 } from "../db/schema";
import type { Localized } from "../shared/languages";
import { parseJson } from "../shared/values";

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
  gives: Entitlement;
}

const gives = (levels: string[], months: number, extra: Partial<Entitlement> = {}): Entitlement => ({
  levels,
  pick: null,
  months,
  sessions: 0,
  trainer: false,
  manual: false,
  ...extra,
});
const ANY_LEVEL = { pick: ["A1", "A2", "B1", "B2"], sessions: 12, trainer: true };

/** Sold until the team saves its own list in the admin area (table packages2). */
const DEFAULTS: Package[] = [
  { id: "a1", name: "A1 · Start", price: 999, gives: gives(["A1"], 2) },
  { id: "a2", name: "A2 · Alltag", price: 1199, gives: gives(["A2"], 3) },
  { id: "b1", name: "B1 · Selbstständig", price: 1599, gives: gives(["B1"], 3) },
  { id: "b2", name: "B2 · Profi", price: 1799, gives: gives(["B2"], 3) },
  { id: "c1", name: "C1 · Fachsprache", price: 1999, gives: gives(["C1"], 3) },
  { id: "pro", name: "Pro + Trainer", price: 2999, gives: gives([], 3, ANY_LEVEL) },
  {
    id: "ziel",
    name: "Ziel Deutschland",
    price: 7999,
    gives: gives(["A1", "A2", "B1"], 9, { sessions: 36, trainer: true }),
  },
  { id: "komplett", name: "Komplett A1 → C1", price: 9999, gives: gives(LEVELS, 12, { sessions: 48, trainer: true }) },
  {
    id: "exam",
    name: "Prüfungstraining",
    price: 1699,
    gives: gives([], 2, { pick: ["B1", "B2"], sessions: 4, trainer: true }),
  },
  { id: "club", name: "Speaking Club", price: 599, gives: gives([], 1, { sessions: 4, manual: true }) },
  {
    id: "private",
    name: "1:1 Privat",
    price: 3500,
    gives: gives([], 3, { sessions: 10, trainer: true, manual: true }),
  },
  { id: "kids", name: "Kinder A1 + A2", price: 1499, gives: gives(["A1", "A2"], 6) },
  {
    id: "kids_pro",
    name: "Kinder + Trainer",
    price: 3499,
    gives: gives(["A1", "A2"], 6, { sessions: 12, trainer: true }),
  },
];

/** A row of packages2 as the admin area writes it. */
interface SavedPackage {
  name?: Localized;
  price_new?: unknown;
  coming_soon?: unknown;
  ent?: Partial<Record<keyof Entitlement, unknown>>;
}

const levelList = (value: unknown): string[] | null =>
  Array.isArray(value) ? value.filter((level) => LEVELS.includes(level)) : null;

function fromSaved(id: string, saved: SavedPackage): Package {
  const usual = DEFAULTS.find((item) => item.id === id)?.gives ?? gives([], 3, { manual: true });
  const own = saved.ent ?? {};
  let levels = levelList(own.levels);
  // sold as A1 → C1: a list saved before C1 existed never closes it
  if (levels && id === "komplett") levels = LEVELS;
  return {
    id,
    name: saved.name ?? id,
    price: Number(saved.price_new) || 0,
    gives: {
      levels: levels ?? usual.levels,
      pick: levelList(own.pick) ?? usual.pick,
      months: Math.max(1, Number(own.months) > 0 ? Number(own.months) : usual.months),
      sessions: Math.max(0, Math.round(Number(own.sessions ?? usual.sessions)) || 0),
      trainer: own.trainer == null ? usual.trainer : Boolean(own.trainer),
      manual: own.manual == null ? usual.manual : Boolean(own.manual),
    },
  };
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
  if (!rows.length) return DEFAULTS.find((item) => item.id === id);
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
