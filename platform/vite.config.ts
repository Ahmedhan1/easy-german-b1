import { readdirSync, readFileSync } from "node:fs";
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
/** Without React: an article is read with nothing else (src/web/content/main.ts). */
const BASE =
  /src\/shared|web\/lib\/(?:first-language|phone|plural|whatsapp|api|storage|telemetry|config|config-request|countdown)\./;
const BASE_VIEWS = /web\/lib\/(?:language|mount)\.|components\/(?:button|whatsapp-mark)\.|shop\/(?:cart|shop-api)\./;

/** The icons of the public pages; the many of the student app and the admin area are in a file of their own. */
const PUBLIC_PLACES = [
  "components",
  "content",
  "routes",
  ...["home", "shop", "account", "contact"].map((name) => `features/${name}`),
];
const publicIcons = new Set(
  PUBLIC_PLACES.flatMap((folder) =>
    readdirSync(resolve(root, folder), { recursive: true, encoding: "utf8" })
      .filter((name) => name.endsWith(".tsx"))
      .map((name) => readFileSync(resolve(root, folder, name), "utf8")),
  )
    .flatMap((code) => /import \{([^}]*)\} from "lucide-react"/.exec(code)?.[1]?.split(",") ?? [])
    .map((name) =>
      name
        .replace("type ", "")
        .trim()
        .replace(/(?<=[a-z0-9])(?=[A-Z])|(?<=[a-zA-Z])(?=[0-9])/g, "-")
        .toLowerCase(),
    ),
);
const isPublicIcon = (id: string) => {
  const icon = /node_modules\/lucide-react\/.*\/icons\/([\w-]+)\./.exec(id)?.[1];
  return id.includes("node_modules/lucide-react/") && (!icon || publicIcons.has(icon));
};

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
      // what several pages need is loaded once; what only one page or one view of the student app needs stays with it
      output: {
        codeSplitting: {
          groups: [
            { name: "react", test: REACT, priority: 3 },
            { name: "base", test: BASE, priority: 2 },
            { name: "base-views", test: BASE_VIEWS, priority: 2 },
            { name: "speech", test: /web\/lib\/(?:speech|speech-recognition|recordings)\./, priority: 2 },
            { name: "site-icons", test: isPublicIcon, priority: 1, minShareCount: 2 },
            { name: "app-parts", test: /web\/app\//, minShareCount: 3 },
            { name: "shop-parts", test: /features\/shop/, minShareCount: 2 },
            { name: "icons", test: /node_modules\/lucide-react/, minShareCount: 2 },
            { name: "three", test: /node_modules\/three\//, minShareCount: 2 },
          ],
        },
      },
      input: [
        ...Object.values(PAGES).map((file) => resolve(root, file)),
        resolve(root, "app/index.html"),
        resolve(root, "admin/index.html"),
        resolve(root, "cert/index.html"),
        resolve(root, "lab/interview/index.html"),
        ...["site.css", "content.css", "main.ts"].map((name) => resolve(root, "content", name)),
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
