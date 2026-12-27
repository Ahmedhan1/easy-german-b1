import { isCrawler } from "./language";

const IGNORED =
  /ResizeObserver|^Script error|AbortError|turnstile|challenges\.cloudflare|googleusercontent|accounts\.google|extension:\/\/|Load failed|NetworkError|Failed to fetch/i;
const MAX_REPORTS = 5;
let sent = 0;

/** Sends a script error to the admin overview, like the other pages of the site. */
export function reportError(error: unknown) {
  const message =
    error instanceof Error ? `${error.message} | ${error.stack?.split("\n")[1]?.trim() ?? ""}` : String(error);
  if (!message || IGNORED.test(message) || sent++ >= MAX_REPORTS) return;
  const report = {
    path: location.pathname + location.hash,
    msg: message.slice(0, 600),
    ua: navigator.userAgent.slice(0, 200),
  };
  navigator.sendBeacon("/api/client-error", new Blob([JSON.stringify(report)], { type: "application/json" }));
}

/** One anonymous visit per tab and UTC day. */
export function countVisit() {
  if (isCrawler) return;
  try {
    const day = new Date().toISOString().slice(0, 10);
    if (sessionStorage.getItem("dd_visit_day") === day) return;
    sessionStorage.setItem("dd_visit_day", day);
  } catch {
    return;
  }
  void fetch("/api/activity", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: '{"stage":"visit"}',
    keepalive: true,
  }).catch(() => undefined);
}
