import { eq } from "drizzle-orm";
import type { Database } from "../db/client";
import { settings, users } from "../db/schema";
import { parseJson } from "../shared/values";
import { ADMIN_ID, REALMS, readLegacyValue } from "./legacy-cookies";

/** The settings row with the changed admin password and the time of the change. */
export const ADMIN_PASSWORD_SETTING = "admin_hash";

interface Staff {
  role: "admin" | "trainer";
  /** 0 for the shared administrator login. */
  userId: number;
}

/**
 * The signed-in member of the team. `check` decides with the row of `userId` in the table users and the settings row
 * ADMIN_PASSWORD_SETTING, which the caller reads together with whatever else it needs.
 */
export async function staffSession(secret: string, cookies: Map<string, string>) {
  const value = cookies.get(REALMS.staff.cookie);
  const session = value ? await readLegacyValue(secret, "staff", value) : null;
  if (!session) return null;
  const issuedAt = session.issuedAt.getTime();
  const userId = session.identity === ADMIN_ID ? 0 : Number(session.identity);
  return {
    userId,
    /** Nobody who signed in before the last change of the password. */
    check(trainer: typeof users.$inferSelect | undefined, adminPassword: string | undefined): Staff | null {
      if (!userId) {
        const changedAt = parseJson<{ at?: number }>(adminPassword)?.at;
        return changedAt && issuedAt < changedAt ? null : { role: "admin", userId };
      }
      if (trainer?.role !== "trainer" || trainer.status !== "active") return null;
      return trainer.pwChanged && issuedAt < Date.parse(trainer.pwChanged) ? null : { role: "trainer", userId };
    },
  };
}

/** Who of the team is signed in to the admin area in this browser. */
export async function signedInTeam(db: Database, secret: string, cookies: Map<string, string>): Promise<Staff | null> {
  const session = await staffSession(secret, cookies);
  if (!session) return null;
  const [[trainer], [password]] = await db.batch([
    db.select().from(users).where(eq(users.id, session.userId)),
    db.select().from(settings).where(eq(settings.key, ADMIN_PASSWORD_SETTING)),
  ]);
  return session.check(trainer, password?.value);
}
export const isSignedInTeam = async (db: Database, secret: string, cookies: Map<string, string>) =>
  (await signedInTeam(db, secret, cookies)) !== null;
