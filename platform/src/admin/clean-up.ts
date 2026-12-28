import { eq } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { serviceState, settings } from "../db/schema";
import { anything } from "../shared/fields";
import { json } from "../shared/http";
import { parseJson } from "../shared/values";
import { cleanUp, daysToKeep, RETENTION_SETTING, savedDays } from "../upkeep/clean-up";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";

/** The daily clean-up: after how many days, and what the last one removed. */
export async function cleaningState({ var: { db } }: Context<AdminApi>) {
  const [[setting], [last]] = await db.batch([
    db.select().from(settings).where(eq(settings.key, RETENTION_SETTING)),
    db.select().from(serviceState).where(eq(serviceState.k, "clean")),
  ]);
  const days = savedDays(setting?.value);
  return json({ ok: true, days, at: last?.at ?? null, last: last ? (parseJson(last.v) ?? {}) : null });
}

const schema = z.object({ days: anything, run: anything });
export async function changeCleaning(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 1000, schema);
  if (body.days !== undefined) {
    const days = daysToKeep(body.days);
    const value = JSON.stringify({ days });
    await db.batch([
      db
        .insert(settings)
        .values({ key: RETENTION_SETTING, value })
        .onConflictDoUpdate({ target: settings.key, set: { value } }),
      auditEntry(db, member, "retention", "settings", { days }),
    ]);
  }
  if (body.run) await cleanUp(db, c.env.UPLOADS, { atOnce: true });
  return cleaningState(c);
}
