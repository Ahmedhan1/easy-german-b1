import { and, asc, desc, eq, gt, lte, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { bookings, liveRooms, liveVisits, messages, notices, points, serviceState, slots, users } from "../db/schema";
import { roomAddress } from "../sessions/room";
import { dayAndHour } from "../shared/cairo";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { isOneOf } from "../shared/one-of";
import { storedRow } from "../shared/stored-row";
import { ago, timestamp } from "../shared/values";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";

/** The live sessions: the rooms, who comes, the note and the recording after it, new times and cancelled ones. */
const HOUR_MS = 3_600_000;
const SHOWN_MS = 14 * 24 * HOUR_MS;
/** A session of today stays with the coming ones. */
const TODAY_MS = 6 * HOUR_MS;
/** The next and the last sessions, the own ones of a trainer first. */
const COMING_SHOWN = 400;
const PAST_SHOWN = 200;
const POINTS_FOR_SESSION = 10;
const MOST_AT_ONCE = 60;
const LAST_WEEK = 12;
const roomKey = (host: number | null) => `room:${host ?? 0}`;

export async function sessionList(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const hosts = alias(users, "hosts");
  const { userId } = member;
  const isKind = eq(slots.kind, "session");
  const turn = ago(TODAY_MS);
  const isPast = and(isKind, gt(slots.startsAt, ago(SHOWN_MS)), lte(slots.startsAt, turn));
  const ownOnesFirst = userId ? [desc(sql`(COALESCE(${slots.host}, 0) = ${userId})`)] : [];
  const listed = () =>
    db
      .select({
        slot: slots,
        started: liveRooms.started,
        note: liveRooms.note,
        recUrl: liveRooms.recUrl,
        hostName: sql<string | null>`${hosts.name}`.as("host_name"),
      })
      .from(slots)
      .leftJoin(liveRooms, eq(liveRooms.slotId, slots.id))
      .leftJoin(hosts, eq(hosts.id, slots.host));
  const [rooms, trainers, past, coming] = await db.batch([
    db
      .select({ k: serviceState.k, v: serviceState.v })
      .from(serviceState)
      .where(sql`${serviceState.k} LIKE 'room:%' AND ${serviceState.v} <> ''`),
    db
      .select({ id: users.id, name: users.name })
      .from(users)
      .where(and(eq(users.role, "trainer"), eq(users.status, "active")))
      .orderBy(asc(users.name)),
    listed()
      .where(isPast)
      .orderBy(...ownOnesFirst, desc(slots.startsAt))
      .limit(PAST_SHOWN),
    listed()
      .where(and(isKind, gt(slots.startsAt, turn)))
      .orderBy(...ownOnesFirst, asc(slots.startsAt))
      .limit(COMING_SHOWN + 1),
  ]);
  const hasMore = coming.length > COMING_SHOWN;
  const times = [...past, ...coming.slice(0, COMING_SHOWN)].sort(
    ({ slot: one }, { slot: other }) => Date.parse(one.startsAt) - Date.parse(other.startsAt) || one.id - other.id,
  );
  const booked = await db
    .select({
      ...{ id: bookings.id, slot_id: bookings.slotId, user_id: bookings.userId, attended: bookings.attended },
      ...{ name: users.name, phone: users.phone, joined: liveVisits.joined },
    })
    .from(slots)
    .innerJoin(bookings, eq(bookings.slotId, slots.id))
    .innerJoin(users, eq(users.id, bookings.userId))
    .leftJoin(liveVisits, and(eq(liveVisits.slotId, bookings.slotId), eq(liveVisits.userId, bookings.userId)))
    .where(
      and(
        isOneOf(
          slots.id,
          times.map(({ slot }) => slot.id),
        ),
        eq(bookings.status, "booked"),
      ),
    )
    .orderBy(asc(slots.startsAt), asc(bookings.id));
  const roomOf = (id: number) => rooms.find(({ k }) => k === roomKey(id))?.v ?? "";
  return json({
    me: member.userId,
    room: roomOf(member.userId),
    hosts: trainers.map(({ id, name }) => ({ id, name, room: roomOf(id) !== "" })),
    slots: times.map(({ slot, started, note, recUrl, hostName }) => ({
      ...storedRow(slots, slot),
      ...{ started, note, rec_url: recUrl, host_name: hostName },
    })),
    bookings: booked,
    ...(hasMore && { more: true }),
  });
}

const schema = z.object({
  ...{ attend: integer(), room: anything, open: integer(), after: integer(), cancel: integer(), delete: integer() },
  ...{ update: integer(), starts: z.array(z.unknown()).nullish(), rec_url: text(500), note: text(2000) },
  ...{ link: text(300), title: text(120), level: anything, week: integer(), host: integer() },
  ...{ minutes: integer(45), capacity: integer(6) },
});
type Body = z.output<typeof schema>;
type AdminContext = Context<AdminApi>;
const done = () => json({ ok: true });
const isSession = (id: number) => and(eq(slots.id, id), eq(slots.kind, "session"));

/** Points for coming, once however often somebody clicks. */
async function markAttended({ var: { db } }: AdminContext, id: number) {
  await db.batch([
    db
      .update(bookings)
      .set({ attended: 1 })
      .where(and(eq(bookings.id, id), sql`COALESCE(${bookings.attended}, 0) = 0`)),
    db.insert(points).select(
      sql`SELECT NULL, user_id, ${timestamp()}, ${POINTS_FOR_SESSION}, 'session' FROM bookings
        WHERE id = ${id} AND user_id IS NOT NULL AND changes() = 1`,
    ),
  ]);
  return done();
}

/** The address a trainer always uses. */
async function saveRoom({ var: { db, member } }: AdminContext, value: unknown) {
  const address = String(value ?? "").trim();
  const room = roomAddress(null, address);
  if (!room && address) return failure("يجب أن يكون الرابط من Google Meet أو Teams أو Zoom", 400);
  const row = { v: room, at: timestamp() };
  await db
    .insert(serviceState)
    .values({ k: roomKey(member.userId), ...row })
    .onConflictDoUpdate({ target: serviceState.k, set: row });
  return json({ ok: true, room });
}

async function openRoom({ var: { db, member } }: AdminContext, id: number) {
  const [[slot], [own]] = await db.batch([
    db
      .select({
        ...{ id: slots.id, link: slots.link, startsAt: slots.startsAt },
        room: sql<string | null>`${serviceState.v}`.as("room"),
      })
      .from(slots)
      .leftJoin(serviceState, eq(serviceState.k, sql`'room:' || COALESCE(${slots.host}, 0)`))
      .where(isSession(id)),
    db
      .select()
      .from(serviceState)
      .where(eq(serviceState.k, roomKey(member.userId))),
  ]);
  if (!slot) return json({ ok: false }, 404);
  const usual = roomAddress(slot.link, slot.room);
  const link = usual || roomAddress(null, own?.v);
  if (!link) return failure("احفظ رابط غرفتك أولًا (أعلى الصفحة)", 400);
  // somebody stands in: the students go to this room
  if (!usual) await db.update(slots).set({ link }).where(eq(slots.id, id));
  if (Date.now() > Date.parse(slot.startsAt) - HOUR_MS) {
    await db
      .insert(liveRooms)
      .values({ slotId: id, started: timestamp() })
      .onConflictDoUpdate({
        target: liveRooms.slotId,
        set: { started: sql`COALESCE(${liveRooms.started}, excluded.started)` },
      });
  }
  return json({ ok: true, link });
}

async function saveAfterwards({ var: { db } }: AdminContext, { after: id, note, rec_url }: Body) {
  if (rec_url && !/^https:\/\/[^\s"'<>]+$/.test(rec_url)) return failure("يجب أن يبدأ رابط التسجيل بـ https", 400);
  const [slot] = await db.select({ id: slots.id }).from(slots).where(isSession(id));
  if (!slot) return json({ ok: false }, 404);
  const row = { note: note || null, recUrl: rec_url || null };
  await db
    .insert(liveRooms)
    .values({ slotId: id, ...row })
    .onConflictDoUpdate({ target: liveRooms.slotId, set: row });
  return done();
}

/** A session that cannot take place: the bookings are given back, and every student reads about it. */
async function cancelSession({ var: { db, member } }: AdminContext, id: number) {
  if (!member.can("sessions")) return failure("إلغاء الحصص يحتاج صلاحية من الأدمن.", 403);
  const [slot] = await db.select().from(slots).where(isSession(id));
  if (!slot) return json({ ok: false }, 404);
  const { startsAt } = slot;
  if (Date.parse(startsAt) < Date.now()) return failure("هذه الحصة بدأت بالفعل", 400);
  const at = timestamp();
  const apology = `نعتذر: الحصة المباشرة يوم ${dayAndHour(startsAt)} أُلغيت. رجعت الحصة إلى رصيدك، ويمكنك حجز موعد آخر من «الحصص المباشرة».`;
  const isBooked = and(eq(bookings.slotId, id), eq(bookings.status, "booked"));
  const [, , cancelled] = await db.batch([
    db.insert(notices).select(
      sql`SELECT NULL, b.user_id, ${at}, 'cancel', ${`live/${id}`}, ${JSON.stringify({ at: startsAt, c: 1 })}, '#sess',
        NULL FROM bookings b WHERE b.slot_id = ${id} AND b.status = 'booked' AND b.user_id IS NOT NULL`,
    ),
    db.insert(messages).select(
      sql`SELECT NULL, b.user_id, ${at}, 'admin', ${apology}, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL
        FROM bookings b WHERE b.slot_id = ${id} AND b.status = 'booked' AND b.user_id IS NOT NULL`,
    ),
    db.update(bookings).set({ status: "cancelled" }).where(isBooked).returning({ id: bookings.id }),
    db.delete(slots).where(eq(slots.id, id)),
  ]);
  await auditEntry(db, member, "session.cancel", id, { starts_at: startsAt, students: cancelled.length });
  return json({ ok: true, students: cancelled.length });
}

async function addSessions({ var: { db, member } }: AdminContext, body: Body) {
  const { level, title, link, minutes } = body;
  const isHire = level === "HIRE";
  // the week of the course it belongs to; without one the next session of a student follows the next completed week
  const week = !isHire && body.week >= 1 && body.week <= LAST_WEEK ? body.week : null;
  const row = {
    ...{ minutes, kind: "session", capacity: Math.max(1, body.capacity), title, link, week },
    level: isLevel(level) || isHire ? String(level) : null,
    host: (member.role === "admin" ? body.host : member.userId) || null,
  };
  const moments = (body.starts ?? [])
    .map((start) => Date.parse(String(start)))
    .filter((moment) => !Number.isNaN(moment));
  const [first, ...others] = moments
    .slice(0, MOST_AT_ONCE)
    .map((moment) => db.insert(slots).values({ ...row, startsAt: new Date(moment).toISOString() }));
  if (first) await db.batch([first, ...others]);
  return json({ ok: true, added: first ? others.length + 1 : 0 });
}

export async function changeSessions(c: AdminContext) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 10_000, schema);
  if (body.attend) return markAttended(c, body.attend);
  if (body.room !== undefined) return saveRoom(c, body.room);
  if (body.open) return openRoom(c, body.open);
  if (body.after) return saveAfterwards(c, body);
  if (body.cancel) return cancelSession(c, body.cancel);
  if ((body.delete || body.starts?.length) && !member.can("sessions")) {
    return failure("إضافة وحذف الجلسات يحتاج صلاحية من الأدمن.", 403);
  }
  if (body.delete) {
    await db.delete(slots).where(and(isSession(body.delete), eq(slots.booked, 0)));
    return done();
  }
  if (body.update) {
    await db.update(slots).set({ link: body.link }).where(isSession(body.update));
    return done();
  }
  return addSessions(c, body);
}
