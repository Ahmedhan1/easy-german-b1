import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import type * as z from "zod";
import { checkAlarms } from "../admin/alarms";
import type { AiEnv } from "../ai/config";
import { noteVisit } from "../auth/last-seen";
import type { Sessions } from "../auth/sessions";
import { type Student, type StudentSession, studentSession } from "../auth/student";
import { createDatabase, type Database } from "../db/client";
import { patientDatabase } from "../db/patient";
import type { MailEnv } from "../mail/send";
import { type Cookies, parseCookies } from "../shared/cookies";
import { BadInput, failure, isLanguage, json, readBody } from "../shared/http";
import type { Language } from "../shared/languages";
import { addToTotal, forgetOldUses } from "../shared/rate-limit";

export interface Env extends AiEnv, MailEnv {
  DB: D1Database;
  SECRET: string;
  /** "keep": the cookie of the old site is still handed out next to the new one, for a site with the same SECRET. */
  LEGACY_COOKIES: "keep" | "drop";
  /** Address of the old site while it has a SECRET of its own: it vouches for the cookies it signed (auth/old-site.ts). */
  OLD_SITE?: string;
  UPLOADS: R2Bucket;
  /** JSON with the account for transfers from abroad. */
  USD_BANK_JSON?: string;
  ASSETS: Fetcher;
  MEDIA: R2Bucket;
  PAPERS: R2Bucket;
  LIC: KVNamespace;
  /** Address of this deployment, for the links in mails. */
  PUBLIC_ORIGIN: string;
  PASSWORD_ITERATIONS: string;
  /** "1": only homework the trainer has graded well enough counts for the course. */
  COURSE_FINAL_GRADES?: string;
  /** Local tests only, together with AI_MOCK: a student enrolled by the team finds every lesson open. */
  COURSE_TEST_EXEMPT?: string;
  /** "0": the browser does not number its hand-ins. */
  HOMEWORK_RECEIPTS?: string;
  /** Secret of Cloudflare Turnstile; without it (tests) nobody is asked. */
  TURNSTILE_SECRET?: string;
  /** Its public key, for the forms. */
  TURNSTILE_SITEKEY?: string;
  /** For signing in with Google. */
  GOOGLE_CLIENT_ID?: string;
  /** "1" in local tests: no question goes to Google. */
  GOOGLE_MOCK?: string;
  /** The first password of the admin area; one that was set there replaces it. */
  ADMIN_PASSWORD?: string;
  /** "1" on an own server, which tells about its disk. */
  SELF_HOSTED?: string;
  HOST?: Fetcher;
  /** "1" on a copy of the platform: it tells no search engine about its pages. */
  STANDBY?: string;
  /** How long a Worker keeps the public settings; without it, the database is asked every time. */
  SETTINGS_MAX_AGE_MS?: string;
  /** Where the API answers (edge/desk.ts); without it, the Worker does everything itself. */
  DESK?: DurableObjectNamespace;
  /** Close to the database: every answer asks it several times. */
  DESK_PLACE?: DurableObjectLocationHint;
}

/** What every route of the API works with. */
export interface Api {
  Bindings: Env;
  Variables: { db: Database; cookies: Cookies; sessions: Sessions };
}
/** What the routes of a student work with; the account itself is checked by studentOf(). */
export interface StudentApi {
  Bindings: Env;
  Variables: Api["Variables"] & { session: StudentSession };
}

export const prepare = createMiddleware<Api>(async (c, next) => {
  const cookies = parseCookies(c.req.header("Cookie") ?? null);
  c.set("cookies", cookies);
  c.set("db", createDatabase(patientDatabase(c.env.DB)));
  await next();
});

const COUNTED_SHARE = 0.02;
const CLEAN_UP_SHARE = 0.02;
const ALARM_SHARE = 0.005;

/** The admin area shows how much of the free plan a day uses: every fiftieth request is counted, for fifty. */
export const upkeep = createMiddleware<Api>(async (c, next) => {
  const { db } = c.var;
  const ignore = () => undefined;
  if (Math.random() < COUNTED_SHARE) {
    const count = addToTotal(db, "req", 1 / COUNTED_SHARE);
    c.executionCtx.waitUntil(count.then(ignore, ignore));
  }
  if (Math.random() < CLEAN_UP_SHARE) c.executionCtx.waitUntil(forgetOldUses(db).then(ignore, ignore));
  if (Math.random() < ALARM_SHARE) c.executionCtx.waitUntil(checkAlarms(c).then(ignore, ignore));
  await next();
});

export const signedOut = () => failure("login", 401);

/** Lets only requests with a genuine session cookie through. */
export const requireSession = createMiddleware<StudentApi>(async (c, next) => {
  const session = studentSession(c.var.db, c.var.sessions);
  if (!session) return signedOut();
  c.set("session", session);
  await next();
});

/** The books ask on every page: a reader without an account is no error there. */
export const silentWithoutAccount = createMiddleware<StudentApi>(async (c, next) => {
  await next();
  if (c.res.status === 401) c.res = json({ ok: false });
});

/** The books site leads here with a link («sign in with your account»): a person needs the page to sign in, not an error. */
export const signInFirst = createMiddleware<StudentApi>(async (c, next) => {
  await next();
  if (c.res.status !== 401) return;
  const headers = { Location: `/account/?next=${c.req.path}`, "Cache-Control": "no-store" };
  c.res = new Response(null, { status: 302, headers });
});

/** The account of the session, from the rows of `session.query`; null when it may no longer be used. */
export function studentOf(c: Context<StudentApi>, rows: readonly Student[]): Student | null {
  const student = c.var.session.check(rows);
  if (student) noteVisit(c.var.db, c.executionCtx, student);
  return student;
}

/** The language a page asks for, or that of the browser. */
export function languageOf(c: Context, preferred?: string | null): Language {
  const wanted = c.req.query("lang") || preferred || (c.req.header("Accept-Language") ?? "").slice(0, 2);
  return isLanguage(wanted) ? wanted : "ar";
}

/** Where a request comes from, to limit what visitors without an account may do. */
export const visitorOf = (c: Context) => c.req.header("CF-Connecting-IP") ?? "0";

/** The fields of a JSON request; throws BadInput when it is too large or not JSON. */
export const bodyOf = async <T extends z.ZodType>(c: Context, maxLength: number, schema: T): Promise<z.output<T>> => {
  const result = schema.safeParse(await readBody(c.req.raw, maxLength));
  if (!result.success) throw new BadInput("wrong fields");
  return result.data;
};
