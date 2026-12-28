import { and, eq, exists, gt, isNull, lt, notExists, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import type { StudentApi } from "../api/context";
import { existingWorker } from "../api/existing-worker";
import type { Database } from "../db/client";
import { enrollments, mailLog, parentMail, users } from "../db/schema";
import { ago } from "../shared/values";

const CHECK_EVERY_MS = 600_000;
const HOUR_MS = 3_600_000;
/** A week less one hour, so that the mail does not move to a later hour every week. */
const WEEK_MS = 7 * 24 * HOUR_MS - HOUR_MS;
const TRY_AGAIN_MS = 6 * HOUR_MS;
let lastCheck = 0;

/** Whether a weekly report to parents is due: the same rule as in the existing Worker, which writes and sends it. */
export const dueParentMail = (db: Database) =>
  db
    .select({ userId: parentMail.userId })
    .from(parentMail)
    .innerJoin(users, eq(users.id, parentMail.userId))
    .where(
      and(
        eq(parentMail.ok, 1),
        eq(users.status, "active"),
        or(isNull(parentMail.sent), lt(parentMail.sent, ago(WEEK_MS))),
        exists(
          db
            .select({ one: sql`1` })
            .from(enrollments)
            .where(
              and(
                eq(enrollments.userId, users.id),
                eq(enrollments.status, "active"),
                gt(enrollments.end, new Date().toISOString()),
              ),
            ),
        ),
        notExists(
          db
            .select({ one: sql`1` })
            .from(mailLog)
            .where(
              and(
                gt(mailLog.created, ago(TRY_AGAIN_MS)),
                eq(mailLog.kind, "parent"),
                eq(mailLog.status, "failed"),
                eq(mailLog.toAddr, parentMail.mail),
              ),
            ),
        ),
      ),
    )
    .limit(1);

async function sendDue(c: Context<StudentApi>) {
  const [due] = await dueParentMail(c.var.db);
  if (!due) return;
  const request = new Request(new URL("/api/me/learn", c.req.url).href, { headers: c.req.raw.headers });
  await existingWorker(request, c.env, c.executionCtx);
}

/** Reports to parents go out when somebody opens the app: looked for after the answer, every ten minutes at most. */
export function sendParentMail(c: Context<StudentApi>) {
  if (Date.now() - lastCheck <= CHECK_EVERY_MS) return;
  lastCheck = Date.now();
  // a failed look is repeated in ten minutes and never changes the answer
  c.executionCtx.waitUntil(sendDue(c).catch(() => undefined));
}
