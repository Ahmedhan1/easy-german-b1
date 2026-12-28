/**
 * The public settings (/api/config) are the same for everybody in a country and read by every page. A Worker keeps the last
 * answer for some seconds, so that many visitors at once do not each ask the database.
 *
 * Only finished text is kept, never a promise: waiting for the work of another request can hang (tests/unit/concurrency.test.ts).
 */
interface Kept {
  body: string;
  headers: [string, string][];
  at: number;
}
const kept = new Map<string, Kept>();

/** Prices depend on the country. */
const placeOf = (request: Request) => String(request.cf?.country ?? "");

const isSettings = (request: Request, url: URL) =>
  request.method === "GET" && url.pathname === "/api/config" && !url.searchParams.has("visit");

export function keptSettings(request: Request, url: URL, maxAge: number): Response | undefined {
  // whoever has just changed the settings sees them here at once, elsewhere after maxAge
  if (request.method !== "GET" && url.pathname.startsWith("/api/admin/")) kept.clear();
  if (!isSettings(request, url)) return undefined;
  const found = kept.get(placeOf(request));
  if (!found || Date.now() - found.at >= maxAge) return undefined;
  return new Response(found.body, { headers: found.headers });
}

export async function keepSettings(request: Request, url: URL, response: Response, maxAge: number): Promise<void> {
  if (!maxAge || !isSettings(request, url) || response.status !== 200 || response.headers.has("Set-Cookie")) return;
  const body = await response.clone().text();
  kept.set(placeOf(request), { body, headers: [...response.headers], at: Date.now() });
}
