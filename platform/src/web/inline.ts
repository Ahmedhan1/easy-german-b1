/**
 * Runs inside the HTML, before the page's script has arrived (scripts/prerender.ts puts it there).
 */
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

// a form sent before its script is there would put the password into the address; it is sent again when the page is ready
let early: HTMLFormElement | null = null;
const hold = (event: SubmitEvent) => {
  event.preventDefault();
  event.stopPropagation();
  early = event.target as HTMLFormElement;
};
document.addEventListener("submit", hold, true);
document.addEventListener(
  "page-ready",
  () => {
    document.removeEventListener("submit", hold, true);
    try {
      sessionStorage.removeItem("dd_retry");
    } catch {
      // storage is blocked: there was no retry either
    }
    setTimeout(() => early?.requestSubmit());
  },
  { once: true },
);

if (!freshConfig()) {
  const preload = document.createElement("link");
  Object.assign(preload, { rel: "preload", as: "fetch", crossOrigin: "anonymous", href: CONFIG_PATH(newVisit()) });
  document.head.append(preload);
}
