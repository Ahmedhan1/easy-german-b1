import { and, asc, eq, isNotNull, or, sql } from "drizzle-orm";
import { constantTimeEqual, hmac } from "../auth/crypto";
import type { Database } from "../db/client";
import { leads, users } from "../db/schema";

/** The free days of an account: they began with the placement test, under the account or under its phone number. */
export const trialQuery = (db: Database, userId: number) =>
  db
    .select({ until: leads.trialUntil })
    .from(leads)
    .where(
      and(
        or(
          eq(leads.userId, userId),
          eq(
            leads.phone,
            sql`(SELECT COALESCE(NULLIF(${users.phone}, ''), '-') FROM ${users} WHERE ${users.id} = ${userId})`,
          ),
        ),
        isNotNull(leads.trialUntil),
      ),
    )
    .orderBy(asc(leads.id))
    .limit(1);

/** The end of the free days of a visitor without an account, from the signed cookie of the placement test. */
export async function trialOfVisitor(secret: string, cookies: Map<string, string>): Promise<number | null> {
  const [until, lead, signature] = (cookies.get("ddt") ?? "").split(".");
  if (!until || !signature) return null;
  const isGenuine = constantTimeEqual(await hmac(secret, `trial:${until}:${lead}`), signature);
  return isGenuine ? Number(until) : null;
}
