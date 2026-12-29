import { eq } from "drizzle-orm";
import type { Database } from "../db/client";
import { users } from "../db/schema";
import type { Sessions } from "./sessions";

export type Student = typeof users.$inferSelect;

export type StudentSession = NonNullable<ReturnType<typeof studentSession>>;

const accountQuery = (db: Database, userId: number) => db.select().from(users).where(eq(users.id, userId));

/** The student a member of the team looks at, whatever the state of the account. */
const viewedStudent = (db: Database, userId: number) => ({
  userId,
  query: accountQuery(db, userId),
  check: ([user]: readonly Student[]): Student | null => (user?.role === "student" ? user : null),
});

/**
 * The signed-in student of a request. Prepared as a query, so that it can run in one batch with whatever the caller
 * reads besides it.
 */
export function studentSession(db: Database, { viewed, student: session }: Sessions) {
  if (viewed) return viewedStudent(db, viewed);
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
export async function signedInStudent(db: Database, sessions: Sessions) {
  const session = studentSession(db, sessions);
  return session?.check(await session.query) ?? null;
}
