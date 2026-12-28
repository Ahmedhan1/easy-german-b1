const IGNORED =
  /ResizeObserver|^Script error|AbortError|turnstile|challenges\.cloudflare|googleusercontent|accounts\.google|extension:\/\/|Load failed|NetworkError|Failed to fetch/i;
const MAX_REPORTS = 5;
let sent = 0;

/** Sends a script error to the admin overview, like the other pages of the site; false when it is none of the page's own. */
export function reportError(error: unknown): boolean {
  const message =
    error instanceof Error ? `${error.message} | ${error.stack?.split("\n")[1]?.trim() ?? ""}` : String(error);
  if (!message || IGNORED.test(message)) return false;
  if (sent++ >= MAX_REPORTS) return true;
  const report = {
    // the token of a private link stays with its reader
    path: location.pathname + location.hash.replace(/[0-9a-f]{20,}/g, "…"),
    msg: message.slice(0, 600),
    ua: navigator.userAgent.slice(0, 200),
  };
  navigator.sendBeacon("/api/client-error", new Blob([JSON.stringify(report)], { type: "application/json" }));
  return true;
}
