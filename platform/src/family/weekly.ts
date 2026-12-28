import { and, asc, eq, exists, gt, isNull, lt, notExists, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import type { StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { enrollments, mailLog, parentMail, users } from "../db/schema";
import { canSendMail, sendMail, sentTodayQuery } from "../mail/send";
import { isLanguage } from "../shared/http";
import { ago, timestamp } from "../shared/values";
import { packageNamesQuery } from "../shop/packages";
import { reportOf, reportQueries } from "./report";
import { reportAddress, weeklyMail } from "./report-mail";

const CHECK_EVERY_MS = 600_000;
const HOUR_MS = 3_600_000;
/** A week less one hour, so that the mail does not move to a later hour every week. */
const WEEK_MS = 7 * 24 * HOUR_MS - HOUR_MS;
const TRY_AGAIN_MS = 6 * HOUR_MS;
const REPORTS_AT_ONCE = 3;
/** Mails about passwords go first: beyond this many mails a day the reports wait. */
const MAILS_PER_DAY = 60;
let lastCheck = 0;

const isDue = () => or(isNull(parentMail.sent), lt(parentMail.sent, ago(WEEK_MS)));

/** The parents whose weekly report is due, those who waited longest first. */
export const dueParentMail = (db: Database) =>
  db
    .select({ userId: parentMail.userId, mail: parentMail.mail, lang: parentMail.lang, sent: parentMail.sent })
    .from(parentMail)
    .innerJoin(users, eq(users.id, parentMail.userId))
    .where(
      and(
        eq(parentMail.ok, 1),
        eq(users.status, "active"),
        isDue(),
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
    .orderBy(asc(parentMail.sent))
    .limit(REPORTS_AT_ONCE);
type Due = Awaited<ReturnType<typeof dueParentMail>>[number];

async function sendReport(db: Database, env: StudentApi["Bindings"], { userId, mail, lang, sent }: Due) {
  const stamp = (time: string | null) => db.update(parentMail).set({ sent: time });
  const isParent = eq(parentMail.userId, userId);
  // the stamp first: two visits at the same moment never send the report twice
  const [stamped] = await stamp(timestamp()).where(and(isParent, isDue())).returning({ userId: parentMail.userId });
  if (!stamped) return;
  const [names, ...rows] = await db.batch([packageNamesQuery(db), ...reportQueries(db, userId)]);
  const report = reportOf(rows, names);
  if (!report) return;
  const letter = weeklyMail(isLanguage(lang) ? lang : "ar", report, await reportAddress(env, userId, mail));
  // a report that was not delivered is due again, after a while
  if (!(await sendMail(db, env, mail, "parent", letter))) await stamp(sent).where(isParent);
}

async function sendDue({ var: { db }, env }: Context<StudentApi>) {
  if (!canSendMail(env)) return;
  const due = await dueParentMail(db);
  if (!due.length) return;
  const [today] = await sentTodayQuery(db);
  if ((today?.n ?? 0) > MAILS_PER_DAY) return;
  for (const one of due) await sendReport(db, env, one);
}

/** Reports to parents go out when somebody opens the app: looked for after the answer, every ten minutes at most. */
export function sendParentMail(c: Context<StudentApi>) {
  if (Date.now() - lastCheck <= CHECK_EVERY_MS) return;
  lastCheck = Date.now();
  // a failed look is repeated in ten minutes and never changes the answer
  c.executionCtx.waitUntil(sendDue(c).catch(() => undefined));
}
