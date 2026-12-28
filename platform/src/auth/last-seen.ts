import { eq } from "drizzle-orm";
import type { Database } from "../db/client";
import { users } from "../db/schema";
import { timestamp } from "../shared/values";
import type { Student } from "./student";

const HOUR = 3_600_000;
const MAX_REMEMBERED = 5000;
/** When this Worker instance last wrote the time for an account: parallel requests of a page write it once. */
const written = new Map<number, number>();

/** Notes at most once an hour that a student was here; the team sees it in the admin area. */
export function noteVisit(db: Database, ctx: Pick<ExecutionContext, "waitUntil">, student: Student): void {
  const hourAgo = Date.now() - HOUR;
  if (Date.parse(student.lastSeen ?? "") >= hourAgo || (written.get(student.id) ?? 0) > hourAgo) return;
  if (written.size > MAX_REMEMBERED) written.clear();
  written.set(student.id, Date.now());
  const save = db.update(users).set({ lastSeen: timestamp() }).where(eq(users.id, student.id));
  ctx.waitUntil(save.then(undefined, () => undefined));
}
