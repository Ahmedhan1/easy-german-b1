import { sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { runId } from "../account/placement";
import { type Api, bodyOf, visitorOf } from "../api/context";
import { placementRuns, settings } from "../db/schema";
import { anything, integer, text } from "../shared/fields";
import { isLanguage, json } from "../shared/http";
import { addToTotal, isLimited } from "../shared/rate-limit";
import { clamp, timestamp } from "../shared/values";
import { countryOf } from "../shop/country";

const HOUR = 3600;
const DAY = 86_400;
const STAGES_PER_HOUR = 120;
const RUNS_PER_DAY = 300;
const ERRORS_PER_HOUR = 20;
const ERRORS_KEPT = 100;
/** The settings row with the last errors, which the admin area shows. */
export const ERRORS_SETTING = "client_errors";

const activitySchema = z.object({ stage: z.enum(["visit", "start", "finish"]).nullable().catch(null) });
/** Totals only: how many visits a day, how many placement tests begun and finished. Nothing about the visitor. */
export async function countActivity(c: Context<Api>) {
  const { db } = c.var;
  const { stage } = await bodyOf(c, 256, activitySchema);
  if (!stage) return json({ ok: false }, 400);
  if (await isLimited(db, `activity:${visitorOf(c)}`, STAGES_PER_HOUR, HOUR)) return json({ ok: false }, 429);
  await addToTotal(db, `activity_${stage}`);
  return json({ ok: true });
}

const PARTS = ["Grammatik", "Lesen", "Hören", "Schreiben", "Sprechen"];
const runSchema = z.object({
  sid: runId,
  ...{ level: text(10), label: text(20), goal: text(80), lang: anything, minutes: integer() },
  scores: anything.transform((sent) => {
    const scores = (typeof sent === "object" && sent !== null ? sent : {}) as Record<string, unknown>;
    const isScore = (part: string) => scores[part] != null && Number.isFinite(Number(scores[part]));
    return Object.fromEntries(
      PARTS.filter(isScore).map((part) => [part, clamp(Math.round(Number(scores[part])), 0, 100)]),
    );
  }),
});
/** Every finished placement test, also of visitors who leave no name; a later registration finds it by `sid`. */
export async function countPlacementRun(c: Context<Api>) {
  const { db } = c.var;
  const { sid, level, label, goal, lang, minutes, scores } = await bodyOf(c, 3000, runSchema);
  if (!sid || !/^(A1|A2|B1|B2|C1|C2|-)/.test(level || "-")) return json({ ok: false }, 400);
  if (await isLimited(db, `prun:${visitorOf(c)}`, RUNS_PER_DAY, DAY)) return json({ ok: false }, 429);
  const country = countryOf(c.req.raw, c.env);
  const result = {
    ...{ at: timestamp(), level, label, goal, scores: JSON.stringify(scores) },
    minutes: clamp(minutes, 0, 600),
  };
  const browser = {
    lang: isLanguage(String(lang)) ? String(lang) : "ar",
    country: /^[A-Z]{2}$/.test(country) ? country : "",
    mobile: /Mobi|Android|iPhone/i.test(c.req.header("User-Agent") ?? "") ? 1 : 0,
  };
  await db
    .insert(placementRuns)
    .values({ sid, ...result, ...browser })
    .onConflictDoUpdate({ target: placementRuns.sid, set: result });
  return json({ ok: true });
}

const errorSchema = z.object({ path: text(200), msg: text(600), ua: text(200) });
const DONE = () => new Response(null, { status: 204 });
/** An error in the browser of a visitor. The last ones are kept, the newest first. */
export async function reportError(c: Context<Api>) {
  const { db } = c.var;
  if (await isLimited(db, `ce:${visitorOf(c)}`, ERRORS_PER_HOUR, HOUR)) return DONE();
  const { path, msg, ua } = await bodyOf(c, 3000, errorSchema);
  if (!msg) return DONE();
  const browser = ua || (c.req.header("User-Agent") ?? "").slice(0, 200);
  const error = JSON.stringify({ at: timestamp(), path, msg, ua: browser });
  // in one statement: of two errors at the same moment none is lost
  await db
    .insert(settings)
    .values({ key: ERRORS_SETTING, value: `[${error}]` })
    .onConflictDoUpdate({
      target: settings.key,
      set: {
        value: sql`(SELECT json_group_array(json(one)) FROM (
          SELECT ${error} AS one UNION ALL SELECT * FROM (
            SELECT value FROM json_each(CASE WHEN json_valid(${settings.value}) THEN ${settings.value} ELSE '[]' END)
            LIMIT ${sql.raw(String(ERRORS_KEPT - 1))})))`,
      },
    });
  return DONE();
}
