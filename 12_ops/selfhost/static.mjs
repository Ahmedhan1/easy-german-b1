// Static files the way Cloudflare Pages / Workers assets serve them:
// pretty URLs (/privacy -> privacy.html, /account/ -> account/index.html), redirects away from
// ".html" and "index.html", the _headers file, 404.html, ETag/304, Range and HEAD.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { Response } from "miniflare";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".ico": "image/x-icon", ".avif": "image/avif", ".woff": "font/woff", ".woff2": "font/woff2",
  ".ttf": "font/ttf", ".otf": "font/otf", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg", ".wav": "audio/wav",
  ".webm": "video/webm", ".mp4": "video/mp4", ".vtt": "text/vtt; charset=utf-8", ".pdf": "application/pdf", ".zip": "application/zip",
};
const HIDDEN = new Set(["_worker.js", "_headers", "_redirects", "_routes.json"]);

// _headers: "pattern" lines, then indented "Name: value" or "! Name" lines
function parseHeaders(file) {
  if (!fs.existsSync(file)) return [];
  const rules = []; let cur = null;
  for (const raw of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    if (!/^\s/.test(raw)) {
      const pat = raw.trim();
      if (!pat.startsWith("/")) { cur = null; continue; }  // absolute-URL rules are not used here
      const re = new RegExp("^" + pat.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/:\w+/g, "[^/]+")).join(".*") + "$");
      cur = { re, set: [], del: [] }; rules.push(cur);
    } else if (cur) {
      const l = raw.trim();
      if (l.startsWith("!")) cur.del.push(l.slice(1).trim().toLowerCase());
      else { const i = l.indexOf(":"); if (i > 0) cur.set.push([l.slice(0, i).trim(), l.slice(i + 1).trim()]); }
    }
  }
  return rules;
}

export function staticSite(dir, { pretty = true, notFound = pretty } = {}) {
  const root = path.resolve(dir);
  let rules = parseHeaders(path.join(root, "_headers")), rulesAt = Date.now();
  const etags = new Map();
  const file = (rel) => {
    const f = path.join(root, rel);
    if (!f.startsWith(root + path.sep) && f !== root) return null;
    if (HIDDEN.has(path.basename(f)) && path.dirname(f) === root) return null;
    try { const st = fs.statSync(f); return st.isFile() ? { f, st } : null; } catch { return null; }
  };
  const etag = ({ f, st }) => {
    const k = f + ":" + st.size + ":" + st.mtimeMs; let e = etags.get(k);
    if (!e) { e = '"' + crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex").slice(0, 20) + '"'; etags.set(k, e); }
    return e;
  };
  const headersFor = (p, h) => {
    if (Date.now() - rulesAt > 10000) { rules = parseHeaders(path.join(root, "_headers")); rulesAt = Date.now(); }
    for (const r of rules) if (r.re.test(p)) {
      for (const d of r.del) h.delete(d);
      for (const [k, v] of r.set) h.has(k) && k.toLowerCase() !== "cache-control" ? h.set(k, h.get(k) + ", " + v) : h.set(k, v);
    }
    return h;
  };
  const redirect = (to, p) => new Response(null, { status: 308, headers: headersFor(p, new Headers({ Location: to })) });

  return async function serve(request) {
    const u = new URL(request.url);
    let p; try { p = decodeURIComponent(u.pathname); } catch { return new Response("Bad request", { status: 400 }); }
    if (p.includes("\0")) return new Response("Bad request", { status: 400 });
    let hit = null;
    if (pretty) {
      if (p.endsWith("/index.html")) return redirect(p.slice(0, -10) + u.search, p);
      if (p.endsWith(".html") && file(p)) return redirect(p.slice(0, -5) + u.search, p);
      if (p.endsWith("/")) hit = file(p + "index.html");
      else hit = file(p) || file(p + ".html");
      if (!hit && !p.endsWith("/") && file(p + "/index.html")) return redirect(p + "/" + u.search, p);
    } else hit = file(p);
    let status = 200;
    if (!hit) {
      if (!notFound) return new Response("Not found", { status: 404 });
      // nearest 404.html
      let d = p.endsWith("/") ? p : path.posix.dirname(p);
      for (;;) { hit = file(path.posix.join(d, "404.html")); if (hit || d === "/") break; d = path.posix.dirname(d); }
      status = 404;
      if (!hit) return new Response("Not found", { status: 404, headers: headersFor(p, new Headers({ "Content-Type": "text/plain" })) });
    }
    const type = TYPES[path.extname(hit.f).toLowerCase()] || "application/octet-stream";
    const h = new Headers({ "Content-Type": type, "Cache-Control": "public, max-age=0, must-revalidate", "Accept-Ranges": "bytes" });
    const e = etag(hit); h.set("ETag", e);
    headersFor(p, h);
    if (status === 200 && request.headers.get("If-None-Match") === e) return new Response(null, { status: 304, headers: h });
    const size = hit.st.size, range = status === 200 && request.headers.get("Range");
    let start = 0, end = size - 1;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (m && (m[1] || m[2])) {
        if (m[1]) { start = +m[1]; end = m[2] ? Math.min(+m[2], size - 1) : size - 1; } else { start = Math.max(0, size - +m[2]); }
        if (start > end || start >= size) { h.set("Content-Range", `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
        status = 206; h.set("Content-Range", `bytes ${start}-${end}/${size}`);
      }
    }
    h.set("Content-Length", String(end - start + 1));
    if (request.method === "HEAD") return new Response(null, { status, headers: h });
    const buf = fs.readFileSync(hit.f).subarray(start, end + 1);
    return new Response(buf, { status, headers: h });
  };
}
