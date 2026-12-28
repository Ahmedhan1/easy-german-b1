import { type ReactNode, StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { LanguageProvider } from "./language";

let current: { root: Root; box: HTMLElement } | undefined;

/** Shows a page in the place of the last one inside a page of the existing site, until that shows another one. */
export function mount(view: HTMLElement, content: ReactNode) {
  current?.root.unmount();
  const box = document.createElement("div");
  view.replaceChildren(box);
  const root = createRoot(box);
  current = { root, box };
  flushSync(() =>
    root.render(
      <StrictMode>
        <LanguageProvider>{content}</LanguageProvider>
      </StrictMode>,
    ),
  );
  // the app replaces the content of the view when it shows the next one
  const left = new MutationObserver(() => {
    if (box.isConnected) return;
    left.disconnect();
    root.unmount();
    if (current?.box === box) current = undefined;
  });
  left.observe(view, { childList: true });
}

/** Only the utilities the new views use; the page has its own style sheets for the rest. */
export function addStyles(css: string) {
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
}
