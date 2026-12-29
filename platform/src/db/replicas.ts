/**
 * Reads may be answered by a copy of the database near the visitor (D1 read replication; it costs nothing and takes the
 * reads off the one database that does all the writing). A copy can lag behind by a moment, so nobody may lose sight of
 * what they have just saved: after a change the browser gets a bookmark of that state, and every later request is only
 * answered by a copy that has reached it. Where replication is switched off everything goes to the one database, as before.
 */
const COOKIE = "ddb";
const KEPT_SECONDS = 3600;
const BOOKMARK = /^[\w-]{8,200}$/;
/** The counters of the site are nothing a visitor would miss. */
const CHANGES = /^\s*(insert(?!\s+into\s+"?hits\b)|update|delete(?!\s+from\s+"?hits\b)|replace)\b/i;

export interface NearDatabase {
  database: D1Database;
  /** The cookie for the answer, once something was changed. */
  cookie: () => string | undefined;
}

export function nearDatabase(database: D1Database, method: string, bookmark: string | undefined): NearDatabase {
  // the environments of some tests have no sessions
  if (!database.withSession) return { database, cookie: () => undefined };
  const isReading = method === "GET" || method === "HEAD";
  const known = bookmark && BOOKMARK.test(bookmark) ? bookmark : undefined;
  // a request that changes something decides on the newest state
  const session = database.withSession(isReading ? (known ?? "first-unconstrained") : "first-primary");
  let hasChanged = false;
  const near = {
    prepare(query: string) {
      hasChanged ||= CHANGES.test(query);
      return session.prepare(query);
    },
    batch: (statements: D1PreparedStatement[]) => session.batch(statements),
  } as unknown as D1Database;
  const cookie = () => {
    const now = hasChanged ? session.getBookmark() : null;
    return now ? `${COOKIE}=${now}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${KEPT_SECONDS}` : undefined;
  };
  return { database: near, cookie };
}

export const FORGET_BOOKMARK = `${COOKIE}=; Path=/; Max-Age=0`;
export const bookmarkIn = (cookies: ReadonlyMap<string, string>) => cookies.get(COOKIE);
