/**
 * The articles of the site (grammar, exams, guides, courses, the magazine): written HTML that search engines and visitors
 * read without any script. The old pages got their header, their footer and a <main> from a script; here they are in the
 * HTML from the beginning, and React is loaded when a visitor opens a menu.
 */
import type { Language } from "../src/shared/languages";

const MOUNT = /<script>\s*DD\.mount\(\);\s*<\/script>/;
const styleSheet = (name: string) => new RegExp(`<link rel="stylesheet" href="/assets/${name}\\.css\\?v=\\w+">`);
const script = (name: string) => new RegExp(`<script src="/assets/${name}\\.js\\?v=\\w+"(?: defer)?></script>`);

/** landing.css gives the body colours of its own; a page without it keeps those of site.css. */
const ROOT_COLOURS = `html>body{${["deep", "ink", "navy2", "gold", "bg", "line"].map((name) => `--${name}:inherit`).join(";")}}`;

/** The scripts of the pronunciation course and of the two job forms: src/web/content has them now. */
const COURSE =
  /<script src="\/test\/speak\.js\?v=\w+"><\/script>\s*<script>(?:(?!<\/script>).)*"dd_phon"(?:(?!<\/script>).)*<\/script>/s;
const JOB_FORMS =
  /<script>(?:(?!<\/script>).)*await DD\.mount\(\);(?:(?!<\/script>).)*"Train to Hire(?:(?!<\/script>).)*<\/script>/s;
/** `.say` is a round button in the style sheet of the grammar pages, which the course never had. */
const COURSE_CLASS = /(?<=class="btn soft sm )say(?=")|(?<=\.)say(?=\{direction)/g;
export const withoutOwnScripts = (html: string) =>
  COURSE.test(html)
    ? html.replace(COURSE, "").replace(COURSE_CLASS, "word")
    : html.replace(JOB_FORMS, "<script>DD.mount();</script>");

/** A page whose only script is the frame of the site. */
export const isArticle = (html: string) =>
  MOUNT.test(html) && html.match(/<script>/g)?.length === 1 && html.includes("data-force-lang");

function replaced(html: string, pattern: RegExp | string, text: string): string {
  const result = html.replace(pattern, () => text);
  if (result === html) throw new Error(`an article without ${pattern}`);
  return result;
}

/** The header and the footer for each language of an article (src/web/content/frames.tsx). */
type Frames = Record<Language, { top: string; bottom: string; offer: string }>;

export async function articleWriter(
  frames: Frames,
  fileOf: (name: string) => string,
  filesOf: (name: string) => Set<string>,
  inlineScript: (name: string) => Promise<string>,
) {
  const link = (name: string) => `<link rel="stylesheet" href="/${fileOf(name)}">`;
  const main = "content/main.ts";
  const preloads = [...filesOf(main)].filter((file) => file !== fileOf(main));
  // the text is there without them: pictures and fonts go first on a slow line
  const later = (tag: string) => tag.replace(" crossorigin", ' fetchpriority="low" crossorigin');
  const scripts =
    preloads.map((file) => later(`<link rel="modulepreload" crossorigin href="/${file}">`)).join("") +
    later(`<script type="module" crossorigin src="/${fileOf(main)}"></script>`);
  const redirect = await inlineScript("content/right-version.ts");
  return function asArticle(html: string): string {
    const page = /data-force-lang="(\w+)"/.exec(html)?.[1] as Language;
    const { top, bottom, offer } = frames[page];
    let result = replaced(html, script("i18n"), redirect);
    result = replaced(result, styleSheet("site"), link("content/site.css"));
    if (!styleSheet("landing").test(html))
      result = replaced(result, "</head>", `<style>${ROOT_COLOURS}</style></head>`);
    // one file in the place of the last of them: a later style of the page stays stronger
    const others = ["pub", "ds", "landing"].filter((name) => styleSheet(name).test(html));
    const positions = others.map((name) => html.search(styleSheet(name)));
    for (const [index, name] of others.entries())
      result = result.replace(
        styleSheet(name),
        positions[index] === Math.max(...positions) ? link("content/content.css") : "",
      );
    for (const name of ["pub", "site"]) result = result.replace(script(name), "");
    result = result.replace(/<style>(.*?)<\/style>/gs, (_, rules: string) => `<style>@layer article{${rules}}</style>`);
    if (others.length === 0) result = replaced(result, "</head>", `${link("content/content.css")}</head>`);
    const [open, close] = result.includes("<main") ? ["", ""] : ['<div id="main" role="main">', "</div>"];
    result = replaced(result, /(?<=<body[^>]*>)/, `<div id="top" class="contents">${top}</div>${open}`);
    result = replaced(
      result,
      MOUNT,
      `${close}<div id="bottom" class="contents">${bottom}</div><template id="offer">${offer}</template>${scripts}`,
    );
    // a wide table scrolls: also with the keyboard
    result = result.replaceAll('<div class="tw">', '<div class="tw" tabindex="0">');
    if (/\/assets\/(?:site|i18n|pub)\.js|\bDD\./.test(result))
      throw new Error("an article still needs the old scripts");
    return result;
  };
}
