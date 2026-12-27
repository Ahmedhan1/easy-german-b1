import { type ReactNode, StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { LockedSection } from "../features/subscribe/locked-section";
import { SubscribePage } from "../features/subscribe/subscribe-page";
import { LanguageProvider } from "../lib/language";
import css from "./app.css?inline";
import type { AppHost } from "./host";

const style = document.createElement("style");
style.textContent = css;
document.head.append(style);

let current: { root: Root; box: HTMLElement } | undefined;

function mount(view: HTMLElement, content: ReactNode) {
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

/** Shows a view that has moved; `name` is the part of the address after "#". */
export function show(name: string, host: AppHost) {
  mount(
    host.view,
    name === "shop" ? <SubscribePage host={host} /> : <LockedSection host={host} lock={host.lockOf(name)} />,
  );
}
