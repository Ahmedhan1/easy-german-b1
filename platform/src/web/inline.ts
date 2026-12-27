/** Stands in the HTML right behind the page (scripts/prerender.ts puts it there). */
import { CONFIG_PATH, freshConfig, newVisit } from "./lib/config-request";
import { chosenLanguage, firstLanguage } from "./lib/first-language";

const query = new URLSearchParams(location.search);
const otherView =
  location.hash !== "" ||
  ["trial", "as", "verify"].some((name) => query.has(name)) ||
  (location.pathname.includes("reset") && !/^[a-f0-9]{64}$/.test(query.get("t") ?? ""));
// the HTML holds the Arabic first view
if ((chosenLanguage() ?? firstLanguage()) !== "ar" || otherView) {
  const root = document.getElementById("root");
  if (root) root.hidden = true;
}

if (!freshConfig()) {
  const preload = document.createElement("link");
  Object.assign(preload, { rel: "preload", as: "fetch", crossOrigin: "anonymous", href: CONFIG_PATH(newVisit()) });
  document.head.append(preload);
}
