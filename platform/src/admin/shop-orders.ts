import { and, desc, eq, inArray, notInArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { normalisePhone } from "../auth/phone";
import { messages, pdfGrants, settings, shopOrders, users } from "../db/schema";
import { beforeQueries, endOf, enrol, openEveryLesson } from "../enrolment/enrol";
import { runningPlan, runningQueries } from "../enrolment/join";
import { activeTrainersQuery, trainerFor } from "../enrolment/trainer";
import { noticeQueries } from "../notes/notice";
import { anything, text } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { LEVELS } from "../shared/levels";
import { storedRow } from "../shared/stored-row";
import { ACCESS_SETTING } from "../shared/subscription";
import { parseJson, timestamp, toInteger } from "../shared/values";
import type { StoredItem } from "../shop/order-view";
import { allPackages, excludeEachOther, packagesOnSale, packagesQuery } from "../shop/packages";
import { type AdminApi, PERMISSIONS_SETTING } from "./staff";

/** Orders of books and subscriptions: receipts, and what happens after the team has looked at them. */
const SHOWN = 300;
type AdminContext = Context<AdminApi>;
type Order = typeof shopOrders.$inferSelect;
type PackageItem = Extract<StoredItem, { t: "p" }>;

/** A phone number as WhatsApp wants it. "05…" is Saudi Arabia or the Emirates, "0…" is Egypt. */
function whatsappOf(phone: string, currency: string | null): string {
  const digits = normalisePhone(phone).replace(/\D/g, "").replace(/^00/, "");
  if (/^05\d{8}$/.test(digits)) return (currency === "AED" ? "971" : "966") + digits.slice(1);
  return digits.replace(/^0/, "20");
}
const chatWith = ({ phone, currency }: Order, message?: string) =>
  phone ? `https://wa.me/${whatsappOf(phone, currency)}${message ? `?text=${encodeURIComponent(message)}` : ""}` : "";

export async function orderList(c: AdminContext) {
  const { db } = c.var;
  const status = c.req.query("status") ?? "";
  const id = cleanText(c.req.query("id"), 20);
  const inCurrency = (code: string, or = sql``) =>
    sql<number>`SUM(CASE WHEN ${or} currency = ${code} THEN total ELSE 0 END)`;
  const [found, summary, other] = await db.batch([
    db
      .select({
        order: shopOrders,
        uname: sql<string | null>`${users.name}`.as("uname"),
        uphone: sql<string | null>`${users.phone}`.as("uphone"),
        uemail: sql<string | null>`${users.email}`.as("uemail"),
        // the levels from before this order
        had: sql<string | null>`(SELECT e.levels FROM enrollments e
          WHERE e.user_id = ${shopOrders.userId} AND e.created < ${shopOrders.created} ORDER BY e.id DESC LIMIT 1)`.as(
          "had",
        ),
      })
      .from(shopOrders)
      .leftJoin(users, eq(users.id, shopOrders.userId))
      .where(and(status ? eq(shopOrders.status, status) : undefined, id ? eq(shopOrders.id, id) : undefined))
      .orderBy(
        sql`CASE ${shopOrders.status} WHEN 'review' THEN 0 WHEN 'awaiting_payment' THEN 1 ELSE 2 END`,
        desc(shopOrders.created),
      )
      .limit(SHOWN),
    db
      .select({
        status: shopOrders.status,
        n: sql<number>`COUNT(*)`.as("n"),
        t: inCurrency("EGP", sql`currency IS NULL OR`).as("t"),
        usd: sql<number>`ROUND(${inCurrency("USD")}, 2)`.as("usd"),
      })
      .from(shopOrders)
      .groupBy(shopOrders.status),
    db
      .select({ currency: shopOrders.currency, t: sql<number>`ROUND(SUM(total), 2)`.as("t") })
      .from(shopOrders)
      .where(and(eq(shopOrders.status, "approved"), notInArray(shopOrders.currency, ["EGP", "USD"])))
      .groupBy(shopOrders.currency),
  ]);
  const orders = found.map(({ order, ...rest }) => ({
    ...storedRow(shopOrders, order),
    ...rest,
    items: parseJson(order.items) ?? [],
    bands: parseJson(order.bands) ?? [],
    wa_customer: chatWith(order),
  }));
  return json({ ok: true, orders, summary, other });
}

export async function receipt(c: AdminContext) {
  const [order] = await c.var.db
    .select({ key: shopOrders.receiptKey })
    .from(shopOrders)
    .where(eq(shopOrders.id, cleanText(c.req.query("id"), 20)));
  const file = order?.key ? await c.env.UPLOADS.get(order.key) : null;
  if (!file) return failure("لا يوجد إيصال مرفوع لهذا الطلب.", 404);
  return new Response(file.body, {
    headers: {
      "Content-Type": file.httpMetadata?.contentType ?? "application/octet-stream",
      "Cache-Control": "private, no-store",
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

const schema = z.object({
  ...{ id: text(20), action: text(20), note: text(500), levels: anything, trainer_id: anything },
  ...{ months: anything, sessions: anything, fresh: anything },
});
interface Decision {
  c: AdminContext;
  order: Order;
  body: z.output<typeof schema>;
  /** Set for a subscription, missing for books. */
  item: PackageItem | undefined;
}
const pageOf = ({ id }: Order) => `/shop/orders/?id=${id}`;
const isOrder = ({ id }: Order) => eq(shopOrders.id, id);

/** The state of an order after a decision, and who made it. */
function decided({ c, body }: Decision, status: string, usualNote = "") {
  const { role, userId } = c.var.member;
  const decidedBy = role === "admin" ? "admin" : `trainer:${userId}`;
  return { status, decidedAt: timestamp(), decidedBy, adminNote: body.note || usualNote };
}
const done = () => json({ ok: true });

async function approveBooks(decision: Decision) {
  const { c, order } = decision;
  const { db } = c.var;
  const site = c.env.PUBLIC_ORIGIN;
  const { id, userId } = order;
  const at = timestamp();
  const body = `📚 طلبك ${id} فُعّل ✓ – الكتب PDF جاهزة للتحميل من ${site}${pageOf(order)}`;
  const grants = (parseJson<number[]>(order.bands) ?? []).map((band) =>
    db.insert(pdfGrants).values({ userId, band, orderId: id, created: at }).onConflictDoNothing(),
  );
  const [changed] = await db.batch([
    db
      .update(shopOrders)
      .set(decided(decision, "approved"))
      .where(and(isOrder(order), sql`${shopOrders.status} NOT IN ('approved', 'cancelled')`))
      .returning({ id: shopOrders.id }),
    // two people who click at the same moment write one message
    db.insert(messages).select(
      sql`SELECT NULL, ${userId}, ${at}, 'trainer', ${body}, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL
        WHERE changes() = 1`,
    ),
    ...grants,
  ]);
  if (!changed.length) return json({ ok: true, already: true });
  await db.batch(noticeQueries(db, userId, { kind: "books", ref: `order/${id}`, detail: {}, go: pageOf(order) }));
  const greeting = `أهلاً ${order.name || ""} 👋\nطلبك رقم ${id} من متجر كتب dabei Deutsch فُعّل ✓\nحمّل الكتب PDF من هنا (بنفس حسابك): ${site}${pageOf(order)}\nبالتوفيق!`;
  return json({ ok: true, wa_customer: chatWith(order, greeting) });
}

const OPEN = ["review", "awaiting_payment", "rejected", "info"];
const TRY_AGAIN = "لم يكتمل التفعيل بسبب خطأ مؤقت، والطلب ما زال مفتوحًا. اضغط «تفعيل» مرة أخرى.";

/** A paid subscription: opens its levels, on top of what the student already has. */
async function approveSubscription(decision: Decision, item: PackageItem) {
  const { c, order, body } = decision;
  const { db, member } = c.var;
  const site = c.env.PUBLIC_ORIGIN;
  if (!member.can("manage_students")) {
    return failure("تفعيل الاشتراك يحتاج صلاحية «تفعيل وإيقاف الطلاب».", 403);
  }
  const { userId } = order;
  const [[student], trainers, saved, packages, [before], passed, ...running] = await db.batch([
    db
      .select()
      .from(users)
      .where(and(eq(users.id, userId), eq(users.role, "student"))),
    activeTrainersQuery(db),
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, [PERMISSIONS_SETTING, ACCESS_SETTING])),
    packagesQuery(db),
    ...beforeQueries(db, userId),
    ...runningQueries(db, userId, order.id),
  ]);
  if (!student) return failure("الطالب غير موجود.", 404);

  const levels = levelsOf(item, body.levels, allPackages(packages).find(({ id }) => id === item.id)?.ent);
  if (!levels.length) return failure("اختر المستوى الذي سيُفتح للطالب.", 400);
  const plan = runningPlan(running);
  if (plan && excludeEachOther(plan.package, item.id)) {
    const CLASH =
      "على هذا الحساب اشتراك آخر يعمل الآن (كبار أو أطفال)، وتفعيل هذه الباقة عليه سيغلقه. أنشئ حسابًا للطفل من حساب ولي الأمر واجعل الطلب باسمه.";
    return failure(CLASH, 409);
  }
  const setting = (key: string) => saved.find((row) => row.key === key)?.value;
  const chosen = toInteger(body.trainer_id || 0);
  const hasTrainer = packagesOnSale(packages).find(({ id }) => id === item.id)?.ent.trainer ?? false;
  const assigned = hasTrainer
    ? trainerFor(trainers, setting(PERMISSIONS_SETTING), student.trainerId, chosen)
    : { id: chosen, isAutomatic: false };
  if (assigned?.id && !trainers.some(({ id }) => id === assigned.id)) {
    return failure("الترينر الذي اخترته موقوف. اختر ترينر متاح.", 400);
  }
  const trainerId = assigned?.id || student.trainerId;

  // the order changes first, and only while it is open: it can never open a subscription twice
  const taken = await db
    .update(shopOrders)
    .set(decided(decision, "approved"))
    .where(and(isOrder(order), inArray(shopOrders.status, OPEN)))
    .returning({ id: shopOrders.id });
  if (!taken.length) return json({ ok: true, already: true });

  const start = timestamp();
  const services = { db, env: c.env };
  const wanted = {
    ...{ package: item.id, levels, start, trainerId, isNewStart: body.fresh === true },
    end: endOf(start, { days: 0, months: Number(body.months ?? item.months) }),
    sessions: toInteger(body.sessions, item.sessions || 0),
    by: member.role === "admin" ? "admin" : `trainer:${member.userId}`,
  };
  const situation = { before, passed, accessSetting: setting(ACCESS_SETTING), running };
  const enrolled = await enrol(services, student, wanted, situation).catch((error: unknown) => {
    console.error(`order ${order.id} did not open its subscription`, error);
    return null;
  });
  if (!enrolled) {
    await db.update(shopOrders).set({ status: order.status }).where(isOrder(order));
    return failure(TRY_AGAIN, 400);
  }
  await openEveryLesson(services, userId, enrolled.levels);
  const opened = `${enrolled.levels.join(" + ")} حتى ${enrolled.end.slice(0, 10)}`;
  await db.insert(messages).values({
    ...{ userId, created: timestamp(), sender: "trainer" },
    body: `✅ اشتراكك (${item.title}) فُعّل – المستويات المفتوحة: ${opened}. ادخل من ${site}/app/`,
  });
  const trainer = trainers.find(({ id }) => id === trainerId);
  const greeting = `أهلاً ${order.name || ""} 👋\nاشتراكك في dabei Deutsch (${item.title}) فُعّل ✓\nادخل وابدأ من هنا: ${site}/app/\nبالتوفيق!`;
  return json({
    ...{ ok: true, enrolled: enrolled.levels, end: enrolled.end, books_ok: enrolled.isBooksOk },
    ...(hasTrainer && { trainer: trainer ? { ...trainer, auto: assigned?.isAutomatic ?? false } : null }),
    wa_customer: chatWith(order, greeting),
  });
}

/**
 * A package with fixed levels opens every level it is sold with, whatever the form or an older order says. The team
 * chooses only where the package leaves the level open.
 */
function levelsOf(
  item: PackageItem,
  chosen: unknown,
  gives: ReturnType<typeof allPackages>[number]["ent"] | undefined,
) {
  const ordered: readonly unknown[] = item.levels ?? [];
  const fixed: readonly string[] = gives && !gives.pick && !gives.manual ? gives.levels : [];
  if (fixed.length) return LEVELS.filter((level) => fixed.includes(level) || ordered.includes(level));
  const wanted: readonly unknown[] = Array.isArray(chosen) && chosen.length ? chosen : ordered;
  return LEVELS.filter((level) => wanted.includes(level));
}

function approve(decision: Decision) {
  const { order, item } = decision;
  if (order.status === "approved") return json({ ok: true, already: true });
  if (order.status === "cancelled") return failure("هذا الطلب أُلغي من العميل. اجعله يعمل طلب جديد.", 400);
  return item ? approveSubscription(decision, item) : approveBooks(decision);
}

/** The buyer is asked for a better receipt. */
async function askAgain(decision: Decision) {
  const { c, order } = decision;
  const { db } = c.var;
  const site = c.env.PUBLIC_ORIGIN;
  const { id, userId, status } = order;
  if (!["review", "awaiting_payment", "rejected"].includes(status)) {
    return failure("هذا الطلب ليس ينتظر مراجعة.", 400);
  }
  const row = decided(decision, "info", "نحتاج إيصالًا أوضح أو رقم العملية.");
  const body = `🧾 طلبك ${id}: ${row.adminNote} – ارفع الإيصال مرة أخرى من ${site}${pageOf(order)}`;
  const detail = { q: cleanText(row.adminNote, 90) };
  await db.batch([
    db.update(shopOrders).set(row).where(isOrder(order)),
    db.insert(messages).values({ userId, created: timestamp(), sender: "trainer", body }),
    ...noticeQueries(db, userId, { kind: "order", ref: `order/${id}`, detail, go: pageOf(order) }),
  ]);
  return done();
}

async function reject(decision: Decision) {
  const { c, order, item } = decision;
  if (order.status === "approved") {
    const text = item
      ? "الاشتراك مفعَّل. لإيقافه استخدم «الطلاب» ← إيقاف."
      : "الطلب مفعَّل. لو تريد أن تسحب الكتب استخدم «سحب التفعيل».";
    return failure(text, 400);
  }
  const row = decided(decision, "rejected", "الإيصال غير واضح أو المبلغ غير مطابق.");
  await c.var.db.update(shopOrders).set(row).where(isOrder(order));
  return done();
}

/** Takes the books of an order back. */
async function revoke(decision: Decision) {
  const { c, order, item } = decision;
  const { db, member } = c.var;
  if (member.role !== "admin" || item) return json({ ok: false }, 400);
  await db.batch([
    db.delete(pdfGrants).where(and(eq(pdfGrants.userId, order.userId), eq(pdfGrants.orderId, order.id))),
    db
      .update(shopOrders)
      .set(decided(decision, "rejected", "اتسحب التفعيل."))
      .where(isOrder(order)),
  ]);
  return done();
}

async function saveNote({ c, order, body }: Decision) {
  await c.var.db.update(shopOrders).set({ adminNote: body.note }).where(isOrder(order));
  return done();
}

const ACTIONS = new Map<string, (decision: Decision) => Promise<Response> | Response>([
  ["approve", approve],
  ["info", askAgain],
  ["reject", reject],
  ["revoke", revoke],
  ["note", saveNote],
]);

export async function decideOnOrder(c: AdminContext) {
  const body = await bodyOf(c, 4000, schema);
  const [order] = await c.var.db.select().from(shopOrders).where(eq(shopOrders.id, body.id));
  if (!order) return failure("الطلب غير موجود.", 404);
  const item = (parseJson<StoredItem[]>(order.items) ?? []).find((one): one is PackageItem => one.t === "p");
  const action = ACTIONS.get(body.action);
  return action ? action({ c, order, body, item }) : json({ ok: false }, 400);
}
