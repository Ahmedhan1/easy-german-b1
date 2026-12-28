import { and, eq, inArray, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { assignments, type enrollments, studentWork, submissions } from "../db/schema";
import { isLevel, LEVELS, type Level } from "../shared/levels";
import { ACCESS_SETTING, graceUntil } from "../shared/subscription";
import { parseJson } from "../shared/values";
import type { Section } from "./sections";
import type { StudentAccess } from "./student-access";

/** The sections for work open with the level they are made for. */
const OPENS_FROM: Partial<Record<Section, Level>> = { beruf: "A2", interview: "B1", hire: "B1" };
const LATE_SECTIONS = Object.keys(OPENS_FROM);

/** The late sections a student has already worked in: those stay open whatever the level is. */
export const lateWorkQuery = (db: Database, userId: number) =>
  db
    .selectDistinct({ k: studentWork.k })
    .from(studentWork)
    .where(and(eq(studentWork.userId, userId), inArray(studentWork.k, LATE_SECTIONS)))
    .union(
      db
        .selectDistinct({ k: sql<string>`'hire'` })
        .from(submissions)
        .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
        .where(and(eq(submissions.userId, userId), eq(assignments.level, "HIRE"))),
    );

type Subscription = typeof enrollments.$inferSelect;
interface Account {
  access: StudentAccess;
  subscription: Subscription | undefined;
  setting: (key: string) => string | undefined;
  isActive: boolean;
}

function openSections(sections: readonly Section[], subscription: Subscription, worked: readonly { k: string }[]) {
  const level = (subscription.currentLevel ?? "").slice(0, 2).toUpperCase();
  // the package "hire" is that course itself
  if (!isLevel(level) || /^hire/i.test(subscription.package ?? "")) return { sec: sections };
  const later = sections.flatMap((section) => {
    const from = OPENS_FROM[section];
    const isLater = from && LEVELS.indexOf(from) > LEVELS.indexOf(level) && !worked.some(({ k }) => k === section);
    return isLater ? [[section, from] as const] : [];
  });
  if (!later.length) return { sec: sections };
  const secAt = Object.fromEntries(later);
  return { sec: sections.filter((section) => !(section in secAt)), secAt };
}

/** What an account may open, the way the app and the books get it. */
export function entitlementsOf({ access, subscription, setting, isActive }: Account, worked: readonly { k: string }[]) {
  const { all, paid, levels, sections, trialUntil } = access;
  if (all) return { all, paid, trial: false, levels, sec: sections };
  const rules = setting(ACCESS_SETTING);
  if (paid && subscription) {
    const grace = graceUntil(subscription.end, rules);
    return {
      all,
      paid,
      trial: false,
      levels,
      until: subscription.end || null,
      pkg: subscription.package || null,
      ...openSections(sections, subscription, worked),
      ...(grace !== null && { grace: new Date(grace).toISOString() }),
    };
  }
  const nothing = { all, paid, levels: [], sec: [] as readonly Section[] };
  if (isActive && subscription) {
    // nothing is deleted: renewing opens the same account again
    const was = parseJson<unknown[]>(subscription.levels)?.filter(isLevel) ?? [];
    return { ...nothing, trial: false, expired: subscription.end, was };
  }
  if (trialUntil && trialUntil > Date.now()) return { ...nothing, trial: true, until: trialUntil, sec: sections };
  return { ...nothing, trial: false, used: Boolean(trialUntil) };
}
