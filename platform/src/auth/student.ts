import { eq } from "drizzle-orm";
import type { Database } from "../db/client";
import { users } from "../db/schema";
import { REALMS, readLegacyValue } from "./legacy-cookies";

export type Student = typeof users.$inferSelect;

export type StudentSession = NonNullable<Awaited<ReturnType<typeof studentSession>>>;

/**
 * The signed-in student of a request that came through AuthGateway.incoming(). Prepared as a query, so that it can run in
 * one batch with whatever the caller reads besides it.
 */
export async function studentSession(db: Database, secret: string, cookies: Map<string, string>) {
  const value = cookies.get(REALMS.student.cookie);
  const session = value ? await readLegacyValue(secret, "student", value) : null;
  if (!session) return null;
  const issuedAt = session.issuedAt.getTime();
  const userId = Number(session.identity);
  return {
    userId,
    query: db.select().from(users).where(eq(users.id, userId)),
    /** The account, unless it is closed, belongs to the team or was signed out everywhere after this session began. */
    check(rows: readonly Student[]): Student | null {
      const user = rows[0];
      if (!user || ["blocked", "archived"].includes(user.status ?? "")) return null;
      if (["trainer", "admin"].includes(user.role ?? "")) return null;
      if (user.pwChanged && issuedAt < Date.parse(user.pwChanged)) return null;
      if (user.signedOut && issuedAt <= Date.parse(user.signedOut)) return null;
      return user;
    },
  };
}

/** The account of this browser, for what visitors may do too. */
export async function signedInStudent(db: Database, secret: string, cookies: Map<string, string>) {
  const session = await studentSession(db, secret, cookies);
  return session?.check(await session.query) ?? null;
}
