import { lt, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { hits } from "../db/schema";
import { today } from "./values";

const CLEAN_UP_SHARE = 0.02;

/** Counts one use of `name` in the current window. As a query, so that it can run in a batch with other statements. */
export const countUse = (db: Database, name: string, windowSeconds: number) => {
  const now = Math.floor(Date.now() / 1000);
  return db
    .insert(hits)
    .values({ k: `${name}:${Math.floor(now / windowSeconds)}`, n: 1, exp: now + windowSeconds })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + 1` } })
    .returning({ uses: hits.n });
};

const KEEP_TOTAL_SECONDS = 40 * 86_400;
/** Adds to a total of today, for the numbers of the admin area. */
export const addToTotal = (db: Database, name: string, uses = 1) =>
  db
    .insert(hits)
    .values({ k: `m:${name}:${today()}`, n: uses, exp: Math.floor(Date.now() / 1000) + KEEP_TOTAL_SECONDS })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + ${uses}` } });

export const forgetOldUses = (db: Database) => db.delete(hits).where(lt(hits.exp, Math.floor(Date.now() / 1000)));

/** Counts one use of `name` and tells whether more than `max` were made in the current window. */
export async function isLimited(db: Database, name: string, max: number, windowSeconds: number): Promise<boolean> {
  const [row] = await countUse(db, name, windowSeconds);
  if (Math.random() < CLEAN_UP_SHARE) await forgetOldUses(db);
  return (row?.uses ?? 0) > max;
}
