import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { createAuthEndpoint } from "better-auth/api";
import { setSessionCookie } from "better-auth/cookies";
import { betterAuth } from "better-auth/minimal";
import * as z from "zod";
import * as authSchema from "../db/auth-schema";
import type { Database } from "../db/client";
import { REALMS, type Realm } from "./legacy-cookies";

const SECONDS = 1000;

/**
 * Opens a session for an identity that has already been proven. Server-only: it has no URL, so it can be called from
 * the edge code and never from a browser.
 */
const trustedSignIn = (realm: Realm) => ({
  id: "trusted-sign-in",
  endpoints: {
    openSession: createAuthEndpoint.serverOnly(
      { method: "POST", body: z.object({ identity: z.string(), issuedAt: z.date() }) },
      async (ctx) => {
        const { identity, issuedAt } = ctx.body;
        const user = await ctx.context.internalAdapter.findUserById(identity);
        if (!user) throw ctx.error("NOT_FOUND");
        // the sign-in time is kept, so «signed in before the last password change» still ends a session
        const session = await ctx.context.internalAdapter.createSession(
          identity,
          false,
          {
            realm,
            createdAt: issuedAt,
            expiresAt: new Date(issuedAt.getTime() + REALMS[realm].lifetime),
            userAgent: "",
          },
          true,
        );
        await setSessionCookie(ctx, { session, user });
        return ctx.json({ ok: true });
      },
    ),
    closeAllSessions: createAuthEndpoint.serverOnly(
      { method: "POST", body: z.object({ identity: z.string() }) },
      async (ctx) => {
        await ctx.context.internalAdapter.deleteUserSessions(ctx.body.identity);
        return ctx.json({ ok: true });
      },
    ),
  },
});

/**
 * One Better Auth instance per realm. A team member can be signed in as staff and look at the platform as a student in
 * the same browser, exactly as before, so the two realms have separate cookies.
 */
export function createAuth(db: Database, realm: Realm, secret: string, origin: string) {
  return betterAuth({
    baseURL: origin,
    // no route of Better Auth is public: the edge calls it directly and keeps the API the site already uses
    basePath: "/internal/auth",
    secret,
    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema: {
        user: authSchema.authUser,
        session: authSchema.authSession,
        account: authSchema.authAccount,
        verification: authSchema.authVerification,
      },
    }),
    user: { additionalFields: { role: { type: "string", defaultValue: "student", input: false } } },
    session: {
      additionalFields: { realm: { type: "string", required: true, input: false } },
      expiresIn: REALMS[realm].lifetime / SECONDS,
      disableSessionRefresh: true,
      // the session is read from the database at most every five minutes per browser
      cookieCache: { enabled: true, maxAge: 300 },
    },
    advanced: {
      cookiePrefix: `dabei-${realm}`,
      useSecureCookies: true,
      defaultCookieAttributes: { sameSite: REALMS[realm].sameSite === "Strict" ? "strict" : "lax" },
      ipAddress: { disableIpTracking: true },
    },
    telemetry: { enabled: false },
    plugins: [trustedSignIn(realm)],
  });
}

export type Auth = ReturnType<typeof createAuth>;
