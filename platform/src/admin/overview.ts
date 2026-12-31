import {
  and,
  count,
  countDistinct,
  desc,
  eq,
  gt,
  gte,
  inArray,
  isNotNull,
  isNull,
  notInArray,
  or,
  sql,
} from "drizzle-orm";
import type { SQLiteTable } from "drizzle-orm/sqlite-core";
import type { Context } from "hono";
import { settingReader } from "../access/student-access";
import { allowedNeurons, neuronsKey } from "../ai/allowance";
import { assistantOf } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import type { Database } from "../db/client";
import {
  bookings,
  certificates,
  enrollments,
  hits,
  leads,
  placementRuns,
  questions,
  settings,
  shopOrders,
  slots,
  users,
} from "../db/schema";
import { canSendMail } from "../mail/send";
import { json } from "../shared/http";
import { ago, timestamp, today } from "../shared/values";
import { capacityAlarms, capacityOf, sendAlarms } from "./capacity";
import { readQuality, sendQualityAlarm, unreadMessagesQuery, waitingHomeworkQuery } from "./quality";
import { readinessOf, readinessQueries } from "./readiness";
import type { AdminApi } from "./staff";

const DAY = 86_400_000;
const WEEK = 7 * DAY;
const GOALS_SHOWN = 6;

const totals = {
  visits: () => `m:activity_visit:${today()}`,
  started: () => `m:activity_start:${today()}`,
  finished: () => `m:activity_finish:${today()}`,
  assistant: () => `ai:${today()}`,
  neurons: neuronsKey,
};

const overviewQueries = (db: Database) => {
  const howMany = (table: SQLiteTable, condition?: ReturnType<typeof and>) =>
    db
      .select({ n: count().as("n") })
      .from(table)
      .where(condition);
  const students = (status: string) => and(eq(users.role, "student"), eq(users.status, status));
  const groups = (column: typeof leads.level | typeof leads.goal) => ({ n: count().as("n"), name: column });
  return [
    howMany(leads),
    howMany(leads, gt(leads.created, ago(DAY))),
    howMany(leads, gt(leads.created, ago(WEEK))),
    howMany(leads, eq(leads.status, "new")),
    howMany(leads, gt(leads.trialUntil, timestamp())),
    howMany(leads, and(gte(leads.created, today()), inArray(leads.review, ["pending", "released"]))),
    // placement tests of accounts that nobody has released
    howMany(
      leads,
      and(isNotNull(leads.userId), or(isNull(leads.review), notInArray(leads.review, ["released", "trial"]))),
    ),
    howMany(placementRuns, gt(placementRuns.at, ago(DAY))),
    howMany(placementRuns, gt(placementRuns.at, ago(WEEK))),
    howMany(questions, eq(questions.status, "new")),
    howMany(shopOrders, eq(shopOrders.status, "review")),
    howMany(users, students("active")),
    howMany(users, students("pending")),
    howMany(certificates),
    db
      .select({ n: countDistinct(enrollments.userId).as("n") })
      .from(enrollments)
      .innerJoin(users, eq(users.id, enrollments.userId))
      .where(and(eq(enrollments.status, "active"), eq(users.role, "student"))),
    db
      .select({ n: count().as("n") })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(and(gt(slots.startsAt, timestamp()), eq(bookings.status, "booked"))),
    waitingHomeworkQuery(db),
    unreadMessagesQuery(db),
    db
      .select()
      .from(hits)
      .where(
        inArray(
          hits.k,
          Object.values(totals).map((key) => key()),
        ),
      ),
    db.select().from(settings).where(inArray(settings.key, AI_SETTINGS)),
    db.select(groups(leads.level)).from(leads).groupBy(leads.level).orderBy(leads.level),
    db.select(groups(leads.goal)).from(leads).groupBy(leads.goal).orderBy(desc(sql`n`)).limit(GOALS_SHOWN),
  ] as const;
};

/** The numbers on the first page of the admin area. */
export async function overview(c: Context<AdminApi>) {
  const { env } = c;
  const { db } = c.var;
  const queries = overviewQueries(db);
  const rows = await db.batch([...queries, ...readinessQueries(db)]);
  const [all, day, week, fresh, onTrial, sent, placements, runsOfDay, runsOfWeek, ...rest] = rows;
  const [asked, orders, active, pending, issued, paying, calls, homework, unread, ...lists] = rest;
  const [hitRows, settingRows, levels, goals, ...readiness] = lists;
  const n = ([row]: { n: number }[]) => row?.n ?? 0;
  const total = (name: keyof typeof totals) => hitRows.find(({ k }) => k === totals[name]())?.n ?? 0;
  const { keys, config } = assistantOf(c, settingReader(settingRows));
  return json({
    activity: { visits: total("visits"), started: total("started"), finished: total("finished"), sent: n(sent) },
    ...{ leads_total: n(all), leads_24h: n(day), leads_7d: n(week), leads_new: n(fresh), trials_active: n(onTrial) },
    ...{ runs_24h: n(runsOfDay), runs_7d: n(runsOfWeek), placements_pending: n(placements) },
    ...{ won: n(paying), students_active: n(active), students_pending: n(pending), certs: n(issued) },
    ...{ questions_new: n(asked), shop_review: n(orders), bookings_next: n(calls), queue: n(homework) },
    ...{ unread: n(unread), ai_today: total("assistant") },
    ready: readinessOf(readiness, canSendMail(env)),
    ai_ready: {
      ...{ groq: keys.groq.length, openrouter: keys.openrouter.length, gemini: keys.gemini.length },
      mock: Boolean(env.AI_MOCK),
    },
    ai_cf: env.AI
      ? { on: true, neurons_today: total("neurons"), cap: allowedNeurons(config.cf_neurons) }
      : { on: false },
    levels: levels.map(({ name, n: people }) => ({ level: name, n: people })),
    goals: goals.map(({ name, n: people }) => ({ goal: name, n: people })),
  });
}

/** How much of the free plans is used up. Whoever looks also sets off the alarms that are due. */
export async function capacity(c: Context<AdminApi>) {
  const caps = await capacityOf(c, true);
  const alarms = capacityAlarms(caps);
  const ignore = () => undefined;
  c.executionCtx.waitUntil(sendAlarms(c, alarms).then(ignore, ignore));
  c.executionCtx.waitUntil(sendQualityAlarm(c).then(ignore, ignore));
  return json({ ok: true, caps, hot: alarms.map(({ name }) => name) });
}

export const quality = async (c: Context<AdminApi>) => json(await readQuality(c.var.db));
