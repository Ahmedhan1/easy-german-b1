import { type Language, localized } from "../../shared/languages";
import type { Offer } from "../lib/config-types";
import { countdownParts, endOf, isRunning } from "../lib/countdown";

let timer: ReturnType<typeof setInterval> | undefined;

/** Fills the offer above an article from the template in its HTML (frames.tsx), without React. */
export function showOffer(top: HTMLElement, offer: Offer | null | undefined, page: Language) {
  clearInterval(timer);
  // React puts a <link> for the logo in front of everything: the bar is what stands right above the header
  const place = top.querySelector("header")?.previousElementSibling;
  const template = document.getElementById("offer") as HTMLTemplateElement | null;
  if (!place || !template) return;
  if (!isRunning(offer)) {
    place.id = "flash";
    place.toggleAttribute("hidden", true);
    return;
  }
  const bar = (template.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLElement;
  const text = bar.querySelector("[data-offer-text]");
  if (text) text.textContent = `${localized(offer.label, page)} – ${localized(offer.note, page)}`;
  const until = endOf(offer);
  const parts = [...bar.querySelectorAll("[data-offer-part]")];
  if (until) {
    const count = () => {
      // React draws the header when the menu is opened, and counts itself then
      if (timer && !bar.isConnected) return clearInterval(timer);
      for (const [index, value] of countdownParts(until, Date.now()).entries())
        if (parts[index]) parts[index].textContent = value;
    };
    count();
    place.replaceWith(bar);
    timer = setInterval(count, 1000);
  } else {
    parts[0]?.parentElement?.parentElement?.remove();
    place.replaceWith(bar);
  }
}
