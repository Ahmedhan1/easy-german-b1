import { and, eq, gt, inArray, like, notExists, or, type SQL, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import type { Context } from "hono";
import type { Api } from "../api/context";
import type { Database, RowsOf } from "../db/client";
import {
  assignments,
  bookSyncFail,
  enrollments,
  exams,
  mailLog,
  messages,
  serviceState,
  settings,
  submissions,
  users,
} from "../db/schema";
import { json } from "../shared/http";
import { ago, parseJson, timestamp, toInteger } from "../shared/values";
import { ADMIN_ADDRESS, sendAlarms, type Task } from "./capacity";

/** How well the school runs right now: everything that waits too long or went wrong. */
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** Hours after which something waits too long. */
const PATIENCE = { homework: 48, messages: 48, exams: 72, tick: 1, clean: 72 };

const newer = alias(submissions, "newer");
/** Of a homework that was handed in again only the last hand-in waits; every shadowing recording is one of its own. */
const isLatest = (db: Database) =>
  or(
    eq(assignments.src, "shadow"),
    notExists(
      db
        .select({ one: sql`1` })
        .from(newer)
        .where(
          and(
            eq(newer.userId, submissions.userId),
            eq(newer.assignmentId, submissions.assignmentId),
            gt(newer.id, submissions.id),
          ),
        ),
    ),
  );
const number = (value: SQL, name: string) => sql<number>`${value}`.as(name);
const oldest = (column: SQL.Aliased | { name: string }) => sql<string | null>`MIN(${column})`.as("since");
const HOW_MANY = sql`COUNT(*)`;

/** Hand-ins no trainer has looked at. */
export const waitingHomeworkQuery = (db: Database) =>
  db
    .select({ n: number(HOW_MANY, "n"), since: oldest(submissions.created) })
    .from(submissions)
    .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
    .innerJoin(users, eq(users.id, submissions.userId))
    .where(and(eq(submissions.status, "submitted"), eq(users.role, "student"), isLatest(db)));
export const unreadMessagesQuery = (db: Database) =>
  db
    .select({ n: number(HOW_MANY, "n"), since: oldest(messages.created) })
    .from(messages)
    .innerJoin(users, eq(users.id, messages.userId))
    .where(and(eq(messages.sender, "student"), eq(messages.seen, 0), eq(users.role, "student")));

const qualityQueries = (db: Database) =>
  [
    waitingHomeworkQuery(db),
    unreadMessagesQuery(db),
    db
      .select({ n: number(HOW_MANY, "n"), since: oldest(exams.created) })
      .from(exams)
      .where(eq(exams.passed, 2)),
    db
      .select({ n: number(HOW_MANY, "n") })
      .from(serviceState)
      .where(and(like(serviceState.k, "err:%"), gt(serviceState.at, ago(DAY)))),
    db
      .select({ n: number(HOW_MANY, "n"), bad: number(sql`COALESCE(SUM(${mailLog.status} = 'failed'), 0)`, "bad") })
      .from(mailLog)
      .where(gt(mailLog.created, ago(DAY))),
    db
      .select()
      .from(serviceState)
      .where(inArray(serviceState.k, ["tick", "clean"])),
    // rows whose account or homework is gone, and accounts with two active subscriptions
    db
      .select({
        n: number(
          sql`COUNT(*) + (SELECT COUNT(*) FROM ${submissions} WHERE assignment_id NOT IN (SELECT id FROM ${assignments})) + (SELECT COUNT(*) FROM (SELECT 1 FROM ${enrollments} WHERE status = 'active' GROUP BY user_id HAVING COUNT(*) > 1))`,
          "n",
        ),
      })
      .from(enrollments)
      .where(sql`${enrollments.userId} NOT IN (SELECT id FROM ${users})`),
    db.select().from(settings).where(eq(settings.key, "client_errors")),
    db.select({ n: number(HOW_MANY, "n") }).from(bookSyncFail),
  ] as const;

const hoursSince = (time: string | null | undefined) =>
  time ? Math.max(0, Math.round((Date.now() - Date.parse(time)) / HOUR)) : 0;

function qualityOf(rows: RowsOf<ReturnType<typeof qualityQueries>>) {
  const [[homework], [unread], [waitingExams], [faults], [mails], states, [orphans], [errors], [books]] = rows;
  const list = parseJson<{ at?: string }[]>(errors?.value);
  const inBrowsers = Array.isArray(list) ? list.filter(({ at }) => String(at) > ago(DAY)).length : 0;
  const item = (k: string, n: number, h: number, isBad: boolean) => ({ k, n, h, ok: !isBad });
  const waiting = (k: string, row: { n: number; since: string | null } | undefined, patience: number) => {
    const hours = hoursSince(row?.since);
    return item(k, row?.n ?? 0, hours, hours > patience);
  };
  const wrong = (k: string, n = 0) => item(k, n, 0, n > 0);
  const lately = (k: "tick" | "clean") => {
    const last = states.find((row) => row.k === k);
    const hours = last ? hoursSince(last.at) : -1;
    return item(k, 0, hours, !last || hours > PATIENCE[k]);
  };
  const items = [
    waiting("hw", homework, PATIENCE.homework),
    waiting("msg", unread, PATIENCE.messages),
    waiting("exam", waitingExams, PATIENCE.exams),
    wrong("err", faults?.n),
    wrong("ce", inBrowsers),
    wrong("mail", toInteger(mails?.bad)),
    wrong("books", books?.n),
    wrong("data", orphans?.n),
    lately("tick"),
    lately("clean"),
  ];
  return { ok: true, at: timestamp(), good: items.filter(({ ok }) => ok).length, items, mails: mails?.n ?? 0 };
}
export const readQuality = async (db: Database) => qualityOf(await db.batch(qualityQueries(db)));

/** What only the technician can mend; the rest waits for people. */
const TECHNICAL = ["err", "books", "data", "tick", "clean", "mail"];
const STATUS_KEY = "watch";
const STATUS_FRESH_MS = 600_000;

/**
 * /api/status, for a watcher outside the site (.github/workflows/live-watch.yml): the names of what went wrong, no numbers
 * and nothing about people. Counted at most every ten minutes.
 */
export async function serviceStatus(c: Context<Api>) {
  const { db } = c.var;
  const [kept] = await db.select().from(serviceState).where(eq(serviceState.k, STATUS_KEY));
  const isFresh = kept && Date.now() - Date.parse(kept.at ?? "") < STATUS_FRESH_MS;
  let status = isFresh ? parseJson<object>(kept.v) : null;
  if (!status) {
    const { items } = await readQuality(db);
    const red = items.filter(({ k, ok }) => !ok && TECHNICAL.includes(k)).map(({ k }) => k);
    const at = timestamp();
    status = { ok: red.length === 0, at, red };
    const row = { v: JSON.stringify(status), at };
    await db
      .insert(serviceState)
      .values({ k: STATUS_KEY, ...row })
      .onConflictDoUpdate({ target: serviceState.k, set: row });
  }
  const answer = json(status);
  answer.headers.set("Cache-Control", "public, max-age=300");
  return answer;
}

const NAMES: Record<string, string> = {
  hw: "واجبات مستنية تصحيح أكتر من يومين",
  msg: "رسايل طلاب ماتقرتش من أكتر من يومين",
  exam: "امتحانات مستنية تصحيح أكتر من 3 أيام",
  err: "أعطال في السيرفر آخر 24 ساعة",
  ce: "أخطاء في متصفحات المستخدمين",
  mail: "إيميلات ماوصلتش",
  books: "طلاب كتبهم ماتفتحتش",
  data: "سجلات بيانات مش سليمة",
  tick: "المهام التلقائية واقفة",
  clean: "تنضيف الملفات القديمة واقف",
};
/** One mail a day with everything that waits or went wrong. */
export async function sendQualityAlarm(task: Task): Promise<void> {
  const { items } = await readQuality(task.var.db);
  const lines = items.filter(({ ok }) => !ok).map(({ k, n }) => `${NAMES[k] ?? k}${n ? `: ${n}` : ""}`);
  if (!lines.length) return;
  await sendAlarms(task, [
    {
      name: "quality",
      subject: `⚠️ dabei Deutsch: ${lines.length} حاجة محتاجة متابعة`,
      text: `${lines.join("\n")}\n\nلوحة الإدارة: ${ADMIN_ADDRESS}`,
      html: `<div dir="rtl" style="font-family:Tahoma,Arial;line-height:1.8"><h3>⚠️ محتاج متابعة</h3><ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul><p><a href="${ADMIN_ADDRESS}">افتح لوحة الإدارة</a></p></div>`,
    },
  ]);
}
