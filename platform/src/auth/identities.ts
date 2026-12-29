import { and, eq, inArray, ne, or, sql } from "drizzle-orm";
import { authAccount, authUser } from "../db/auth-schema";
import type { Database } from "../db/client";
import { familyAccounts, users } from "../db/schema";
import { ADMIN_ID } from "./legacy-cookies";
import { hashPassword, needsUpgrade, verifyPassword } from "./password";
import { normaliseEmail, phoneForms } from "./phone";

/** What parents may choose for a child: with a letter, so that it is no phone number, and without an @. */
export const isChildName = (login: string) => /^(?=.*[a-z])[a-z0-9._-]{4,24}$/.test(login.trim().toLowerCase());
const placeholderEmail = (id: string) => `${id === ADMIN_ID ? id : `user-${id}`}@accounts.invalid`;

/** Creates or refreshes the Better Auth identity of an account. Returns false when the account no longer exists. */
export async function syncIdentity(db: Database, id: string): Promise<boolean> {
  const user = id === ADMIN_ID ? null : await db.query.users.findFirst({ where: eq(users.id, Number(id)) });
  if (user === undefined) return false;
  const now = new Date();
  const identity = {
    name: user?.name ?? "Admin",
    email: normaliseEmail(user?.email ?? "") || placeholderEmail(id),
    emailVerified: !!user?.emailVerified,
    role: user?.role ?? "admin",
    updatedAt: now,
  };
  await db.batch([
    // an address that moved from one account to another must not block its new owner
    db
      .update(authUser)
      .set({ email: sql`'user-' || ${authUser.id} || '@accounts.invalid'` })
      .where(and(eq(authUser.email, identity.email), ne(authUser.id, id))),
    db
      .insert(authUser)
      .values({ id, createdAt: user ? new Date(user.created) : now, ...identity })
      .onConflictDoUpdate({ target: authUser.id, set: identity }),
    ...(user?.googleSub
      ? [
          db
            .insert(authAccount)
            .values({
              id: `google-${id}`,
              accountId: user.googleSub,
              providerId: "google",
              userId: id,
              createdAt: now,
              updatedAt: now,
            })
            .onConflictDoNothing(),
        ]
      : []),
  ]);
  return true;
}

/**
 * The accounts a login text can mean: a phone number in any spelling, an email address, or a child's user name (which
 * is neither of the two), each with its password and its place in a family.
 */
export function candidatesQuery(db: Database, login: string) {
  const email = normaliseEmail(login);
  const phones = phoneForms(login);
  const children = db
    .select({ id: familyAccounts.userId })
    .from(familyAccounts)
    .where(and(eq(familyAccounts.login, email), eq(familyAccounts.kind, "child")));
  const isMeant = isChildName(login)
    ? inArray(users.id, children)
    : or(eq(users.email, email), phones.length ? inArray(users.phone, phones) : undefined);
  return (
    db
      .select({
        user: users,
        credential: authAccount.password,
        madeFrom: authAccount.sourcePassword,
        family: familyAccounts.kind,
      })
      .from(users)
      .leftJoin(
        authAccount,
        and(eq(authAccount.providerId, "credential"), eq(authAccount.accountId, sql`CAST(${users.id} AS TEXT)`)),
      )
      .leftJoin(familyAccounts, eq(familyAccounts.userId, users.id))
      // the plus keeps the database from reading every student instead of looking the address up
      .where(and(sql`+${users.role} = 'student'`, isMeant))
      .orderBy(sql`${users.email} = ${email} DESC`, sql`${users.phone} = ${phones[0] ?? ""} DESC`, users.id)
      .limit(3)
  );
}
export type Candidate = Awaited<ReturnType<typeof candidatesQuery>>[number];

/**
 * Checks a password against the Better Auth credential. `users.pass` stays the reference while the existing Worker can
 * still change passwords: when it differs from the value the credential was made from, the credential is made again.
 */
export async function isPasswordOf(
  db: Database,
  { user, credential, madeFrom }: Candidate,
  password: string,
  iterations: number,
): Promise<boolean> {
  if (!user.pass) return false;
  const current = credential && madeFrom === user.pass ? credential : user.pass;
  if (!(await verifyPassword(password, current))) return false;
  if (needsUpgrade(current, iterations)) {
    const id = String(user.id);
    const now = new Date();
    const stronger = {
      password: await hashPassword(password, iterations),
      sourcePassword: user.pass,
      updatedAt: now,
    };
    await syncIdentity(db, id);
    await db
      .insert(authAccount)
      .values({
        ...{ id: `credential-${id}`, accountId: id, providerId: "credential", userId: id, createdAt: now },
        ...stronger,
      })
      .onConflictDoUpdate({ target: [authAccount.providerId, authAccount.accountId], set: stronger });
  }
  return true;
}
