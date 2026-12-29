import type { Context } from "hono";
import type { Api } from "../api/context";
import { constantTimeEqual, hmac } from "../auth/crypto";
import type { Session } from "../auth/legacy-cookies";

/**
 * An episode shows some thirty pictures, and each is a request of its own. The first one looks up in the database whether
 * the account may play the chapter; its answer brings this signed cookie, and for a few minutes the others need no lookup.
 * It holds for one chapter and only together with the session it was made for: signing out ends it.
 */
const COOKIE = "ddg";
const MINUTES = 15;

interface Chapter {
  game: string;
  chapter: string;
}

const nameOf = (session: Session | undefined) => session && [session.identity, session.issuedAt.getTime()];
const signatureOf = ({ env, var: { sessions } }: Context<Api>, { game, chapter }: Chapter, until: number) => {
  const holder = [sessions.viewed ?? null, nameOf(sessions.student) ?? null, nameOf(sessions.staff) ?? null];
  return hmac(env.SECRET, `chapter:${JSON.stringify([game, chapter, until, holder])}`);
};

export async function hasPass(c: Context<Api>, chapter: Chapter): Promise<boolean> {
  const [until = "", signature = ""] = (c.var.cookies.get(COOKIE) ?? "").split(".");
  if (!(Number(until) > Date.now())) return false;
  return constantTimeEqual(await signatureOf(c, chapter, Number(until)), signature);
}

export async function passFor(c: Context<Api>, chapter: Chapter): Promise<string> {
  const until = Date.now() + MINUTES * 60_000;
  const path = `/arcade/media/${chapter.game}/${chapter.chapter}/`;
  const value = `${until}.${await signatureOf(c, chapter, until)}`;
  return `${COOKIE}=${value}; Path=${path}; HttpOnly; Secure; SameSite=Lax; Max-Age=${MINUTES * 60}`;
}
