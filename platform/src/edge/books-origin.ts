/** What the pages of the books site ask the platform for, with the account of the reader. */
const PATHS = new Set([
  "/api/upload",
  "/api/me/shadow",
  "/api/me/bookday",
  "/api/me/bookwork",
  "/api/me/messages",
  "/api/me/messages/ai",
]);

/** The books site of this address, when the request comes from there. */
function booksOrigin(request: Request): string | null {
  const origin = request.headers.get("Origin");
  const from = origin && URL.canParse(origin) ? new URL(origin) : null;
  if (!origin || !from) return null;
  const host = new URL(request.url).hostname.replace(/^www\./, "");
  if (from.protocol === "https:" && from.hostname === `books.${host}`) return origin;
  const isLocal = /^(127\.0\.0\.1|localhost)$/.test(host) && from.hostname === host;
  return isLocal ? origin : null;
}

const originFor = (request: Request) => (PATHS.has(new URL(request.url).pathname) ? booksOrigin(request) : null);

/** The question of a browser before it sends something from another site: only the books site may. */
export function answerPreflight(request: Request): Response {
  const isAllowed = originFor(request) !== null;
  return new Response(null, {
    status: isAllowed ? 204 : 403,
    headers: isAllowed
      ? {
          "Access-Control-Allow-Methods": "GET, POST",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "600",
        }
      : {},
  });
}

/** Lets the books site read the answer. */
export function readableForBooks(request: Request, response: Response): Response {
  const origin = originFor(request);
  if (!origin) return response;
  const result = new Response(response.body, response);
  result.headers.set("Access-Control-Allow-Origin", origin);
  result.headers.set("Access-Control-Allow-Credentials", "true");
  result.headers.set("Vary", "Origin");
  return result;
}
