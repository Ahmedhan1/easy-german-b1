import type { BatchItem, BatchResponse } from "drizzle-orm/batch";
import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { languageOf, type StudentApi, studentOf } from "../api/context";
import { refuse } from "../api/refuse";
import { packedRead } from "../db/pack";
import type { enrollments } from "../db/schema";
import { json } from "../shared/http";
import { ACCESS_SETTING, hasEnded } from "../shared/subscription";
import type { Texts } from "../shared/texts";
import { accessOf, accessQueries, settingReader } from "./student-access";

type Query = BatchItem<"sqlite">;

/** The signed-in student and the rows of `queries`, for what every account may do. */
export async function accountVisit<const Queries extends readonly Query[]>(
  c: Context<StudentApi>,
  ...queries: Queries
) {
  const { db, session } = c.var;
  const [accounts, ...rows] = await packedRead(db, [session.query, ...queries]);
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
  const [accounts, settingRows, [subscription], [trial], ...rows] = await packedRead(db, [...first, ...queries]);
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

const STARTS_LATER: Texts = {
  ar: "اشتراكك يبدأ يوم {d}. تستطيع التسليم والحجز من هذا اليوم.",
  en: "Your subscription starts on {d}. You can hand in and book from that day.",
  de: "Dein Abo beginnt am {d}. Ab diesem Tag kannst du abgeben und buchen.",
};

const forbid = (answer: object): never => {
  throw new HTTPException(403, { res: json(answer, 403) });
};

/** The running subscription; ends the request when there is none. */
export function requireSubscription(visit: Visit, { evenEnded = false } = {}): typeof enrollments.$inferSelect {
  const refusal = subscriptionRefusal(visit);
  if (evenEnded && refusal?.expired && visit.subscription) return visit.subscription;
  return refusal || !visit.subscription ? forbid(refusal ?? {}) : visit.subscription;
}

/** The same where something can be handed in or booked: before its first day a subscription shows everything and takes nothing. */
export function subscriptionInUse(c: Context<StudentApi>, visit: Visit, more = {}): typeof enrollments.$inferSelect {
  const { student, subscription } = visit;
  const isSending = c.req.method === "POST";
  const isWaiting = isSending && student.status === "active" && student.role !== "preview";
  if (subscription && isWaiting && Date.parse(subscription.start) > Date.now()) {
    const error = STARTS_LATER[languageOf(c, student.lang)].replace("{d}", subscription.start.slice(0, 10));
    return forbid({ ok: false, starts: subscription.start, error });
  }
  return requireSubscription(visit, more);
}
