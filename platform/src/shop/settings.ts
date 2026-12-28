import { inArray } from "drizzle-orm";
import type { Database } from "../db/client";
import { settings } from "../db/schema";
import type { Localized } from "../shared/languages";
import { BOOKS, DEFAULT_BUNDLES, type SavedBundle } from "./books";
import { type ExchangeSettings, MARGIN_PERCENT, POUNDS_PER_DOLLAR } from "./money";

const BOOK_PRICE = 85;

/** The shop as the team edits it in the admin area (settings row "shop"). */
export interface ShopSettings {
  active: boolean;
  price_book: number;
  books: Record<string, { price?: number | null; active?: boolean }>;
  bundles: SavedBundle[];
  instapay: { handle?: string; phone?: string; link?: string; name?: string };
  /** The receiver for money transfer apps. */
  apps?: { name?: string; phone?: string; how?: string };
  fx?: ExchangeSettings;
  /** The number that gets the order messages; empty: the first sales number with WhatsApp. */
  whatsapp: string;
  /** Downloads per book, buyer and day. */
  dl_per_day: number;
  note: Localized;
}

interface Phone {
  number?: string;
  whatsapp?: boolean;
}
export interface SiteSettings {
  shop: ShopSettings;
  currency: Localized;
  salesPhones: Phone[];
}

export const DEFAULT_SHOP: ShopSettings = {
  active: true,
  price_book: BOOK_PRICE,
  books: {},
  bundles: DEFAULT_BUNDLES.map((bundle) => ({ ...bundle, active: true })),
  instapay: { handle: "", phone: "", link: "", name: "" },
  apps: { name: "", phone: "", how: "" },
  fx: { egp: POUNDS_PER_DOLLAR, pct: MARGIN_PERCENT, rates: {} },
  whatsapp: "",
  dl_per_day: 8,
  note: { ar: "", en: "", de: "" },
};
const DEFAULT_CURRENCY = { ar: "ج.م", en: "EGP", de: "EGP" };
const DEFAULT_SALES_PHONES: Phone[] = [{ number: "01011876425", whatsapp: true }];

export const settingsQuery = (db: Database) =>
  db
    .select()
    .from(settings)
    .where(inArray(settings.key, ["shop", "currency", "phones"]));

export function parseSettings(rows: (typeof settings.$inferSelect)[]): SiteSettings {
  const saved = <T>(key: string): T | undefined => {
    const value = rows.find((row) => row.key === key)?.value;
    try {
      return value ? ((JSON.parse(value) as T | null) ?? undefined) : undefined;
    } catch {
      return undefined;
    }
  };
  const shop = saved<Partial<ShopSettings>>("shop");
  const phones = saved<{ sales?: Phone[] }>("phones");
  return {
    shop: { ...DEFAULT_SHOP, ...shop, instapay: { ...DEFAULT_SHOP.instapay, ...shop?.instapay } },
    currency: saved<Localized>("currency") ?? DEFAULT_CURRENCY,
    salesPhones: phones ? (phones.sales ?? []) : DEFAULT_SALES_PHONES,
  };
}

/** The shop's WhatsApp number in the international form. */
export function whatsappNumber({ shop, salesPhones }: SiteSettings): string {
  const phone = salesPhones.find((candidate) => candidate.whatsapp) ?? salesPhones[0];
  return (shop.whatsapp || phone?.number || "").replace(/\D/g, "").replace(/^0/, "20");
}

/** Pages and size of every uploaded PDF, by book. */
export type Manifest = Map<number, { pages: number; bytes: number }>;

const MANIFEST_MS = 600_000;
let kept: { manifest: Manifest; at: number } | undefined;

export async function readManifest(uploads: R2Bucket): Promise<Manifest> {
  if (kept && Date.now() - kept.at < MANIFEST_MS) return kept.manifest;
  const file = await uploads.get("pdf/manifest.json");
  const list = file ? await file.json<{ bands?: { band: number; pages: number; bytes: number }[] }>() : {};
  const manifest: Manifest = new Map((list.bands ?? []).map((entry) => [entry.band, entry]));
  kept = { manifest, at: Date.now() };
  return manifest;
}

/** The books and bundles on sale, in Egyptian pounds. */
export function catalogOf(shop: ShopSettings, manifest: Manifest) {
  const books = BOOKS.filter((book) => shop.books[book.band]?.active !== false).map((book) => {
    const file = manifest.get(book.band);
    return {
      ...book,
      price: Math.round(Number(shop.books[book.band]?.price)) || Math.round(Number(shop.price_book)) || BOOK_PRICE,
      active: true,
      available: Boolean(file),
      pages: file?.pages ?? null,
      mb: file ? Math.round(file.bytes / 1e5) / 10 : null,
    };
  });
  const bundles = shop.bundles
    .filter((bundle) => bundle.active !== false && bundle.bands?.length)
    .map((bundle) => ({ bundle, parts: books.filter((book) => bundle.bands.map(Number).includes(book.band)) }))
    .filter(({ bundle, parts }) => parts.length === bundle.bands.length)
    .map(({ bundle, parts }) => ({
      id: String(bundle.id),
      name: bundle.name,
      bands: bundle.bands.map(Number),
      price: Math.round(Number(bundle.price)) || 0,
      old: Math.round(Number(bundle.old)) || parts.reduce((total, book) => total + book.price, 0),
      best: Boolean(bundle.best),
      available: parts.every((book) => book.available),
    }));
  return { books, bundles };
}
