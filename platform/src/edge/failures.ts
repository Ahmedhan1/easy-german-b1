import { sql } from "drizzle-orm";
import { createDatabase } from "../db/client";
import { serviceState } from "../db/schema";
import { BadInput, json } from "../shared/http";

/** The answer to an unexpected error, which is kept for the admin overview (one per address). */
export function answerFailure(error: unknown, path: string, d1: D1Database, ctx: ExecutionContext): Response {
  const status = error instanceof BadInput ? error.status : 503;
  const why = String(error instanceof Error ? (error.cause ?? error.message) : error).slice(0, 200);
  const ref = crypto.randomUUID().slice(0, 6);
  console.error("failure", path, ref, why);
  if (status === 503) {
    const kept = {
      k: `err:${path.slice(0, 60)}`,
      v: JSON.stringify({ why, st: status, ref }),
      at: new Date().toISOString(),
    };
    ctx.waitUntil(
      createDatabase(d1)
        .insert(serviceState)
        .values(kept)
        .onConflictDoUpdate({ target: serviceState.k, set: { v: sql`excluded.v`, at: sql`excluded.at` } })
        .then(undefined, () => undefined),
    );
  }
  return json(
    { ok: false, error: "حدث خطأ مؤقت. حاول مرة أخرى بعد لحظات. · Please try again in a moment.", ref },
    status,
  );
}
