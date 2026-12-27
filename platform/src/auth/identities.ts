import { and, eq, inArray, ne, or, sql } from "drizzle-orm";
import { authAccount, authUser } from "../db/auth-schema";
import type { Database } from "../db/client";
import { familyAccounts, users } from "../db/schema";
import { ADMIN_ID } from "./legacy-cookies";
import { hashPassword, needsUpgrade, verifyPassword } from "./password";
import { normaliseEmail, phoneForms } from "./phone";

type User = typeof users.$inferSelect;

const CHILD_LOGIN = /^(?=.*[a-z])[a-z0-9._-]{4,24}$/;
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

/** The accounts a login text can mean: a phone number in any spelling, an email address, or a child's user name. */
async function candidates(db: Database, login: string): Promise<User[]> {
  const email = normaliseEmail(login);
  const phones = phoneForms(login);
  const found = await db
    .select()
    .from(users)
    .where(
      and(
        eq(users.role, "student"),
        or(eq(users.email, email), phones.length ? inArray(users.phone, phones) : undefined),
      ),
    )
    .orderBy(sql`${users.email} = ${email} DESC`, sql`${users.phone} = ${phones[0] ?? ""} DESC`, users.id)
    .limit(3);
  const childLogin = login.trim().toLowerCase();
  if (!CHILD_LOGIN.test(childLogin)) return found;
  const children = await db
    .select({ user: users })
    .from(familyAccounts)
    .innerJoin(users, eq(users.id, familyAccounts.userId))
    .where(and(eq(familyAccounts.login, childLogin), eq(familyAccounts.kind, "child"), eq(users.role, "student")));
  return [...found, ...children.map((row) => row.user)];
}

/**
 * Checks a password against the Better Auth credential. `users.pass` stays the reference while the existing Worker can
 * still change passwords: when it differs from the value the credential was made from, the credential is made again.
 */
async function passwordMatches(db: Database, user: User, password: string, iterations: number): Promise<boolean> {
  if (!user.pass) return false;
  const id = String(user.id);
  const account = await db.query.authAccount.findFirst({
    where: and(eq(authAccount.providerId, "credential"), eq(authAccount.accountId, id)),
  });
  const current = account?.password && account.sourcePassword === user.pass ? account.password : user.pass;
  if (!(await verifyPassword(password, current))) return false;
  if (needsUpgrade(current, iterations)) {
    const now = new Date();
    const credential = {
      password: await hashPassword(password, iterations),
      sourcePassword: user.pass,
      updatedAt: now,
    };
    await syncIdentity(db, id);
    await db
      .insert(authAccount)
      .values({
        id: `credential-${id}`,
        accountId: id,
        providerId: "credential",
        userId: id,
        createdAt: now,
        ...credential,
      })
      .onConflictDoUpdate({ target: [authAccount.providerId, authAccount.accountId], set: credential });
  }
  return true;
}

export async function authenticate(
  db: Database,
  login: string,
  password: string,
  iterations: number,
): Promise<User | null> {
  for (const user of await candidates(db, login)) {
    if (await passwordMatches(db, user, password, iterations)) return user;
  }
  return null;
}
