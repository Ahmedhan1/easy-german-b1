/**
 * Stands in the HTML in front of the page (scripts/prerender.ts puts it there). A form sent before the page's script is
 * there would reload the page and lose what was typed; it is sent again when the page is ready.
 */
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

export {};
