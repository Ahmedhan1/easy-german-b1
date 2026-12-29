import { expect, test } from "vitest";
import { articleWriter, isArticle } from "../../scripts/articles";

const PAGE = `<!doctype html>
<html lang="ar" dir="rtl" data-force-lang="ar"><head><title>Akkusativ</title><script type="application/ld+json">{"@type":"Article"}</script>
<script src="/assets/i18n.js?v=1a"></script><link rel="stylesheet" href="/assets/site.css?v=1a">
<style>.lh{color:#fff}</style><link rel="stylesheet" href="/assets/landing.css?v=1a"><link rel="stylesheet" href="/assets/ds.css?v=1a"><link rel="stylesheet" href="/assets/pub.css?v=1a">
</head><body class="pubp"><h1>Der Akkusativ</h1><script src="/assets/pub.js?v=1a" defer></script><script src="/assets/site.js?v=1a"></script><script>DD.mount();</script></body></html>`;

const frame = (name: string) => ({
  top: `<header>${name}</header>`,
  bottom: `<footer>${name}</footer>`,
  offer: `<p>${name}</p>`,
});
const writer = () =>
  articleWriter(
    { ar: frame("ar"), en: frame("en"), de: frame("de") },
    (name) => `build/${name.replace(/\W/g, "-")}`,
    () => new Set(["build/react.js"]),
    async () => "<script>redirect()</script>",
  );

test("an article gets the frame of its language and loses the old scripts and style sheets", async () => {
  const html = (await writer())(PAGE);
  expect(html).toContain('<header>ar</header></div><div id="main" role="main"><h1>Der Akkusativ</h1></div>');
  expect(html).toContain("<footer>ar</footer>");
  expect(html).toContain('<template id="offer"><p>ar</p></template>');
  expect(html).toContain("<style>@layer article{.lh{color:#fff}}</style>");
  expect(html).toContain('{"@type":"Article"}');
  expect(html).not.toContain("/assets/");
  expect(html).not.toContain("DD.");
  expect(html.indexOf("redirect()")).toBeLessThan(html.indexOf("</head>"));
});

test("a page with its own <main> keeps it, and one without landing.css keeps the colours of the site", async () => {
  const own = PAGE.replace("<h1>Der Akkusativ</h1>", "<main><h1>A</h1></main>").replace(/<link[^>]*landing[^>]*>/, "");
  const html = (await writer())(own);
  expect(html).not.toContain('id="main"');
  expect(html).toContain("--bg:inherit");
  expect((await writer())(PAGE)).not.toContain("--bg:inherit");
});

test("a page with a script of its own is no article", () => {
  expect(isArticle(PAGE)).toBe(true);
  expect(isArticle(PAGE.replace("</body>", "<script>more()</script></body>"))).toBe(false);
  expect(isArticle(PAGE.replace(' data-force-lang="ar"', ""))).toBe(false);
});
