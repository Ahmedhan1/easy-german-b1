import { eq, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { hits } from "../db/schema";
import { today } from "../shared/values";

const DAY_SECONDS = 86_400;
const inDays = (days: number) => Math.floor(Date.now() / 1000) + days * DAY_SECONDS;

/** Counts one use of the assistant today, by whomever. */
export const countAiUse = (db: Database) =>
  db
    .insert(hits)
    .values({ k: `ai:${today()}`, n: 1, exp: inDays(2) })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + 1` } })
    .returning({ uses: hits.n });

/** The tokens Groq counted; the admin area shows them beside the limit of the day. */
export const countTokens = (db: Database, tokens: number) =>
  db
    .insert(hits)
    .values({ k: `m:tok:${today()}`, n: tokens, exp: inDays(40) })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + ${tokens}` } });

/**
 * Workers AI: 10,000 neurons a day are free for the whole account. Every call reserves the most it can cost before it
 * starts, and is left out when the day would go over the limit; what it did not need is given back.
 */
const MOST_NEURONS = 9_500;
const NEURONS = 8_000;
export const neuronsKey = () => `cfn:${today()}`;

/** How many of them may be used, from the settings. */
export const allowedNeurons = (limit: number | undefined) =>
  Math.min(MOST_NEURONS, Math.max(0, Number(limit ?? NEURONS) || 0));

export async function reserveNeurons(db: Database, limit: number | undefined, neurons: number): Promise<boolean> {
  const allowed = allowedNeurons(limit);
  if (!allowed) return false;
  const wanted = Math.ceil(neurons);
  const [row] = await db
    .insert(hits)
    .values({ k: neuronsKey(), n: wanted, exp: inDays(2) })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + ${wanted}` } })
    .returning({ used: hits.n });
  if ((row?.used ?? 0) <= allowed) return true;
  await giveBackNeurons(db, wanted);
  return false;
}

export async function giveBackNeurons(db: Database, neurons: number): Promise<void> {
  if (neurons <= 0) return;
  await db
    .update(hits)
    .set({ n: sql`MAX(0, ${hits.n} - ${neurons})` })
    .where(eq(hits.k, neuronsKey()));
}
