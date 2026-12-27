import { createRouter, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import { chosenLanguage, firstLanguage } from "./lib/first-language";
import { reportError } from "./lib/telemetry";
import { routeTree } from "./routeTree.gen";
import "./styles.css";

const router = createRouter({ routeTree, trailingSlash: "always" });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

addEventListener("error", (event) => reportError(event.error ?? event.message));
addEventListener("unhandledrejection", (event) => reportError(event.reason));

const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
await router.load();
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
// the page is already in the HTML (scripts/prerender.ts) and stays, with everything typed so far; `hidden` marks a
// visitor who gets another language or view, for whom it is built anew (the language can also change in another tab while
// this page loads)
if (container.hidden || (chosenLanguage() ?? firstLanguage()) !== "ar") {
  flushSync(() => createRoot(container).render(app));
  container.hidden = false;
} else {
  flushSync(() => hydrateRoot(container, app));
}
