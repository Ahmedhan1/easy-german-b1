import { desc } from "drizzle-orm";
import type { Context } from "hono";
import type { Database } from "../db/client";
import { audit } from "../db/schema";
import { json } from "../shared/http";
import { timestamp } from "../shared/values";
import type { AdminApi, Member } from "./staff";

const LONGEST = 4000;

/** How the records name a member of the team. */
export const nameOf = ({ role, userId }: Member) => `${role}:${userId}`;

/** An entry in the log of what the team did. */
export const auditEntry = (
  db: Database,
  member: Member,
  action: string,
  target: string | number,
  detail: object = {},
) =>
  db.insert(audit).values({
    created: timestamp(),
    actor: member.role === "admin" ? "admin" : nameOf(member),
    action,
    target: String(target),
    detail: JSON.stringify(detail).slice(0, LONGEST),
  });

const SHOWN = 300;
export async function auditLog(c: Context<AdminApi>) {
  return json({ ok: true, rows: await c.var.db.select().from(audit).orderBy(desc(audit.id)).limit(SHOWN) });
}
