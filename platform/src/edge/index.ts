import legacy from "../../../10_platform/public/_worker.js";
import { type AuthEnv, AuthGateway } from "../auth/gateway";
import { serveMedia, withMedia } from "./media";
import { isMediaPath } from "./media-paths";
import { signIn } from "./sign-in";

interface Env extends AuthEnv {
  ASSETS: Fetcher;
  MEDIA: R2Bucket;
  UPLOADS: R2Bucket;
  LIC: KVNamespace;
  /** Address of this deployment. The existing Worker redirects to the production address in a few places. */
  PUBLIC_ORIGIN: string;
  PASSWORD_ITERATIONS: string;
}

const PRODUCTION_ORIGIN = "https://dabeideutsch.com";

/** Only one request per page view adopts an old cookie, so parallel API calls do not each open a session. */
const adoptsSession = (request: Request) =>
  request.method === "GET" && request.headers.get("Sec-Fetch-Dest") === "document";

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

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    // recorded voices are public; a PDF of the media library goes through the Worker, which checks the subscription
    if (pathname.startsWith("/voice/") && isMediaPath(pathname)) return serveMedia(request, env.MEDIA);

    const gateway = new AuthGateway(env, env.PUBLIC_ORIGIN);
    if (pathname === "/api/auth/login" && request.method === "POST") {
      return signIn(request, gateway, Number(env.PASSWORD_ITERATIONS));
    }
    const incoming = await gateway.incoming(request, adoptsSession(request));
    if (pathname === "/api/auth/logout-all" && request.method === "POST") await gateway.closeEverywhere(request);
    const response = await legacy.fetch(incoming.request, { ...env, ASSETS: withMedia(env.ASSETS, env.MEDIA) }, ctx);
    const outgoing = await gateway.outgoing(request, response.headers.getSetCookie());
    return withCookies(response, [...incoming.setCookies, ...outgoing], env.PUBLIC_ORIGIN);
  },
} satisfies ExportedHandler<Env>;
