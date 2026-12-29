import { eq } from "drizzle-orm";
import type { Env } from "../api/context";
import type { Database } from "../db/client";
import { serviceState } from "../db/schema";
import { SITE } from "../shared/site";
import { toInteger } from "../shared/values";
import { saveState } from "./state";

/** Tells the search engines behind Bing, Copilot, ChatGPT search and others about new pages (IndexNow). */
type IndexNowEnv = Pick<Env, "ASSETS" | "AI_MOCK" | "STANDBY">;
const isSilent = ({ AI_MOCK, STANDBY }: IndexNowEnv) => Boolean(AI_MOCK || STANDBY);

/** Public by nature: the file with this name lies on the site and proves that the messages are ours. */
const KEY = "cbb0fa6fa5b40929499e36242c689b28";
/**
 * The common address often refuses the shared addresses of Workers; then the next search engine gets the message. Whoever
 * takes it passes it on to the others.
 */
const HOSTS = ["api.indexnow.org", "www.bing.com", "yandex.com"];
const PATIENCE_MS = 8000;
const isTaken = (status: number) => status === 200 || status === 202;

async function announce(addresses: readonly string[]): Promise<number> {
  const message = { host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: addresses };
  let status = 0;
  for (const host of HOSTS) {
    const request = {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(PATIENCE_MS),
    };
    status = await fetch(`https://${host}/indexnow`, request).then(
      (response) => response.status,
      () => 0,
    );
    if (isTaken(status)) break;
  }
  return status;
}

export async function announceTopic(env: IndexNowEnv, key: string): Promise<void> {
  if (!isSilent(env)) await announce([`${SITE}/magazin/${key}/`, `${SITE}/magazin/`]);
}

/** The pages of a sitemap, without its pictures. */
const pagesIn = (sitemap: string) =>
  [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)]
    .map(([, address = ""]) => address)
    .filter((address) => address.startsWith(`${SITE}/`));

const AT_ONCE = 100;
const STATE = "indexnow";

/** Every page of the sitemap once after each change of it, some at a time; null when there is nothing to tell. */
export async function announceSitemap(db: Database, env: IndexNowEnv) {
  if (isSilent(env)) return null;
  const sitemap = await (await env.ASSETS.fetch(new Request(`${SITE}/sitemap.xml`))).text();
  const pages = pagesIn(sitemap);
  const newest =
    sitemap
      .match(/(?<=<lastmod>)[^<]*/g)
      ?.sort()
      .at(-1) ?? "";
  const version = [pages.length, sitemap.length, newest && `<lastmod>${newest}`].join(".");
  const [state] = await db.select({ v: serviceState.v }).from(serviceState).where(eq(serviceState.k, STATE));
  const [told, place] = (state?.v ?? "").split("|");
  const from = told === version ? toInteger(place) : 0;
  const addresses = pages.slice(from, from + AT_ONCE);
  if (!addresses.length) return null;
  const status = await announce(addresses);
  // refused: the same pages again next time
  if (!isTaken(status)) return { status, from };
  const sent = from + addresses.length;
  await saveState(db, STATE, `${version}|${sent}`);
  return { status, sent, of: pages.length };
}
