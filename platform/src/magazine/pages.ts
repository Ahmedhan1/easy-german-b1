import { and, desc, eq, lte, ne, sql } from "drizzle-orm";
import type { Context } from "hono";
import { html, raw } from "hono/html";
import type { Api } from "../api/context";
import type { Database } from "../db/client";
import { magazineBank, magazineDays } from "../db/schema";
import type { Localized } from "../shared/languages";
import { SITE } from "../shared/site";
import { today } from "../shared/values";
import { packagesOnSale, packagesQuery, type SoldPackage } from "../shop/packages";
import { BY_MODEL, type MagazineText } from "./publish";

/**
 * The magazine for visitors and search engines: the B1 text of every published topic, only those the team wrote. The page
 * around them is a file of the site; its head and its contents are filled in here.
 */
const LATEST = 60;
const MORE = 6;
const IN_STRUCTURED_DATA = 30;
const IN_SITEMAP = 1000;
const IN_FACTS = 14;

interface Topic extends MagazineText {
  day: string;
}

const isPublic = () =>
  and(eq(magazineBank.key, magazineDays.key), eq(magazineBank.lv, "B1"), ne(magazineBank.by, BY_MODEL));

/** The latest topics, each once with its last day. */
const topicsQuery = (db: Database, count: number) =>
  db
    .select({ day: sql<string>`MAX(${magazineDays.day})`.as("day"), data: magazineBank.data })
    .from(magazineDays)
    .innerJoin(magazineBank, isPublic())
    .where(lte(magazineDays.day, today()))
    .groupBy(magazineDays.key)
    .orderBy(desc(sql`MAX(${magazineDays.day})`))
    .limit(count);
const topicOf = ({ day, data }: { day: string; data: string }): Topic => ({ ...JSON.parse(data), day });

const HEADERS = { "Cache-Control": "public, max-age=600", "X-Content-Type-Options": "nosniff" };
const answer = (text: string, type: string) =>
  new Response(text, { headers: { ...HEADERS, "Content-Type": `${type}; charset=utf-8` } });

const fileOf = async ({ env, req }: Context<Api>, path: string) =>
  (await env.ASSETS.fetch(new Request(new URL(path, req.url).href))).text();

const pageOf = (key: string) => `${SITE}/magazin/${key}/`;
const pictureOf = ({ img }: MagazineText) => {
  if (!img) return "/assets/og.jpg";
  return img.startsWith("/") ? img : `/learn/img/${img}.webp`;
};
const wordOf = ({ g, l }: { g?: string; l: string }) => (g ? `${g} ${l}` : l);

interface Page {
  title: string;
  description: string;
  address: string;
  image: string;
  data: object[];
  body: ReturnType<typeof html>;
}

const headOf = ({ title, description, address, image, data }: Page) => html`<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${address}">
<meta property="og:type" content="article"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="${address}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}">
<link rel="alternate" type="text/plain" href="/llms-full.txt" title="llms-full.txt">
<script type="application/ld+json">${raw(
  JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c"),
)}</script>`;

async function filled(c: Context<Api>, page: Page): Promise<Response> {
  const [file, head, body] = [await fileOf(c, "/magazin/"), String(await headOf(page)), String(await page.body)];
  return answer(
    file
      .replace(/<!--mag:head-->[\s\S]*?<!--\/mag:head-->/, () => head)
      .replace(/<!--mag:body-->[\s\S]*?<!--\/mag:body-->/, () => body),
    "text/html",
  );
}

const ORGANISATION = {
  "@type": "EducationalOrganization",
  "@id": `${SITE}/#org`,
  name: "dabei Deutsch",
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
};
const US = { "@id": ORGANISATION["@id"] };

const cards = (topics: readonly Topic[]) =>
  html`<div class="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-[18px]">${topics.map(
    (topic) =>
      html`<a class="card text-inherit no-underline" href="/magazin/${topic.key}/"><img class="aspect-3/2 h-auto w-full rounded-[12px] object-cover" src="${pictureOf(topic)}" alt="" loading="lazy" width="300" height="200"><p class="small muted mx-0 mt-2 mb-0">${topic.day} · A1–C1</p><h3 lang="de" dir="ltr" class="mx-0 my-1 text-start">${topic.title}</h3><p class="m-0">${topic.ar}</p></a>`,
  )}</div>`;

async function overviewPage(c: Context<Api>): Promise<Response> {
  const topics = (await topicsQuery(c.var.db, LATEST)).map(topicOf);
  const address = `${SITE}/magazin/`;
  const items = topics.slice(0, IN_STRUCTURED_DATA).map(({ key, title }, index) => ({
    ...{ "@type": "ListItem", position: index + 1, url: pageOf(key), name: title },
  }));
  return filled(c, {
    title: "نصوص ألماني للقراءة مع الترجمة والكلمات – موضوع جديد كل يوم | dabei Deutsch",
    description:
      "نصوص ألماني قصيرة عن الحياة في ألمانيا، كل يوم موضوع جديد: نص B1 مجاني مع ملخص عربي وجدول كلمات وقاعدة، ونفس الموضوع بمستويات A1 وA2 وB2 وC1 داخل المنصة.",
    ...{ address, image: `${SITE}/assets/og.jpg` },
    data: [
      ORGANISATION,
      {
        ...{ "@type": "CollectionPage", name: "Deutsch lesen: jeden Tag ein Thema", url: address },
        ...{ inLanguage: ["de", "ar"], isPartOf: US },
      },
      { "@type": "ItemList", itemListElement: items },
    ],
    body: html`<section class="lh"><div class="wrap"><div class="crumb"><a href="/">dabei Deutsch</a> › المجلة اليومية</div><h1>نصوص ألماني للقراءة: موضوع جديد كل يوم</h1><p>نص قصير عن الحياة في ألمانيا مع ملخص بالعربي وجدول كلمات وقاعدة واحدة. نص B1 مجاني هنا، ونفس الموضوع بخمسة مستويات مع الصوت والأسئلة داخل المنصة.</p><div class="mt-[22px] flex flex-wrap gap-2.5"><a class="btn gold" href="/test/">اختبر مستواك مجانًا</a><a class="btn ghost text-white" href="/#packages">شاهد الباقات</a></div></div></section><section class="pt-10"><div class="wrap">${cards(topics)}</div></section>`,
  });
}

/** What search engines read about a topic. */
const topicData = (topic: Topic, first: string, image: string) => {
  const { key, title, summary, sum_ar, gram, cat, paras, gloss = [], day } = topic;
  const address = pageOf(key);
  const path = [
    ["dabei Deutsch", `${SITE}/`],
    ["المجلة اليومية", `${SITE}/magazin/`],
    [title, address],
  ];
  return [
    ORGANISATION,
    {
      ...{ "@type": ["Article", "LearningResource"], headline: title, description: summary, abstract: sum_ar },
      ...{ inLanguage: "de", educationalLevel: "B1", learningResourceType: "reading text", teaches: gram?.t },
      ...{ about: cat, image, datePublished: first, dateModified: day, mainEntityOfPage: address },
      ...{ isAccessibleForFree: true, author: US, publisher: US, articleBody: paras.join("\n\n") },
    },
    {
      ...{ "@type": "DefinedTermSet", name: `Wortschatz: ${title}` },
      hasDefinedTerm: gloss.map((word) => ({
        ...{ "@type": "DefinedTerm", name: wordOf(word), description: `${word.ar} / ${word.en}` },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: path.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })),
    },
  ];
};

const CELL = "border-b border-(--line) px-2 py-[9px] text-start max-sm:px-1 max-sm:text-[14px]";
const HEADING = "mt-0 text-[22px]";
const GERMAN = "de text-[19px]/[1.85]";
const BOX = "card mx-0 my-[18px]";

function topicBody(topic: Topic, others: readonly Topic[]) {
  const { title, ar, sum_ar, paras, gloss = [], gram } = topic;
  const words = gloss.map(
    (word) =>
      html`<tr><td class="${CELL}" lang="de"><bdi>${wordOf(word)}</bdi></td><td class="${CELL}">${word.ar}</td><td class="${CELL}" lang="en"><bdi>${word.en}</bdi></td></tr>`,
  );
  const rule =
    gram &&
    html`<div class="card"><h2 class="${HEADING}">القاعدة: <bdi lang="de">${gram.t}</bdi></h2><p>${gram.ar}</p><p class="${GERMAN}" lang="de" dir="ltr">${gram.ex}</p></div>`;
  return html`<section class="lh"><div class="wrap"><div class="crumb"><a href="/">dabei Deutsch</a> › <a href="/magazin/">المجلة اليومية</a></div><span class="lvb mt-3.5">B1</span><h1 lang="de" dir="ltr" class="text-start">${title}</h1><p>${ar}</p></div></section>
<section class="pt-9"><div class="wrap mx-auto"><img class="h-auto w-full rounded-[16px]" src="${pictureOf(topic)}" alt="${title}" width="860" height="574" fetchpriority="high"><div class="${BOX}"><h2 class="${HEADING}">عن ماذا يتحدث النص؟</h2><p>${sum_ar}</p></div>
<article lang="de" dir="ltr">${paras.map((paragraph) => html`<p class="${GERMAN}">${paragraph}</p>`)}</article>
<div class="${BOX}"><h2 class="${HEADING}">كلمات النص</h2><table class="w-full border-collapse"><thead><tr><th class="${CELL}">Deutsch</th><th class="${CELL}">العربية</th><th class="${CELL}">English</th></tr></thead><tbody>${words}</tbody></table></div>
${rule}
<div class="${BOX} bg-[linear-gradient(135deg,#FFF4CC,#fff)] text-center"><h2 class="${HEADING}">نفس الموضوع بمستوى A1 وA2 وB2 وC1</h2><p>داخل المنصة تسمع النص بصوت ألماني، وتضغط على أي كلمة لمعناها، وتجيب عن الأسئلة، وتكتب رأيك فيُصحَّح.</p><a class="btn gold" href="/account/#register">أنشئ حسابًا مجانيًا</a> <a class="btn navy" href="/test/">اختبر مستواك</a></div>
${others.length > 0 && html`<h2 class="text-[24px]">مواضيع أخرى</h2>${cards(others)}`}</div></section>`;
}

async function topicPage(c: Context<Api>, key: string): Promise<Response> {
  const { db } = c.var;
  const [latest, [row]] = await db.batch([
    topicsQuery(db, MORE + 1),
    db
      .select({
        first: sql<string>`MIN(${magazineDays.day})`.as("first"),
        day: sql<string>`MAX(${magazineDays.day})`.as("day"),
        data: magazineBank.data,
      })
      .from(magazineDays)
      .innerJoin(magazineBank, isPublic())
      .where(and(eq(magazineDays.key, key), lte(magazineDays.day, today())))
      .groupBy(magazineDays.key),
  ]);
  if (!row) {
    return new Response(await fileOf(c, "/404"), {
      status: 404,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  const topic = topicOf(row);
  const { title, ar, summary, gloss = [] } = topic;
  const others = latest.map(topicOf).filter((other) => other.key !== key);
  const image = SITE + pictureOf(topic);
  return filled(c, {
    title: `${title} – نص ألماني B1 مع الترجمة والكلمات | dabei Deutsch`,
    description: `${ar}: نص ألماني مستوى B1 مع ملخص عربي و${gloss.length} كلمة مشروحة وقاعدة. ${summary}`.slice(0, 300),
    ...{ address: pageOf(key), image, data: topicData(topic, row.first, image) },
    body: topicBody(topic, others.slice(0, MORE)),
  });
}

const inEnglish = (value: unknown) => {
  const text = value as Localized | undefined;
  return (typeof text === "object" && text !== null ? text.en : text) ?? "";
};
function packageLine(item: SoldPackage): string {
  const [price, before] = [Number(item.price_new) || 0, Number(item.price_old) || 0];
  const usually = before > price ? ` (regular price ${before} EGP)` : "";
  const duration = inEnglish(item.duration);
  const tagline = inEnglish(item.tagline);
  const name = inEnglish(item.name) || item.id.toUpperCase();
  return `- ${name}: ${price} EGP${usually}${duration && `, ${duration}`}${tagline && ` – ${tagline}`}`;
}

/** Facts for language models: what the platform is, today's prices and the latest free texts. */
async function factsFile(c: Context<Api>): Promise<Response> {
  const { db } = c.var;
  const [facts, [packages, latest]] = await Promise.all([
    fileOf(c, "/llms.txt"),
    db.batch([packagesQuery(db), topicsQuery(db, IN_FACTS)]),
  ]);
  const texts = latest.map(topicOf).map(({ title, key, summary }) => `- [${title}](${pageOf(key)}): ${summary}`);
  const parts = [
    facts.trim(),
    `## Current packages and prices (Egypt, in Egyptian pounds; updated ${today()})`,
    packagesOnSale(packages).map(packageLine).join("\n"),
    `Visitors in other countries see prices in their own currency on ${SITE}/#packages`,
    "## Latest free reading texts (German B1 with Arabic word list)",
    texts.join("\n") || `- ${SITE}/magazin/`,
  ];
  return answer(`${parts.join("\n\n")}\n`, "text/plain");
}

async function sitemap({ var: { db } }: Context<Api>): Promise<Response> {
  const topics = (await topicsQuery(db, IN_SITEMAP)).map(topicOf);
  const pages = topics.map(({ key, day }) => `<url><loc>${pageOf(key)}</loc><lastmod>${day}</lastmod></url>`);
  const overview = `<url><loc>${SITE}/magazin/</loc><lastmod>${topics[0]?.day ?? today()}</lastmod><changefreq>daily</changefreq></url>`;
  return answer(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[overview, ...pages].join("\n")}
</urlset>
`,
    "application/xml",
  );
}

const LOCAL = ["localhost", "127.0.0.1"];

/**
 * Made once in ten minutes and data centre: they are the same for everybody, and the visits of search engines do not read
 * the database. When something goes wrong, the file of the site stands in.
 */
const kept =
  (make: (c: Context<Api>) => Promise<Response>, fallback: string) =>
  async (c: Context<Api>): Promise<Response> => {
    const { hostname, pathname } = new URL(c.req.url);
    const cache = LOCAL.includes(hostname) ? undefined : caches.default;
    const key = `https://${hostname}${pathname}`;
    const known = await cache?.match(key).catch(() => undefined);
    if (known) return known;
    try {
      const response = await make(c);
      if (cache && response.ok) {
        c.executionCtx.waitUntil(cache.put(key, response.clone()).catch(() => undefined));
      }
      return response;
    } catch (error) {
      console.error("magazine page", error);
      return c.env.ASSETS.fetch(new Request(new URL(fallback, c.req.url).href));
    }
  };

export const magazinePages = kept(async (c) => {
  const { pathname } = new URL(c.req.url);
  const [isPage, key, end] = /^\/magazin\/(?:([a-z0-9-]{1,40})(\/?))?$/.exec(pathname) ?? [];
  if (isPage === undefined) return c.env.ASSETS.fetch(c.req.raw);
  if (key && !end) return new Response(null, { status: 301, headers: { Location: `${pathname}/` } });
  return key ? topicPage(c, key) : overviewPage(c);
}, "/magazin/");
export const magazineFacts = kept(factsFile, "/llms.txt");
export const magazineSitemap = kept(sitemap, "/404");
