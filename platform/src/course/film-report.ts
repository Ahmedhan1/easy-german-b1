import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import { refuse } from "../api/refuse";
import { reports } from "../db/schema";
import { integer, text } from "../shared/fields";
import { json } from "../shared/http";
import { isLimited } from "../shared/rate-limit";
import { timestamp } from "../shared/values";

const DAY_SECONDS = 86_400;
const MAX_BODY = 4000;
const MOST_REPORTS = 20;
const reportSchema = z.object({ film: text(11), second: integer(), note: text(300) });

/**
 * A student says that the question of a film does not fit what is said in it. Nobody could compare every question with
 * its film, so those who hear the film do; the administrator finds them beside the reported words of the daily reading.
 */
export async function reportFilm(c: Context<StudentApi>) {
  const { db } = c.var;
  const { student } = await accountVisit(c);
  const { film, second, note } = await bodyOf(c, MAX_BODY, reportSchema);
  if (!/^[\w-]{11}$/.test(film)) return refuse("film", 400);
  if (await isLimited(db, `filmrep:${student.id}`, MOST_REPORTS, DAY_SECONDS)) return refuse("many", 429);
  const ref = `${film}:${second}`;
  await db.insert(reports).values({ userId: student.id, kind: "film", ref, note, created: timestamp() });
  return json({ ok: true });
}
