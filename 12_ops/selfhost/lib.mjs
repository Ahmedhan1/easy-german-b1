// Shared setup: reads /opt/dabei/.env and builds the Miniflare instance that runs
// the website Worker (site) and the books Worker (books) with local D1 / KV / R2 storage.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { Miniflare, Response } from "miniflare";
import { staticSite } from "./static.mjs";

export const ROOT = path.resolve(process.env.DABEI_HOME || "/opt/dabei");

export function loadEnv(file = path.join(ROOT, ".env")) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    let v = m[2];
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    out[m[1]] = v;
  }
  return out;
}

const pick = (env, names) => Object.fromEntries(names.filter((k) => env[k]).map((k) => [k, env[k]]));

const real = (p) => { try { return fs.realpathSync(p); } catch { return p; } };
export function paths(root = ROOT) {
  return {
    site: real(path.join(root, "app", "site", "public")),
    books: real(path.join(root, "app", "books")),
    booksDist: real(path.join(root, "app", "books", "dist")),
    data: path.join(root, "data"),
  };
}

export function hostInfo(root = ROOT) {
  return async () => {
    let total = 0, free = 0;
    try { const s = fs.statfsSync(root); total = s.blocks * s.bsize; free = s.bavail * s.bsize; } catch {}
    return Response.json({ ok: true, disk_total: total, disk_free: free, disk_used: total - free });
  };
}

export function makeMiniflare(env, root = ROOT) {
  const P = paths(root);
  if (!fs.existsSync(path.join(P.site, "_worker.js"))) throw new Error("website code missing: " + P.site);
  if (!fs.existsSync(path.join(P.books, "src", "worker.js"))) throw new Error("books code missing: " + P.books);
  fs.mkdirSync(P.data, { recursive: true });
  const siteVars = {
    ...pick(env, ["SECRET", "ADMIN_PASSWORD", "TURNSTILE_SECRET", "TURNSTILE_SITEKEY", "GOOGLE_CLIENT_ID", "GROQ_API_KEY", "GEMINI_API_KEY",
      "RESEND_API_KEY", "BREVO_API_KEY", "MAIL_FROM", "AI_MOCK", "MAIL_MOCK", "OPENROUTER_API_KEY",
      ...Object.keys(env).filter((k) => /^(GROQ|GEMINI|OPENROUTER)_API_KEY_[2-9]$/.test(k))]),
    SELF_HOSTED: "1",
  };
  const booksVars = {
    ADMIN_USER: env.BOOKS_ADMIN_USER || "admin", MAX_DEVICES: env.MAX_DEVICES || "3",
    E2_BUCKET: env.E2_BUCKET || "easy-german", E2_HOST: env.E2_HOST || "s3.us-west-4.idrivee2.com", E2_REGION: env.E2_REGION || "us-west-4",
    // the books need their own SECRET and ADMIN_PASSWORD: derived from the website ones when not given
    SECRET: env.BOOKS_SECRET || (env.SECRET ? crypto.createHash("sha256").update("books:" + env.SECRET).digest("hex") : ""),
    ADMIN_PASSWORD: env.BOOKS_ADMIN_PASSWORD || env.ADMIN_PASSWORD || "",
    ...pick(env, ["E2_KEY_ID", "E2_SECRET", "MAIN_URL"]),
  };
  const books = staticSite(P.booksDist, { pretty: false, notFound: false });
  // Miniflare only accepts Host/Origin headers of hostnames listed in a route
  const hosts = (v) => String(v || "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
  const siteRoutes = hosts(env.SITE_HOSTS).map((h) => h + "/*"), booksRoutes = hosts(env.BOOKS_HOSTS).map((h) => h + "/*");
  return new Miniflare({
    defaultPersistRoot: P.data,
    d1Persist: true, kvPersist: true, r2Persist: true, cachePersist: false,
    workers: [
      {
        name: "site", modules: true, scriptPath: path.join(P.site, "_worker.js"), modulesRoot: P.site, compatibilityDate: "2025-06-01",
        routes: siteRoutes, d1Databases: { DB: "dabei" }, r2Buckets: { UPLOADS: "dabei-uploads" }, kvNamespaces: { LIC: "lic" },
        bindings: siteVars,
        serviceBindings: { ASSETS: staticSite(P.site), HOST: hostInfo(root) },
      },
      {
        name: "books", modules: true, scriptPath: real(path.join(P.books, "src", "worker.js")), modulesRoot: path.dirname(real(path.join(P.books, "src", "worker.js"))), compatibilityDate: "2025-06-01",
        // the books code is split into ES modules (src/*.js import each other): every .js is an ES module
        modulesRules: [{ type: "Text", include: ["**/*.html"], fallthrough: false }, { type: "ESModule", include: ["**/*.js"], fallthrough: false }],
        routes: booksRoutes, d1Databases: { PDB: "dabei" }, kvNamespaces: { BOOKS: "books", LIC: "lic" },
        bindings: booksVars,
        serviceBindings: { ASSETS: (req) => (fs.existsSync(P.booksDist) ? books(req) : new Response("Not found", { status: 404 })) },
      },
    ],
  });
}

// Cloudflare edge ranges (https://www.cloudflare.com/ips/): CF-Connecting-IP is trusted only from them
const CF4 = ["173.245.48.0/20", "103.21.244.0/22", "103.22.200.0/22", "103.31.4.0/22", "141.101.64.0/18", "108.162.192.0/18", "190.93.240.0/20",
  "188.114.96.0/20", "197.234.240.0/22", "198.41.128.0/17", "162.158.0.0/15", "104.16.0.0/13", "104.24.0.0/14", "172.64.0.0/13", "131.0.72.0/22"];
const CF6 = ["2400:cb00:", "2606:4700:", "2803:f800:", "2405:b500:", "2405:8100:", "2a06:98c0:", "2c0f:f248:"];
const ip4 = (s) => s.split(".").reduce((a, b) => (a << 8) + (+b), 0) >>> 0;
export function fromCloudflare(ip) {
  if (!ip) return false;
  if (ip.includes(":")) return CF6.some((p) => ip.toLowerCase().startsWith(p));
  if (!/^\d+\.\d+\.\d+\.\d+$/.test(ip)) return false;
  return CF4.some((c) => { const [n, b] = c.split("/"); const m = b === "0" ? 0 : (~0 << (32 - +b)) >>> 0; return (ip4(ip) & m) === (ip4(n) & m); });
}
