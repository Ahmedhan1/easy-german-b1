import { answerApi } from "../api/app";
import type { Env } from "../api/context";
import { answerFailure } from "./failures";

/**
 * A Worker of the Free plan may use 10 ms of processor time per request. Hashing a password takes about 50, opening the
 * app about 20, and a Worker that does this often is stopped («exceededCpu»). Cloudflare's advice for such work is a
 * Durable Object, which has 30 seconds: so the API answers there, and the Worker only hands the request over.
 * https://developers.cloudflare.com/workers/platform/limits/#cpu-time
 *
 * A desk keeps nothing: every answer still comes from the database. When no desk is to be had, the Worker answers itself.
 */
export class Desk {
  constructor(
    private readonly state: DurableObjectState,
    private readonly env: Env,
  ) {}

  fetch(request: Request): Promise<Response> {
    return answerHere(request, this.env, this.state);
  }
}

/** A failure becomes an answer here, because only the text of an error would come back from a desk. */
const answerHere = (request: Request, env: Env, ctx: Pick<ExecutionContext, "waitUntil">): Promise<Response> =>
  answerApi(request, env, ctx as ExecutionContext).catch((error) =>
    answerFailure(error, new URL(request.url).pathname, env.DB, ctx),
  );

/**
 * One desk is one processor, and 500 students who arrive in half a minute need about one. A desk that waits costs nothing;
 * working day and night, eight could use up the daily allowance of the Free plan (13,000 GB-s, 28 hours of one desk), but
 * the 100,000 requests of a day are at most four hours of work.
 */
const DESKS = 8;
/** Bodies are kept for a second try, so large ones are not sent on. */
const LARGEST_BODY = 1_000_000;

/** Pictures and single recordings are many and cost next to nothing; an answer of a language model is a long wait. */
export function needsDesk(method: string, pathname: string, bodyLength: number): boolean {
  if (bodyLength > LARGEST_BODY || method === "OPTIONS") return false;
  if (/^\/api\/(ai|upload|mag)(\/|$)/.test(pathname) || pathname.startsWith("/api/me/ivchat")) return false;
  return /^\/(api|learn)\//.test(pathname) || /^\/arcade\/media\/.+\/(voices|episode\.json)$/.test(pathname);
}

/** The same visitor comes to the same desk. */
function deskNumber(request: Request): number {
  const visitor = `${request.headers.get("Cookie") ?? ""}${request.headers.get("CF-Connecting-IP") ?? ""}`;
  let sum = 0;
  for (let index = 0; index < visitor.length; index++) sum = (sum * 31 + visitor.charCodeAt(index)) >>> 0;
  return sum % DESKS;
}

/** Refused before anything was done: too many requests at this desk, or the allowance of the day is used up. */
const wasNotStarted = (error: unknown) =>
  (error as { overloaded?: boolean } | null)?.overloaded === true || /free tier|exceeded allowed/i.test(String(error));

export async function answerAtDesk(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const length = Number(request.headers.get("Content-Length") ?? 0);
  if (!env.DESK || !needsDesk(request.method, new URL(request.url).pathname, length)) {
    return answerHere(request, env, ctx);
  }
  const onlyReads = request.method === "GET" || request.method === "HEAD";
  const body = onlyReads ? null : await request.arrayBuffer();
  const again = () => new Request(request, onlyReads ? {} : { body });
  try {
    const id = env.DESK.idFromName(`desk-${deskNumber(request)}`);
    const place = env.DESK_PLACE ? { locationHint: env.DESK_PLACE } : {};
    return await env.DESK.get(id, place).fetch(again());
  } catch (error) {
    // what may have been carried out already is not done twice: the browser asks the student or sends progress again
    if (!onlyReads && !wasNotStarted(error)) throw error;
    console.warn("no desk", String(error));
    return answerHere(again(), env, ctx);
  }
}
