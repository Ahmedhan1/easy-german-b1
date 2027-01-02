import { and, eq, inArray, lt, ne, or, sql } from "drizzle-orm";
import { authAccount, authSession, authUser } from "../db/auth-schema";
import type { Database } from "../db/client";
import { familyAccounts, users } from "../db/schema";
import { ADMIN_ID } from "./legacy-cookies";
import { hashPassword, needsUpgrade, spellingsOf, verifyPassword } from "./password";
import { normaliseEmail, signInPhones } from "./phone";

/** What parents may choose for a child: with a letter, so that it is no phone number, and without an @. */
export const isChildName = (login: string) => /^(?=.*[a-z])[a-z0-9._-]{4,24}$/.test(login.trim().toLowerCase());
const placeholderEmail = (id: string) => `${id === ADMIN_ID ? id : `user-${id}`}@accounts.invalid`;

/** An account of the platform, its number, or the shared administrator login. */
export type Account = typeof users.$inferSelect | number | typeof ADMIN_ID;

/** Creates or refreshes the Better Auth identity of an account; null when the account no longer exists. */
export async function saveIdentity(db: Database, account: Account): Promise<typeof authUser.$inferSelect | null> {
  const [user] = typeof account === "number" ? await db.select().from(users).where(eq(users.id, account)) : [account];
  if (!user) return null;
  const now = new Date();
  const known = user === ADMIN_ID ? null : user;
  const id = known ? String(known.id) : ADMIN_ID;
  const identity = {
    name: known?.name ?? "Admin",
    email: normaliseEmail(known?.email ?? "") || placeholderEmail(id),
    emailVerified: !!known?.emailVerified,
    role: known?.role ?? "admin",
    updatedAt: now,
  };
  const google = known?.googleSub;
  const [, [saved]] = await db.batch([
    // an address that moved from one account to another must not block its new owner
    db
      .update(authUser)
      .set({ email: sql`'user-' || ${authUser.id} || '@accounts.invalid'` })
      .where(and(eq(authUser.email, identity.email), ne(authUser.id, id))),
    db
      .insert(authUser)
      .values({ id, createdAt: known ? new Date(known.created) : now, ...identity })
      .onConflictDoUpdate({ target: authUser.id, set: identity })
      .returning(),
    db.delete(authSession).where(lt(authSession.expiresAt, now)),
    ...(google
      ? [
          db
            .insert(authAccount)
            .values({
              ...{ id: `google-${id}`, accountId: google, providerId: "google", userId: id },
              ...{ createdAt: now, updatedAt: now },
            })
            .onConflictDoNothing(),
        ]
      : []),
  ]);
  return saved ?? null;
}

/**
 * The accounts a login text can mean: a phone number in any spelling, an email address, or a child's user name (which
 * is neither of the two), each with its password and its place in a family.
 */
export function candidatesQuery(db: Database, login: string) {
  const email = normaliseEmail(login);
  const phones = signInPhones(login);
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
 * Checks a password against the Better Auth credential. `users.pass` stays the reference, because the
 * site before this one can read it after a way back: when it differs from the value the credential was made from, the credential is made again.
 */
export async function isPasswordOf(
  db: Database,
  { user, credential, madeFrom }: Candidate,
  password: string,
  iterations: number,
): Promise<boolean> {
  if (!user.pass) return false;
  const current = credential && madeFrom === user.pass ? credential : user.pass;
  let right: string | undefined;
  for (const spelling of spellingsOf(password)) {
    if (!(await verifyPassword(spelling, current))) continue;
    right = spelling;
    break;
  }
  if (right === undefined) return false;
  if (needsUpgrade(current, iterations)) {
    const id = String(user.id);
    const now = new Date();
    const stronger = {
      password: await hashPassword(right, iterations),
      sourcePassword: user.pass,
      updatedAt: now,
    };
    await saveIdentity(db, user);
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
