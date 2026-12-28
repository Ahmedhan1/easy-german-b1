import { and, desc, eq, inArray } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { PLAN_SETTING } from "../access/sections";
import { accessOf, settingReader } from "../access/student-access";
import { trialQuery } from "../access/trial";
import { bodyOf } from "../api/context";
import { COURSE_WEEKS } from "../course/lessons";
import { courseOf } from "../course/routes";
import { type CourseState, courseQueries } from "../course/state";
import { courseOverride, courseTries, settings, users } from "../db/schema";
import { evidenceQueries } from "../plan/evidence";
import { integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { ACCESS_SETTING, subscriptionQuery } from "../shared/subscription";
import { clamp, timestamp, toInteger } from "../shared/values";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";
import { studentsOf } from "./students";

const TRIES_SHOWN = 30;
const SHORTEST_NOTE = 3;

/** How far a student is in the course of every level they have, and their last tries. */
export async function courseOfStudent(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const id = toInteger(c.req.query("user") ?? 0);
  const wanted = c.req.query("level");
  const [[student], rows, [subscription], [trial], tries, ...evidence] = await db.batch([
    db
      .select()
      .from(users)
      .where(and(eq(users.id, id), studentsOf(member))),
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, [ACCESS_SETTING, PLAN_SETTING])),
    subscriptionQuery(db, id),
    trialQuery(db, id),
    db
      .select({
        ...{ level: courseTries.level, k: courseTries.k, item: courseTries.item },
        ...{ created: courseTries.created, score: courseTries.score },
      })
      .from(courseTries)
      .where(eq(courseTries.userId, id))
      .orderBy(desc(courseTries.id))
      .limit(TRIES_SHOWN),
    ...evidenceQueries(db, id),
  ]);
  if (!student) return failure("forbidden", 403);
  const setting = settingReader(rows);
  const visitor = { secret: c.env.SECRET, cookies: new Map<string, string>() };
  const access = await accessOf(student, { setting, subscription, trial }, visitor);
  const learner = { student, subscription, setting, access: { ...access, all: false } };
  const levels = wanted ? [wanted].filter(isLevel) : access.levels;
  const courses: Record<string, CourseState> = {};
  for (const level of levels) {
    const [progress, overrides, handedIn] = await db.batch(courseQueries(db, id, level));
    courses[level] = await courseOf(c, learner, level, { progress, overrides, handedIn }, evidence);
  }
  return json({ ok: true, user: id, current: subscription?.currentLevel ?? null, courses, tries });
}

const decisionSchema = z.object({ user: integer(), level: text(4), note: text(300), upto: integer() });
/** The admin counts the first weeks of a level as done, for somebody who comes from another course; 0 takes it back. */
export async function decideOnCourse(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { user: userId, level, note, upto: wanted } = await bodyOf(c, 4000, decisionSchema);
  const isStudent = and(eq(users.id, userId), eq(users.role, "student"));
  const [student] = await db.select({ id: users.id }).from(users).where(isStudent);
  if (!isLevel(level) || !student) return failure("level / student", 400);
  if (note.length < SHORTEST_NOTE) return failure("اكتب سبب القرار (يُسجَّل في السجل)", 400);
  const upto = clamp(wanted, 0, COURSE_WEEKS[level]);
  const row = { upto, by: member.role, at: timestamp(), note };
  const decision = upto
    ? db
        .insert(courseOverride)
        .values({ userId, level, ...row })
        .onConflictDoUpdate({ target: [courseOverride.userId, courseOverride.level], set: row })
    : db.delete(courseOverride).where(and(eq(courseOverride.userId, userId), eq(courseOverride.level, level)));
  await db.batch([decision, auditEntry(db, member, "course.override", userId, { level, upto, note })]);
  return json({ ok: true, upto });
}
