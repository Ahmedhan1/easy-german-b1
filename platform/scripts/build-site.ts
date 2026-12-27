/**
 * Puts the deployable site together in dist/:
 *
 *   1. the existing site (10_platform/public) without the media library, the Worker and the pages written anew here
 *   2. its scripts and styles minified; names that other files use are kept
 *
 * `vite build` then adds the new pages. With --staging the copy tells search engines to stay away.
 */
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { transform } from "esbuild";
import { isMediaPath } from "../src/edge/media-paths";

const SOURCE = join(import.meta.dir, "../../10_platform/public");
const TARGET = join(import.meta.dir, "../dist");
const NOT_COPIED = new Set([
  "/_worker.js",
  "/_routes.json",
  "/account/index.html",
  "/account/reset/index.html",
  "/verify/index.html",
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
    return name !== "/voice" && !NOT_COPIED.has(name) && !isMediaPath(name);
  },
});

let before = 0;
let after = 0;
const files = readdirSync(TARGET, { recursive: true, encoding: "utf8" });
await Promise.all(
  files
    .filter((name) => /\.(?:js|css)$/.test(name))
    .map(async (name) => {
      const path = join(TARGET, name);
      const code = readFileSync(path, "utf8");
      const result = await transform(code, {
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

const headers = readFileSync(join(SOURCE, "_headers"), "utf8") + NEW_FILES_HEADERS;
const staging = process.argv.includes("--staging");
writeFileSync(join(TARGET, "_headers"), staging ? headers + NO_INDEX_HEADERS : headers);
if (staging) writeFileSync(join(TARGET, "robots.txt"), "User-agent: *\nDisallow: /\n");

const kib = (bytes: number) => `${Math.round(bytes / 1024)} KiB`;
console.log(`existing site copied${staging ? " for staging" : ""}; scripts and styles ${kib(before)} -> ${kib(after)}`);
