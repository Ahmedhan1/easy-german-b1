import { aliasedTable, and, asc, desc, eq, gt, notInArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { studentVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import { type ArcadeRules, rulesOf } from "../arcade/rules";
import { ADMIN_PASSWORD_SETTING, staffSession } from "../auth/staff";
import { assignmentsOf } from "../course/assignments";
import { courseFor, type Learner } from "../course/routes";
import type { Database, RowsOf } from "../db/client";
import {
  bookings,
  certificates,
  enrollments,
  familyAccounts,
  familyLinks,
  leads,
  learnProgress,
  liveRooms,
  notices,
  points,
  sessionLog,
  slots,
  users,
} from "../db/schema";
import { examQueries, examStanding, RULES_SETTING } from "../exams/standing";
import { noticeRows, noticesQuery, unreadQuery } from "../notes/student-notes";
import { volumesOf } from "../plan/volumes";
import { streakOf } from "../progress/merge";
import { currentMonth, keptSumsQuery, monthSums, rankOf } from "../progress/ranking";
import { mayRead, READING_SETTING, readingRules } from "../reading/rules";
import { json } from "../shared/http";
import { isLevel, LEVELS } from "../shared/levels";
import { storedRow } from "../shared/stored-row";
import { currentLevelOf } from "../shared/subscription";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { isForChildren } from "../shop/packages";
import { firstScreen } from "./first-screen";
import { ownProfile } from "./profile";

const ARCADE_SETTING = "arcade";
const NOBODY = -1;
/** The room of a live session opens an hour before it. */
const ROOM_OPENS_MS = 3_600_000;

const host = aliasedTable(users, "host");

/** What the first page of the app shows besides the account and its access. */
export const overviewQueries = (db: Database, userId: number, team: Team) => {
  const day = sql<string>`substr(${points.created}, 1, 10)`;
  const endsAt = sql`strftime('%s', ${slots.startsAt}) + COALESCE(${slots.minutes}, 45) * 60`;
  return [
    db
      .select({ day: day.as("day"), sum: sql<number>`SUM(${points.pts})`.as("sum") })
      .from(points)
      .where(eq(points.userId, userId))
      .groupBy(day),
    keptSumsQuery(db),
    db.select().from(certificates).where(eq(certificates.userId, userId)).orderBy(asc(certificates.issued)),
    db
      .select({ name: users.name, phone: users.phone })
      .from(users)
      .where(
        and(
          eq(users.id, sql`(SELECT me.trainer_id FROM ${users} me WHERE me.id = ${userId})`),
          eq(users.role, "trainer"),
          eq(users.status, "active"),
        ),
      ),
    unreadQuery(db, userId),
    db
      .select({ slot: slots, hostName: sql<string | null>`${host.name}`.as("host_name"), started: liveRooms.started })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .leftJoin(host, eq(host.id, slots.host))
      .leftJoin(liveRooms, eq(liveRooms.slotId, slots.id))
      .where(
        and(
          eq(bookings.userId, userId),
          eq(bookings.status, "booked"),
          eq(bookings.attended, 0),
          gt(endsAt, Math.floor(Date.now() / 1000)),
        ),
      )
      .orderBy(asc(slots.startsAt))
      .limit(1),
    db
      .select({
        id: leads.id,
        created: leads.created,
        level: leads.level,
        review: leads.review,
        final: leads.final,
        cert_id: leads.certId,
      })
      .from(leads)
      .where(and(eq(leads.userId, userId), sql`COALESCE(${leads.review}, '') <> 'trial'`))
      .orderBy(desc(leads.id))
      .limit(1),
    db.select().from(familyAccounts).where(eq(familyAccounts.userId, userId)),
    db
      .select({ id: users.id, name: users.name })
      .from(familyLinks)
      .innerJoin(users, eq(users.id, familyLinks.childId))
      .where(and(eq(familyLinks.parentId, userId), notInArray(users.status, ["blocked", "archived"])))
      .orderBy(asc(familyLinks.created)),
    noticesQuery(db, userId),
    db
      .select({ ref: notices.ref })
      .from(notices)
      .where(and(eq(notices.userId, userId), eq(notices.k, "plan"))),
    db
      .select({ days: sql<string | null>`json_extract(${learnProgress.data}, '$.days')`.as("days") })
      .from(learnProgress)
      .where(eq(learnProgress.userId, userId)),
    lateWorkQuery(db, userId),
    sessionsUsedQuery(db, userId),
    db
      .select()
      .from(users)
      .where(eq(users.id, team?.userId || NOBODY)),
    ...examQueries(db, userId),
  ] as const;
};

/** Live sessions the student has booked since the subscription began, and those a trainer closed without a booking. */
const sessionsUsedQuery = (db: Database, userId: number) =>
  db
    .select({
      n: sql<number>`(SELECT COUNT(*) FROM ${bookings} b JOIN ${slots} s ON s.id = b.slot_id
          WHERE b.user_id = enrollments.user_id AND s.kind = 'session' AND b.status = 'booked'
          AND s.starts_at >= enrollments.start)
        + (SELECT COUNT(*) FROM ${sessionLog} l
          WHERE l.user_id = enrollments.user_id AND l.slot_id IS NULL AND l.at >= enrollments.start)`.as("n"),
    })
    .from(enrollments)
    .where(and(eq(enrollments.userId, userId), eq(enrollments.status, "active")))
    .orderBy(desc(enrollments.id))
    .limit(1);

type Rows = RowsOf<ReturnType<typeof overviewQueries>>;

function placementOf([test]: Rows[6]) {
  if (!test) return null;
  const isReleased = test.review === "released";
  return { ...test, final: isReleased ? parseJson(test.final) : null, level: isReleased ? test.level : null };
}

function familyOf([account]: Rows[7], children: Rows[8]) {
  if (!account && !children.length) return null;
  return { kind: account?.kind ?? "", login: account?.login ?? null, age: account?.age ?? null, children };
}

/** The next booked session. The address of a course session is only given out by the room itself. */
async function nextSession(c: Context<StudentApi>, learner: Learner, [next]: Rows[5]) {
  if (!next) return null;
  const { slot, hostName, started } = next;
  const session = { ...storedRow(slots, slot), host_name: hostName, started };
  if (slot.kind === "session") {
    return { ...session, link: null, join_ready: Date.now() >= Date.parse(slot.startsAt) - ROOM_OPENS_MS };
  }
  const level = learner.subscription?.currentLevel;
  const week = toInteger(slot.week);
  if (!slot.link || slot.level === "HIRE" || !week || !isLevel(level)) return session;
  // a session of a week of the course: the link once that week is complete
  const course = await courseFor(c, learner, level);
  const isComplete = course.weeks[Math.min(course.n, week) - 1]?.done;
  return !course.gate || course.free || isComplete ? session : { ...session, link: null };
}

const planNotice = (userId: number, ref: string) =>
  sql`SELECT NULL, ${userId}, ${timestamp()}, 'plan', ${ref}, '{"c":1}', '#plan', NULL
    WHERE NOT EXISTS (SELECT 1 FROM notices WHERE user_id = ${userId} AND k = 'plan' AND ref = ${ref})`;

export const OVERVIEW_SETTINGS = [ARCADE_SETTING, ADMIN_PASSWORD_SETTING, READING_SETTING, RULES_SETTING];

/** The member of the team who is signed in beside the student, not checked yet. */
export const teamSession = (c: Context<StudentApi>) => staffSession(c.env.SECRET, c.var.cookies);
type Team = Awaited<ReturnType<typeof teamSession>>;

export async function overview(c: Context<StudentApi>) {
  if (c.req.query("pre") === "1") return firstScreen(c);
  const team = await teamSession(c);
  const queries = overviewQueries(c.var.db, c.var.session.userId, team);
  const { rows, ...visit } = await studentVisit(c, { settings: OVERVIEW_SETTINGS, queries });
  return json(await overviewAnswer(c, visit, rows, team));
}

type OverviewVisit = Learner & { trial: { until: string | null } | undefined };

export async function overviewAnswer(c: Context<StudentApi>, visit: OverviewVisit, rows: Rows, team: Team) {
  const { db } = c.var;
  const { student, access, subscription, setting, trial } = visit;
  const { id: userId } = student;
  const [days, [keptSums], awards, [trainer], [unread], next, tests, family, children] = rows;
  const [, , , , , , , , , noticeList, planNotices, [learn], lateWork, [used], [member], handedIn, lastExam] = rows;

  const isPreview = student.role === "preview";
  const level = subscription ? currentLevelOf(subscription) : null;
  const homework = isLevel(level) ? await assignmentsOf(db, c.env.ASSETS, level) : [];
  const needsTrainer = c.env.COURSE_FINAL_GRADES === "1";
  const examRules = { homework, rulesSetting: setting(RULES_SETTING), needsTrainer, isPreview };
  const [sums, nextOne] = await Promise.all([monthSums(db, keptSums), nextSession(c, visit, next)]);

  const isActive = student.status === "active";
  const entitlements = entitlementsOf({ access, subscription, setting, isActive }, lateWork);
  const arcade = rulesOf(parseJson<Partial<ArcadeRules>>(setting(ARCADE_SETTING)));
  const isChild = access.paid && isForChildren(subscription?.package ?? null);
  const isTeam = isPreview || Boolean(team?.check(member, setting(ADMIN_PASSWORD_SETTING)));
  const month = currentMonth();
  const total = (list: typeof days) => list.reduce((sum, row) => sum + toInteger(row.sum), 0);
  const withPoints = new Set(days.map(({ day }) => day));
  const studied = parseJson<Record<string, unknown>>(learn?.days) ?? {};
  const volumes = access.paid && subscription ? volumesOf(subscription) : [];
  const ownFamily = familyOf(family, children);

  let shownNotices = student.role === "student" ? noticeList : [];
  // every new subscriber is told once about the daily plan
  const ref = `plan/${subscription?.id}`;
  const hasPlan = subscription && student.role === "student" && isActive && volumesOf(subscription).length > 0;
  if (hasPlan && !planNotices.some((notice) => notice.ref === ref)) {
    [, shownNotices] = await db.batch([db.insert(notices).select(planNotice(userId, ref)), noticesQuery(db, userId)]);
  }

  return {
    ok: true,
    ent: entitlements,
    family: ownFamily,
    arcade_open: isTeam || Boolean(arcade.enabled && !arcade.staff_only && !isChild),
    reading: mayRead(readingRules(setting(READING_SETTING)), access),
    trial: trial ? Date.parse(trial.until ?? "") : null,
    placement: placementOf(tests),
    user: {
      ...ownProfile(student),
      // a child has no phone or e-mail and is never asked for them
      ...(ownFamily?.kind === "child" && { basics: true, login: ownFamily.login }),
    },
    enrollment: subscription
      ? {
          ...storedRow(enrollments, subscription),
          levels: parseJson(subscription.levels),
          sessions_used: used?.n ?? 0,
        }
      : null,
    level,
    points: total(days),
    rank: rankOf(sums, userId, total(days.filter(({ day }) => day >= month))),
    certificates: awards.map((row) => storedRow(certificates, row)),
    trainer: trainer ?? null,
    unread: unread?.n ?? 0,
    notices: noticeRows(shownNotices),
    daily: isPreview ? volumesOf({ package: "komplett", levels: LEVELS, sessionsTotal: null }) : volumes,
    next_session: nextOne,
    exam: level ? examStanding(examRules, [handedIn, lastExam]) : null,
    streak: streakOf((day) => withPoints.has(day) || Boolean(studied[day])),
  };
}
