import { answerApi } from "../api/app";
import type { Env } from "../api/context";
import { AuthGateway } from "../auth/gateway";
import { readableForBooks } from "./books-origin";
import { keptBuildFile } from "./build-files";
import { answerFailure } from "./failures";
import { keepSettings, keptSettings } from "./kept-settings";
import { serveMedia } from "./media";
import { isMediaPath } from "./media-paths";
import { signIn } from "./sign-in";

const PRODUCTION_ORIGIN = "https://dabeideutsch.com";

/**
 * The pages are plain files, so an old cookie is adopted with the request every signed-in page starts with. Only with
 * that one: parallel API calls would each open a session.
 */
const ADOPTING_PATHS = new Set(["/api/me", "/api/admin/whoami"]);

function withCookies(response: Response, setCookies: string[], origin: string): Response {
  const location = response.headers.get("Location");
  const moved =
    origin !== PRODUCTION_ORIGIN && location?.startsWith(`${PRODUCTION_ORIGIN}/`)
      ? origin + location.slice(PRODUCTION_ORIGIN.length)
      : null;
  if (!moved && !setCookies.length && !response.headers.has("Set-Cookie")) return response;
  const result = new Response(response.body, response);
  if (moved) result.headers.set("Location", moved);
  result.headers.delete("Set-Cookie");
  for (const cookie of setCookies) result.headers.append("Set-Cookie", cookie);
  return result;
}

const site = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const maxAge = Number(env.SETTINGS_MAX_AGE_MS ?? 0);
    const settings = keptSettings(request, url, maxAge);
    if (settings) return settings;
    // recorded voices are public; a PDF of the media library goes through the Worker, which checks the subscription
    if (pathname.startsWith("/voice/") && isMediaPath(pathname)) return serveMedia(request, env.MEDIA);
    const kept = await keptBuildFile(request, env.UPLOADS);
    if (kept) return kept;

    const gateway = new AuthGateway(env, env.PUBLIC_ORIGIN);
    if (pathname === "/api/auth/login" && request.method === "POST") {
      return signIn(request, gateway, Number(env.PASSWORD_ITERATIONS));
    }
    const incoming = await gateway.incoming(request, request.method === "GET" && ADOPTING_PATHS.has(pathname));
    if (pathname === "/api/auth/logout-all" && request.method === "POST") await gateway.closeEverywhere(request);
    const response = await answerApi(incoming.request, env, ctx);
    await keepSettings(request, url, response, maxAge);
    const outgoing = await gateway.outgoing(request, response.headers.getSetCookie());
    return withCookies(response, [...incoming.setCookies, ...outgoing], env.PUBLIC_ORIGIN);
  },
} satisfies ExportedHandler<Env>;

/** Without this, a moment without the database would answer the scripts with Cloudflare's own error page in HTML. */
export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    const response = await site.fetch(request, env, ctx).catch((error) => answerFailure(error, pathname, env.DB, ctx));
    return readableForBooks(request, response);
  },
} satisfies ExportedHandler<Env>;
