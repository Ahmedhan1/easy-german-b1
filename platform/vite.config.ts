import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { PAGES } from "./scripts/pages";

const root = resolve(import.meta.dirname, "src/web");
const existingSite = resolve(import.meta.dirname, "../10_platform/public");
const localWorker = "http://127.0.0.1:8790";

const BASE =
  /node_modules\/(?:react|react-dom|scheduler|lucide-react)\/|src\/shared|web\/lib\/(?:language|first-language|plural|whatsapp|api)\.|web\/components\/whatsapp-mark|shop\/(?:cart|shop-api)\./;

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
      autoCodeSplitting: true,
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
    manifest: true,
    rollupOptions: {
      preserveEntrySignatures: "exports-only", // app.js calls show() of the new views
      // what every page needs is in two files, each page adds its own; the student app only needs the first
      output: {
        codeSplitting: {
          groups: [
            { name: "base", test: BASE, priority: 1 },
            { name: "site", test: /node_modules|web\/(?:components|lib|routes\/__root)|routeTree/ },
            { name: "shop-parts", test: /features\/shop/, minShareCount: 2 },
          ],
        },
      },
      input: [...PAGES.map((page) => resolve(root, `.${page}index.html`)), resolve(root, "app/app-views.tsx")],
    },
  },
  server: { proxy: Object.fromEntries(["/api", "/assets", "/app", "/favicon"].map((path) => [path, localWorker])) },
});
