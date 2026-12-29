import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, expect, it } from "vitest";
import { SITE } from "./local-worker";
import { addBank, BANK, TOPIC_KEYS } from "./reading-local";
import { change, compareWorkers, current, old, onBoth } from "./two-workers";

/** The public pages of the magazine: the same words, addresses and structured data; the classes are Tailwind's now. */
compareWorkers({ tables: ["magazine_bank", "magazine_days", "packages2"] });
/** The files of the site, with a folder's page at its address, like Cloudflare serves them. */
const ASSETS = {
  fetch: async (request: Request) => {
    const { pathname } = new URL(request.url);
    const path = [pathname, `${pathname}/index.html`, `${pathname}.html`]
      .map((name) => join(SITE, name))
      .find((name) => existsSync(name) && statSync(name).isFile());
    return path ? new Response(readFileSync(path)) : new Response("missing", { status: 404 });
  },
};
beforeEach(() =>
  onBoth(async (side) => {
    side.bindings = { ASSETS };
    await addBank(side);
  }),
);

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"' };
const decoded = (text: string) =>
  text.replace(/&#(\d+);|&(amp|lt|gt|quot);/g, (_, code, name) =>
    code ? String.fromCharCode(code) : (NAMED[name] ?? ""),
  );
/** What a reader, a screen reader and a search engine get of a page; not its styles. */
const contentsOf = (page: string) =>
  decoded(page.replace(/<style>[\s\S]*?<\/style>/g, ""))
    .replace(/ (?:class|style)="[^"]*"/g, "")
    .replace(/\s+/g, " ")
    .replace(/> ?</g, ">\n<");

async function compare(path: string) {
  const [expected, result] = await Promise.all([old(), current()].map((side) => side.send(path)));
  const read = async (response: Response | undefined) => {
    const names = ["Content-Type", "Cache-Control", "Location", "X-Content-Type-Options"];
    const headers = Object.fromEntries(names.map((name) => [name, response?.headers.get(name)]));
    return { status: response?.status, headers, text: contentsOf((await response?.text()) ?? "") };
  };
  const answer = await read(result);
  expect(answer, path).toEqual(await read(expected));
  return answer;
}
const PAGES = ["/magazin/", "/llms-full.txt", "/sitemap-magazin.xml", ...TOPIC_KEYS.map((key) => `/magazin/${key}/`)];

it("shows visitors and search engines the published topics", async () => {
  for (const path of PAGES) await compare(path);
  for (const [index, key] of TOPIC_KEYS.entries()) {
    const day = `2026-12-${String(10 + index)}`;
    await change("INSERT INTO magazine_days (day, key, created) VALUES (?, ?, ?)", day, key, day);
  }
  // a topic comes back, and one of tomorrow is not public yet
  await change("INSERT INTO magazine_days (day, key, created) VALUES ('2026-12-21', ?, 'x')", TOPIC_KEYS[1]);
  await change("UPDATE magazine_days SET day = '2099-01-01' WHERE key = ?", TOPIC_KEYS[2]);
  for (const path of PAGES) {
    expect((await compare(path)).status).toBe(path.includes(`/${TOPIC_KEYS[2]}/`) ? 404 : 200);
  }
  const { text } = await compare(`/magazin/${TOPIC_KEYS[1]}/`);
  const data = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(text)?.[1] ?? "");
  expect(data["@graph"]).toHaveLength(4);
});

it("answers other addresses like the files of the site", async () => {
  for (const path of ["/magazin/x", "/magazin/gibt-es-nicht/", "/magazin/A/", "/magazin/a/b/", "/magazin/ä/"]) {
    await compare(path);
  }
});

it("keeps to itself what the language model wrote", async () => {
  const [key = "", other] = TOPIC_KEYS;
  await change(
    "INSERT INTO magazine_days (day, key, created) VALUES ('2026-12-01', ?, 'x'), ('2026-12-02', ?, 'x')",
    key,
    other,
  );
  await change("UPDATE magazine_bank SET by = 'ai' WHERE key = ?", key);
  for (const path of PAGES) expect((await compare(path)).text).not.toContain(`/magazin/${key}/`);
  expect((await compare(`/magazin/${key}/`)).status).toBe(404);
});

it("writes text of the team as text, not as HTML", async () => {
  const [text] = BANK.filter(({ lv }) => lv === "B1");
  const title = `<img src=x onerror=alert(1)> "&' </script><script>alert(1)</script>`;
  const gloss = [{ s: ["x"], l: title, g: "die", ar: title, en: title }];
  const data = { ...text, title, ar: title, paras: [title], sum_ar: title, summary: title, gloss, gram: null, img: "" };
  await change("UPDATE magazine_bank SET data = ? WHERE key = ? AND lv = 'B1'", JSON.stringify(data), text?.key);
  await change("INSERT INTO magazine_days (day, key, created) VALUES ('2026-12-01', ?, 'x')", text?.key);
  for (const path of ["/magazin/", `/magazin/${text?.key}/`]) {
    await compare(path);
    expect(await (await current().send(path)).text()).not.toMatch(/<img src=x|<script>alert/);
  }
});

it("lists the packages the team saved", async () => {
  const names = { ar: "باقة", en: "Plan A1", de: "Paket" };
  const packages = [
    { name: names, price_new: 900, price_old: 1200, duration: { en: "3 months" }, tagline: { en: "Start" } },
    { name: "Nur ein Name", price_new: 500, price_old: 400 },
    { price_new: 10 },
  ];
  for (const [index, item] of packages.entries()) {
    await change(
      "INSERT INTO packages2 (id, sort, active, data) VALUES (?, ?, 1, ?)",
      `p${index}`,
      index,
      JSON.stringify(item),
    );
  }
  expect((await compare("/llms-full.txt")).text).toContain(
    "Plan A1: 900 EGP (regular price 1200 EGP), 3 months – Start",
  );
});
