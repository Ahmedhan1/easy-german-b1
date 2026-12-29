import { eq } from "drizzle-orm";
import type { Context } from "hono";
import type { Api } from "../api/context";
import { constantTimeEqual } from "../auth/crypto";
import { serviceState } from "../db/schema";
import { publishTopic } from "../magazine/publish";
import { fillBank } from "../magazine/write";
import { workshopOf } from "../reading/workshop";
import { fillTimes } from "../sessions/calendar";
import { json } from "../shared/http";
import { cleanUp } from "./clean-up";
import { announceSitemap, announceTopic } from "./index-now";
import { remindOfLessons } from "./live-reminder";
import { saveState, turnQuery } from "./state";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const WRITING_EVERY = 5 * MINUTE;
const TIMES_EVERY = 6 * HOUR;
const LONGEST_REPORT = 2000;

/** What went wrong, as the report of the run shows it: one part that fails does not stop the others. */
const problem = (error: unknown) => (error instanceof Error ? error.message : String(error)).slice(0, 200);

/** The timer of the books site calls this. The key lies only in the database, which both read. */
export async function cronTick(c: Context<Api>) {
  const {
    env,
    var: { db },
  } = c;
  const [key] = await db.select({ v: serviceState.v }).from(serviceState).where(eq(serviceState.k, "tick_key"));
  if (!key?.v || !constantTimeEqual(c.req.header("X-Tick") ?? "", key.v)) return json({ ok: false }, 403);

  const workshop = await workshopOf(c);
  const report: Record<string, unknown> = { mag: null, step: null };
  if (workshop.rules.mag) {
    // today's topic first, then one step of writing
    const topic = await publishTopic(db, env.ASSETS).catch((error: unknown) => ({ error: problem(error) }));
    report.mag = topic;
    if ("published" in topic) await announceTopic(env, topic.key);
  }
  const [announcing, times, writing] = await db.batch([
    turnQuery(db, "indexnow_try", HOUR),
    turnQuery(db, "times_fill", TIMES_EVERY),
    ...(workshop.rules.mag ? [turnQuery(db, "mag_step", WRITING_EVERY)] : []),
  ]);
  if (writing?.length) {
    report.step = await fillBank(workshop).catch((error: unknown) => ({ error: problem(error) }));
  }
  if (announcing.length) {
    report.inow = await announceSitemap(db, env).catch((error: unknown) => ({ error: problem(error) }));
  }
  report.clean = await cleanUp(db, env.UPLOADS).catch(problem);
  if (times.length) report.times = await fillTimes(db).catch(problem);
  report.remind = await remindOfLessons(db).catch(problem);
  await saveState(db, "tick", JSON.stringify(report).slice(0, LONGEST_REPORT));
  return json({ ok: true, ...report });
}
