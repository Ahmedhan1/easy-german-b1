/**
 * Writes the Arabic first view of the new pages into their HTML, so that visitors see the page (and search engines read
 * it) before any script has run. React then takes over what is there, including text that was typed in the meantime.
 * Visitors who get another language or another view see nothing of it (`hidden`).
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { buildKey } from "../src/edge/build-files";
import { setAppViews } from "./app-hook";
import { articleWriter, isArticle, withoutOwnScripts } from "./articles";
import { PAGES } from "./pages";

const TARGET = join(import.meta.dir, "../dist");

/** During a deployment a new file can be missing for a moment: ask again instead of leaving a page that does nothing. */
const RETRY = `let n=9;try{n=+sessionStorage.dd_retry||0;sessionStorage.dd_retry=n+1}catch{}if(n<4)setTimeout(()=>location.reload(),1000*(n+1))`;
function withRetry(html: string): string {
  const result = html.replaceAll('<script type="module"', () => `<script type="module" onerror='${RETRY}'`);
  if (result === html) throw new Error("a page has no script");
  return result;
}

/**
 * Everything can be read and filled in before the scripts are there. An inline script waits for the style sheets above it,
 * so what it asks for does not share a slow connection with them, and the page is seen earlier.
 */
function scriptsLater(html: string, files: string[]): { head: string; late: string } {
  const tags =
    /<script type="module"[^>]* src="([^"]+)"><\/script>\s*|<link rel="modulepreload"[^>]* href="([^"]+)">\s*/g;
  const found = [...html.matchAll(tags)];
  // the last script is the page itself and imports the others
  const entry = found.findLast(([, script]) => script)?.[1];
  if (!entry) throw new Error("a page has no script");
  const addresses = [...found.map(([, script, link]) => script ?? link), ...files.map((file) => `/${file}`)];
  const all = [...new Set(addresses)].filter((address) => address !== entry);
  const code = `(d=>{const a=(t,p)=>d.head.append(Object.assign(d.createElement(t),p));a("script",{type:"module",crossOrigin:"",src:${JSON.stringify(entry)},onerror(){${RETRY}}});for(const href of ${JSON.stringify(all)})a("link",{rel:"modulepreload",crossOrigin:"",fetchPriority:"low",href})})(document)`;
  return { head: html.replaceAll(tags, ""), late: `<script>${code}</script>` };
}

// what the pages read from the browser while they start
const emptyStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
Object.assign(globalThis, {
  window: globalThis,
  origin: "https://dabeideutsch.com",
  localStorage: emptyStorage,
  sessionStorage: emptyStorage,
  document: { documentElement: { dataset: {} } },
  location: new URL(`https://dabeideutsch.com/?t=${"0".repeat(64)}`), // a complete reset link; the other pages ignore it
  fetch: () => Promise.reject(new Error("no network while building")),
});
Object.defineProperty(globalThis, "navigator", { value: { userAgent: "", language: "ar" } });
// the browser wraps routes in <Suspense>, a server does not; the markup has to be the browser's
const { routeTree } = await import("../src/web/routeTree.gen");

async function inlineScript(name: string): Promise<string> {
  const entry = join(import.meta.dir, "../src/web", name);
  const bundle = await Bun.build({ entrypoints: [entry], format: "iife", minify: true, target: "browser" });
  const code = (await bundle.outputs[0]?.text())?.trim();
  if (!code || code.includes("</")) throw new Error(`${name} cannot stand in the HTML`);
  return `<script>${code}</script>`;
}
const before = await inlineScript("hold-forms.ts");
const behind = await inlineScript("inline.ts");

// the code of a page is a file of its own, asked for together with the common script instead of after it
interface Chunk {
  file: string;
  imports?: string[];
}
const MANIFEST = join(TARGET, ".vite");
const manifest = JSON.parse(readFileSync(join(MANIFEST, "manifest.json"), "utf8")) as Record<string, Chunk>;
rmSync(MANIFEST, { recursive: true });

const fileOf = (name: string) => {
  const chunk = manifest[name];
  if (!chunk) throw new Error(`${name} is missing in the build`);
  return chunk.file;
};
function filesOf(name: string, files = new Set<string>()): Set<string> {
  const chunk = manifest[name];
  if (!chunk) throw new Error(`${name} is missing in the build`);
  files.add(chunk.file);
  for (const other of chunk.imports ?? []) if (!files.has(manifest[other]?.file ?? "")) filesOf(other, files);
  return files;
}
const routeFiles = (page: string) => {
  if (page === "/404") return []; // it is part of the frame
  const route = `routes${page.replace(/\/$/, "")}`;
  const names = [`${route}.tsx`, `${route}/index.tsx`].map((file) => `${file}?tsr-split=component`);
  return filesOf(names.find((name) => name in manifest) ?? page);
};

for (const [page, name] of Object.entries(PAGES)) {
  const history = createMemoryHistory({ initialEntries: [page] });
  const router = createRouter({ routeTree, history, trailingSlash: "preserve" });
  await router.load();
  const markup = renderToString(createElement(RouterProvider, { router }));
  if (!/<h1[\s>]/.test(markup)) throw new Error(`${page} was not rendered`);

  const file = join(TARGET, name);
  const html = readFileSync(file, "utf8");
  const { head, late } = scriptsLater(html, [...routeFiles(page)]);
  const result = head.replace('<div id="root"></div>', () => `${before}<div id="root">${markup}</div>${behind}${late}`);
  if (!result.includes(markup)) throw new Error(`${page}: unexpected HTML`);
  writeFileSync(file, result);
  console.log(`${page} ${(html.length / 1024).toFixed(1)} -> ${(result.length / 1024).toFixed(1)} KiB`);
}

// the student app learns the address of its new views, and browsers that these are other versions of its scripts
const appViews = manifest["app/app-views.tsx"]?.file;
if (!appViews) throw new Error("the new views of the student app are missing in the build");
let appPage = readFileSync(join(TARGET, "app/index.html"), "utf8");
for (const name of ["app.js", "learn.js"]) {
  const path = join(TARGET, "app", name);
  const script = setAppViews(readFileSync(path, "utf8"), appViews);
  writeFileSync(path, script);
  const version = createHash("sha256").update(script).digest("hex").slice(0, 10);
  const stamped = appPage.replace(new RegExp(`"${name.replace(".", "\\.")}\\?v=\\w+"`), `"${name}?v=${version}"`);
  if (!stamped.includes(version)) throw new Error(`app/index.html: ${name} was not found`);
  appPage = stamped;
}
// the files of the first page are asked for while the app itself is still loading; most students start with their day
const FIRST_PAGES: Record<string, string[]> = {
  home: ["features/day/day-page.tsx"],
  plan: ["features/plan/plan-page.tsx"],
  mybooks: ["features/books/books-page.tsx", "features/books/load-books.ts"],
  hw: ["features/homework/homework-page.tsx"],
  msgs: ["features/student/messages.tsx"],
  sess: ["features/live/live-page.tsx"],
  gram: ["features/lessons/grammar.tsx"],
  read: ["features/lessons/reading.tsx"],
  hear: ["features/lessons/listening.tsx"],
  dict: ["features/lessons/dictation.tsx"],
  speak: ["features/lessons/speaking.tsx"],
  write: ["features/lessons/writing.tsx"],
  words: ["features/lessons/words.tsx"],
  fun: ["features/lessons/films.tsx"],
  prep: ["features/lessons/exam-training.tsx"],
  beruf: ["features/lessons/work.tsx"],
};
const common = filesOf("app/app-views.tsx");
const firstFiles = Object.fromEntries(
  Object.entries(FIRST_PAGES).map(([view, names]) => {
    const files = new Set(names.flatMap((name) => [...filesOf(name)]));
    return [view, [...files].filter((file) => !common.has(file)).map((file) => file.replace("build/", ""))];
  }),
);
const preloads =
  [...common].map((name) => `<link rel="modulepreload" crossorigin href="/${name}">`).join("") +
  `<script>(f=>{for(const n of f[location.hash.slice(1).split("/")[0]||"home"]||[])document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",crossOrigin:"",href:"/build/"+n}))})(${JSON.stringify(firstFiles)})</script>`;
// before the first script of the page, which would hold it up
const complete = appPage.replace("<script", () => `${preloads}<script`);
if (!complete.includes(preloads)) throw new Error("app/index.html: unexpected HTML");
writeFileSync(join(TARGET, "app/index.html"), complete);

// the articles keep their HTML and get the header and the footer of the site
// a page of the browser, checked with its own tsconfig
const FRAMES: string = "../src/web/content/frames";
const { frames } = await import(FRAMES);
const asArticle = await articleWriter(frames, fileOf, filesOf, inlineScript);
let articles = 0;
for (const name of readdirSync(TARGET, { recursive: true, encoding: "utf8" })) {
  if (!name.endsWith(".html")) continue;
  const file = join(TARGET, name);
  const html = withoutOwnScripts(readFileSync(file, "utf8"));
  if (!isArticle(html)) continue;
  writeFileSync(file, withRetry(asArticle(html)));
  articles++;
}
console.log(`${articles} articles`);

// nothing of the admin area and of the arcade can be shown before somebody has signed in
for (const page of ["admin", "arcade", "arcade/sternpost", "arcade/kurier", "arcade/drache", "arcade/krone"]) {
  const file = join(TARGET, page, "index.html");
  const html = readFileSync(file, "utf8").replace('<div id="root"></div>', (root) => before + root);
  writeFileSync(file, withRetry(html));
}

// after a deployment the Worker still serves these from the bucket, for pages that are open; it knows them by their names
for (const name of readdirSync(join(TARGET, "build")))
  if (!buildKey(`/build/${name}`)) throw new Error(`${name}: the Worker would not serve this name`);
