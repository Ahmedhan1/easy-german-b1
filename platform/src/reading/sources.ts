import { sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { readingBriefs } from "../db/schema";
import { timestamp } from "../shared/values";

/**
 * Where the facts of the articles come from: pages of the German Wikipedia whose licence allows it. The German Wikinews
 * closed in May 2026 and only stays valid for what the team typed in.
 */
export interface Source {
  name: string;
  url: string;
  lic: string;
  lic_url: string;
  /** 1: from the news of the main page. */
  news?: number;
  pic?: Picture;
}
interface Picture {
  url: string;
  by: string;
  lic: string;
  page: string;
}

const WIKIPEDIA = "https://de.wikipedia.org";
const LICENCES: Record<string, { name: string; path: string } | undefined> = {
  "de.wikipedia.org": { name: "CC BY-SA 4.0", path: "/licenses/by-sa/4.0" },
  "de.wikinews.org": { name: "CC BY 2.5", path: "/licenses/by/2.5" },
};
const CREATIVE_COMMONS = "https://creativecommons.org";
export const licenceAddress = (licence: string) =>
  `${CREATIVE_COMMONS}/licenses/${licence === "CC BY 2.5" ? "by/2.5" : "by-sa/4.0"}/`;
export const wikipediaSource = (title: string): Source => ({
  name: `Wikipedia – ${title}`,
  url: `${WIKIPEDIA}/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`,
  lic: "CC BY-SA 4.0",
  lic_url: licenceAddress("CC BY-SA 4.0"),
});

/** Whether an article may be written from this page: a page of these two sites with the licence it really has. */
export function isAllowedSource({ url, lic, lic_url }: Partial<Source>): boolean {
  const page = URL.parse(url ?? "");
  const licence = page && LICENCES[page.hostname];
  if (!licence || page.protocol !== "https:" || !/^\/wiki\/.+/.test(page.pathname)) return false;
  if (page.username || page.password || page.port || lic !== licence.name) return false;
  if (!lic_url) return true;
  const address = URL.parse(lic_url);
  if (address?.origin !== CREATIVE_COMMONS || address.username || address.password) return false;
  const { pathname } = address;
  return [licence.path, `${licence.path}/`].includes(pathname) || pathname.startsWith(`${licence.path}/deed.`);
}

/** Topics that do not belong on a learning platform for these readers. */
const BLOCKED_WORDS =
  /(^|[^a-zäöüß])(mord|ermord|getötet|töt|tote[nr]?(?![a-zäöüß])|leiche|bombe|schie(ß|ss)|erschoss|hinricht|bier|wein(?!en|t|acht)|whisky|wodka|schnaps|rausch(?!en)|droge|kokain|sex(?!t)|pride|wetten?(?![a-zäöüß])|haft(?![a-zäöüß])|gay|erotik)/i;
const BLOCKED_PARTS =
  /krieg|waffe|gewalt(?!ig)|terror|attentat|anschlag|massaker|folter|völkermord|holocaust|konzentrationslager|ghetto|nationalsozial|nazi|militär|kampfflug|panzer|explosion|vergewalt|missbrauch|epstein|selbstmord|suizid|alkohol|brauerei|weingut|cannabis|homosexu|lesbisch|schwul|queer|lgbt|transgender|porno|prostitu|kasino|spielbank|glücksspiel|sportwette/i;
export const isBlocked = (text: string) => BLOCKED_WORDS.test(text) || BLOCKED_PARTS.test(text);

const CATEGORY_WORDS: [RegExp, string][] = [
  [/fußball|olympi|meisterschaft|turnier|tennis|sportler|weltmeister|liga/i, "Sport"],
  [/künstliche intelligenz|\bki\b|roboter/i, "KI"],
  [/computer|software|internet|smartphone|technik|technolog|rakete|satellit|raumfahrt/i, "Technologie"],
  [/klima|umwelt|energie|emission|wetter|hochwasser/i, "Umwelt"],
  [/forsch|wissenschaft|studie|entdeck|astronom|physik|chemie|biolog/i, "Wissenschaft"],
  [/krankenhaus|gesundheit|medizin|krankheit|impf|arzt/i, "Gesundheit"],
  [/wirtschaft|unternehmen|firma|markt|euro|bank|preis|handel/i, "Wirtschaft"],
  [/schule|universität|studium|bildung|lehrer/i, "Bildung"],
  [/musik|film|theater|museum|kunst|maler|literatur|roman|dichter|komponist/i, "Kultur"],
  [/tier|pflanze|wald|vogel|insekt|gebirge|fluss|natur/i, "Natur"],
  [/jahrhundert|kaiser|könig|mittelalter|antike|gegründet|historisch|dynastie/i, "Geschichte"],
  [/reise|tourist|stadt|insel|urlaub/i, "Reisen"],
  [/essen|küche|lebensmittel|ernährung|gericht|rezept/i, "Ernährung"],
  [/wahl|regierung|minister|parlament|partei|präsident/i, "Politik"],
];
const categoryOf = (text: string) => CATEGORY_WORDS.find(([words]) => words.test(text))?.[1] ?? "Gesellschaft";
/** These keep the photo of their category. */
const WITHOUT_PICTURE = ["Kultur", "Unterhaltung", "Gesundheit", "Sport"];

const PATIENCE_MS = 8000;
async function readWiki<T>(address: string): Promise<T> {
  const headers = {
    "User-Agent": "DabeiDeutschReader/1.0 (https://dabeideutsch.com)",
    "Api-User-Agent": "DabeiDeutschReader/1.0",
  };
  const response = await fetch(address, { headers, signal: AbortSignal.timeout(PATIENCE_MS) });
  if (!response.ok) throw new Error(`wiki ${response.status}`);
  return (await response.json()) as T;
}
const queryWiki = <T>(parameters: Record<string, string>) =>
  readWiki<T>(`${WIKIPEDIA}/w/api.php?${new URLSearchParams({ format: "json", formatversion: "2", ...parameters })}`);

const LAST_SECTIONS = /\n(?:Quellen|Einzelnachweise|Weblinks|Literatur|Siehe auch|Anmerkungen)\n/;
/** The text of a page without its references and links; empty when there is none. */
export async function pageText(title: string): Promise<string> {
  try {
    const { query } = await queryWiki<{ query?: { pages?: { extract?: string }[] } }>({
      ...{
        action: "query",
        prop: "extracts",
        explaintext: "1",
        exsectionformat: "plain",
        redirects: "1",
        titles: title,
      },
    });
    const [text = ""] = (query?.pages?.[0]?.extract ?? "").split(LAST_SECTIONS);
    return text.replace(/\n{3,}/g, "\n\n").trim();
  } catch {
    return "";
  }
}

const withoutComments = (wikitext: string) => wikitext.replace(/<!--[\s\S]*?-->/g, "");
const SOFT_HYPHENS = /&shy;|\u00ad/g;
/** The plain text of a line of wikitext. */
const plainText = (wikitext: string) =>
  withoutComments(wikitext)
    .replace(/<small>[\s\S]*?<\/small>/g, "")
    .replace(/\{\{[^{}]*\}\}/g, "")
    .replace(/\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(SOFT_HYPHENS, "")
    .replace(/&nbsp;/g, " ")
    .replace(/'{2,}/g, "")
    .replace(/\s+/g, " ")
    .trim();
/** The pages a line of wikitext links to, in order. */
const linksIn = (wikitext: string) =>
  [...withoutComments(wikitext).matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)]
    .map(([, page = ""]) => page.replace(SOFT_HYPHENS, "").trim())
    .filter((page) => page && !/^(Datei|File|Bild|Kategorie|Wikipedia|Spezial):/i.test(page));

interface ImageInfo {
  thumburl?: string;
  width?: number;
  height?: number;
  descriptionurl?: string;
  extmetadata?: { LicenseShortName?: { value?: string }; Artist?: { value?: string } };
}
const REUSABLE = /^(CC0|CC BY(-SA)? \d|Public domain|PDM)/i;
const SMALLEST_WIDTH = 800;
/** The main picture of a page, when it is large enough, not upright and its licence allows using it again. */
async function pictureOf(title: string): Promise<Picture | null> {
  const page = { action: "query", redirects: "1" };
  const main = await queryWiki<{ query?: { pages?: { pageimage?: string }[] } }>({
    ...{ ...page, prop: "pageimages", piprop: "name", titles: title },
  });
  const file = main.query?.pages?.[0]?.pageimage;
  if (!file || !/\.jpe?g$/i.test(file)) return null;
  const image = await queryWiki<{ query?: { pages?: { imageinfo?: ImageInfo[] }[] } }>({
    ...{ ...page, prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "960", titles: `Datei:${file}` },
  });
  const info = image.query?.pages?.[0]?.imageinfo?.[0];
  const { thumburl: url = "", width = 0, height = 0, descriptionurl = "", extmetadata } = info ?? {};
  const licence = extmetadata?.LicenseShortName?.value ?? "";
  if (!REUSABLE.test(licence) || !url.startsWith("https://upload.wikimedia.org/")) return null;
  if (width < SMALLEST_WIDTH || width < height) return null;
  const by = plainText(extmetadata?.Artist?.value ?? "").slice(0, 120);
  return { url, by, lic: licence.slice(0, 40), page: descriptionurl.slice(0, 300) };
}

interface Candidate {
  title: string;
  /** What the main page says about it. */
  lead: string;
  news: 0 | 1;
}
const WEEKDAYS = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const MOST_READ = 12;
const SHORTEST_LEAD = 20;

/** The pages of today: the news of the main page, then «Schon gewusst?», then the most read ones. */
async function candidates(): Promise<Candidate[]> {
  const now = new Date();
  const day = now.toISOString().slice(0, 10).replaceAll("-", "/");
  const wikitext = async (page: string) => {
    const parameters = { action: "parse", prop: "wikitext", page };
    const answer = await queryWiki<{ parse?: { wikitext?: string } }>(parameters).catch(() => null);
    return answer?.parse?.wikitext ?? "";
  };
  const [news, facts, feed] = await Promise.all([
    wikitext("Wikipedia:Hauptseite/Aktuelles"),
    wikitext(`Wikipedia:Hauptseite/Schon gewusst/${WEEKDAYS[now.getUTCDay()]}`),
    readWiki<{ mostread?: { articles?: { titles?: { normalized?: string } }[] } }>(
      `${WIKIPEDIA}/api/rest_v1/feed/featured/${day}`,
    ).catch(() => null),
  ]);
  const linesOf = (page: string, isNews: 0 | 1) =>
    page.split("\n").flatMap((line): Candidate[] => {
      const links = line.startsWith("*") ? linksIn(line) : [];
      const title = isNews ? links.at(-1) : links[0];
      const lead = plainText(line.slice(1));
      return title && lead.length > SHORTEST_LEAD ? [{ title, lead, news: isNews }] : [];
    });
  const read = (feed?.mostread?.articles ?? []).slice(0, MOST_READ).map(({ titles }) => titles?.normalized ?? "");
  return [
    ...linesOf(news, 1),
    ...linesOf(facts, 0),
    ...read.filter(Boolean).map((title): Candidate => ({ title, lead: "", news: 0 })),
  ];
}

const LEVELS_IN_TURN = ["A2", "B1", "A1", "B2", "C1"];
const DAY_MS = 86_400_000;
const LONGEST_TEXT = 3500;
const SHORTEST_TEXT = 300;

/** The addresses that are the source of a brief already. */
async function usedAddresses(db: Database, addresses: readonly string[]): Promise<Set<string>> {
  const rows = await db
    .select({ url: sql<string>`l.value` })
    .from(sql`json_each(${JSON.stringify(addresses)}) l`)
    .where(sql`EXISTS (SELECT 1 FROM ${readingBriefs} WHERE instr(src, json_quote(l.value)) > 0)`);
  return new Set(rows.map(({ url }) => url));
}

/** Collects the facts for so many new articles; returns how many were found. */
export async function collectBriefs(db: Database, count: number): Promise<number> {
  const found = (await candidates()).map((candidate) => ({ ...candidate, source: wikipediaSource(candidate.title) }));
  const used = await usedAddresses(
    db,
    found.map(({ source }) => source.url),
  );
  const day = Math.floor(Date.now() / DAY_MS);
  let added = 0;
  for (const { title, lead, news, source } of found) {
    if (added >= count) break;
    if (used.has(source.url) || isBlocked(`${title} ${lead}`) || !isAllowedSource(source)) continue;
    const text = (await pageText(title)).slice(0, LONGEST_TEXT);
    const facts = (lead ? `${news ? "Aktuelle Nachricht: " : ""}${lead}\n\n` : "") + text;
    if (text.length < SHORTEST_TEXT || isBlocked(facts)) continue;
    const cat = categoryOf(`${title} ${facts.slice(0, 900)}`);
    const pic = WITHOUT_PICTURE.includes(cat) ? null : await pictureOf(title).catch(() => null);
    await db.insert(readingBriefs).values({
      ...{ created: timestamp(), topic: (lead || title).slice(0, 160), cat, facts },
      lv: LEVELS_IN_TURN[(day + added) % LEVELS_IN_TURN.length],
      src: JSON.stringify({ ...source, news, ...(pic && { pic }) }),
    });
    used.add(source.url);
    added++;
  }
  return added;
}
