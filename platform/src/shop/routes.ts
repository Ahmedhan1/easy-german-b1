import { and, desc, eq, inArray, ne, type SQL, sql } from "drizzle-orm";
import { type Context, Hono } from "hono";
import * as z from "zod";
import { type Api, bodyOf, type Env, signedOut, upkeep } from "../api/context";
import { type Student, studentSession } from "../auth/student";
import type { Database } from "../db/client";
import { enrollments, familyLinks, familyOrders, packages2, pdfGrants, shopOrders, users } from "../db/schema";
import { anything, text } from "../shared/fields";
import { cleanText, failure, isLanguage, json, pdf } from "../shared/http";
import type { Language, Localized } from "../shared/languages";
import { secretLetters } from "../shared/random";
import { isLimited } from "../shared/rate-limit";
import { isRenewal, renewalPrice } from "../shared/renewal";
import { transferAccount } from "./bank";
import { bookFileName, bookOf } from "./books";
import { countryOf } from "./country";
import { type Market, marketOf } from "./money";
import { orderView, planTitle, type StoredItem } from "./order-view";
import { excludeEachOther, findPackage, isForChildren } from "./packages";
import {
  catalogOf,
  type Manifest,
  parseSettings,
  readManifest,
  type SiteSettings,
  settingsQuery,
  whatsappNumber,
} from "./settings";
import { type MessageName, message } from "./texts";
import type { Order } from "./types";

const HOUR = 3600;
const DAY = 86_400;
const ORDERS_SHOWN = 50;
const MAX_ITEMS = 40;
const MIN_PHONE_LENGTH = 8;
const RECEIPT_BYTES = { min: 2000, max: 8e6 };
const RECEIPT_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "application/pdf": "pdf",
};
const quote = z.object({ currency: anything, total: anything }).optional().catch(undefined);
/** What every order says about its buyer. */
const buyer = { name: text(80), phone: text(30), method: anything, note: text(500), quote };
const booksSchema = z.object({ ...buyer, items: anything });
const packageSchema = z.object({ ...buyer, id: text(40), level: text(2), child: anything });
const transferSchema = z.object({ id: text(20), confirm: anything });
const cancelSchema = z.object({ id: text(20) });

const newOrderId = () => `DD${secretLetters(6)}`;
const now = () => new Date().toISOString();
const sum = (prices: number[]) => prices.reduce((total, price) => total + Math.round(price * 100), 0) / 100;

function inLanguage(text: Localized, language: Language): string {
  if (typeof text === "string") return text;
  return text[language] || text.en || text.ar || "";
}

/** The buyer's own orders, and those a parent placed for a child. */
const belongsTo = (userId: number): SQL =>
  sql`(${shopOrders.userId} = ${userId} OR ${shopOrders.id} IN (SELECT ${familyOrders.orderId} FROM ${familyOrders} WHERE ${familyOrders.parentId} = ${userId}))`;

const grantsQuery = (db: Database, userId: number) => db.select().from(pdfGrants).where(eq(pdfGrants.userId, userId));

/** Everything a signed-in route works with. */
interface Visit {
  c: Context<Api>;
  env: Env;
  db: Database;
  language: Language;
  user: Student;
  site: SiteSettings;
  market: Market;
  view: (order: typeof shopOrders.$inferSelect, child?: string | null) => Order;
  fail: (name: MessageName, status: number) => Response;
}

async function listOrders({ db, env, user, view }: Visit): Promise<Response> {
  const [orders, grants] = await db.batch([
    db
      .select({
        order: shopOrders,
        child: sql<string | null>`CASE WHEN ${shopOrders.userId} <> ${user.id} THEN ${users.name} END`,
      })
      .from(shopOrders)
      .innerJoin(users, eq(users.id, shopOrders.userId))
      .where(belongsTo(user.id))
      .orderBy(desc(shopOrders.created))
      .limit(ORDERS_SHOWN),
    grantsQuery(db, user.id),
  ]);
  const manifest = grants.length ? await readManifest(env.UPLOADS) : new Map();
  const books = grants.flatMap((grant) => {
    const book = bookOf(grant.band);
    if (!book) return [];
    const file = manifest.get(grant.band);
    return {
      ...book,
      since: grant.created,
      downloads: grant.downloads,
      ready: Boolean(file),
      pages: file?.pages ?? null,
    };
  });
  return json({ ok: true, orders: orders.map(({ order, child }) => view(order, child)), books });
}

/** The price the buyer saw has to be the price of today. */
const isOutdated = (seen: z.output<typeof quote>, market: Market, total: number): boolean =>
  seen !== undefined && (seen.currency !== market.currency || seen.total !== total);

const phoneOf = (value: string, user: Student) => value.replace(/[^\d+]/g, "") || user.phone || "";

function paymentMethod(value: unknown, market: Market): string {
  if (market.labels) return "whatsapp";
  return ["instapay", "wallet", "whatsapp"].includes(value as string) ? String(value) : "instapay";
}

/** Saves an order; it takes the place of an unpaid one of the same kind. */
async function saveOrder(db: Database, order: typeof shopOrders.$inferInsert, parentId?: number) {
  const sameKind = order.bands === "[]" ? eq(shopOrders.bands, "[]") : ne(shopOrders.bands, "[]");
  const [, saved] = await db.batch([
    db
      .update(shopOrders)
      .set({ status: "cancelled" })
      .where(and(eq(shopOrders.userId, order.userId), eq(shopOrders.status, "awaiting_payment"), sameKind)),
    db.insert(shopOrders).values(order).returning(),
    ...(parentId ? [db.insert(familyOrders).values({ orderId: order.id, parentId })] : []),
  ]);
  const [row] = saved;
  if (!row) throw new Error("the order was not saved");
  return row;
}

/** The ordered lines at today's prices, without what the buyer owns or gets twice. */
function linesOf(wanted: unknown, shop: ReturnType<typeof catalogOf>, owned: Set<number>, language: Language) {
  const lines: StoredItem[] = [];
  for (const entry of (Array.isArray(wanted) ? wanted : []).slice(0, MAX_ITEMS)) {
    const { t: kind, id } = (entry ?? {}) as { t?: unknown; id?: unknown };
    if (kind === "k") {
      const bundle = shop.bundles.find((candidate) => candidate.id === String(id));
      if (!bundle?.available || lines.some((line) => line.t === "k" && line.id === bundle.id)) continue;
      const title = inLanguage(bundle.name, language);
      lines.push({ t: "k", id: bundle.id, title, price: bundle.price, bands: bundle.bands });
    } else {
      const book = shop.books.find((candidate) => candidate.band === Number(id));
      if (!book?.available || lines.some((line) => line.t === "b" && line.id === book.band)) continue;
      const title = `${book.code} – ${book.title}`;
      lines.push({ t: "b", id: book.band, title, price: book.price, bands: [book.band] });
    }
  }
  const inBundle = new Set(lines.flatMap((line) => (line.t === "k" ? line.bands : [])));
  return lines.filter((line) => line.t !== "b" || !(inBundle.has(line.id) || owned.has(line.id)));
}

async function orderBooks(visit: Visit): Promise<Response> {
  const { c, env, db, language, user, site, market, view, fail } = visit;
  if (site.shop.active === false) return fail("paused", 403);
  if (await isLimited(db, `so:${user.id}`, 12, HOUR)) return fail("tooMany", 429);
  const body = await bodyOf(c, 8000, booksSchema);
  const [manifest, grants] = await Promise.all([readManifest(env.UPLOADS), grantsQuery(db, user.id)]);
  const owned = new Set(grants.map((grant) => grant.band));
  const items = linesOf(body.items, catalogOf(site.shop, manifest), owned, language).map((item) => ({
    ...item,
    price: market.bookPrice(item.price),
  }));
  const bands = [...new Set(items.flatMap((item) => (item.t === "p" ? [] : item.bands)))]
    .filter((band) => !owned.has(band))
    .sort((a, b) => a - b);
  if (!bands.length) return fail("nothingToBuy", 400);
  const phone = phoneOf(body.phone, user);
  if (phone.length < MIN_PHONE_LENGTH) return fail("phone", 400);
  const total = sum(items.map((item) => item.price));
  if (isOutdated(body.quote, market, total)) return fail("priceChanged", 409);

  const order = await saveOrder(db, {
    id: newOrderId(),
    created: now(),
    userId: user.id,
    name: body.name || user.name,
    phone,
    email: user.email ?? "",
    items: JSON.stringify(items),
    bands: JSON.stringify(bands),
    total,
    currency: market.currency,
    method: paymentMethod(body.method, market),
    note: body.note,
  });
  return json({ ok: true, order: view(order) });
}

async function findChild(db: Database, parentId: number, childId: number) {
  const [child] = await db
    .select({ id: users.id, name: users.name })
    .from(familyLinks)
    .innerJoin(users, eq(users.id, familyLinks.childId))
    .where(
      and(
        eq(familyLinks.parentId, parentId),
        eq(familyLinks.childId, childId),
        sql`${users.status} NOT IN ('blocked','archived')`,
      ),
    );
  return child;
}

/** The running plan of an account and a subscription request that waits for the team. */
const planAndRequest = (db: Database, userId: number) =>
  db.batch([
    db
      .select({ package: enrollments.package, end: enrollments.end })
      .from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.status, "active")))
      .orderBy(desc(enrollments.id))
      .limit(1),
    db
      .select({ id: shopOrders.id })
      .from(shopOrders)
      .where(
        and(eq(shopOrders.userId, userId), eq(shopOrders.bands, "[]"), inArray(shopOrders.status, ["review", "info"])),
      )
      .limit(1),
  ]);

/** A subscription: request, receipt, approval by the team, which opens the levels. */
async function orderPackage(visit: Visit): Promise<Response> {
  const { c, db, language, user, market, view, fail } = visit;
  if (await isLimited(db, `so:${user.id}`, 12, HOUR)) return fail("tooMany", 429);
  const body = await bodyOf(c, 4000, packageSchema);
  const wanted = findPackage(body.id, await db.select().from(packages2));
  if (!wanted) return fail("noPackage", 400);
  const { pick, months, sessions, trainer, manual } = wanted.gives;
  const { level } = body;
  if (pick && !pick.includes(level)) {
    return json({ ok: false, error: message("chooseLevel", language), pick }, 400);
  }
  const levels = pick ? [level] : wanted.gives.levels;

  // a parent buys for a child: the order and the subscription belong to the child, the contact is the parent
  const child = body.child ? await findChild(db, user.id, Number(body.child)) : undefined;
  if (body.child && !child) return failure("child", 403);
  const owner = child ?? user;
  const [[plan], [waiting]] = await planAndRequest(db, owner.id);
  // the page cannot know what a child had before: whoever saw the full price gets the discount all the same
  const fullPrice = market.planPrice(wanted.price, wanted.prices);
  const off = isRenewal(plan, wanted.id) ? market.renewal : 0;
  const price = renewalPrice(fullPrice, off);
  if (isOutdated(body.quote, market, price) && isOutdated(body.quote, market, fullPrice)) {
    return fail("priceChanged", 409);
  }
  if (plan?.end && Date.parse(plan.end) > Date.now() && excludeEachOther(plan.package, wanted.id)) {
    return fail(isForChildren(wanted.id) ? "childNeedsAccount" : "childAccount", 409);
  }
  if (waiting) return fail("inReview", 409);
  const phone = phoneOf(body.phone, user);
  if (phone.length < MIN_PHONE_LENGTH) return fail("phone", 400);

  const label = inLanguage(wanted.name, language) || wanted.id;
  const item: StoredItem = {
    t: "p",
    id: wanted.id,
    label,
    title: planTitle({ label, levels, months, off }, language),
    ...(off > 0 && { off }),
    price,
    levels,
    months,
    sessions,
    trainer,
    manual,
  };
  const order = await saveOrder(
    db,
    {
      id: newOrderId(),
      created: now(),
      userId: owner.id,
      name: child ? `${child.name} · ولي الأمر: ${user.name}`.slice(0, 80) : body.name || user.name,
      phone,
      email: user.email ?? "",
      items: JSON.stringify([item]),
      bands: "[]",
      total: price,
      currency: market.currency,
      method: market.labels || body.method === "whatsapp" ? "whatsapp" : "instapay",
      note: body.note,
    },
    child && user.id,
  );
  return json({ ok: true, order: view(order, child?.name) });
}

/** "I have transferred the money": puts the order before the team. It grants nothing and proves nothing. */
async function reportTransfer({ c, env, db, user }: Visit): Promise<Response> {
  if (!c.req.header("Content-Type")?.startsWith("application/json")) return json({ ok: false }, 415);
  const body = await bodyOf(c, 400, transferSchema);
  if (body.confirm !== true || !transferAccount(env.USD_BANK_JSON)) return json({ ok: false }, 400);
  const changed = await db
    .update(shopOrders)
    .set({
      status: "review",
      method: "whatsapp",
      payerRef: sql`${shopOrders.currency} || ' • WhatsApp'`,
      paidAt: now(),
    })
    .where(
      and(
        eq(shopOrders.id, body.id),
        belongsTo(user.id),
        ne(shopOrders.currency, "EGP"),
        inArray(shopOrders.status, ["awaiting_payment", "info", "rejected"]),
      ),
    )
    .returning({ id: shopOrders.id });
  return json({ ok: changed.length > 0 }, changed.length ? 200 : 409);
}

async function receiveReceipt({ c, env, db, user, view, fail }: Visit): Promise<Response> {
  if (await isLimited(db, `sr:${user.id}`, 20, HOUR)) return fail("tooMany", 429);
  const [order] = await db
    .select()
    .from(shopOrders)
    .where(and(eq(shopOrders.id, cleanText(c.req.query("id"), 20)), belongsTo(user.id)));
  if (!order || !["awaiting_payment", "review", "rejected", "info"].includes(order.status)) {
    return failure("order", 404);
  }
  const type = c.req.header("Content-Type")?.split(";")[0] ?? "";
  const extension = RECEIPT_TYPES[type];
  if (!extension) return fail("fileType", 415);
  // a file that says it is too large is not even read
  if (Number(c.req.header("Content-Length")) > RECEIPT_BYTES.max) return fail("fileSize", 413);
  const file = await c.req.arrayBuffer();
  if (file.byteLength > RECEIPT_BYTES.max || file.byteLength < RECEIPT_BYTES.min) return fail("fileSize", 413);

  const key = `receipts/${order.id}/${Date.now()}.${extension}`;
  await env.UPLOADS.put(key, file, {
    httpMetadata: { contentType: type },
    customMetadata: { order: order.id, user: String(user.id) },
  });
  const [saved] = await db
    .update(shopOrders)
    .set({
      receiptKey: key,
      payerRef: cleanText(c.req.query("ref"), 80) || order.payerRef,
      paidAt: now(),
      status: "review",
    })
    .where(eq(shopOrders.id, order.id))
    .returning();
  return json({ ok: true, order: view(saved ?? order) });
}

async function cancelOrder({ c, db, user }: Visit): Promise<Response> {
  const body = await bodyOf(c, 500, cancelSchema);
  await db
    .update(shopOrders)
    .set({ status: "cancelled" })
    .where(and(eq(shopOrders.id, body.id), belongsTo(user.id), eq(shopOrders.status, "awaiting_payment")));
  return json({ ok: true });
}

async function downloadBook({ c, env, db, user, site, fail }: Visit): Promise<Response> {
  const book = bookOf(Number(c.req.query("band")));
  const mine = book && and(eq(pdfGrants.userId, user.id), eq(pdfGrants.band, book.band));
  if (!book || !mine || !(await db.select().from(pdfGrants).where(mine)).length) return failure("not yours", 403);
  const perDay = Math.max(1, Math.round(Number(site.shop.dl_per_day)) || 8);
  if (await isLimited(db, `pdl:${user.id}:${book.band}`, perDay, DAY)) return fail("dailyLimit", 429);
  const file = await env.UPLOADS.get(`pdf/band${book.band}.pdf`);
  if (!file) return fail("preparing", 404);
  await db
    .update(pdfGrants)
    .set({ downloads: sql`${pdfGrants.downloads} + 1`, lastDl: now() })
    .where(mine);
  return pdf(file, bookFileName(book));
}

function catalog(site: SiteSettings, market: Market, manifest: Manifest, user: Student | null, owned: number[]) {
  const { shop } = site;
  const { books, bundles } = catalogOf(shop, manifest);
  const { handle, phone, link, name } = shop.instapay;
  return json({
    ok: true,
    active: shop.active !== false,
    books: books.map((book) => ({ ...book, price: market.bookPrice(book.price) })),
    bundles: bundles.map((bundle) => ({
      ...bundle,
      price: market.bookPrice(bundle.price),
      old: market.bookPrice(bundle.old),
    })),
    currency: market.labels ?? site.currency,
    note: shop.note,
    owned,
    wa: whatsappNumber(site),
    instapay: market.labels ? {} : { handle, phone, link: /^https:\/\//.test(link ?? "") ? link : "", name },
    user: user && { id: user.id, name: user.name, phone: user.phone ?? "", email: user.email ?? "" },
  });
}

/** The buyer, if there is one, with the shop as the team has set it up, from one batch. */
async function shopVisit(c: Context<Api>) {
  const { db, sessions } = c.var;
  const session = studentSession(db, sessions);
  const [settingRows, userRows, grants] = session
    ? await db.batch([settingsQuery(db), session.query, grantsQuery(db, session.userId)])
    : ([await settingsQuery(db), [], []] as const);
  const site = parseSettings(settingRows);
  const user = session?.check(userRows) ?? null;
  return { site, user, grants, market: marketOf(countryOf(c.req.raw, c.env), site.shop.fx) };
}

async function showCatalog(c: Context<Api>): Promise<Response> {
  const { site, market, user, grants } = await shopVisit(c);
  const owned = user ? grants.map((grant) => grant.band) : [];
  return catalog(site, market, await readManifest(c.env.UPLOADS), user, owned);
}

/** A route for buyers with an account. */
const forBuyers = (route: (visit: Visit) => Promise<Response>) => async (c: Context<Api>) => {
  const { env } = c;
  const { db, sessions } = c.var;
  // without a session nothing is asked of the database
  if (!studentSession(db, sessions)) return signedOut();
  const { site, market, user } = await shopVisit(c);
  if (!user) return signedOut();
  const asked = c.req.query("lang") ?? "";
  const language = isLanguage(asked) ? asked : "ar";
  const account = transferAccount(env.USD_BANK_JSON);
  return route({
    ...{ c, env, db, language, user, site, market },
    view: (order, child) => orderView(order, { site, account, language, child }),
    fail: (name, status) => failure(message(name, language), status),
  });
};

/** /api/shop/*: books, bundles and subscriptions, from the catalog to the download. */
export const shopRoutes = new Hono<Api>()
  .use(upkeep)
  .get("/catalog", showCatalog)
  .get("/orders", forBuyers(listOrders))
  .post("/order", forBuyers(orderBooks))
  .post("/package", forBuyers(orderPackage))
  .post("/transfer", forBuyers(reportTransfer))
  .post("/receipt", forBuyers(receiveReceipt))
  .post("/cancel", forBuyers(cancelOrder))
  .get("/pdf", forBuyers(downloadBook))
  .all(
    "*",
    forBuyers(async () => json({ ok: false }, 404)),
  );
