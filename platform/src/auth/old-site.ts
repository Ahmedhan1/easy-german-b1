import { eq } from "drizzle-orm";
import type { Database } from "../db/client";
import { emailTokens } from "../db/schema";
import { countUse, usesOf } from "../shared/rate-limit";
import { timestamp } from "../shared/values";
import { sha256 } from "./crypto";
import { ADMIN_ID, claimOf, REALMS, type Realm, type Session } from "./legacy-cookies";

/**
 * The old site signs its cookies with a secret nobody can read, so this site cannot check them. The old site can: it
 * stays deployed under its own address (OLD_SITE) and works with the same database. A browser that comes with nothing but
 * an old cookie is therefore not sent to the sign-in page. The old site is asked once, from server to server, whose cookie
 * this is; then the person gets a session of this site. Nobody types a password again because of the move.
 *
 * The old site also applies its rules: a blocked account, a password changed since, «sign out on all devices».
 */
interface OldSite {
  OLD_SITE?: string;
}

const PATIENCE_MS = 6000;
const QUARTER_HOUR = 900;
/**
 * Cookies the old site does not know, from one address: each costs a request to it. An old cookie that is over counts
 * once, because the browser forgets it then, and genuine ones never count: a school behind one address stays far below.
 * Above the limit nobody is signed out. Whoever comes with a genuine cookie in that quarter of an hour waits.
 */
const WRONG_COOKIES = 300;
/** No site is there any more (404, 410; 530: no such address). The old cookies are useless then: people sign in. */
const GONE = [404, 410, 530];

/** Sends a request to the old site; undefined when there is none or it does not answer. */
export async function askOldSite({ OLD_SITE }: OldSite, path: string, init: RequestInit = {}) {
  if (!OLD_SITE) return undefined;
  const signal = AbortSignal.timeout(PATIENCE_MS);
  return fetch(OLD_SITE + path, { ...init, redirect: "manual", signal }).catch((error) => {
    console.warn("the old site does not answer", path, String(error));
    return undefined;
  });
}

type Word =
  | { kind: "genuine"; session: Session }
  /** Forged, over, or ended by the person or the team; the browser is to `forget` it when that is certain. */
  | { kind: "refused"; forget: boolean }
  /** Nobody can say at the moment: the browser keeps the cookie and asks again. */
  | { kind: "unknown" };

/** The requests with which the pages of the old site asked who is signed in. */
const QUESTIONS: Record<Realm, { path: string; identityIn: (answer: Answer) => string }> = {
  student: { path: "/api/me", identityIn: ({ user }) => String(user?.id ?? "") },
  staff: {
    path: "/api/admin/whoami",
    identityIn: ({ role, uid }) => (role === "admin" ? ADMIN_ID : role === "trainer" ? String(uid) : ""),
  },
};
interface Answer {
  ok?: boolean;
  user?: { id?: number };
  role?: string;
  uid?: number;
}

/** The mark of an old cookie whose owner has signed out on this site: a copy of it opens nothing any more. */
const spentMark = async (value: string) => `old:${await sha256(value)}`;

/** Parallel requests of one page ask the old site only once. */
const KEEP_MS = 60_000;
const MOST_KEPT = 1000;
const known = new Map<string, { session: Session; until: number }>();

export async function vouchedFor(
  env: OldSite,
  db: Database,
  visitor: string,
  realm: Realm,
  value: string,
): Promise<Word> {
  const claim = claimOf(realm, value);
  if (!claim) return { kind: "refused", forget: true };
  const mark = await spentMark(value);
  const limit = `old:${visitor}`;
  const [spent, [wrong]] = await db.batch([
    db.select({ hash: emailTokens.hash }).from(emailTokens).where(eq(emailTokens.hash, mark)),
    usesOf(db, limit, QUARTER_HOUR),
  ]);
  if (spent.length) return { kind: "refused", forget: true };
  const kept = known.get(mark);
  if (kept && kept.until > Date.now()) return { kind: "genuine", session: kept.session };
  if ((wrong?.uses ?? 0) >= WRONG_COOKIES) return { kind: "unknown" };

  const { path, identityIn } = QUESTIONS[realm];
  const headers = { Cookie: `${REALMS[realm].cookie}=${value}`, Accept: "application/json" };
  const response = await askOldSite(env, path, { headers });
  const answer = response?.ok ? ((await response.json().catch(() => null)) as Answer | null) : null;
  if (answer?.ok && identityIn(answer) === claim.session.identity) {
    if (known.size >= MOST_KEPT) known.clear();
    known.set(mark, { session: claim.session, until: Date.now() + KEEP_MS });
    return { kind: "genuine", session: claim.session };
  }
  if (response && GONE.includes(response.status)) return { kind: "refused", forget: false };
  // only a clear «not signed in» of the old site counts; a fault or an answer of somebody else says nothing
  if (response?.status !== 401) return { kind: "unknown" };
  await countUse(db, limit, QUARTER_HOUR);
  return { kind: "refused", forget: true };
}

/** Remembers that the owner of this cookie has signed out, until it would have ended by itself. */
export async function spendOldCookie({ OLD_SITE }: OldSite, db: Database, realm: Realm, value: string): Promise<void> {
  const claim = OLD_SITE ? claimOf(realm, value) : null;
  if (!claim) return;
  const { identity, issuedAt } = claim.session;
  const mark = await spentMark(value);
  known.delete(mark);
  const expires = new Date(issuedAt.getTime() + REALMS[realm].lifetime).toISOString();
  const row = { hash: mark, userId: Number(identity) || 0, kind: "old", created: timestamp(), expires };
  await db.insert(emailTokens).values(row).onConflictDoNothing();
}
