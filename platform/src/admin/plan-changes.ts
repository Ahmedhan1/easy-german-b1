import { and, desc, eq, gt, gte, lte, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { bookings, messages, points, sessionLog, slots, stepOk, studentTasks, users } from "../db/schema";
import { noticeQueries } from "../notes/notice";
import { taskRow } from "../plan/day";
import { planReport, reportQueries } from "../plan/report";
import { isVolume, loadVolume, stepKey, volumesOf } from "../plan/volumes";
import { anything, flag, integer, text } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { placeOf } from "../shared/places";
import { subscriptionQuery } from "../shared/subscription";
import { ago, clamp, timestamp, toInteger } from "../shared/values";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";
import { planOfStudent, planQueries } from "./student-plan";
import { notYours, studentsOf } from "./students";

/** The plan of one student as the trainer sees and changes it: results, steps, tasks and sessions that took place. */
const ownStudent = ({ db, member }: AdminApi["Variables"], id: number) =>
  db
    .select({ id: users.id })
    .from(users)
    .where(and(eq(users.id, id), studentsOf(member)));

/** Everything one student did, day by day of the plan, with the answers that were wrong and the right ones. */
export async function studentProgress(c: Context<AdminApi>) {
  const { db } = c.var;
  const id = toInteger(c.req.query("id"));
  const [[student], [subscription], tries, work, handIns, books, ...planRows] = await db.batch([
    ownStudent(c.var, id),
    subscriptionQuery(db, id),
    ...reportQueries(db, id),
    ...planQueries(db, id),
  ]);
  if (!student) return notYours();
  const wanted = { volume: c.req.query("v") };
  const { position, evidence } = await planOfStudent(c.env.ASSETS, { id, subscription }, planRows, wanted);
  if (!position) return json({ ok: true, days: [] });
  const report = await planReport(c.env.ASSETS, { position, evidence }, [tries, work, handIns, books]);
  return json({ ok: true, ...report });
}

const given = (value: unknown) => value !== undefined && value !== null;

const stepSchema = z.object({ user: integer(), v: text(20), q: text(40), reach: anything, off: flag });
/** Counts a step as done (`off` takes it back), or opens the plan up to a day (0: the usual order again). */
export async function allowStep(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { user: userId, v, q: key, reach, off } = await bodyOf(c, 1000, stepSchema);
  const [[student], [subscription]] = await db.batch([ownStudent(c.var, userId), subscriptionQuery(db, userId)]);
  if (!student) return notYours();
  if (!subscription || !volumesOf(subscription).includes(v)) return failure("الخطة دي مش في باقة الطالب", 400);
  const isDay = given(reach);
  const day = toInteger(reach);
  const days = (await loadVolume(c.env.ASSETS, v, "ar"))?.d ?? [];
  const isInPlan = isDay
    ? day >= 0 && day <= days.length
    : days.some((one) => one.tasks.some((_, index) => stepKey(one, index) === key));
  if (!days.length || !isInPlan) return failure("الخطوة دي مش موجودة في خطته", 400);
  const q = isDay ? "reach" : key;
  const n = isDay ? day : 0;
  const by = { n: n || null, byId: member.userId, byName: member.name, at: timestamp() };
  const isTakenBack = off || (isDay && !day);
  await db.batch([
    isTakenBack
      ? db.delete(stepOk).where(and(eq(stepOk.userId, userId), eq(stepOk.v, v), eq(stepOk.q, q)))
      : db
          .insert(stepOk)
          .values({ userId, v, q, ...by })
          .onConflictDoUpdate({ target: [stepOk.userId, stepOk.v, stepOk.q], set: by }),
    auditEntry(db, member, isDay ? "student.reach" : "student.step", userId, {
      ...{ v, q, n: n || undefined, off: off ? 1 : undefined },
    }),
  ]);
  return json({ ok: true });
}

const taskSchema = z.object({
  ...{ user: integer(), id: integer(), ok: integer(), del: integer() },
  ...{ title: text(160), note: text(1500), go: anything, due: anything },
});
/** A task for one student: it stands in their day until they tick it; `ok`: the trainer has seen it. */
export async function changeTask(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 8000, taskSchema);
  const id = body.id || body.ok || body.del;
  const [found] = id
    ? await db
        .select({ userId: studentTasks.userId })
        .from(studentTasks)
        .innerJoin(users, eq(users.id, studentTasks.userId))
        .where(and(eq(studentTasks.id, id), studentsOf(member)))
    : (await ownStudent(c.var, body.user)).map((student) => ({ userId: student.id }));
  if (!found) return notYours();
  const { userId } = found;
  if (body.del || body.ok) {
    const isThis = eq(studentTasks.id, id);
    if (body.del) await db.delete(studentTasks).where(isThis);
    else await db.update(studentTasks).set({ ok: timestamp() }).where(isThis);
    return json({ ok: true });
  }
  const { title } = body;
  if (title.length < 3) return failure("اكتب المطلوب من الطالب", 400);
  const go = placeOf(body.go);
  if (body.go && !go) return failure("هذا الرابط ليس من المنصة. اختر الدرس أو صفحة الكتاب من القائمة.", 400);
  const due = /^\d{4}-\d\d-\d\d$/.exec(String(body.due || ""))?.[0] ?? null;
  const [task] = await db
    .insert(studentTasks)
    .values({
      ...{ userId, created: timestamp(), byId: member.userId, byName: member.name },
      ...{ title, note: body.note || null, go, due },
    })
    .returning();
  if (!task) throw new Error("the task was not stored");
  await db.batch(
    noticeQueries(db, userId, { kind: "task", ref: `task/${task.id}`, detail: { t: title }, go: "#home" }),
  );
  return json({ ok: true, task: taskRow(task) });
}

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const POINTS_FOR_SESSION = 10;
const closeSchema = z.object({
  ...{ user: integer(), del: integer(), n: integer(1), slot: anything },
  ...{ vol: anything, note: text(2000) },
});
/**
 * The trainer closes a session: its number and what was done. The booked place around this time is marked as attended.
 * `slot`: the booked session the trainer chose, 0 for one outside the platform; without it the last booked one of the week.
 */
export async function closeSession(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 6000, closeSchema);
  if (body.del) return removeSession(c, body.del);
  const userId = body.user;
  const isChosen = given(body.slot);
  const slotId = toInteger(body.slot);
  const isElsewhere = isChosen && !slotId;
  const from = ago((isChosen ? 60 : 7) * DAY_MS);
  const until = new Date(Date.now() + 60 * MINUTE_MS).toISOString();
  const [[student], [subscription], [justNow], [found]] = await db.batch([
    ownStudent(c.var, userId),
    subscriptionQuery(db, userId),
    db
      .select({ id: sessionLog.id })
      .from(sessionLog)
      .where(and(eq(sessionLog.userId, userId), gt(sessionLog.at, ago(10 * MINUTE_MS))))
      .limit(1),
    db
      .select({ id: bookings.id, attended: bookings.attended, slotId: bookings.slotId })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(
        and(
          ...[eq(bookings.userId, userId), eq(slots.kind, "session"), eq(bookings.status, "booked")],
          ...[gte(slots.startsAt, from), lte(slots.startsAt, until), slotId ? eq(slots.id, slotId) : undefined],
          sql`${slots.id} NOT IN (SELECT g.slot_id FROM session_log g WHERE g.user_id = ${userId}
            AND g.slot_id IS NOT NULL)`,
        ),
      )
      .orderBy(desc(slots.startsAt))
      .limit(1),
  ]);
  if (!student || !subscription) return notYours();
  if (justNow) {
    return failure("أغلقت حصة لهذا الطالب منذ أقل من 10 دقائق. إذا كان ذلك خطأ، فاحذفها من السجل أولًا.", 409);
  }
  const booking = isElsewhere ? undefined : found;
  if (isChosen && slotId && !booking) {
    return failure("هذه الحصة أُغلقت من قبل أو ليست محجوزة لهذا الطالب. حدّث الصفحة.", 409);
  }
  const { note } = body;
  const at = timestamp();
  const n = clamp(body.n, 1, 99);
  const summary = { userId, created: at, sender: member.role, body: `🎥 ملخص الحصة ${n}:\n${note}` };
  const isAttendedNow = booking && !booking.attended;
  await db.batch([
    db.insert(sessionLog).values({
      ...{ userId, at, byId: member.userId, byName: member.name, n, note: note || null },
      ...{ vol: isVolume(body.vol) ? body.vol : null, slotId: booking?.slotId ?? null },
    }),
    ...(isAttendedNow
      ? [
          db.update(bookings).set({ attended: 1 }).where(eq(bookings.id, booking.id)),
          db.insert(points).values({ userId, created: at, pts: POINTS_FOR_SESSION, reason: "session" }),
        ]
      : []),
    ...(note
      ? [
          db.insert(messages).values(summary),
          ...noticeQueries(db, userId, { kind: "msg", ref: "msg", detail: { q: cleanText(note, 90) }, go: "#msgs" }),
        ]
      : []),
  ]);
  return json({ ok: true, booked: Boolean(booking) });
}

async function removeSession(c: Context<AdminApi>, id: number) {
  const { db, member } = c.var;
  const own = db.select({ id: users.id }).from(users).where(studentsOf(member));
  const [removed] = await db
    .delete(sessionLog)
    .where(and(eq(sessionLog.id, id), sql`${sessionLog.userId} IN ${own}`))
    .returning({ id: sessionLog.id });
  return removed ? json({ ok: true }) : json({ ok: false }, 403);
}
