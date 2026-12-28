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
  /src\/shared|web\/lib\/(?:language|first-language|mount|phone|plural|whatsapp|api|storage|telemetry)\.|components\/(?:button|whatsapp-mark)\.|shop\/(?:cart|shop-api)\./;

/** `%STYLESHEET:name%` in a page: a style sheet of the existing site under the same address, so a visitor loads it once. */
const sharedStyles = (): Plugin => ({
  name: "shared-styles",
  transformIndexHtml(html) {
    const pages = ["app", "arcade", "cert"]
      .map((page) => readFileSync(resolve(existingSite, page, "index.html"), "utf8"))
      .join();
    return html.replace(/%STYLESHEET:([\w/]+)%/g, (_, name: string) => {
      const [address] = new RegExp(`/assets/${name}\\.css\\?v=\\w+`).exec(pages) ?? [];
      if (!address) throw new Error(`the style sheet ${name} of the existing site was not found`);
      return address;
    });
  },
});

export default defineConfig({
  root,
  publicDir: false,
  appType: "mpa",
  plugins: [
    sharedStyles(),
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
      // what several pages need is loaded once; what only one page or one view of the student app needs stays with it
      output: {
        codeSplitting: {
          groups: [
            { name: "react", test: REACT, priority: 3 },
            { name: "base", test: BASE, priority: 2 },
            { name: "app-parts", test: /web\/app\//, minShareCount: 3 },
            { name: "shop-parts", test: /features\/shop/, minShareCount: 2 },
            { name: "icons", test: /node_modules\/lucide-react/, minShareCount: 2 },
            { name: "three", test: /node_modules\/three\//, minShareCount: 2 },
          ],
        },
      },
      input: [
        ...Object.values(PAGES).map((file) => resolve(root, file)),
        resolve(root, "app/app-views.tsx"),
        resolve(root, "admin/index.html"),
        resolve(root, "cert/index.html"),
        ...["site.css", "content.css", "main.tsx"].map((name) => resolve(root, "content", name)),
        resolve(root, "arcade/index.html"),
        resolve(root, "arcade/sternpost/index.html"),
        resolve(root, "arcade/kurier/index.html"),
        resolve(root, "arcade/drache/index.html"),
        resolve(root, "arcade/krone/index.html"),
      ],
    },
  },
  server: { proxy: Object.fromEntries(["/api", "/assets", "/app", "/favicon"].map((path) => [path, localWorker])) },
});
