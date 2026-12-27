import { createRouter, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import { countVisit, reportError } from "./lib/telemetry";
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
countVisit();

const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
await router.load();
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
// the page is already in the HTML (scripts/prerender.ts) and stays, with everything typed so far; `hidden` marks a
// visitor who gets another language or view, for whom it is built anew
if (container.hidden) {
  flushSync(() => createRoot(container).render(app));
  container.hidden = false;
} else {
  flushSync(() => hydrateRoot(container, app));
}
