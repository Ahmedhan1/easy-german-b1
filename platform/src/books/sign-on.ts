import type { Context } from "hono";
import { isOnTrial } from "../access/student-access";
import { studentVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import { base64Url } from "../auth/crypto";
import { isLanguage } from "../shared/http";
import { ACCESS_SETTING, graceUntil } from "../shared/subscription";
import { parseJson } from "../shared/values";
import { isForChildren } from "../shop/packages";
import { syncBooks } from "./licences";

/** One click from the app into the books: an encrypted link for two minutes, so nobody has to type the key. */
const LINKS_SETTING = "links";
const BOOKS_SITE = "https://books.dabeideutsch.com/";
const LINK_LIFETIME_MS = 120_000;
const KEEP_SECRET_MS = 600_000;
const SECRET = "sso:secret";

/** The pages of the books site a link may lead to. */
const PAGES =
  /^\/(a1|a2|b1|b2|kompass\/(a1|a2|b1|b2)|band\d{1,3}\/(#k\d{1,3}(\/[a-z]{4,8}(\/[a-z]{1,2}\d{1,2})?)?|#u=[A-Z0-9-]{3,20}(&p=\d{1,3})?|\?review=1)?|buch\/(beg-a1|beg-a2|beg-b1|erk-b2))?$/;

const encoder = new TextEncoder();
let kept: { secret: string; at: number } | undefined;

/** The secret both sites share, made by whoever needs it first. */
async function sharedSecret(store: KVNamespace): Promise<string> {
  if (kept && Date.now() - kept.at < KEEP_SECRET_MS) return kept.secret;
  let secret = await store.get(SECRET);
  if (!secret) {
    secret = base64Url(crypto.getRandomValues(new Uint8Array(32)));
    await store.put(SECRET, secret);
  }
  kept = { secret, at: Date.now() };
  return secret;
}

/** Encrypted, so that an old link in a history never shows the key. `v`: the books are only looked at. */
async function linkToken(store: KVNamespace, key: string, name: string, isViewed: boolean): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`sso-aes:${await sharedSecret(store)}`));
  const cipher = await crypto.subtle.importKey("raw", digest, "AES-GCM", false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const content = JSON.stringify({
    k: key,
    n: name.slice(0, 40),
    e: Date.now() + LINK_LIFETIME_MS,
    ...(isViewed && { v: 1 }),
  });
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cipher, encoder.encode(content));
  return `${base64Url(iv)}.${base64Url(encrypted)}`;
}

const redirect = (address: string) =>
  new Response(null, {
    status: 302,
    headers: { Location: address, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });

/** The page itself, with the language in front of a jump mark. */
function pageAddress(site: string, page: string, language: string | undefined): string {
  if (!language) return site + page;
  const [path = "", mark] = page.split(/#(.*)/s);
  const address = `${site}${path}${path.includes("?") ? "&" : "?"}lang=${language}`;
  return mark === undefined ? address : `${address}#${mark}`;
}

export async function openBooksSite(c: Context<StudentApi>) {
  const { student, access, subscription, setting } = await studentVisit(c, { settings: [LINKS_SETTING], queries: [] });
  const { lang = null, to = "" } = c.req.query();
  const saved = parseJson<{ books?: unknown }>(setting(LINKS_SETTING))?.books;
  const site = String(saved || BOOKS_SITE).replace(/\/$/, "");
  const page = PAGES.test(to) ? to : "/";
  const language = isLanguage(lang) ? lang : undefined;
  if (!student.licKey || !(access.paid || isOnTrial(access))) return redirect(pageAddress(site, page, language));

  const isViewed = Boolean(c.var.sessions.viewed);
  const grace = subscription && !access.all ? graceUntil(subscription.end, setting(ACCESS_SETTING)) : null;
  if (!isViewed && grace !== null && access.paid && subscription) {
    // a key from before the books followed the days of grace gets the right date
    const levels = isForChildren(subscription.package) ? [] : access.levels;
    await syncBooks({ db: c.var.db, env: c.env }, student, {
      levels,
      until: new Date(grace).toISOString(),
      hasEnd: true,
    });
  }
  const token = await linkToken(c.env.LIC, student.licKey, student.name, isViewed);
  const query = `t=${encodeURIComponent(token)}&to=${encodeURIComponent(page)}`;
  return redirect(`${site}/sso?${query}${language ? `&lang=${language}` : ""}`);
}
