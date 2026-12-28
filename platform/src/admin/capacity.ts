import { and, eq, gte, inArray, sql } from "drizzle-orm";
import { settingReader } from "../access/student-access";
import { type Assistant, assistantOf } from "../ai/assistant";
import { AI_SETTINGS, listOf } from "../ai/config";
import type { Env } from "../api/context";
import type { Database } from "../db/client";
import { hits, mailLog, settings } from "../db/schema";
import { canSendMail, sendMail } from "../mail/send";
import { parseJson, today } from "../shared/values";

/** How much of what the free plans allow is used up, for the overview of the admin and its alarms. */
const LIMITS = {
  requests: 100_000,
  tokensPerModel: 200_000,
  mailsPerDay: 100,
  mailsPerMonth: 3000,
  databaseBytes: 500 * 1024 ** 2,
  storeBytes: 10 * 1024 ** 3,
};
const HOUR = 3600;
const STORE_KEY = "m:r2bytes:cache";
/** Counting the store lists all of it, a thousand files at a time. */
const STORE_FRESH_SECONDS = 600;
const STORE_PAGES = 30;
const ALARM_PERCENT = 80;

export interface Capacity {
  key: string;
  label: string;
  used: number;
  limit: number;
  pct: number;
  unit: string;
  /** What to do about it. */
  fix: string;
}
/** What works on behalf of a request, also after its answer. */
export interface Task {
  env: Env;
  executionCtx: Pick<ExecutionContext, "waitUntil">;
  var: { db: Database };
}

const seconds = () => Math.floor(Date.now() / 1000);

/** The tokens of a day that are free with the models and keys there are. */
const freeTokens = ({ config, keys }: Assistant) =>
  (listOf(config.groq_model).length || 1) * Math.max(1, keys.groq.length) * LIMITS.tokensPerModel;
/** The share of the free tokens of today that is used up. */
export async function usedTokenShare(assistant: Assistant): Promise<number> {
  const [row] = await assistant.db
    .select({ n: hits.n })
    .from(hits)
    .where(eq(hits.k, `m:tok:${today()}`));
  return (row?.n ?? 0) / freeTokens(assistant);
}

async function storeSize({ env, var: { db } }: Task, known: { n: number; exp: number } | undefined, isAsked: boolean) {
  const age = seconds() - ((known?.exp ?? 0) - HOUR);
  if (known?.n && (!isAsked || age < STORE_FRESH_SECONDS)) return known.n;
  let bytes = 0;
  let cursor: string | undefined;
  for (let page = 0; page < STORE_PAGES; page++) {
    const list = await env.UPLOADS.list({ limit: 1000, ...(cursor && { cursor }) });
    bytes += list.objects.reduce((sum, { size }) => sum + size, 0);
    if (!list.truncated) break;
    cursor = list.cursor;
  }
  const row = { n: bytes, exp: seconds() + HOUR };
  await db
    .insert(hits)
    .values({ k: STORE_KEY, ...row })
    .onConflictDoUpdate({ target: hits.k, set: row });
  return bytes;
}

const measured = (
  key: string,
  label: string,
  [used, limit]: readonly [number, number],
  unit: string,
  fix: string,
): Capacity => ({
  ...{ key, label, used, limit, unit, fix },
  pct: limit ? Math.round((used / limit) * 1000) / 10 : 0,
});

/** On an own server (12_ops/selfhost) there are no quotas of Cloudflare; its disk is the limit. */
async function diskOf(host: Fetcher): Promise<Capacity> {
  const answer = await host.fetch("http://host/disk").catch(() => null);
  const disk = answer?.ok ? ((await answer.json()) as { disk_used?: number; disk_total?: number }) : {};
  return measured(
    ...([
      "disk",
      "مساحة السيرفر (قاعدة البيانات + الكتب + التسجيلات)",
      [disk.disk_used ?? 0, disk.disk_total ?? 0],
      "بايت",
    ] as const),
    "احذف النسخ الاحتياطية القديمة من /opt/dabei/backups أو كبّر مساحة السيرفر من لوحة شركة الاستضافة.",
  );
}

/** `isAsked`: somebody looks at the numbers right now. */
export async function capacityOf(task: Task, isAsked: boolean): Promise<Capacity[]> {
  const { env } = task;
  const { db } = task.var;
  const day = today();
  const month = day.slice(0, 7);
  const total = (name: string) => `m:${name}:${day}`;
  const names = [total("req"), total("req_books"), total("tok"), STORE_KEY];
  const [settingRows, totals, [mails]] = await db.batch([
    db.select().from(settings).where(inArray(settings.key, AI_SETTINGS)),
    db.select().from(hits).where(inArray(hits.k, names)),
    db
      .select({
        today: sql<number>`COALESCE(SUM(${gte(mailLog.created, day)}), 0)`.as("today"),
        month: sql<number>`COUNT(*)`.as("month"),
      })
      .from(mailLog)
      .where(and(eq(mailLog.status, "sent"), gte(mailLog.created, month))),
  ]);
  const used = (key: string) => totals.find(({ k }) => k === key)?.n ?? 0;
  const assistant = assistantOf(task, settingReader(settingRows));
  const tokens = measured(
    ...(["tok", "التصحيح الفوري اليوم (توكنز، Groq)", [used(total("tok")), freeTokens(assistant)], "توكن"] as const),
    "عند 90% الأسئلة السريعة تُغلق تلقائيًا والتصحيح يكمل للواجبات، ولو فيه OpenRouter أو Gemini يكملون بعد Groq. دائمًا: أضف مفتاح Groq مرة أخرى من «التصحيح الفوري (إعدادات)» أو فعّل الدفع في Groq.",
  );
  const mailsToday = measured(
    ...(["mail_day", "رسائل بريد اليوم", [mails?.today ?? 0, LIMITS.mailsPerDay], "بريد إلكتروني"] as const),
    "عند 95 بريد إلكتروني رسائل البريد التأكيدية تقف ويبقى استرجاع كلمة المرور يعمل. دائمًا: خطة Resend أعلى.",
  );
  const mailsThisMonth = measured(
    ...(["mail_month", "رسائل بريد هذا الشهر", [mails?.month ?? 0, LIMITS.mailsPerMonth], "بريد إلكتروني"] as const),
    "خطة Resend أعلى أو مزوّد آخر (المفتاح يتغيّر من الإعدادات).",
  );
  if (env.SELF_HOSTED && env.HOST) return [await diskOf(env.HOST), tokens, mailsToday, mailsThisMonth];
  const known = totals.find(({ k }) => k === STORE_KEY);
  const [size, stored] = await Promise.all([
    env.DB.prepare("SELECT 1").run(),
    // the other numbers are worth showing without this one
    storeSize(task, known, isAsked).catch(() => known?.n ?? 0),
  ]);
  const requests = used(total("req")) + used(total("req_books"));
  return [
    measured(
      ...(["req", "طلبات السيرفر اليوم (الموقع + الكتب، تقديري)", [requests, LIMITS.requests], "طلب"] as const),
      "مؤقتًا: أغلق الأسئلة السريعة من «التصحيح الفوري (إعدادات)». دائمًا: خطة Workers Paid (5$) أو انقل لسيرفر بأداة النقل.",
    ),
    tokens,
    mailsToday,
    mailsThisMonth,
    measured(
      ...(["d1", "حجم قاعدة البيانات", [size.meta.size_after ?? 0, LIMITS.databaseBytes], "بايت"] as const),
      "احذف السجلات القديمة (hits وmail_log) أو انقل لسيرفر بأداة النقل.",
    ),
    measured(
      ...(["r2", "مساحة التسجيلات الصوتية والملفات", [stored, LIMITS.storeBytes], "بايت"] as const),
      "قلّل مدة حفظ تسجيلات الاختبار (حاليًا 60 يوم) أو فعّل الدفع في R2 (سنتات لكل GB).",
    ),
  ];
}

/** The settings row with the address that gets the alarms. */
const ALERTS_SETTING = "alerts";
interface Alarm {
  /** At most one a day for each name. */
  name: string;
  subject: string;
  text: string;
  html: string;
}
/** Sends an alarm to the address of the settings, once a day. */
export async function sendAlarms({ env, var: { db } }: Task, alarms: Alarm[]): Promise<void> {
  if (!alarms.length || !canSendMail(env)) return;
  const keyOf = ({ name }: Alarm) => `alarm:${name}:${today()}`;
  const [[setting], sent] = await db.batch([
    db.select().from(settings).where(eq(settings.key, ALERTS_SETTING)),
    db
      .select({ k: hits.k })
      .from(hits)
      .where(inArray(hits.k, alarms.map(keyOf))),
  ]);
  const address = parseJson<{ email?: string }>(setting?.value)?.email;
  if (!address) return;
  for (const alarm of alarms.filter((one) => !sent.some(({ k }) => k === keyOf(one)))) {
    if (!(await sendMail(db, env, address, "alarm", alarm))) continue;
    await db
      .insert(hits)
      .values({ k: keyOf(alarm), n: 1, exp: seconds() + 48 * HOUR })
      .onConflictDoNothing();
  }
}

export const ADMIN_ADDRESS = "https://dabeideutsch.com/admin/";
export const capacityAlarms = (capacities: Capacity[]) =>
  capacities
    .filter(({ pct }) => pct >= ALARM_PERCENT)
    .map(
      ({ key, label, used, limit, pct, fix }): Alarm => ({
        name: key,
        subject: `⚠️ dabei Deutsch: ${label} وصل ${pct}%`,
        text: `${label}: ${used} من ${limit} (${pct}%).\n\nالحل: ${fix}\n\nلوحة الإدارة: ${ADMIN_ADDRESS}`,
        html: `<div dir="rtl" style="font-family:Tahoma,Arial;line-height:1.7"><h3>⚠️ ${label} وصل ${pct}%</h3><p>${used} من ${limit}</p><p><b>الحل:</b> ${fix}</p><p><a href="${ADMIN_ADDRESS}">افتح لوحة الإدارة</a></p></div>`,
      }),
    );
