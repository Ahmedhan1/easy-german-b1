import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const root = resolve(import.meta.dirname, "src/web");
const existingSite = resolve(import.meta.dirname, "../10_platform/public");
const localWorker = "http://127.0.0.1:8790";

/** The new pages use the font files of the existing site under the same address, so a visitor loads them once. */
const sharedFonts = (): Plugin => ({
  name: "shared-fonts",
  transformIndexHtml(html) {
    const page = readFileSync(resolve(existingSite, "index.html"), "utf8");
    const stylesheet = /\/assets\/fonts\/main\.css\?v=\w+/.exec(page)?.[0];
    if (!stylesheet) throw new Error("the font stylesheet of the existing site was not found");
    return html.replace("%FONT_STYLESHEET%", stylesheet);
  },
});

export default defineConfig({
  root,
  publicDir: false,
  appType: "mpa",
  plugins: [
    sharedFonts(),
    tanstackRouter({
      target: "react",
      // three small pages: one file saves a round trip, and there is no second file that can be missing during a deployment
      autoCodeSplitting: false,
      routesDirectory: resolve(root, "routes"),
      generatedRouteTree: resolve(root, "routeTree.gen.ts"),
    }),
    react(),
    tailwindcss(),
  ],
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: false,
    assetsDir: "build",
    rollupOptions: {
      input: ["account/index.html", "account/reset/index.html", "verify/index.html"].map((page) => resolve(root, page)),
    },
  },
  server: { proxy: Object.fromEntries(["/api", "/assets", "/app", "/favicon"].map((path) => [path, localWorker])) },
});
