import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { settings } from "../db/schema";
import { anything, flag, integer, text } from "../shared/fields";
import { json } from "../shared/http";
import { clamp } from "../shared/values";
import { transferAccount } from "../shop/bank";
import { BOOKS, bookOf } from "../shop/books";
import { type ExchangeSettings, exchangeRates } from "../shop/money";
import { DEFAULT_SHOP, parseSettings, readManifest, settingsQuery } from "../shop/settings";
import type { AdminApi } from "./staff";

/** What the shop for books costs, and where the money goes. */
const MOST_BUNDLES = 20;
const MOST_DOWNLOADS = 50;

export async function shopSettings({ env, var: { db } }: Context<AdminApi>) {
  const [rows, manifest] = await Promise.all([settingsQuery(db), readManifest(env.UPLOADS)]);
  const { shop } = parseSettings(rows);
  return json({
    ...{ ok: true, usdReady: transferAccount(env.USD_BANK_JSON) !== null, shop, defaults: DEFAULT_SHOP },
    books: BOOKS.map((book) => ({ ...book, pdf: manifest.get(book.band) ?? null })),
    fx: exchangeRates(shop.fx),
  });
}

/** Everything is for sale until somebody switches it off. */
const isOn = anything.transform((value) => value !== false);
const names = (length: number) =>
  z
    .object({ ar: text(length), en: text(length), de: text(length) })
    .nullish()
    .transform((given) => given ?? { ar: "", en: "", de: "" });
const secureLink = text(300).transform((link) => (link.startsWith("https://") ? link : ""));
const bundle = z.object({
  ...{ id: text(20), bands: z.array(z.unknown()).nullish(), price: integer(1), old: integer() },
  ...{ active: isOn, best: flag, name: names(120) },
});
const schema = z.object({
  shop: z.object({
    ...{ active: isOn, price_book: integer(85), dl_per_day: integer(8), whatsapp: text(30), note: names(400) },
    books: z.record(z.string(), z.object({ price: integer(), active: isOn })).nullish(),
    bundles: z.array(bundle).nullish(),
    instapay: z.object({ handle: text(80), phone: text(30), link: secureLink, name: text(80) }).nullish(),
    apps: z.object({ name: text(80), phone: text(40), how: text(200) }).nullish(),
    fx: anything,
  }),
});

export async function saveShopSettings(c: Context<AdminApi>) {
  const { shop } = await bodyOf(c, 60_000, schema);
  const books = Object.entries(shop.books ?? {}).filter(([band]) => bookOf(Number(band)));
  const bundles = (shop.bundles ?? []).slice(0, MOST_BUNDLES).map(({ id, bands, price, old, ...rest }, index) => ({
    id: id.replace(/[^\w-]/g, "") || `K${index}`,
    bands: [...new Set((bands ?? []).map(Number).filter(bookOf))],
    price: Math.max(1, price),
    old: old || null,
    ...rest,
  }));
  const saved = {
    ...shop,
    price_book: Math.max(1, shop.price_book),
    dl_per_day: clamp(shop.dl_per_day, 1, MOST_DOWNLOADS),
    books: Object.fromEntries(
      books.map(([band, { price, active }]) => [band, { price: price > 0 ? price : null, active }]),
    ),
    bundles: bundles.filter(({ bands }) => bands.length),
    instapay: shop.instapay ?? { handle: "", phone: "", link: "", name: "" },
    apps: shop.apps ?? { name: "", phone: "", how: "" },
    whatsapp: shop.whatsapp.replace(/[^\d+]/g, ""),
    fx: exchangeRates(shop.fx as ExchangeSettings | undefined),
  };
  const value = JSON.stringify(saved);
  await c.var.db
    .insert(settings)
    .values({ key: "shop", value })
    .onConflictDoUpdate({ target: settings.key, set: { value } });
  return json({ ok: true });
}
