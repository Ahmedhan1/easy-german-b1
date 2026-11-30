// Windows side of the move: SSH into the new server, upload the program (and the backup when
// needed), run install.sh, report every step. Uses the ssh2 package (pure JavaScript).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { Client } from "ssh2";
import os from "node:os";
import * as tar from "./tar.mjs";
import { IDS } from "./cf.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SELFHOST = path.join(HERE, "..", "selfhost");

export function connect(cfg) {
  return new Promise((resolve, reject) => {
    const c = new Client();
    const t = setTimeout(() => { c.end(); reject(new Error("timeout: السيرفر مبيردش (اتأكد من الـ IP والبورت)")); }, 25000);
    c.on("ready", () => { clearTimeout(t); resolve(wrap(c, cfg)); });
    c.on("error", (e) => {
      clearTimeout(t);
      const m = /authentication/i.test(e.message) ? "اسم المستخدم أو الباسورد غلط" : /ECONNREFUSED/.test(e.message) ? "البورت مقفول (غالبًا 22)" : /ENOTFOUND|EHOSTUNREACH|ETIMEDOUT/.test(e.message) ? "الـ IP مش صح أو السيرفر مقفول" : e.message;
      reject(new Error(m));
    });
    c.connect({
      host: cfg.host.trim(), port: +cfg.port || 22, username: (cfg.user || "root").trim(),
      ...(cfg.key ? { privateKey: cfg.key, passphrase: cfg.passphrase || undefined } : { password: cfg.password }),
      readyTimeout: 25000, keepaliveInterval: 15000, tryKeyboard: true,
    });
    c.on("keyboard-interactive", (_n, _i, _l, prompts, finish) => finish(prompts.map(() => cfg.password || "")));
  });
}

function wrap(c, cfg) {
  const root = (cfg.user || "root").trim() === "root";
  const q = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";
  // run a command (as root via sudo when needed); stdin lines are passed after the sudo password
  const run = (cmd, { input = [], onLine = () => {} } = {}) => new Promise((resolve, reject) => {
    const full = root ? `bash -c ${q("exec 2>&1; " + cmd)}` : `sudo -S -p '' bash -c ${q("exec 2>&1; " + cmd)}`;
    c.exec(full, (err, st) => {
      if (err) return reject(err);
      let out = "", buf = "";
      const feed = (d) => { const s = d.toString(); out += s; buf += s; const lines = buf.split(/\r?\n/); buf = lines.pop(); lines.forEach((l) => onLine(l)); };
      st.on("data", feed); st.stderr.on("data", feed);
      st.on("close", (code) => { if (buf) onLine(buf); resolve({ code, out }); });
      const lines = [...(root ? [] : [cfg.password || ""]), ...input];
      if (lines.length) st.write(lines.join("\n") + "\n");
      st.end();
    });
  });
  const sftp = () => new Promise((res, rej) => c.sftp((e, s) => (e ? rej(e) : res(s))));
  return {
    run, sftp, end: () => c.end(), root,
    // upload a tar stream into a temp file and unpack it as root into dest
    async uploadTar(planned, dest, onBytes) {
      const s = await sftp(), tmp = `/tmp/dabei-${crypto.randomBytes(6).toString("hex")}.tar`;
      await tar.write(planned, s.createWriteStream(tmp, { mode: 0o600 }), onBytes);
      s.end();
      const r = await run(`set -e; mkdir -p ${q(dest)}; tar -xf ${tmp} -C ${q(dest)} --no-same-owner; rm -f ${tmp}`);
      if (r.code !== 0) throw new Error("unpack failed: " + r.out.slice(-300));
    },
    async writeFile(file, content) {
      const r = await run(`umask 077; mkdir -p "$(dirname ${q(file)})"; cat > ${q(file)}`, { input: [content.replace(/\n$/, "")] });
      if (r.code !== 0) throw new Error("write failed: " + file);
    },
  };
}

export async function inspect(cfg) {
  const s = await connect(cfg);
  try {
    const r = await s.run(`. /etc/os-release; echo "os=$ID $VERSION_ID"; echo "arch=$(uname -m)"; echo "cpu=$(nproc)"; echo "ram=$(awk '/MemTotal/{print $2*1024}' /proc/meminfo)"; echo "disk=$(df -B1 --output=avail / | tail -1 | tr -d ' ')"; echo "uid=$(id -u)"; command -v systemctl >/dev/null && echo systemd=1 || echo systemd=0`);
    if (r.code !== 0) throw new Error(/sudo|password/i.test(r.out) ? "المستخدم ده مش admin (sudo) أو الباسورد غلط" : r.out.slice(-200));
    const v = Object.fromEntries(r.out.split(/\r?\n/).filter((l) => l.includes("=")).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1)]));
    const problems = [], warnings = [];
    const [id, ver] = (v.os || "").split(" ");
    if (!["ubuntu", "debian"].includes(id)) problems.push(`نظام التشغيل ${v.os}: لازم Ubuntu 24.04 (أو 22.04 / Debian 12). من لوحة الاستضافة اعمل Reinstall واختار Ubuntu 24.04.`);
    else if (id === "ubuntu" && parseFloat(ver) < 22) problems.push(`Ubuntu ${ver} قديم: اختار Ubuntu 24.04 من لوحة الاستضافة.`);
    if (!/x86_64|aarch64|arm64/.test(v.arch)) problems.push("نوع المعالج " + v.arch + " مش مدعوم.");
    if (+v.ram < 1.5e9) problems.push(`الرامات ${(v.ram / 1e9).toFixed(1)} GB: أقل حاجة 2 GB.`); else if (+v.ram < 3.5e9) warnings.push("الرامات أقل من 4 GB: هيشتغل، بس 4 GB أريح لما الطلاب تزيد.");
    if (+v.disk < 8e9) problems.push(`المساحة الفاضية ${(v.disk / 1e9).toFixed(1)} GB: لازم 10 GB على الأقل (الأفضل 40 GB+).`);
    if (v.uid !== "0") problems.push("المستخدم مش root ومش قادر يبقى root.");
    return { ...v, ok: problems.length === 0, problems, warnings };
  } finally { s.end(); }
}

// opts: { site, books, email, env (object of secrets), mode: "direct"|"upload", token, backupDir, restore, tls }
export async function deploy(cfg, opts, { log = console.log, progress = () => {} } = {}) {
  const s = await connect(cfg);
  const fail = (r, what) => {
    const lines = r.out.split(/\r?\n/).filter((l) => l.trim()), i = lines.findIndex((l) => l.startsWith("DABEI_FAIL"));
    const step = i >= 0 ? lines[i].replace(/^DABEI_FAIL\s*/, "") : "";
    const ctx = lines.slice(Math.max(0, (i >= 0 ? i : lines.length) - 6), i >= 0 ? i : lines.length).join("\n");
    throw new Error(`${what} وقف${step ? " عند: " + step : ""}\n${ctx}\n→ صوّر الشاشة دي وابعتها للمطوّر، والموقع القديم لسه شغال زي ما هو.`);
  };
  try {
    log("✓ اتوصلنا بالسيرفر");
    log("رفع برنامج السيرفر…");
    const prog = tar.plan([
      { dir: SELFHOST, as: "selfhost", skip: (r) => r === "node_modules" || r.startsWith("node_modules/") },
      { dir: HERE, as: "puller", skip: (r) => !["cf.mjs", "pull.mjs"].includes(r) },
    ]);
    await s.run("rm -rf /root/dabei-upload/selfhost /root/dabei-upload/puller");
    await s.uploadTar(prog, "/root/dabei-upload");
    log("✓ البرنامج اترفع");

    log("تجهيز السيرفر (Node.js و Caddy) – أول مرة ممكن تاخد 3-5 دقايق…");
    let r = await s.run("bash /root/dabei-upload/selfhost/install.sh prepare", { onLine: (l) => l.startsWith("==") && log("   " + l.slice(3)) });
    if (!/DABEI_OK prepare/.test(r.out)) fail(r, "تجهيز السيرفر");
    log("✓ السيرفر جاهز");

    let backupOnServer;
    if (opts.mode === "direct") {
      log("السيرفر بياخد النسخة من Cloudflare مباشرة (أسرع من الرفع من البيت)…");
      r = await s.run("rm -rf /root/dabei-upload/backups; mkdir -p /root/dabei-upload/backups; cd /root/dabei-upload/puller && node pull.mjs /root/dabei-upload/backups", { input: [opts.token], onLine: (l) => l && log("   " + l.replace(/^DABEI_BACKUP .*/, "✓ النسخة جاهزة على السيرفر")) });
      const m = /DABEI_BACKUP (.+)/.exec(r.out);
      if (!m) fail(r, "النسخة من Cloudflare");
      backupOnServer = m[1].trim();
    } else {
      if (opts.mode === "code") {
        log("تنزيل آخر نسخة من الكود من GitHub…");
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dabei-code-"));
        const res = await fetch(IDS.code); if (!res.ok) throw new Error("GitHub: HTTP " + res.status);
        fs.mkdirSync(path.join(dir, "code")); fs.writeFileSync(path.join(dir, "code", "dabei-deutsch.tar.gz"), Buffer.from(await res.arrayBuffer()));
        fs.writeFileSync(path.join(dir, "manifest.json"), JSON.stringify({ format: 1, source: "code", created: new Date().toISOString(), code: "code/dabei-deutsch.tar.gz" }));
        opts.backupDir = dir; opts.restore = false;
      }
      if (!fs.existsSync(path.join(opts.backupDir, "code", "dabei-deutsch.tar.gz"))) {
        log("النسخة مفيهاش الكود: بننزّل آخر كود من GitHub…");
        const res = await fetch(IDS.code); if (!res.ok) throw new Error("GitHub: HTTP " + res.status);
        fs.mkdirSync(path.join(opts.backupDir, "code"), { recursive: true });
        fs.writeFileSync(path.join(opts.backupDir, "code", "dabei-deutsch.tar.gz"), Buffer.from(await res.arrayBuffer()));
      }
      const name = path.basename(opts.backupDir);
      const p = tar.plan([{ dir: opts.backupDir, as: name }]);
      log(opts.mode === "code" ? "رفع الكود للسيرفر…" : `رفع النسخة الاحتياطية (${(p.total / 1048576).toFixed(0)} MB) – حسب سرعة النت عندك…`);
      let last = 0;
      await s.run("rm -rf /root/dabei-upload/backups; mkdir -p /root/dabei-upload/backups");
      await s.uploadTar(p, "/root/dabei-upload/backups", (b) => { const pct = Math.floor((b / p.total) * 100); if (pct !== last) { last = pct; progress(pct); } });
      backupOnServer = "/root/dabei-upload/backups/" + name;
      log(opts.mode === "code" ? "✓ الكود اترفع" : "✓ النسخة اترفعت");
    }

    const envText = Object.entries(opts.env || {}).filter(([, v]) => v != null && String(v).trim() !== "").map(([k, v]) => `${k}=${String(v).trim().replace(/[\r\n]/g, "")}`).join("\n");
    if (envText) {
      log("كتابة الإعدادات والمفاتيح (بتتحفظ على السيرفر بس، مقفولة)…");
      await s.writeFile("/root/dabei-upload/dabei.env", envText);
    } else await s.run("rm -f /root/dabei-upload/dabei.env");
    await s.writeFile("/root/dabei-upload/install.env", [
      `SITE_DOMAIN=${opts.site}`, `BOOKS_DOMAIN=${opts.books}`, `ACME_EMAIL=${opts.email || ""}`,
      `TLS_MODE=${opts.tls || "auto"}`, `RESTORE=${opts.restore === false ? 0 : 1}`,
    ].join("\n"));

    log(opts.mode === "code" ? "تركيب الكود الجديد (البيانات زي ما هي)…" : "تركيب الموقع والكتب ونقل البيانات…");
    r = await s.run(`bash /root/dabei-upload/selfhost/install.sh deploy ${backupOnServer}`, { onLine: (l) => (l.startsWith("==") || l.startsWith("   ") || l.startsWith("[restore]")) && log("   " + l.replace(/^== /, "")) });
    if (!/DABEI_OK deploy/.test(r.out)) fail(r, "التركيب");
    await s.run(`rm -rf /root/dabei-upload/backups`);
    log("✓ الموقع والكتب شغالين على السيرفر الجديد");
    return { ok: true };
  } finally { s.end(); }
}

// copy the whole server (database, licences, books, files, code) to this computer, in the same
// format as a Cloudflare backup, so it can be moved to another server with «من نسخة على جهازي».
// The service stops for about a minute while the copy is made.
export async function pullServerBackup(cfg, localDir, { log = console.log } = {}) {
  const s = await connect(cfg), user = (cfg.user || "root").trim();
  try {
    log("بنجهز نسخة على السيرفر (الموقع بيقف حوالي دقيقة)…");
    const r = await s.run(`set -e; H=/opt/dabei; rm -rf /tmp/dabei-export /tmp/dabei-export.tar
      if [ -d /run/systemd/system ]; then systemctl stop dabei; else pkill -f "$H/selfhost/server.mjs" || true; sleep 1; fi
      restart() { if [ -d /run/systemd/system ]; then systemctl start dabei; else (cd $H/selfhost && su -s /bin/sh dabei -c "DABEI_HOME=$H nohup $(command -v node) $H/selfhost/server.mjs >> $H/server.log 2>&1 &"); fi; }
      trap restart EXIT
      (cd $H/selfhost && su -s /bin/sh dabei -c "DABEI_HOME=$H $(command -v node) export.mjs /tmp/dabei-export") | tail -1
      mkdir -p /tmp/dabei-export/code
      tar -czf /tmp/dabei-export/code/dabei-deutsch.tar.gz -C $H --exclude=app/books/dist --transform 's,^app,dabei-deutsch-main,' app
      node -e "const f='/tmp/dabei-export/manifest.json',m=JSON.parse(require('fs').readFileSync(f));m.code='code/dabei-deutsch.tar.gz';require('fs').writeFileSync(f,JSON.stringify(m,null,2))"
      tar --format=ustar -cf /tmp/dabei-export.tar -C /tmp dabei-export && rm -rf /tmp/dabei-export && chown ${user} /tmp/dabei-export.tar && echo DABEI_EXPORT_OK`);
    if (!/DABEI_EXPORT_OK/.test(r.out)) throw new Error("النسخة على السيرفر وقفت: " + r.out.slice(-400));
    log("بننزّل النسخة لجهازك…");
    const sf = await s.sftp();
    fs.mkdirSync(localDir, { recursive: true });
    const tmp = path.join(localDir, ".server-download.tar");
    await new Promise((res, rej) => sf.fastGet("/tmp/dabei-export.tar", tmp, (e) => (e ? rej(e) : res())));
    sf.end(); await s.run("rm -f /tmp/dabei-export.tar");
    const name = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 16) + "-server", work = path.join(localDir, name + ".partial");
    fs.rmSync(work, { recursive: true, force: true }); fs.mkdirSync(work);
    tar.extract(tmp, work); fs.rmSync(tmp, { force: true });
    fs.renameSync(path.join(work, "dabei-export"), path.join(localDir, name)); fs.rmSync(work, { recursive: true, force: true });
    log("✓ النسخة على جهازك: " + path.join(localDir, name));
    return path.join(localDir, name);
  } finally { s.end(); }
}

// after the DNS switch: when the domains reach the server, restart Caddy so it fetches the
// free HTTPS certificates right away (instead of waiting for its retry timer)
export async function httpsKick(cfg, site, books) {
  const s = await connect(cfg), ip = cfg.host.trim(), names = [site, "www." + site, books];
  try {
    const r = await s.run(names.map((d) => `echo "${d} $(getent ahostsv4 ${d} | awk 'NR==1{print $1}')"`).join("; "));
    const rows = r.out.trim().split(/\r?\n/).map((l) => { const [host, got] = l.trim().split(/\s+/); return { host, ip: got || "", ok: got === ip }; });
    if (rows.some((x) => !x.ok)) return { ok: false, waiting: true, rows };
    await s.run("systemctl restart caddy 2>/dev/null || { caddy stop >/dev/null 2>&1; caddy start --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1; }");
    for (let i = 0; i < 24; i++) {
      const c = await s.run(`curl -s -o /dev/null -w "%{http_code}" --resolve ${site}:443:127.0.0.1 --resolve ${books}:443:127.0.0.1 https://${site}/api/config; echo; curl -s -o /dev/null -w "%{http_code}" --resolve ${books}:443:127.0.0.1 https://${books}/`);
      if (/^200\s+200$/.test(c.out.trim())) return { ok: true, rows };
      await new Promise((res) => setTimeout(res, 5000));
    }
    return { ok: false, rows, error: "الشهادة لسه مطلعتش. اتأكد إن البورتات 80 و443 مفتوحة في لوحة الاستضافة (Firewall) وجرب تاني بعد 10 دقايق." };
  } finally { s.end(); }
}

// check the live domains from this computer
export async function health(site, books) {
  const checks = [
    ["الصفحة الرئيسية", `https://${site}/`], ["الإعدادات (API)", `https://${site}/api/config`], ["اختبار المستوى", `https://${site}/test/`],
    ["لوحة الإدارة", `https://${site}/admin/`], ["الكتب", `https://${books}/`], ["ملف من الكتب", `https://${books}/band1/app.js`],
  ];
  const out = [];
  for (const [label, url] of checks) {
    const t = Date.now();
    try { const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) }); out.push({ label, url, ok: r.status === 200, status: r.status, ms: Date.now() - t, server: r.headers.get("server") || "" }); }
    catch (e) { out.push({ label, url, ok: false, status: 0, error: e.cause ? e.cause.code || e.cause.message : e.message }); }
  }
  return out;
}
