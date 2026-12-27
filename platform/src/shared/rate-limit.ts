import { lt, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { hits } from "../db/schema";

const CLEAN_UP_SHARE = 0.02;

/** Counts one use of `name` and tells whether more than `max` were made in the current window. */
export async function isLimited(db: Database, name: string, max: number, windowSeconds: number): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const [row] = await db
    .insert(hits)
    .values({ k: `${name}:${Math.floor(now / windowSeconds)}`, n: 1, exp: now + windowSeconds })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + 1` } })
    .returning({ uses: hits.n });
  if (Math.random() < CLEAN_UP_SHARE) await db.delete(hits).where(lt(hits.exp, now));
  return (row?.uses ?? 0) > max;
}
