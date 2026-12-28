/**
 * Puts the deployable site together in dist/:
 *
 *   1. the existing site (10_platform/public) without the media library, the Worker, the admin area and the pages written anew here
 *   2. its scripts and styles minified; names that other files use are kept
 *   3. app.js of the student app ready for the views written anew (app-hook.ts), its rarely opened parts loaded later
 *   4. the fonts of the public reading pages asked for early
 *
 * `vite build` then adds the new pages. With --staging the copy tells search engines to stay away.
 */
import { cpSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { transform } from "esbuild";
import { isMediaPath } from "../src/edge/media-paths";
import { withAppHook, withBellHook, withDayHook, withLessonsHook, withPlanHook } from "./app-hook";
import { withLaterScripts } from "./later-scripts";
import { PAGES } from "./pages";

// a link would be copied as a link, and the steps below would then change the originals
const SOURCE = realpathSync(join(import.meta.dir, "../../10_platform/public"));
const TARGET = join(import.meta.dir, "../dist");
const NOT_COPIED = new Set([
  "/_worker.js",
  "/_routes.json",
  ...["active", "arcade", "fx", "life", "lod", "recall"].map((name) => `/arcade/${name}.js`),
  ...["active", "arcade", "life", "lod"].map((name) => `/arcade/${name}.css`),
  "/arcade/index.html",
  ...["flight.css", "flight.js", "index.html", "letters.js", "sky.webp"].map((name) => `/arcade/sternpost/${name}`),
  ...["index.html", "kurier.css", "kurier.js", "words.json"].map((name) => `/arcade/kurier/${name}`),
  "/arcade/sfx.js",
  ...["chronicle.js", "game.css", "game.js", "index.html", "three.mjs", "world.js"].map(
    (name) => `/arcade/drache/${name}`,
  ),
  ...["coast", "frontier", "isles", "kingdom", "models", "sky", "storm", "valley"].map(
    (name) => `/arcade/krone/${name}.js`,
  ),
  ...["index.html", "kingdom.css"].map((name) => `/arcade/krone/${name}`),
  "/cert/index.html",
  "/assets/vendor/qrcode.min.js",
  ...["home.css", "landing.css", "mini-lesson.js", "pub.css", "pub.js"].map((name) => `/assets/${name}`),
  "/shop/covers.js",
  "/shop/flow.css",
  "/shop/flow.js",
  "/test/bank.js",
  "/test/score.js",
  "/test/test.js",
  ...Object.values(PAGES).map((file) => `/${file}`),
]);

const NEW_FILES_HEADERS = `
# files of the new pages: the name contains a hash of the content
/build/*
  Cache-Control: public, max-age=31536000, immutable
`;
const NO_INDEX_HEADERS = `
/*
  X-Robots-Tag: noindex, nofollow
`;

rmSync(TARGET, { recursive: true, force: true });
cpSync(SOURCE, TARGET, {
  recursive: true,
  filter: (path) => {
    const name = `/${relative(SOURCE, path)}`;
    return name !== "/voice" && name !== "/admin" && !NOT_COPIED.has(name) && !isMediaPath(name);
  },
});

// before the hooks, which add code of their own to app.js
const appFile = (name: string) => join(TARGET, "app", name);
const read = (name: string) => readFileSync(appFile(name), "utf8");
const app = withLaterScripts(read("index.html"), read("app.js"), read);
writeFileSync(appFile("index.html"), app.html);
writeFileSync(appFile("app.js"), app.code);

const HOOKS: Record<string, (code: string) => string> = {
  [join("app", "app.js")]: withAppHook,
  [join("app", "notes.js")]: withBellHook,
  [join("app", "today.js")]: withDayHook,
  [join("app", "daily.js")]: withPlanHook,
  [join("app", "learn.js")]: withLessonsHook,
};
let before = 0;
let after = 0;
const files = readdirSync(TARGET, { recursive: true, encoding: "utf8" });
await Promise.all(
  files
    .filter((name) => /\.(?:js|css)$/.test(name))
    .map(async (name) => {
      const path = join(TARGET, name);
      const code = readFileSync(path, "utf8");
      const result = await transform(HOOKS[name]?.(code) ?? code, {
        loader: name.endsWith(".css") ? "css" : "js",
        minify: true,
        charset: "utf8",
        legalComments: "inline",
      });
      writeFileSync(path, result.code);
      before += code.length;
      after += result.code.length;
    }),
);

// a font that arrives after the first paint moves the text (layout shift 0.095 on a grammar page, 0.005 with this)
const preload = (font: string) =>
  `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/${font}.woff2">`;
const LATIN = preload("Inter-var-latin");
const ARABIC = LATIN + ["400", "700"].map((weight) => preload(`IBMPlexSansArabic-${weight}-arabic`)).join("");
for (const name of files.filter((file) => file.endsWith(".html"))) {
  const path = join(TARGET, name);
  const html = readFileSync(path, "utf8");
  if (!html.includes('<body class="pubp">')) continue;
  const fonts = html.includes('<html lang="ar"') ? ARABIC : LATIN;
  writeFileSync(
    path,
    html.replace('<link rel="stylesheet"', () => `${fonts}<link rel="stylesheet"`),
  );
}

const headers = readFileSync(join(SOURCE, "_headers"), "utf8") + NEW_FILES_HEADERS;
const staging = process.argv.includes("--staging");
writeFileSync(join(TARGET, "_headers"), staging ? headers + NO_INDEX_HEADERS : headers);
if (staging) writeFileSync(join(TARGET, "robots.txt"), "User-agent: *\nDisallow: /\n");

const kib = (bytes: number) => `${Math.round(bytes / 1024)} KiB`;
console.log(`existing site copied${staging ? " for staging" : ""}; scripts and styles ${kib(before)} -> ${kib(after)}`);
