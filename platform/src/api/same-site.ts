import { createMiddleware } from "hono/factory";
import { failure } from "../shared/http";
import type { Api } from "./context";

/**
 * A page of somebody else can make a browser send a form here. The cookies of a session stay at home then (SameSite), but
 * such a form could still sign a visitor in to a foreign account. Browsers say where a request comes from; what says
 * nothing (an old browser, a server) has no cookies of a visitor to misuse, or is stopped by SameSite.
 */
export const sameSiteOnly = createMiddleware<Api>(async (c, next) => {
  const { method, path } = c.req;
  const changes = method !== "GET" && method !== "HEAD" && path.startsWith("/api/");
  if (changes && isFromElsewhere(c.req.header("Sec-Fetch-Site"), c.req.header("Origin"), c.req.url)) {
    return failure("another site", 403);
  }
  await next();
});

function isFromElsewhere(site: string | undefined, origin: string | undefined, address: string): boolean {
  if (site) return site === "cross-site";
  if (!origin) return false;
  if (!URL.canParse(origin)) return true;
  // the books site is a neighbour: books.<this host>
  const [from, here] = [new URL(origin).hostname, new URL(address).hostname.replace(/^www\./, "")];
  return from !== here && !from.endsWith(`.${here}`);
}
