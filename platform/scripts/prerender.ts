/**
 * Writes the Arabic first view of the new pages into their HTML, so that visitors see the page (and search engines read
 * it) before any script has run. React then takes over what is there, including text that was typed in the meantime.
 * Visitors who get another language or another view see nothing of it (`hidden`).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const TARGET = join(import.meta.dir, "../dist");
const PAGES = ["/account/", "/account/reset/", "/verify/"];

/** The same order as `initialLanguage` in src/web/lib/language.tsx. */
const HIDE_OTHER_VIEWS = `{const q=new URLSearchParams(location.search);let s=null;try{s=localStorage.getItem("dd_lang")}catch{}
const l=q.get("lang")||s||document.documentElement.dataset.marketLang||(navigator.language.startsWith("de")?"de":"ar");
const view=location.hash||["trial","as","verify"].some((k)=>q.has(k))||(/reset/.test(location.pathname)&&!/^[a-f0-9]{64}$/.test(q.get("t")));
if(l!=="ar"||view)document.getElementById("root").hidden=true}`;
/** A form sent before its script is there would put the password into the address; it is sent again when the page is ready. */
const HOLD_FORMS = `{let form=null;const hold=(e)=>{e.preventDefault();e.stopPropagation();form=e.target};
document.addEventListener("submit",hold,true);
document.addEventListener("page-ready",()=>{document.removeEventListener("submit",hold,true);
try{sessionStorage.removeItem("dd_retry")}catch{}
if(form)setTimeout(()=>form.requestSubmit())},{once:true})}`;
/** During a deployment a new file can be missing for a moment: ask again instead of leaving a page that does nothing. */
const RETRY = `let n=9;try{n=+sessionStorage.dd_retry||0;sessionStorage.dd_retry=n+1}catch{}if(n<4)setTimeout(()=>location.reload(),1000*(n+1))`;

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

for (const page of PAGES) {
  const history = createMemoryHistory({ initialEntries: [page] });
  const router = createRouter({ routeTree, history, trailingSlash: "always" });
  await router.load();
  const markup = renderToString(createElement(RouterProvider, { router }));
  if (!/<h1[\s>]/.test(markup)) throw new Error(`${page} was not rendered`);

  const file = join(TARGET, page, "index.html");
  const html = readFileSync(file, "utf8");
  const result = html
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${markup}</div><script>${HIDE_OTHER_VIEWS}${HOLD_FORMS}</script>`,
    )
    .replace('<script type="module"', () => `<script type="module" onerror='${RETRY}'`);
  if (!result.includes(markup) || !result.includes("onerror=")) throw new Error(`${page}: unexpected HTML`);
  writeFileSync(file, result);
  console.log(`${page} ${(html.length / 1024).toFixed(1)} -> ${(result.length / 1024).toFixed(1)} KiB`);
}
