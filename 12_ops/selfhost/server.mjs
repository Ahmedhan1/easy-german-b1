// dabei Deutsch on your own server. Caddy (HTTPS) -> this server on 127.0.0.1:PORT -> Workers.
// Requests for BOOKS_HOSTS go to the books Worker, everything else to the website Worker.
import http from "node:http";
import fs from "node:fs";
import { ROOT, loadEnv, makeMiniflare, fromCloudflare, paths } from "./lib.mjs";
import { staticSite } from "./static.mjs";

const env = loadEnv();
const PORT = +(process.env.PORT || env.PORT || 8787);
const BIND = process.env.BIND || env.BIND || "127.0.0.1";
const BOOKS_HOSTS = new Set((env.BOOKS_HOSTS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
const MAX_BODY = 40 * 1024 * 1024;

const mf = makeMiniflare(env);
await mf.ready;
const site = await mf.getWorker("site"), books = await mf.getWorker("books");
// like Workers static assets: a file in the books' dist/ is served before the Worker runs
const booksDist = paths().booksDist, booksStatic = staticSite(booksDist, { pretty: false, notFound: false });

function clientIp(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").split(",").map((s) => s.trim()).filter(Boolean);
  const peer = xff.length ? xff[xff.length - 1] : req.socket.remoteAddress || "0";  // added by Caddy: the real peer
  const cf = req.headers["cf-connecting-ip"];
  return cf && fromCloudflare(peer) ? String(cf) : peer.replace(/^::ffff:/, "");
}

const server = http.createServer(async (req, res) => {
  try {
    const host = String(req.headers["x-forwarded-host"] || req.headers.host || "localhost").split(",")[0].trim();
    const hostname = host.replace(/:\d+$/, "").toLowerCase();
    if (req.url === "/__health") { res.writeHead(200, { "Content-Type": "text/plain" }); return res.end("ok"); }
    // automated tests only (DABEI_TEST=1 is never set by install.sh): run SQL / read a licence key
    if (process.env.DABEI_TEST === "1" && req.url.startsWith("/__test/")) {
      const u = new URL(req.url, "http://x"), q = u.searchParams.get("q") || "";
      const out = u.pathname === "/__test/sql" ? (await (await mf.getD1Database("DB", "site")).prepare(q).all()).results
        : await (await mf.getKVNamespace("LIC", "site")).get(q, "json");
      res.writeHead(200, { "Content-Type": "application/json" }); return res.end(JSON.stringify(out));
    }
    const proto = String(req.headers["x-forwarded-proto"] || "http").split(",")[0].trim();
    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > MAX_BODY) { res.writeHead(413); return res.end("Too large"); } chunks.push(c); }
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (["host", "connection", "x-forwarded-for", "x-forwarded-host", "x-forwarded-proto", "cf-connecting-ip"].includes(k)) continue;
      for (const x of [].concat(v)) headers.append(k, x);
    }
    headers.set("Host", host);
    headers.set("CF-Connecting-IP", clientIp(req));
    const isBooks = BOOKS_HOSTS.has(hostname);
    const url = `${proto}://${host}${req.url}`;
    let r = null;
    if (isBooks && (req.method === "GET" || req.method === "HEAD") && fs.existsSync(booksDist)) {
      const s = await booksStatic({ url, method: req.method, headers });
      if (s.status !== 404) r = s;
    }
    const w = isBooks ? books : site;
    if (!r) r = await w.fetch(url, {
      method: req.method, headers, redirect: "manual",
      body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks),
    });
    const out = {};
    r.headers.forEach((v, k) => { if (k !== "set-cookie" && k !== "content-encoding" && k !== "transfer-encoding") out[k] = v; });
    const cookies = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
    if (cookies.length) out["set-cookie"] = cookies;
    const body = req.method === "HEAD" || r.status === 204 || r.status === 304 ? null : Buffer.from(await r.arrayBuffer());
    if (body) out["content-length"] = String(body.length);
    res.writeHead(r.status, out);
    res.end(body);
  } catch (e) {
    console.error(new Date().toISOString(), req.method, req.url, e && e.stack || e);
    if (!res.headersSent) res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Server error");
  }
});
server.requestTimeout = 120000;
server.listen(PORT, BIND, () => console.log(`dabei selfhost on http://${BIND}:${PORT} (home ${ROOT}; books hosts: ${[...BOOKS_HOSTS].join(", ") || "-"})`));
const stop = async () => { server.close(); await mf.dispose().catch(() => {}); process.exit(0); };
process.on("SIGTERM", stop); process.on("SIGINT", stop);
