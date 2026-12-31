import { eq, inArray } from "drizzle-orm";
import type { Context } from "hono";
import type { Api, Env } from "../api/context";
import { constantTimeEqual } from "../auth/crypto";
import { createDatabase } from "../db/client";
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

/**
 * One row in the database says who does this work. As `tick_key` it is read by the timer of the books site, which asks
 * dabeideutsch.com. A Worker cannot ask an address of its own domain that lies on a route, it would reach the site behind
 * it; so when this platform goes live there, the row gets the name `platform_tick_key`: the books site is silent then,
 * the site behind the route does not know the name, and the platform has a timer of its own.
 */
const PLATFORM_KEY = "platform_tick_key";
const ADDRESS = "/api/cron/tick";

/** What the timer of this Worker sends; null while the work is done from the books site. */
export async function ownTick(env: Env): Promise<Request | null> {
  const [key] = await createDatabase(env.DB)
    .select({ v: serviceState.v })
    .from(serviceState)
    .where(eq(serviceState.k, PLATFORM_KEY));
  return key?.v ? new Request(env.PUBLIC_ORIGIN + ADDRESS, { method: "POST", headers: { "X-Tick": key.v } }) : null;
}

export async function cronTick(c: Context<Api>) {
  const {
    env,
    var: { db },
  } = c;
  const [key] = await db
    .select({ v: serviceState.v })
    .from(serviceState)
    .where(inArray(serviceState.k, ["tick_key", PLATFORM_KEY]));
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
