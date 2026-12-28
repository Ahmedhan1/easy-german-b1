import { and, eq, gt, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import type { Database } from "../db/client";
import { bookings, type enrollments, liveRooms, settings, slots, users } from "../db/schema";
import { noticeQueries } from "../notes/notice";
import { sessionsUsedQuery } from "../plan/sessions";
import { freeHoursAt, isHostBusy, isStudentBusy, slotEnd } from "../sessions/calendar";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { ACCESS_SETTING, lastMoment, subscriptionQuery } from "../shared/subscription";
import { timestamp } from "../shared/values";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";
import { notYours, studentsOf } from "./students";
import { futureMoment, hostOf, minutesOf, neverAgain } from "./times";

/** The team books a session for a student, moves it or cancels it. The student is told every time. */
const MINUTE_MS = 60_000;
const NEVER = "9999";
const BUSY = "في حصة تانية في الوقت ده (عندك أو عند الطالب). اختار معاد تاني.";
const TOO_LATE = "المعاد ده بعد نهاية اشتراك الطالب";

const schema = z.object({
  ...{ user: integer(), slot: integer(), move: integer(), cancel: integer(), at: anything, host: anything },
  ...{ minutes: anything, title: text(160) },
});

const bookedSession = (db: Database, id: number) =>
  db
    .select({ id: bookings.id, userId: bookings.userId, slot: slots })
    .from(bookings)
    .innerJoin(slots, eq(slots.id, bookings.slotId))
    .where(and(eq(bookings.id, id), eq(bookings.status, "booked"), eq(slots.kind, "session")));
type Booked = Awaited<ReturnType<typeof bookedSession>>[number];

interface Booking {
  c: Context<AdminApi>;
  student: Pick<typeof users.$inferSelect, "id" | "name" | "phone" | "trainerId">;
  subscription: typeof enrollments.$inferSelect;
  /** After it the student has no subscription any more. */
  last: string;
  title: string;
}
type Kind = "booked" | "moved" | "cancel";
const tell = (db: Database, userId: number, kind: Kind, slotId: number, detail: Record<string, string>) =>
  noticeQueries(db, userId, { kind, ref: `live/${slotId}`, detail, go: "#sess" });

/** Booked sessions of the running subscription, inside a query. */
const bookedSince = (userId: number, start: string) => sql`(SELECT COUNT(*) FROM bookings b
  JOIN slots o ON o.id = b.slot_id WHERE b.user_id = ${userId} AND b.status = 'booked' AND o.kind = 'session'
    AND o.starts_at >= ${start})`;

export async function bookForStudent(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 8000, schema);
  const wanted = body.move || body.cancel;
  const [booked] = wanted ? await bookedSession(db, wanted) : [];
  if (wanted && !booked) return failure("الحجز ده اتلغى أو مش موجود. حدّث الصفحة.", 404);
  const userId = booked ? (booked.userId ?? 0) : body.user;
  const [[student], [subscription], [used], [access]] = await db.batch([
    db
      .select({ id: users.id, name: users.name, phone: users.phone, trainerId: users.trainerId })
      .from(users)
      .where(and(eq(users.id, userId), studentsOf(member))),
    subscriptionQuery(db, userId),
    sessionsUsedQuery(db, userId),
    db.select().from(settings).where(eq(settings.key, ACCESS_SETTING)),
  ]);
  if (!student) return notYours();
  const isAdmin = member.role === "admin";
  const mayTouch = ({ host }: typeof slots.$inferSelect) =>
    isAdmin || !host || host === member.userId || member.can("sessions");
  if (booked && !mayTouch(booked.slot)) return failure("الحصة دي مع مدرّب تاني", 403);
  if (body.cancel && booked) return cancelBooking(c, booked, userId);
  if (!subscription) return failure("الطالب ملوش اشتراك شغّال", 400);

  const { end, sessionsTotal } = subscription;
  const until = lastMoment(end, access?.value);
  const last = until === null ? NEVER : new Date(until).toISOString();
  const total = sessionsTotal ?? 0;
  if (!booked && (used?.n ?? 0) >= total) {
    const more = isAdmin ? "زوّد حصصه من صفحة اشتراكه الأول." : "كلّم الإدارة تزوّد حصصه.";
    return failure(`رصيد حصصه خلص (${total} من ${total}). ${more}`, 400);
  }
  const booking: Booking = { c, student, subscription, last, title: body.title.slice(0, 120) };
  if (body.slot && !booked) {
    const isFree = and(eq(slots.id, body.slot), eq(slots.kind, "session"), gt(slots.startsAt, timestamp()));
    const [slot] = await db.select().from(slots).where(isFree);
    if (!slot || !mayTouch(slot)) return failure("المعاد ده مش متاح", 404);
    return bookFreeTime(booking, slot, body.title);
  }
  const moment = futureMoment(body.at);
  const minutes = minutesOf(body.minutes || (booked?.slot.minutes ?? undefined));
  const host = booked ? (booked.slot.host ?? 0) : await hostOf(db, member, body.host, student.trainerId);
  if (moment === null) return failure("اختر يوم وساعة لسه ما عدّوش", 400);
  if (!host && !isAdmin) return failure("اختر المدرّب أولًا", 400);
  const start = new Date(moment).toISOString();
  if (start > last) return failure(TOO_LATE, 400);
  const time = { start, end: new Date(moment + minutes * MINUTE_MS).toISOString(), minutes, host };
  return booked?.slot.capacity === 1 ? moveSession(booking, booked, time) : newSession(booking, time, booked);
}

async function cancelBooking({ var: { db, member } }: Context<AdminApi>, { id, slot }: Booked, userId: number) {
  if (Date.parse(slot.startsAt) < Date.now()) return failure("الحصة دي بدأت بالفعل", 400);
  const isSlot = eq(slots.id, slot.id);
  const [cancelled] = await db.batch([
    db
      .update(bookings)
      .set({ status: "cancelled" })
      .where(and(eq(bookings.id, id), eq(bookings.status, "booked")))
      .returning({ id: bookings.id }),
    db.update(slots).set({ booked: sql`MAX(0, booked - 1)` }).where(and(isSlot, sql`changes() = 1`)),
    // a session that was only made for this student
    db.delete(slots).where(and(isSlot, eq(slots.booked, 0), sql`only_user IS NOT NULL`)),
  ]);
  if (!cancelled.length) return failure("الحجز ده اتلغى قبل كده", 409);
  await db.batch([
    ...tell(db, userId, "cancel", slot.id, { at: slot.startsAt }),
    auditEntry(db, member, "session.cancel1", slot.id, { user: userId, starts_at: slot.startsAt }),
  ]);
  return json({ ok: true });
}

/** A place in one of the times that are open for booking. */
async function bookFreeTime(
  { c, student, subscription, last, title }: Booking,
  slot: typeof slots.$inferSelect,
  note: string,
) {
  const { db } = c.var;
  if (slot.startsAt > last) return failure(TOO_LATE, 400);
  const { id: userId, name, phone } = student;
  const span = { start: sql`s.starts_at`, end: slotEnd("s") };
  const [stored] = await db.batch([
    db
      .insert(bookings)
      .select(
        sql`SELECT NULL, s.id, ${timestamp()}, ${name}, ${phone}, ${note || null}, 'booked', ${userId}, 0 FROM slots s
          WHERE s.id = ${slot.id} AND s.booked < s.capacity AND NOT ${isStudentBusy(userId, span)}
            AND ${bookedSince(userId, subscription.start)} < ${subscription.sessionsTotal}`,
      )
      .returning({ id: bookings.id }),
    db
      .update(slots)
      .set({
        booked: sql`booked + 1`,
        title: sql`CASE WHEN capacity = 1 AND ${title} <> '' THEN ${title} ELSE title END`,
      })
      .where(and(eq(slots.id, slot.id), sql`changes() = 1`)),
  ]);
  if (!stored.length) {
    return failure("المعاد ده اتحجز، أو الطالب عنده حصة في نفس الوقت. اختار معاد تاني.", 409);
  }
  await db.batch(tell(db, userId, "booked", slot.id, { at: slot.startsAt, t: title || (slot.title ?? "") }));
  return json({ ok: true, at: slot.startsAt });
}

interface Time {
  start: string;
  end: string;
  minutes: number;
  host: number;
}
/** A session of one student moves to another time. */
async function moveSession({ c, student, title }: Booking, { slot }: Booked, { start, end, minutes, host }: Time) {
  const { db, member } = c.var;
  const { id: userId } = student;
  const span = { start, end, except: slot.id };
  const [moved] = await db.batch([
    db
      .update(slots)
      .set({
        ...{ startsAt: start, minutes, ruleId: null, onlyUser: userId },
        title: sql`CASE WHEN ${title} <> '' THEN ${title} ELSE title END`,
      })
      .where(
        and(
          eq(slots.id, slot.id),
          sql`NOT ${isHostBusy(host || null, span, { isBooking: true })}`,
          sql`NOT ${isStudentBusy(userId, span)}`,
        ),
      )
      .returning({ id: slots.id }),
    db.delete(slots).where(and(sql`changes() = 1`, freeHoursAt(host, span))),
  ]);
  if (!moved.length) return failure(BUSY, 409);
  const was = slot.startsAt;
  await db.batch([
    // the reminder is for the new time
    db.update(liveRooms).set({ reminded: null }).where(eq(liveRooms.slotId, slot.id)),
    ...(slot.ruleId ? [neverAgain(db, host, was)] : []),
    ...tell(db, userId, "moved", slot.id, { at: start, was }),
    auditEntry(db, member, "session.move", slot.id, { user: userId, was, starts_at: start }),
  ]);
  return json({ ok: true, at: start });
}

/** A session made for this student; `from`: instead of the place they had in a group. */
async function newSession(
  { c, student, subscription, title }: Booking,
  { start, end, minutes, host }: Time,
  from?: Booked,
) {
  const { db, member } = c.var;
  const { id: userId, name, phone } = student;
  const hasSessionLeft = from
    ? sql`1`
    : sql`${bookedSince(userId, subscription.start)} < ${subscription.sessionsTotal}`;
  const [[made]] = await db.batch([
    db
      .insert(slots)
      .select(
        sql`SELECT NULL, ${start}, ${minutes}, 'session', 1, 1, NULL, ${title || null}, NULL, NULL, ${host || null},
          NULL, ${userId}, 1 WHERE NOT ${isHostBusy(host || null, { start, end }, { isBooking: true })}
          AND NOT ${isStudentBusy(userId, { start, end, except: from?.slot.id ?? 0 })} AND ${hasSessionLeft}`,
      )
      .returning({ id: slots.id }),
    db.insert(bookings).select(
      sql`SELECT NULL, last_insert_rowid(), ${timestamp()}, ${name}, ${phone}, ${title || null}, 'booked', ${userId}, 0
        WHERE changes() = 1`,
    ),
    ...(from
      ? [
          db
            .update(bookings)
            .set({ status: "cancelled" })
            .where(and(eq(bookings.id, from.id), eq(bookings.status, "booked"), sql`changes() = 1`)),
          db
            .update(slots)
            .set({ booked: sql`MAX(0, booked - 1)` })
            .where(and(eq(slots.id, from.slot.id), sql`changes() = 1`)),
        ]
      : []),
    db.delete(slots).where(
      and(
        freeHoursAt(host, { start, end }),
        sql`EXISTS (SELECT 1 FROM slots n WHERE n.host = ${host} AND n.only_user = ${userId} AND n.starts_at = ${start}
          AND n.booked = 1)`,
      ),
    ),
  ]);
  if (!made) return failure(BUSY, 409);
  const was = from?.slot.startsAt;
  await db.batch([
    ...tell(db, userId, from ? "moved" : "booked", made.id, { at: start, t: title, ...(was && { was }) }),
    ...(from ? [auditEntry(db, member, "session.move", made.id, { user: userId, was, starts_at: start })] : []),
  ]);
  return json({ ok: true, at: start });
}
