// Minimal ustar writer: packs folders into one stream (one upload instead of thousands of files).
import fs from "node:fs";
import path from "node:path";

function header(name, size, mode, mtime, type = "0") {
  const h = Buffer.alloc(512);
  let prefix = "";
  if (Buffer.byteLength(name) > 100) {
    const i = name.lastIndexOf("/", 154);
    if (i < 0 || Buffer.byteLength(name.slice(i + 1)) > 100) throw new Error("path too long for tar: " + name);
    prefix = name.slice(0, i); name = name.slice(i + 1);
  }
  h.write(name, 0, 100, "utf8");
  h.write(mode.toString(8).padStart(7, "0") + "\0", 100);
  h.write("0000000\0", 108); h.write("0000000\0", 116);
  h.write(size.toString(8).padStart(11, "0") + "\0", 124);
  h.write(Math.floor(mtime / 1000).toString(8).padStart(11, "0") + "\0", 136);
  h.write("        ", 148); h.write(type, 156);
  h.write("ustar\0", 257); h.write("00", 263);
  h.write(prefix, 345, 155, "utf8");
  let sum = 0; for (const b of h) sum += b;
  h.write(sum.toString(8).padStart(6, "0") + "\0 ", 148);
  return h;
}

// entries: [{ dir, as, skip?: (relPath) => bool }]; returns total bytes (for progress)
export function plan(entries) {
  const files = [];
  const walk = (base, rel, as, skip) => {
    for (const n of fs.readdirSync(path.join(base, rel)).sort()) {
      const r = rel ? rel + "/" + n : n;
      if (skip && skip(r)) continue;
      const st = fs.statSync(path.join(base, r));
      if (st.isDirectory()) { files.push({ name: as + "/" + r + "/", dir: true, mode: 0o755, mtime: st.mtimeMs }); walk(base, r, as, skip); }
      else if (st.isFile()) files.push({ name: as + "/" + r, src: path.join(base, r), size: st.size, mode: st.mode & 0o111 ? 0o755 : 0o644, mtime: st.mtimeMs });
    }
  };
  for (const e of entries) { files.push({ name: e.as + "/", dir: true, mode: 0o755, mtime: Date.now() }); walk(e.dir, "", e.as, e.skip); }
  const total = files.reduce((a, f) => a + 512 + (f.dir ? 0 : Math.ceil(f.size / 512) * 512), 1024);
  return { files, total };
}

// write the tar into a writable stream; onBytes(sent) for progress
export async function write(p, out, onBytes = () => {}) {
  let sent = 0, failed = null;
  out.on("error", (e) => { failed = e; out.emit("drain"); });
  const put = (buf) => new Promise((res, rej) => {
    if (failed) return rej(failed);
    sent += buf.length; onBytes(sent);
    if (out.write(buf)) res(); else out.once("drain", () => (failed ? rej(failed) : res()));
  });
  for (const f of p.files) {
    await put(header(f.name, f.dir ? 0 : f.size, f.mode, f.mtime, f.dir ? "5" : "0"));
    if (f.dir) continue;
    const fd = fs.openSync(f.src, "r"); const buf = Buffer.alloc(1 << 20); let left = f.size;
    try { while (left > 0) { const n = fs.readSync(fd, buf, 0, Math.min(buf.length, left), null); if (!n) throw new Error("file changed while packing: " + f.src); await put(Buffer.from(buf.subarray(0, n))); left -= n; } }
    finally { fs.closeSync(fd); }
    const padN = (512 - (f.size % 512)) % 512; if (padN) await put(Buffer.alloc(padN));
  }
  await put(Buffer.alloc(1024));
  await new Promise((res, rej) => { if (failed) return rej(failed); out.once("close", res); out.once("error", rej); out.end(); });
  return sent;
}

// Read a ustar archive (as made by `tar --format=ustar`) into a folder. Only plain files and folders.
export function extract(file, destRoot) {
  const fd = fs.openSync(file, "r"), hdr = Buffer.alloc(512), root = path.resolve(destRoot);
  let pos = 0, n = 0;
  try {
    for (;;) {
      if (fs.readSync(fd, hdr, 0, 512, pos) < 512) break;
      pos += 512;
      if (hdr.every((b) => b === 0)) break;
      const str = (o, l) => hdr.toString("utf8", o, o + l).replace(/\0.*$/s, "");
      const name = (str(345, 155) ? str(345, 155) + "/" : "") + str(0, 100);
      const size = parseInt(str(124, 12).trim() || "0", 8), type = String.fromCharCode(hdr[156] || 48);
      const out = path.resolve(root, name);
      if (!out.startsWith(root + path.sep) && out !== root) throw new Error("unsafe path in archive: " + name);
      if (type === "5") fs.mkdirSync(out, { recursive: true });
      else if (type === "0" || type === "\0" || type === "7") {
        fs.mkdirSync(path.dirname(out), { recursive: true });
        const w = fs.openSync(out, "w"), buf = Buffer.alloc(1 << 20); let left = size, p = pos;
        try { while (left > 0) { const k = fs.readSync(fd, buf, 0, Math.min(buf.length, left), p); if (!k) throw new Error("archive is cut off"); fs.writeSync(w, buf, 0, k); left -= k; p += k; } }
        finally { fs.closeSync(w); }
        n++;
      } else if (type !== "x" && type !== "g") throw new Error("unsupported entry type " + type + " in " + name);
      pos += Math.ceil(size / 512) * 512;
    }
  } finally { fs.closeSync(fd); }
  return n;
}
