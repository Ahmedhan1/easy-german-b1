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

const REACT = /node_modules\/(?:react|react-dom|scheduler)\//;
const BASE =
  /src\/shared|web\/lib\/(?:language|first-language|mount|phone|plural|whatsapp|api)\.|shop\/(?:cart|shop-api)\./;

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
      preserveEntrySignatures: "exports-only", // app.js and the admin page call show() of the new views
      // what several pages need is loaded once; what only one page or one view of the student app needs stays with it
      output: {
        codeSplitting: {
          groups: [
            { name: "react", test: REACT, priority: 3 },
            { name: "base", test: BASE, priority: 2 },
            { name: "app-parts", test: /web\/app\//, minShareCount: 3 },
            { name: "shop-parts", test: /features\/shop/, minShareCount: 2 },
            { name: "icons", test: /node_modules\/lucide-react/, minShareCount: 2 },
          ],
        },
      },
      input: [
        ...PAGES.map((page) => resolve(root, `.${page}index.html`)),
        resolve(root, "app/app-views.tsx"),
        resolve(root, "admin/admin-views.tsx"),
      ],
    },
  },
  server: { proxy: Object.fromEntries(["/api", "/assets", "/app", "/favicon"].map((path) => [path, localWorker])) },
});
