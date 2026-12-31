import { and, asc, desc, eq, gt, inArray, isNull, lt, lte, or, type SQL, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import type { Context } from "hono";
import * as z from "zod";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { PLAN_SETTING } from "../access/sections";
import { requireSubscription, studentVisit, subscriptionInUse } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { type CourseRows, courseFor, courseOf, type Learner } from "../course/routes";
import { type CourseState, courseQueries } from "../course/state";
import type { Database } from "../db/client";
import { bookings, liveRooms, liveVisits, serviceState, slots, users } from "../db/schema";
import { hireQueries, hireStanding } from "../homework/hire";
import { type EvidenceRows, evidenceQueries } from "../plan/evidence";
import { nextPlannedSession, sessionsUsedQuery } from "../plan/sessions";
import { anything, integer } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLevel, type Level } from "../shared/levels";
import { ACCESS_SETTING, currentLevelOf, currentLevelQuery, lastMoment } from "../shared/subscription";
import type { Texts } from "../shared/texts";
import { timestamp, toInteger } from "../shared/values";
import { slotEnd } from "./calendar";
import { isRoomOpen, roomAddress } from "./room";
import { bookedSessionsQuery, gateAnswer, type WeekGate, weekGate, weeksOfSessions } from "./weeks";

const HIRE = "HIRE";
const HOUR_MS = 3_600_000;
const CANCEL_UNTIL_MS = 12 * HOUR_MS;
const LINK_SHOWN_MS = HOUR_MS;
const SLOTS_SHOWN = 40;
const SLOTS_SEARCHED = 3000;
/** Later than every session. */
const NEVER = "9999";

const LATE_CANCEL: Texts = {
  ar: "لا يمكن تلغي قبل الموعد بأقل من 12 ساعة.",
  en: "You can't cancel less than 12 hours before the session.",
  de: "Absagen ist nur bis 12 Stunden vorher möglich.",
};
const NO_SESSIONS_LEFT: Texts = {
  ar: "استخدمت كل الحصص التي في باقتك.",
  en: "You have used all sessions in your package.",
  de: "Alle Sitzungen deines Pakets sind verbraucht.",
};
const TAKEN: Texts = {
  ar: "هذا الموعد حُجز، اختر موعد آخر.",
  en: "That slot was just booked – pick another one.",
  de: "Der Termin ist schon vergeben – bitte einen anderen wählen.",
};
const AFTER_THE_END: Texts = {
  ar: "هذا الموعد بعد نهاية اشتراكك. اختر موعدًا أقرب أو جدّد اشتراكك أولًا.",
  en: "This date is after the end of your subscription. Pick an earlier one or renew first.",
  de: "Dieser Termin liegt nach dem Ende deines Abos. Wähle einen früheren oder verlängere zuerst.",
};
const PREVIEW_BOOKS_NOTHING = "هذا وضع معاينة: الحجز لا يُجرى حتى لا يأخذ مكان طالب حقيقي.";
const WEEK_FIRST: Texts = {
  ar: "هذه الجلسة الخاصة بالأسبوع {w}. تُفتح للحجز عندما تنهي الأسبوع {w} كله: كل الدروس بـ 80% أو أكثر، والواجب المطلوب مسلَّم.",
  en: "This session belongs to week {w}. You can book it once week {w} is complete: every lesson at 80% or more and the required homework handed in.",
  de: "Diese Sitzung gehört zu Woche {w}. Du kannst sie buchen, sobald Woche {w} abgeschlossen ist: jede Lektion mit mindestens 80 % und die Pflicht-Hausaufgabe abgegeben.",
};
const UNITS_FIRST: Texts = {
  ar: "يجب أن تنهي واجب {units} الأول (كل الأجزاء + الكتابة + الرسالة الصوتية) حتى تحجز الجلسة القادمة.",
  en: "First finish the homework of {units} (every part + writing + voice memo) to book the next session.",
  de: "Bitte zuerst die Hausaufgaben von {units} fertig machen (alle Teile + Schreiben + Sprachnachricht), dann kannst du die nächste Session buchen.",
};

const chosen = (...wanted: unknown[]): Language =>
  (wanted.filter(Boolean).map(String).find(isLanguage) ?? "ar") as Language;
/** With final grades every session has a week of its own, and the course opens it strictly in that order. */
const hasFixedWeeks = (c: Context<StudentApi>) => c.env.COURSE_FINAL_GRADES === "1";

/** What decides about the sessions of a level: the course, the plan of the days, and what is booked already. */
const standingQueries = (db: Database, userId: number, level: SQL) =>
  [
    lateWorkQuery(db, userId),
    sessionsUsedQuery(db, userId),
    bookedSessionsQuery(db, userId, level),
    ...courseQueries(db, userId, level),
    ...evidenceQueries(db, userId),
  ] as const;

type Visit = Omit<Awaited<ReturnType<typeof studentVisit>>, "rows">;
type Subscription = ReturnType<typeof subscriptionInUse>;

const lastDayOf = ({ student, setting }: Visit, { end }: Subscription) => {
  const last = student.role === "preview" ? null : lastMoment(end, setting(ACCESS_SETTING));
  return last === null ? NEVER : new Date(last).toISOString();
};

const mayHire = ({ access, setting, student }: Visit, subscription: Subscription, worked: readonly { k: string }[]) =>
  access.all ||
  entitlementsOf({ access, subscription, setting, isActive: student.status === "active" }, worked).sec.includes("hire");

const plannedSession = (c: Context<StudentApi>, visit: Visit, owner: Subscription, rows: EvidenceRows, used: number) =>
  nextPlannedSession(c.env.ASSETS, { owner, planSetting: visit.setting(PLAN_SETTING), rows, used });

/** The gate of a session with a fixed week, for a level of the subscription. */
async function fixedWeekGate(
  c: Context<StudentApi>,
  visit: Learner,
  level: unknown,
  week: number | null,
): Promise<WeekGate> {
  const wanted = Number.isInteger(week) ? week : 0;
  if (!isLevel(level) || !wanted || wanted < 1) return { isOpen: false, week: null };
  if (!visit.access.paid || !visit.access.levels.includes(level)) return { isOpen: false, week: wanted };
  const course = await courseFor(c, visit, level);
  return wanted > course.n ? { isOpen: false, week: null } : weekGate(course, wanted);
}

/** Sessions that can be booked, the student's own ones, and how many of the package are used. */
export async function sessions(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { userId } = session;
  const host = alias(users, "host_user");
  const own = db
    .select({
      ...{ id: slots.id, starts_at: slots.startsAt, minutes: slots.minutes, title: slots.title, link: slots.link },
      ...{ kind: slots.kind, level: slots.level, week: slots.week, attended: bookings.attended },
      ...{ started: liveRooms.started, note: liveRooms.note, rec_url: liveRooms.recUrl },
      host_name: sql<string | null>`${host.name}`.as("host_name"),
    })
    .from(bookings)
    .innerJoin(slots, eq(slots.id, bookings.slotId))
    .leftJoin(liveRooms, eq(liveRooms.slotId, slots.id))
    .leftJoin(host, eq(host.id, slots.host))
    .where(and(eq(bookings.userId, userId), eq(bookings.status, "booked")))
    .orderBy(desc(slots.startsAt));
  const { rows, ...visit } = await studentVisit(c, {
    queries: [own, ...standingQueries(db, userId, currentLevelQuery(userId))],
  });
  const subscription = requireSubscription(visit);
  const [mine, worked, [used], booked, progress, overrides, handedIn, ...evidence] = rows;
  const level = currentLevelOf(subscription);
  const [free, course] = await Promise.all([
    freeSlots(db, visit, subscription, level, mayHire(visit, subscription, worked)),
    isLevel(level) ? courseOf(c, visit, level, { progress, overrides, handedIn }, evidence) : null,
  ]);

  const isFixed = hasFixedWeeks(c);
  const weeks = weeksOfSessions(isLevel(level) ? booked : []);
  type Slot = Pick<(typeof mine)[number], "id" | "level" | "week">;
  const gateOf = (slot: Slot, usual: number | null): WeekGate & { week: number | null } => {
    if (slot.level === HIRE) return { isOpen: true, week: isFixed ? slot.week || null : null };
    if (!isFixed) {
      const week = course && (toInteger(slot.week) || usual);
      return week ? { ...weekGate(course, week), week } : { isOpen: true, week: null };
    }
    const { week } = slot;
    const isAssigned = course && (!slot.level || slot.level === level) && week && week >= 1 && week <= course.n;
    return isAssigned ? { ...weekGate(course, week), week } : { isOpen: false, week: null };
  };
  const open = free.map((slot) => ({ slot, gate: gateOf(slot, weeks.size + 1) }));
  // the plan of the days opens the next session of the package as well
  const needsPlan = ({ slot, gate }: (typeof open)[number]) => slot.level !== HIRE && !slot.week && !gate.isOpen;
  const planned =
    !isFixed && open.some(needsPlan)
      ? await plannedSession(c, visit, subscription, evidence, used?.planned ?? 0)
      : null;

  const isElsewhere = (slot: (typeof mine)[number]) =>
    isFixed && slot.kind === "session" && slot.level && slot.level !== level && slot.level !== HIRE;
  return json({
    ok: true,
    open: open.map((entry) => {
      const { slot, gate } = entry;
      const plan = needsPlan(entry) ? planned : null;
      const isOpen = gate.isOpen || Boolean(plan?.isOpen);
      return {
        ...slot,
        cw: plan ? null : gate.week,
        ...(plan && !plan.isOpen && { cd: plan.from, cat: plan.at }),
        cw_ok: isOpen,
        ...(!isOpen && gate.miss && { cw_miss: gate.miss }),
      };
    }),
    mine: await Promise.all(
      mine.map(async (slot) => {
        const gate = isElsewhere(slot)
          ? { ...(await fixedWeekGate(c, visit, slot.level, slot.week)), week: slot.week }
          : gateOf(slot, weeks.get(slot.id) ?? null);
        const isSession = slot.kind === "session";
        const isRoom = isSession && (gate.isOpen || !isFixed);
        // the address of a session is only given out at the door of its room (joinSession)
        const isLinkShown = !isSession && gate.isOpen && Date.parse(slot.starts_at) - Date.now() < LINK_SHOWN_MS;
        return {
          ...slot,
          cw: gate.week,
          cw_ok: gate.isOpen,
          ...(isFixed && !gate.isOpen && { shut: 1 }),
          join_ready: isRoom && isRoomOpen({ startsAt: slot.starts_at, minutes: slot.minutes }),
          link: isLinkShown ? slot.link : null,
        };
      }),
    ),
    total: subscription.sessionsTotal,
    used: used?.n ?? 0,
    start: subscription.start,
    end: subscription.end || null,
  });
}

/** Free places up to the last day of the subscription, those of the student's own trainer first. */
async function freeSlots(
  db: Database,
  visit: Visit,
  subscription: Subscription,
  level: string | undefined,
  withHire: boolean,
) {
  const trainer = toInteger(visit.student.trainerId);
  const host = alias(users, "host_user");
  const isComing = and(gt(slots.startsAt, timestamp()), lte(slots.startsAt, lastDayOf(visit, subscription)));
  const free = (among: SQL | undefined) =>
    db
      .select({
        ...{ id: slots.id, starts_at: slots.startsAt, minutes: slots.minutes, title: slots.title },
        ...{ capacity: slots.capacity, booked: slots.booked, level: slots.level, week: slots.week },
        host_name: host.name,
      })
      .from(slots)
      .leftJoin(host, eq(host.id, slots.host))
      .where(
        and(
          among,
          isComing,
          eq(slots.kind, "session"),
          or(
            isNull(slots.level),
            eq(slots.level, ""),
            eq(slots.level, level ?? ""),
            withHire ? eq(slots.level, HIRE) : undefined,
          ),
          or(isNull(slots.onlyUser), eq(slots.onlyUser, visit.student.id)),
          or(lt(slots.booked, slots.capacity), gt(slots.capacity, 1)),
        ),
      )
      .orderBy(asc(slots.startsAt))
      .limit(SLOTS_SHOWN);
  // most of the next times belong to other trainers and are taken: only so many of them are looked through
  const next = db
    .select({ id: slots.id })
    .from(slots)
    .where(isComing)
    .orderBy(asc(slots.startsAt))
    .limit(SLOTS_SEARCHED);
  const [own, others] = await db.batch([
    free(eq(slots.host, trainer)),
    free(
      and(
        inArray(slots.id, next),
        sql`${slots.host} IS NOT ${trainer}`,
        // places a trainer keeps for their own students
        trainer ? isNull(slots.own) : undefined,
      ),
    ),
  ]);
  const found = [...own, ...others].slice(0, SLOTS_SHOWN);
  return found.sort((one, other) => (one.starts_at < other.starts_at ? -1 : 1));
}

const changeSchema = z.object({ slot_id: integer(), cancel: anything, lang: anything });

/** Books a session, or cancels it. */
export async function changeSession(c: Context<StudentApi>) {
  const body = await bodyOf(c, 2000, changeSchema);
  const { db, session } = c.var;
  const { userId } = session;
  const wantedSlot = eq(slots.id, body.slot_id);
  // the course the session belongs to: that of its own level, or of the level the student is at
  const level = sql`COALESCE(
    (SELECT level FROM ${slots} WHERE id = ${body.slot_id} AND level IN ('A1', 'A2', 'B1', 'B2', 'C1')),
    ${currentLevelQuery(userId)})`;
  const ownBooking = db
    .select({ id: bookings.id })
    .from(bookings)
    .where(and(eq(bookings.slotId, body.slot_id), eq(bookings.userId, userId), eq(bookings.status, "booked")))
    .limit(1);
  const { rows, ...visit } = await studentVisit(c, {
    queries: [db.select().from(slots).where(wantedSlot), ownBooking, ...standingQueries(db, userId, level)],
  });
  const subscription = subscriptionInUse(c, visit);
  const { student } = visit;
  const [[slot], [booking], worked, [used], booked, progress, overrides, handedIn, ...evidence] = rows;
  const language = languageOf(c, String(body.lang || ""));

  if (body.cancel) {
    const isTooLate = !booking || !slot || Date.parse(slot.startsAt) - Date.now() < CANCEL_UNTIL_MS;
    if (isTooLate) return failure(LATE_CANCEL[language], 400);
    const [cancelled] = await db.batch([
      db
        .update(bookings)
        .set({ status: "cancelled" })
        .where(and(eq(bookings.id, booking.id), eq(bookings.status, "booked")))
        .returning({ id: bookings.id }),
      db.update(slots).set({ booked: sql`MAX(0, booked - 1)` }).where(and(wantedSlot, sql`changes() = 1`)),
      // a session that was only made for this student
      db.delete(slots).where(and(wantedSlot, eq(slots.booked, 0), sql`only_user IS NOT NULL`)),
    ]);
    return cancelled.length ? json({ ok: true }) : json({ ok: false }, 409);
  }

  if (student.role === "preview") return failure(PREVIEW_BOOKS_NOTHING, 400);
  if ((used?.n ?? 0) >= (subscription.sessionsTotal ?? 0)) return failure(NO_SESSIONS_LEFT[language], 400);
  if (booking) return json({ ok: false }, 409);
  const isHire = slot?.level === HIRE;
  if (slot && slot.startsAt > lastDayOf(visit, subscription)) {
    return json({ ok: false, error: AFTER_THE_END[chosen(body.lang, student.lang)], code: "after_end" }, 400);
  }
  if (slot && !isHire) {
    const slotLevel = isLevel(slot.level) ? slot.level : currentLevelOf(subscription);
    const course = { level: slotLevel, rows: { progress, overrides, handedIn }, evidence };
    const refusal = await bookingRefusal(c, { ...visit, subscription }, slot, course, {
      next: weeksOfSessions(booked).size + 1,
      used: used?.planned ?? 0,
    });
    if (refusal) {
      const { week } = refusal;
      const text = WEEK_FIRST[chosen(body.lang, c.req.query("lang"))].replaceAll("{w}", String(week));
      const error = week || !hasFixedWeeks(c) ? text : "session_week_unassigned";
      return json({ ok: false, error, need: gateAnswer(refusal) }, 403);
    }
  }
  if (isHire) {
    if (!mayHire(visit, subscription, worked)) return failure("plan", 403);
    const { miss } = hireStanding(await db.batch(hireQueries(db, userId))).next;
    if (miss.length) {
      const inArabic = chosen(body.lang, student.lang) === "ar";
      const units = miss.map((unit) => unit.toUpperCase()).join(inArabic ? "، " : ", ");
      const error = UNITS_FIRST[chosen(body.lang, student.lang)].replace("{units}", units);
      return json({ ok: false, error, code: "hire_hw", miss }, 400);
    }
  }
  const isBooked = await book(c, visit, subscription, body.slot_id, isHire ? null : (slot?.week ?? null));
  return isBooked ? json({ ok: true }) : failure(TAKEN[languageOf(c)], 409);
}

interface SlotCourse {
  level: string | undefined;
  rows: CourseRows;
  evidence: EvidenceRows;
}
/** Why the course does not let the student book this session yet; null when it does. */
async function bookingRefusal(
  c: Context<StudentApi>,
  visit: Visit & { subscription: Subscription },
  { week, level: slotLevel }: typeof slots.$inferSelect,
  { level, rows, evidence }: SlotCourse,
  { next, used }: { next: number; used: number },
): Promise<WeekGate | null> {
  if (hasFixedWeeks(c)) {
    const gate = await fixedWeekGate(c, visit, slotLevel || level, week);
    return gate.isOpen ? null : gate;
  }
  if (!isLevel(level)) return null;
  const course: CourseState = await courseOf(c, visit, level, rows, evidence);
  const wanted = week ? toInteger(week) : next;
  const gate = weekGate(course, wanted);
  if (gate.isOpen) return null;
  const planned = week ? null : await plannedSession(c, visit, visit.subscription, evidence, used);
  return planned?.isOpen ? null : { ...gate, week: gate.week || wanted };
}

/** One batch decides: the place is free, the package has a session left, and the student has nothing else at that time. */
async function book(
  c: Context<StudentApi>,
  { student }: Visit,
  subscription: Subscription,
  slotId: number,
  week: number | null,
): Promise<boolean> {
  const { db } = c.var;
  const { id, name, phone } = student;
  const at = timestamp();
  const trainer = toInteger(student.trainerId);
  const [stored] = await db.batch([
    db
      .insert(bookings)
      .select(sql`
        SELECT NULL, s.id, ${at}, ${name}, ${phone}, NULL, 'booked', ${id}, 0 FROM ${slots} s
        WHERE s.id = ${slotId} AND s.kind = 'session' AND s.booked < s.capacity AND s.starts_at > ${at}
          AND (s.level IS NULL OR s.level = '' OR s.level = ${currentLevelOf(subscription) ?? ""}
            OR s.level = ${HIRE})
          AND (s.level = ${HIRE} OR ${hasFixedWeeks(c) ? 1 : 0} = 0 OR s.week IS ${week})
          AND (s.only_user IS NULL OR s.only_user = ${id})
          AND (s.own IS NULL OR ${trainer} = 0 OR s.host = ${trainer})
          AND NOT EXISTS (SELECT 1 FROM ${bookings} b CROSS JOIN ${slots} o ON o.id = b.slot_id
            WHERE b.user_id = ${id} AND b.status = 'booked' AND o.starts_at < ${slotEnd("s")} AND ${slotEnd("o")} > s.starts_at)
          AND NOT EXISTS (SELECT 1 FROM ${bookings} b
            WHERE b.slot_id = s.id AND b.user_id = ${id} AND b.status = 'booked')
          AND (SELECT COUNT(*) FROM ${bookings} b JOIN ${slots} o ON o.id = b.slot_id
            WHERE b.user_id = ${id} AND b.status = 'booked' AND o.kind = 'session'
              AND o.starts_at >= ${subscription.start}) < ${subscription.sessionsTotal}`)
      .returning({ id: bookings.id }),
    db
      .update(slots)
      .set({ booked: sql`booked + 1` })
      .where(and(eq(slots.id, slotId), sql`changes() = 1`)),
  ]);
  return stored.length > 0;
}

const joinSchema = z.object({ slot_id: integer() });

/** The door of a session: the address of the room, for who booked it, from an hour before it. */
export async function joinSession(c: Context<StudentApi>) {
  const body = await bodyOf(c, 2000, joinSchema);
  const { db, session } = c.var;
  const { userId } = session;
  const { rows, ...visit } = await studentVisit(c, {
    queries: [
      db
        .select({ slot: slots, room: sql<string | null>`${serviceState.v}`.as("room") })
        .from(bookings)
        .innerJoin(slots, eq(slots.id, bookings.slotId))
        .leftJoin(serviceState, eq(serviceState.k, sql`'room:' || COALESCE(${slots.host}, 0)`))
        .where(
          and(
            eq(slots.id, body.slot_id),
            eq(slots.kind, "session"),
            eq(bookings.userId, userId),
            eq(bookings.status, "booked"),
          ),
        )
        .limit(1),
    ],
  });
  const subscription = subscriptionInUse(c, visit);
  const found = rows[0][0];
  if (!found) return failure("booking", 403);
  const { slot, room } = found;
  // without fixed weeks a booked session is always open: homework that was sent back must not close the door to the trainer
  if (hasFixedWeeks(c) && slot.level !== HIRE && slot.onlyUser !== userId) {
    const gate = await fixedWeekGate(c, visit, slot.level || (currentLevelOf(subscription) as Level), slot.week);
    if (!gate.isOpen) return json({ ok: false, error: "week", need: gateAnswer(gate) }, 403);
  }
  if (!isRoomOpen(slot)) return failure("time", 409);
  const link = roomAddress(slot.link, room);
  // not a fault: the trainer has not added the room yet
  if (!link) return failure("link", 409);
  await db.insert(liveVisits).values({ slotId: slot.id, userId, joined: timestamp() }).onConflictDoNothing();
  return json({ ok: true, link });
}
