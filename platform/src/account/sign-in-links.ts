import { and, eq, gt, gte, inArray, isNull, lt, or, sql } from "drizzle-orm";
import { sha256 } from "../auth/crypto";
import type { Database } from "../db/client";
import { emailTokens, familyAccounts, users } from "../db/schema";
import { hexNumber } from "../shared/random";
import { timestamp } from "../shared/values";

/**
 * Links that open an account without its password, for one use: from a mail ("reset", one hour) or from the team
 * ("link", one day, sent to the number of the account by WhatsApp). Both can also set a new password. The database only
 * knows the hash of a link.
 *
 * Without an e-mail address nobody could write to the student; then the request waits for the team as an "ask".
 */
const OPENING = ["reset", "link"] as const;
export type LinkKind = "verify" | (typeof OPENING)[number];
const LIFETIME_MS = { verify: 3 * 86_400_000, reset: 3_600_000, link: 86_400_000 };

/** A new secret for a link; an earlier link of the same kind ends. */
export async function newLink(db: Database, userId: number, kind: LinkKind, email: string | null) {
  const secret = hexNumber(32);
  const at = timestamp();
  const expires = new Date(Date.now() + LIFETIME_MS[kind]).toISOString();
  const isEarlier = and(eq(emailTokens.userId, userId), eq(emailTokens.kind, kind), isNull(emailTokens.used));
  const queries = [
    db.update(emailTokens).set({ used: at }).where(isEarlier),
    db.insert(emailTokens).values({ hash: await sha256(secret), userId, kind, email, created: at, expires }),
  ] as const;
  return { secret, expires, queries };
}

/** The link while it still counts. */
const isOpenLink = async (secret: string, kinds: readonly LinkKind[]) =>
  and(
    eq(emailTokens.hash, /^[a-f0-9]{64}$/.test(secret) ? await sha256(secret) : ""),
    inArray(emailTokens.kind, [...kinds]),
    isNull(emailTokens.used),
    gt(emailTokens.expires, timestamp()),
  );
export const isOpenVerification = (secret: string) => isOpenLink(secret, ["verify"]);
export const isOpenEntrance = (secret: string) => isOpenLink(secret, OPENING);

/** With one of them used, every other link into the account is over, and so is the request for one. */
export const endLinks = (db: Database, userId: number) =>
  db
    .update(emailTokens)
    .set({ used: timestamp() })
    .where(
      and(eq(emailTokens.userId, userId), inArray(emailTokens.kind, [...OPENING, "ask"]), isNull(emailTokens.used)),
    )
    .returning({ hash: emailTokens.hash });

const ASK_LIFETIME_MS = 7 * 86_400_000;
const ASK = "ask:";
/** The character after the colon: all requests lie together in the key of the table, and nothing else is read. */
const AFTER_ASKS = "ask;";

/** The team is asked for a link. One account has one request, however often somebody asks. */
export const askTeam = (db: Database, userId: number) => {
  const expires = new Date(Date.now() + ASK_LIFETIME_MS).toISOString();
  const wish = { created: timestamp(), expires, used: null };
  return db
    .insert(emailTokens)
    .values({ hash: ASK + userId, userId, kind: "ask", ...wish })
    .onConflictDoUpdate({ target: emailTokens.hash, set: wish });
};
export const answerAsk = (db: Database, userId: number) =>
  db
    .update(emailTokens)
    .set({ used: timestamp() })
    .where(eq(emailTokens.hash, ASK + userId));

/** The account of a parent who made this account: a child has no number of its own. */
const phoneOfParent = sql<string | null>`(SELECT p.phone FROM ${familyAccounts} f JOIN users p ON p.id = f.made_by
  WHERE f.user_id = ${users.id})`;
export const receiver = {
  ...{ id: users.id, name: users.name, firstName: users.firstName, lang: users.lang, status: users.status },
  ...{
    trainerId: users.trainerId,
    phone: sql<string | null>`COALESCE(${users.phone}, ${phoneOfParent})`.as("to_phone"),
  },
};

/** Who waits for a link, the longest wait first. */
export const openAsks = (db: Database, trainerId: number | undefined, most: number) =>
  db
    .select({ ...receiver, asked: emailTokens.created })
    .from(emailTokens)
    .innerJoin(users, eq(users.id, emailTokens.userId))
    .where(
      and(
        ...[gte(emailTokens.hash, ASK), lt(emailTokens.hash, AFTER_ASKS)],
        ...[isNull(emailTokens.used), gt(emailTokens.expires, timestamp()), eq(users.role, "student")],
        trainerId === undefined ? undefined : eq(users.trainerId, trainerId),
        // whoever was here since has found the way in alone
        or(isNull(users.lastSeen), lt(users.lastSeen, emailTokens.created)),
      ),
    )
    .orderBy(emailTokens.created)
    .limit(most);
