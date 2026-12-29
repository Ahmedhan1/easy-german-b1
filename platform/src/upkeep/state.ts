import { lt, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { serviceState } from "../db/schema";
import { ago, timestamp } from "../shared/values";

/** What the platform remembers about its own work. */
export const saveState = (db: Database, k: string, v: string) => {
  const row = { v, at: timestamp() };
  return db
    .insert(serviceState)
    .values({ k, ...row })
    .onConflictDoUpdate({ target: serviceState.k, set: row });
};

/**
 * Work that runs once in a while: whoever moves the time forward gets a row back and does it, so two timers never do it
 * together.
 */
export const turnQuery = (db: Database, k: string, every: number, first = "") =>
  db
    .insert(serviceState)
    .values({ k, v: first, at: timestamp() })
    .onConflictDoUpdate({
      target: serviceState.k,
      set: { at: sql`excluded.at` },
      setWhere: lt(serviceState.at, ago(every)),
    })
    .returning({ k: serviceState.k });
