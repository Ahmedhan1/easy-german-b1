import type { Language } from "../../../shared/languages";

type Names = Partial<Record<Language, string>>;
interface Bundle {
  id: string;
  name?: Names;
  price: number;
  /** The price before the discount. */
  old?: number | null;
  bands: number[];
  active?: boolean;
  /** Shown as the best offer. */
  best?: boolean;
}
interface Shop {
  active?: boolean;
  price_book: number;
  dl_per_day: number;
  books: Record<string, { price?: number | null; active?: boolean }>;
  bundles: Bundle[];
  instapay: { handle: string; phone: string; link: string; name: string };
  /** Who receives money sent with a transfer app. */
  apps?: { name: string; phone: string; how: string };
  whatsapp: string;
  note?: Names;
}
export interface Exchange {
  /** Pounds for one dollar. */
  egp: number;
  /** How much more it costs abroad, in per cent. */
  pct: number;
  /** What a renewal costs less, in percent. */
  renewal: number;
  rates: Record<string, number>;
  /** Three prices in each currency: A1, Pro, the largest. */
  plan: Record<string, number[]>;
}
export interface ShopBook {
  band: number;
  code: string;
  title: string;
  /** Chapters. */
  ch: number;
  pdf: { pages: number; bytes: number } | null;
}
export interface ShopSettings {
  shop: Shop;
  books: ShopBook[];
  usdReady: boolean;
  fx: Exchange;
}

/** A row keeps its place on the page while its code is changed. */
export type BundleDraft = Bundle & { key: string };
export type ShopDraft = Omit<Shop, "bundles"> & { bundles: BundleDraft[]; fx: Exchange };

export const draftOf = ({ shop, fx }: ShopSettings): ShopDraft => ({
  ...shop,
  bundles: shop.bundles.map((bundle) => ({ ...bundle, key: bundle.id })),
  fx,
});

export const newBundle = (now: number): BundleDraft => {
  const id = `K${now.toString(36).slice(-4)}`;
  return { key: id, id, bands: [], price: 100, active: true, name: {} };
};

/** What the server gets: numbers that were emptied are no price of their own. */
export function shopToSave({ bundles, books, instapay, apps, whatsapp, ...shop }: ShopDraft) {
  const trimmed = <T extends Record<string, string>>(texts: T) =>
    Object.fromEntries(Object.entries(texts).map(([name, text]) => [name, text.trim()])) as T;
  return {
    ...shop,
    books: Object.fromEntries(
      Object.entries(books).map(([band, { price, active }]) => [band, { price: price || null, active }]),
    ),
    bundles: bundles.map(({ key, ...bundle }) => ({ ...bundle, old: bundle.old || null })),
    instapay: trimmed(instapay),
    ...(apps && { apps: trimmed(apps) }),
    whatsapp: whatsapp.trim(),
  };
}

/** What still keeps customers from ordering or paying. */
export function shopProblems({ shop, books, usdReady }: ShopSettings): string[] {
  const { handle, phone, link } = shop.instapay;
  const ready = books.filter(({ pdf }) => pdf).length;
  return [
    ...(usdReady ? [] : ["⚠️ بيانات التحويل بالدولار غير مفعّلة. العملاء يقدروا يطلبوها على واتساب."]),
    ...(handle || phone || link
      ? []
      : ["⚠️ بيانات InstaPay لسه فاضية: العميل هيشوف «ابعت على واتساب» بس. اكتبها تحت في «الدفع»."]),
    ...(ready < books.length
      ? [
          `⚠️ ملفات الـ PDF المرفوعة: ${ready} من ${books.length}. الكتب اللي ملفها مش جاهز بتظهر «قريبًا» ومينفعش تتطلب. (بتتبني من GitHub: Actions ← Check and deploy ← pdfs ✓)`,
        ]
      : []),
  ];
}
