import type { BatchItem, BatchResponse } from "drizzle-orm/batch";
import type { Context } from "hono";
import { type StudentApi, studentOf } from "../api/context";
import { refuse } from "../api/refuse";
import { ACCESS_SETTING, hasEnded } from "../shared/subscription";
import { accessOf, accessQueries, settingReader } from "./student-access";

type Query = BatchItem<"sqlite">;

/** The signed-in student and the rows of `queries`, for what every account may do. */
export async function accountVisit<const Queries extends readonly Query[]>(
  c: Context<StudentApi>,
  ...queries: Queries
) {
  const { db, session } = c.var;
  const [accounts, ...rows] = await db.batch([session.query, ...queries]);
  const student = studentOf(c, accounts) ?? refuse("login", 401);
  // TypeScript loses the types of the queries behind the first one
  return { student, rows: rows as unknown as BatchResponse<Queries> };
}

/**
 * The signed-in student, what they may open, and the rows of `queries`: all from one batch, because every separate query
 * costs its own way to the database.
 */
export async function studentVisit<const Queries extends readonly Query[]>(
  c: Context<StudentApi>,
  { settings = [], queries }: { settings?: readonly string[]; queries: Queries },
) {
  const { db, session, cookies } = c.var;
  const first = accessQueries(db, session, settings);
  const [accounts, settingRows, [subscription], [trial], ...rows] = await db.batch([...first, ...queries]);
  const student = studentOf(c, accounts) ?? refuse("login", 401);
  const setting = settingReader(settingRows);
  const access = await accessOf(student, { setting, subscription, trial }, { secret: c.env.SECRET, cookies });
  // TypeScript loses the types of the queries behind the first four
  return { student, access, setting, subscription, trial, rows: rows as unknown as BatchResponse<Queries> };
}

type Visit = Pick<Awaited<ReturnType<typeof studentVisit>>, "student" | "subscription" | "setting">;

/** Why the paid parts (homework, exams, sessions) are closed for this account; null when they are open. */
export function subscriptionRefusal({ student, subscription, setting }: Visit) {
  if (!subscription || student.status !== "active") return { ok: false, error: "inactive" };
  const isOver = student.role !== "preview" && hasEnded(subscription.end, setting(ACCESS_SETTING));
  return isOver ? { ok: false, error: "inactive", expired: subscription.end } : null;
}
