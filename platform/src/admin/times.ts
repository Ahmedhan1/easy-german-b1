import { and, asc, eq, gt, gte, isNull, lt, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import type { Database } from "../db/client";
import { availOff, availRules, bookings, serviceState, slots, users } from "../db/schema";
import { fillTimes, isHostBusy } from "../sessions/calendar";
import { cairoDay, dayAfter, minutesAhead } from "../shared/cairo";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { ago, clamp, timestamp, toInteger } from "../shared/values";
import type { AdminApi, Member } from "./staff";
import { notYours, studentsOf } from "./students";

/** When a trainer gives sessions: fixed hours of the week, days off, and single times. */
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const MINUTE_MS = 60_000;
const SHOWN_DAYS = 60;
const SHOWN_SLOTS = 400;
const MOST_RULES = 60;
const LONGEST_HOLIDAY_DAYS = 120;
const LATEST_DAYS = 400;
const USUAL_MINUTES = 45;

export const minutesOf = (value: unknown) => clamp(toInteger(value, USUAL_MINUTES), 15, 180);
/** A moment from now on, to the minute; null for anything else. */
export function futureMoment(value: unknown): number | null {
  const moment = Date.parse(String(value));
  if (Number.isNaN(moment) || moment < Date.now() || moment > Date.now() + LATEST_DAYS * DAY_MS) return null;
  return Math.floor(moment / MINUTE_MS) * MINUTE_MS;
}

/** Whose times are meant: a trainer's own ones; the admin names a trainer, or a student who has one. 0: nobody's. */
export async function hostOf(db: Database, member: Member, wanted: unknown, trainerOfStudent: number | null = null) {
  if (member.role !== "admin") return member.userId;
  const id = toInteger(wanted || 0) || trainerOfStudent || 0;
  const [trainer] = await db
    .select({ id: users.id })
    .from(users)
    .where(and(eq(users.id, id), eq(users.role, "trainer")));
  return trainer?.id ?? 0;
}

async function timesOf(db: Database, host: number) {
  const isShown = and(
    ...[eq(slots.host, host), eq(slots.kind, "session"), gt(slots.startsAt, ago(HOUR_MS))],
    lt(slots.startsAt, ago(-SHOWN_DAYS * DAY_MS)),
  );
  const [rules, off, times, booked, [trainer]] = await db.batch([
    db
      .select({
        ...{ id: availRules.id, dow: availRules.dow, hm: availRules.hm, minutes: availRules.minutes },
        ...{ capacity: availRules.capacity, level: availRules.level, title: availRules.title },
      })
      .from(availRules)
      .where(eq(availRules.host, host))
      // the week begins on Saturday
      .orderBy(sql`(dow + 1) % 7`, asc(availRules.hm)),
    db
      .select({ id: availOff.id, from_day: availOff.fromDay, to_day: availOff.toDay, note: availOff.note })
      .from(availOff)
      .where(and(eq(availOff.host, host), isNull(availOff.at), gte(availOff.toDay, cairoDay(timestamp()))))
      .orderBy(asc(availOff.fromDay)),
    db
      .select({
        ...{ id: slots.id, starts_at: slots.startsAt, minutes: slots.minutes, capacity: slots.capacity },
        ...{ booked: slots.booked, level: slots.level, title: slots.title },
        ...{ rule_id: slots.ruleId, only_user: slots.onlyUser },
      })
      .from(slots)
      .where(isShown)
      .orderBy(asc(slots.startsAt))
      .limit(SHOWN_SLOTS),
    db
      .select({ id: bookings.id, slotId: bookings.slotId, user: bookings.userId, name: users.name })
      .from(slots)
      .innerJoin(bookings, eq(bookings.slotId, slots.id))
      .innerJoin(users, eq(users.id, bookings.userId))
      .where(and(isShown, gt(slots.booked, 0), eq(bookings.status, "booked"))),
    db
      .select({
        name: users.name,
        room: sql<string | null>`(SELECT v FROM ${serviceState} WHERE k = ${`room:${host}`})`.as("room"),
      })
      .from(users)
      .where(eq(users.id, host)),
  ]);
  const who = Map.groupBy(booked, ({ slotId }) => slotId);
  return {
    ...{ host, name: trainer?.name ?? "", room: Boolean(trainer?.room), rules, off },
    slots: times.map((slot) => ({
      ...slot,
      who: (who.get(slot.id) ?? []).map(({ id, user, name }) => ({ id, user, name })),
    })),
  };
}

const NOBODY = { host: 0, rules: [], off: [], slots: [] };
export async function trainerTimes(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { user, host: wanted } = c.req.query();
  const userId = toInteger(user ?? 0);
  const [[student], hosts] = await db.batch([
    db
      .select({ trainerId: users.trainerId })
      .from(users)
      .where(and(eq(users.id, userId), studentsOf(member))),
    db
      .select({ id: users.id, name: users.name })
      .from(users)
      .where(and(eq(users.role, "trainer"), eq(users.status, "active")))
      .orderBy(asc(users.name)),
  ]);
  if (userId && !student) return notYours();
  const host = await hostOf(db, member, wanted, student?.trainerId);
  const times = host ? await timesOf(db, host) : NOBODY;
  return json({ ok: true, hosts: member.role === "admin" ? hosts : [], ...times });
}

const HOUR = /^([01]\d|2[0-3]):[0-5]\d$/;
const DAY = /^\d{4}-\d\d-\d\d$/;
const details = { minutes: anything, capacity: integer(1), level: anything, title: text(120) };
const schema = z.object({
  ...{ host: anything, del: integer(), skip: integer(), undo: anything },
  add: z.object({ ...details, dows: anything, hm: text(5) }).nullish(),
  once: z.object({ ...details, at: anything }).nullish(),
  off: z.object({ from: text(10), to: text(10), note: text(200) }).nullish(),
});
type Body = z.output<typeof schema>;
interface Change {
  db: Database;
  host: number;
}

const groupOf = ({ capacity, level, title }: { capacity: number; level?: unknown; title: string }) => ({
  capacity: clamp(capacity, 1, 30),
  level: isLevel(level) ? level : null,
  title: title || null,
});
const minuteOfDay = (hour: string) => toInteger(hour.slice(0, 2)) * 60 + toInteger(hour.slice(3));

/** The same hour every week, on one or several days. */
async function addRule({ db, host }: Change, rule: NonNullable<Body["add"]>) {
  const wanted = Array.isArray(rule.dows) ? rule.dows.map((day) => toInteger(day, -1)) : [];
  const days = [...new Set(wanted)].filter((day) => day >= 0 && day <= 6);
  if (!days.length || !HOUR.test(rule.hm)) return failure("اختر اليوم والساعة", 400);
  const minutes = minutesOf(rule.minutes);
  const start = minuteOfDay(rule.hm);
  const rules = await db.select().from(availRules).where(eq(availRules.host, host));
  const clash = rules.find((old) => {
    const from = minuteOfDay(old.hm);
    return days.includes(old.dow) && from < start + minutes && start < from + old.minutes;
  });
  if (clash) {
    return failure(`عندك معاد ثابت في الوقت ده بالفعل (${clash.hm}). اختار ساعة تانية أو امسح القديم.`, 409);
  }
  if (rules.length + days.length > MOST_RULES) return failure("عدد المواعيد الثابتة كبير جدًا", 400);
  const row = { host, hm: rule.hm, minutes, ...groupOf(rule), created: timestamp() };
  await db.insert(availRules).values(days.map((dow) => ({ ...row, dow })));
  return json({ ok: true, added: await fillTimes(db, host) });
}

/** The free times of a fixed hour go with it; `kept` counts those somebody has booked. */
async function removeRule({ db, host }: Change, id: number) {
  const later = and(eq(slots.ruleId, id), eq(slots.host, host), gt(slots.startsAt, timestamp()));
  const [, , [kept]] = await db.batch([
    db.delete(availRules).where(and(eq(availRules.id, id), eq(availRules.host, host))),
    db.delete(slots).where(and(later, eq(slots.booked, 0))),
    db
      .select({ n: sql<number>`COUNT(*)`.as("n") })
      .from(slots)
      .where(and(later, gt(slots.booked, 0))),
  ]);
  return json({ ok: true, kept: kept?.n ?? 0 });
}

const midnight = (day: string, offsetOf: string) =>
  new Date(Date.parse(`${day}T00:00:00Z`) - minutesAhead(offsetOf) * MINUTE_MS).toISOString();

async function takeDaysOff({ db, host }: Change, { from, to: until, note }: NonNullable<Body["off"]>) {
  const to = until || from;
  const isRange = DAY.test(from) && DAY.test(to) && to >= from && !Number.isNaN(Date.parse(from) + Date.parse(to));
  if (!isRange || Date.parse(to) - Date.parse(from) > LONGEST_HOLIDAY_DAYS * DAY_MS) {
    return failure("اختر أول وآخر يوم في الإجازة", 400);
  }
  const isThen = and(
    ...[eq(slots.host, host), eq(slots.kind, "session")],
    ...[gte(slots.startsAt, midnight(from, from)), lt(slots.startsAt, midnight(dayAfter(to, 1), to))],
  );
  const [, removed, booked] = await db.batch([
    db.insert(availOff).values({ host, fromDay: from, toDay: to, note: note || null, created: timestamp() }),
    db
      .delete(slots)
      .where(and(isThen, eq(slots.booked, 0)))
      .returning({ id: slots.id }),
    db
      .select({ id: slots.id })
      .from(slots)
      .where(and(isThen, gt(slots.booked, 0))),
  ]);
  return json({ ok: true, removed: removed.length, booked: booked.length });
}

/** One time that comes from a fixed hour and is taken away is remembered, so that it does not come back. */
export const neverAgain = (db: Database, host: number, startsAt: string) => {
  const day = cairoDay(startsAt);
  return db.insert(availOff).values({ host, fromDay: day, toDay: day, at: startsAt, created: timestamp() });
};

async function removeTime({ db, host }: Change, id: number) {
  const isTheirs = and(eq(slots.id, id), eq(slots.host, host), eq(slots.kind, "session"));
  const [slot] = await db.select().from(slots).where(isTheirs);
  if (!slot) return failure("الموعد غير موجود", 404);
  const BOOKED = "في طالب حاجز المعاد ده. انقله أو الغيه من صفحة الطالب.";
  if (slot.booked) return failure(BOOKED, 409);
  await db.batch([
    db.delete(slots).where(and(isTheirs, eq(slots.booked, 0))),
    ...(slot.ruleId ? [neverAgain(db, host, slot.startsAt)] : []),
  ]);
  return json({ ok: true });
}

async function addTime({ db, host }: Change, wanted: NonNullable<Body["once"]>) {
  const moment = futureMoment(wanted.at);
  if (moment === null) return failure("اختر يوم وساعة لسه ما عدّوش", 400);
  const minutes = minutesOf(wanted.minutes);
  const span = { start: new Date(moment).toISOString(), end: new Date(moment + minutes * MINUTE_MS).toISOString() };
  const { capacity, level, title } = groupOf(wanted);
  const added = await db
    .insert(slots)
    .select(
      sql`SELECT NULL, ${span.start}, ${minutes}, 'session', ${capacity}, 0, ${level}, ${title}, NULL, NULL, ${host},
        NULL, NULL, 1 WHERE NOT ${isHostBusy(host, span)}`,
    )
    .returning({ id: slots.id });
  return added.length ? json({ ok: true }) : failure("عندك معاد تاني في الوقت ده", 409);
}

export async function changeTimes(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { add, del, off, undo, skip, once, ...body } = await bodyOf(c, 8000, schema);
  const host = await hostOf(db, member, body.host);
  if (!host) return failure("اختر المدرّب أولًا", 400);
  const change = { db, host };
  if (add) return addRule(change, add);
  if (del) return removeRule(change, del);
  if (off) return takeDaysOff(change, off);
  if (undo !== undefined) {
    await db.delete(availOff).where(and(eq(availOff.id, toInteger(undo)), eq(availOff.host, host)));
    return json({ ok: true, added: await fillTimes(db, host) });
  }
  if (skip) return removeTime(change, skip);
  if (once) return addTime(change, once);
  return failure("", 400);
}
