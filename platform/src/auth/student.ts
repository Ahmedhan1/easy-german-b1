import { eq } from "drizzle-orm";
import type { Database } from "../db/client";
import { users } from "../db/schema";
import type { Cookies } from "../shared/cookies";
import { REALMS, readLegacyValue } from "./legacy-cookies";

export type Student = typeof users.$inferSelect;

export type StudentSession = NonNullable<Awaited<ReturnType<typeof studentSession>>>;

const accountQuery = (db: Database, userId: number) => db.select().from(users).where(eq(users.id, userId));

/** The student a member of the team looks at, whatever the state of the account. */
const viewedStudent = (db: Database, userId: number) => ({
  userId,
  query: accountQuery(db, userId),
  check: ([user]: readonly Student[]): Student | null => (user?.role === "student" ? user : null),
});

/**
 * The signed-in student of a request that came through AuthGateway.incoming(). Prepared as a query, so that it can run in
 * one batch with whatever the caller reads besides it.
 */
export async function studentSession(db: Database, secret: string, cookies: Cookies) {
  if (cookies.viewed) return viewedStudent(db, cookies.viewed);
  const value = cookies.get(REALMS.student.cookie);
  const session = value ? await readLegacyValue(secret, "student", value) : null;
  if (!session) return null;
  const issuedAt = session.issuedAt.getTime();
  const userId = Number(session.identity);
  return {
    userId,
    query: accountQuery(db, userId),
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
export async function signedInStudent(db: Database, secret: string, cookies: Cookies) {
  const session = await studentSession(db, secret, cookies);
  return session?.check(await session.query) ?? null;
}
