import { and, asc, eq, isNotNull, or, sql } from "drizzle-orm";
import { constantTimeEqual, hmac } from "../auth/crypto";
import type { Database } from "../db/client";
import { leads, users } from "../db/schema";
import { parseJson } from "../shared/values";

/** The free days of an account: they began with the placement test, under the account or under its phone number. */
export const trialQuery = (db: Database, userId: number) =>
  db
    .select({ lead: leads.id, until: leads.trialUntil })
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

/** The cookie with which a visitor keeps the free days, on every page of this browser. */
export async function trialCookie(secret: string, until: number, lead: number): Promise<string> {
  const value = `${until}.${lead}.${await hmac(secret, `trial:${until}:${lead}`)}`;
  const seconds = Math.max(0, Math.round((until - Date.now()) / 1000));
  return `ddt=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${seconds}`;
}

/** The settings row with the length of the free trial. */
export const TRIAL_SETTING = "trial";
const HOUR_MS = 3_600_000;
const DEFAULT_HOURS = 24;
export const trialLength = (setting: string | undefined) =>
  (Number(parseJson<{ hours?: unknown }>(setting)?.hours) || DEFAULT_HOURS) * HOUR_MS;

/** The end of the free days of a visitor without an account, from the signed cookie of the placement test. */
export async function trialOfVisitor(secret: string, cookies: Map<string, string>): Promise<number | null> {
  const [until, lead, signature] = (cookies.get("ddt") ?? "").split(".");
  if (!until || !signature) return null;
  const isGenuine = constantTimeEqual(await hmac(secret, `trial:${until}:${lead}`), signature);
  return isGenuine ? Number(until) : null;
}
