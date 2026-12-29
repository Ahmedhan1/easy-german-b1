import { type Language, localized } from "../../shared/languages";
import { configOf, knownConfig, salesPhone } from "../lib/config";
import type { SiteConfig } from "../lib/config-types";
import { chosenLanguage, decideLanguage, isCrawler } from "../lib/first-language";
import { forget } from "../lib/storage";
import { reportError } from "../lib/telemetry";
import { questionText, whatsappLink } from "../lib/whatsapp";
import { listenToExamples } from "./examples";
import { showOffer } from "./offer";
import { pageLanguage } from "./pages";

/**
 * An article is there to be read: its header and footer stand in the HTML, and only small things need a script. React
 * (four fifths of all scripts here) is loaded when the visitor turns to the menu or comes near the footer.
 */
addEventListener("error", (event) => reportError(event.error ?? event.message));
addEventListener("unhandledrejection", (event) => reportError(event.reason));

const page: Language = pageLanguage();
const chosen = decideLanguage(page);
function placeOf(id: string): HTMLElement {
  const place = document.getElementById(id);
  if (!place) throw new Error(`the page has no place for its ${id}`);
  return place;
}
const top = placeOf("top");
const bottom = placeOf("bottom");
const frame = () => import("./frame-start");

/** Draws the header with React and gives the button back to whoever has just pressed it. */
let isTopDrawn = false;
async function drawTop(pressed?: HTMLElement) {
  const buttons = () => [...top.querySelectorAll<HTMLElement>("button")];
  const index = pressed ? buttons().indexOf(pressed) : -1;
  const { startTop } = await frame();
  if (isTopDrawn) return;
  isTopDrawn = true;
  top.removeEventListener("click", onPress, true);
  startTop(top, page);
  const button = buttons()[index];
  button?.focus();
  button?.click();
}
function onPress(event: MouseEvent) {
  const button = (event.target as Element).closest("button");
  if (!button) return;
  // the document closes open menus on a click: this one is made again when the menu is there
  event.stopPropagation();
  void drawTop(button);
}
top.addEventListener("click", onPress, true);
// not on "pointerover": browsers also send it when the page moves under a pointer that rests
for (const early of ["pointerdown", "focusin"]) top.addEventListener(early, () => void frame(), { once: true });

let isBottomDrawn = false;
async function drawBottom() {
  const { startBottom } = await frame();
  if (isBottomDrawn) return;
  isBottomDrawn = true;
  startBottom(bottom, page);
}
const nearFooter = new IntersectionObserver(
  (entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    nearFooter.disconnect();
    void drawBottom();
  },
  { rootMargin: "300px" },
);
const footer = bottom.querySelector("footer");
if (footer) nearFooter.observe(footer);

function applyConfig(config: SiteConfig) {
  if (!isTopDrawn) showOffer(top, config.flash, page);
  const sales = salesPhone(config);
  const question = bottom.querySelector<HTMLAnchorElement>('a[aria-label="WhatsApp"]');
  if (sales && question && !isBottomDrawn)
    question.href = whatsappLink(sales.number, questionText(localized(config.wa_ask, page), page));
}

listenToExamples();
// a note says that the page is in another language, and links lead to the pages in the visitor's own
if (chosen !== page && (chosen === "ar" || page === "ar")) void drawTop();
if (!isCrawler()) {
  const known = knownConfig();
  if (known) showOffer(top, known.flash, page);
  void configOf(true).then(applyConfig);
}
// a page that comes back from the memory of the browser may be older than the last choice
addEventListener("pageshow", ({ persisted }) => {
  if (persisted && (chosenLanguage() ?? chosen) !== chosen) location.reload();
});

// two courses have more to do than to be read
if (document.querySelector(".ph")) void import("./pronunciation").then((course) => course.startPronunciation(page));
if (document.getElementById("tf")) void import("./job-forms").then((forms) => forms.startJobForms(page));
forget(() => sessionStorage, "dd_retry");
