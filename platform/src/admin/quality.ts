import { and, eq, gt, inArray, like, type SQL, sql } from "drizzle-orm";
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
import { isLatestHandIn } from "../homework/waiting";
import { json } from "../shared/http";
import { ago, parseJson, timestamp, toInteger } from "../shared/values";
import { saveState, turnQuery } from "../upkeep/state";
import { ADMIN_ADDRESS, sendAlarms, type Task } from "./capacity";

/** How well the school runs right now: everything that waits too long or went wrong. */
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** Hours after which something waits too long. */
const PATIENCE = { homework: 48, messages: 48, exams: 72, tick: 1, clean: 72 };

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
    .where(and(eq(submissions.status, "submitted"), eq(users.role, "student"), isLatestHandIn(db)));
export const unreadMessagesQuery = (db: Database) =>
  db
    .select({ n: number(HOW_MANY, "n"), since: oldest(messages.created) })
    .from(messages)
    .innerJoin(users, eq(users.id, messages.userId))
    .where(and(eq(messages.sender, "student"), eq(messages.seen, 0), eq(users.role, "student")));

const waitingQueries = (db: Database) =>
  [
    waitingHomeworkQuery(db),
    unreadMessagesQuery(db),
    db
      .select({ n: number(HOW_MANY, "n"), since: oldest(exams.created) })
      .from(exams)
      .where(eq(exams.passed, 2)),
  ] as const;
const technicalQueries = (db: Database) =>
  [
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
    db.select().from(settings).where(eq(settings.key, "client_errors")),
    db.select({ n: number(HOW_MANY, "n") }).from(bookSyncFail),
  ] as const;

/** Rows whose account or homework is gone, and accounts with two active subscriptions. */
const orphansQuery = (db: Database) =>
  db
    .select({
      n: number(
        sql`COUNT(*) + (SELECT COUNT(*) FROM ${submissions} WHERE assignment_id NOT IN (SELECT id FROM ${assignments})) + (SELECT COUNT(*) FROM (SELECT 1 FROM ${enrollments} WHERE status = 'active' GROUP BY user_id HAVING COUNT(*) > 1))`,
        "n",
      ),
    })
    .from(enrollments)
    .where(sql`${enrollments.userId} NOT IN (SELECT id FROM ${users})`);
const ORPHANS_KEY = "orphans";
/** From so many hand-ins on the search through all of them is done once a day. */
const MANY_HAND_INS = 20_000;
async function orphansOf(db: Database): Promise<number> {
  const [[last], [kept]] = await db.batch([
    db.select({ id: sql<number | null>`MAX(${submissions.id})`.as("id") }).from(submissions),
    db.select().from(serviceState).where(eq(serviceState.k, ORPHANS_KEY)),
  ]);
  const isFresh = kept && Date.now() - Date.parse(kept.at ?? "") < DAY;
  if (isFresh && (last?.id ?? 0) > MANY_HAND_INS) return toInteger(kept.v);
  const [found] = await orphansQuery(db);
  const n = found?.n ?? 0;
  if ((last?.id ?? 0) > MANY_HAND_INS) await saveState(db, ORPHANS_KEY, String(n));
  return n;
}

const hoursSince = (time: string | null | undefined) =>
  time ? Math.max(0, Math.round((Date.now() - Date.parse(time)) / HOUR)) : 0;

const item = (k: string, n: number, h: number, isBad: boolean) => ({ k, n, h, ok: !isBad });

function waitingItems([[homework], [unread], [waitingExams]]: RowsOf<ReturnType<typeof waitingQueries>>) {
  const waiting = (k: string, row: { n: number; since: string | null } | undefined, patience: number) => {
    const hours = hoursSince(row?.since);
    return item(k, row?.n ?? 0, hours, hours > patience);
  };
  return [
    waiting("hw", homework, PATIENCE.homework),
    waiting("msg", unread, PATIENCE.messages),
    waiting("exam", waitingExams, PATIENCE.exams),
  ];
}

/** What only the technician can mend; the rest waits for people. */
function technicalItems(rows: RowsOf<ReturnType<typeof technicalQueries>>, orphans: number) {
  const [[faults], [mails], states, [errors], [books]] = rows;
  const list = parseJson<{ at?: string }[]>(errors?.value);
  const inBrowsers = Array.isArray(list) ? list.filter(({ at }) => String(at) > ago(DAY)).length : 0;
  const wrong = (k: string, n = 0) => item(k, n, 0, n > 0);
  const lately = (k: "tick" | "clean") => {
    const last = states.find((row) => row.k === k);
    const hours = last ? hoursSince(last.at) : -1;
    return item(k, 0, hours, !last || hours > PATIENCE[k]);
  };
  return [
    wrong("err", faults?.n),
    wrong("ce", inBrowsers),
    wrong("mail", toInteger(mails?.bad)),
    wrong("books", books?.n),
    wrong("data", orphans),
    lately("tick"),
    lately("clean"),
  ];
}
export async function readQuality(db: Database) {
  const [[homework, unread, waitingExams, ...technical], orphans] = await Promise.all([
    db.batch([...waitingQueries(db), ...technicalQueries(db)]),
    orphansOf(db),
  ]);
  const items = [...waitingItems([homework, unread, waitingExams]), ...technicalItems(technical, orphans)];
  const [, [mails]] = technical;
  return { ok: true, at: timestamp(), good: items.filter(({ ok }) => ok).length, items, mails: mails?.n ?? 0 };
}

/** Errors in the browsers of the students are looked at in the admin area; a watcher outside cannot do anything about them. */
const NOT_WATCHED = "ce";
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
    const [rows, orphans] = await Promise.all([db.batch(technicalQueries(db)), orphansOf(db)]);
    const red = technicalItems(rows, orphans).flatMap(({ k, ok }) => (ok || k === NOT_WATCHED ? [] : [k]));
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
const ALARM_EVERY = 12 * HOUR;
/** One mail a day with everything that waits or went wrong. Counting it reads thousands of rows, and it changes slowly. */
export async function sendQualityAlarm(task: Task): Promise<void> {
  const { db } = task.var;
  if (!(await turnQuery(db, "alarm_quality", ALARM_EVERY)).length) return;
  const { items } = await readQuality(db);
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
