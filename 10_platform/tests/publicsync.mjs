// The public mirror (dabei-deutsch) must never receive paid content (SEC-05, SEC-06): run 12_ops/sync_deploy_repo.sh into a
// throw-away git repository and check what arrived. No network. Run from 10_platform: node tests/publicsync.mjs
import { execFileSync } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."), T = fs.mkdtempSync(path.join(os.tmpdir(), "pubsync-"));
let pass = 0, fail = 0; const ok = (c, m) => { console.log((c ? "OK   " : "FAIL ") + m); c ? pass++ : fail++; };
try {
  execFileSync("git", ["init", "-q", T]);
  // a file that an older sync committed: it must be taken out again
  fs.mkdirSync(path.join(T, "site/public/learn"), { recursive: true }); fs.writeFileSync(path.join(T, "site/public/learn/exams.json"), "{}");
  execFileSync("git", ["-C", T, "add", "-A"]); execFileSync("git", ["-C", T, "-c", "user.email=t@t", "-c", "user.name=t", "commit", "-qm", "old"]);
  const out = execFileSync("bash", [path.join(ROOT, "12_ops/sync_deploy_repo.sh"), T], { encoding: "utf8" });
  ok(/synced into/.test(out), "the sync runs");
  const pub = path.join(T, "site/public"), W = fs.readFileSync(path.join(pub, "_worker.js"), "utf8"), SRC = fs.readFileSync(path.join(ROOT, "10_platform/public/_worker.js"), "utf8");
  ok(/\nconst EXAM = \{\}; /.test(W) && !W.includes('["Wir ___ heute Abend ins Kino.", ["gehen"'), "level exam answer key not in the public _worker.js");
  ok(SRC.includes('["Wir ___ heute Abend ins Kino.", ["gehen"'), "…while the private source keeps it (the site still works)");
  ok(W.length > SRC.length * 0.8, "the rest of the worker is unchanged");
  const learn = fs.readdirSync(path.join(pub, "learn")).filter((f) => f.endsWith(".json"));
  ok(learn.length === 1 && learn[0] === "voice.json", "only learn/voice.json of the lesson files is public (" + learn.join(",") + ")");
  ok(!execFileSync("git", ["-C", T, "status", "--porcelain"], { encoding: "utf8" }).split("\n").some((l) => /^\s*A.*learn\/exams\.json/.test(l)) && !fs.existsSync(path.join(pub, "learn/exams.json")), "an exam file committed earlier is taken out of the tree");
  const lv = fs.existsSync(path.join(pub, "learn/lv")) ? fs.readdirSync(path.join(pub, "learn/lv")) : [];
  ok(lv.every((d) => d === "teaser"), "only the locked-preview titles of learn/lv are public (" + lv.join(",") + ")");
  ok(!fs.existsSync(path.join(pub, "app/videos.json")), "app/videos.json not public");
  ok(!fs.existsSync(path.join(T, "site/.dev.vars")) && !fs.existsSync(path.join(T, "books/.dev.vars")), "no .dev.vars");
  ok(!fs.existsSync(path.join(T, "books/i18n")) && !fs.existsSync(path.join(T, "books/kursbuch")), "no private book sources (i18n, kursbuch)");
  ok(/disabled here/.test(fs.readFileSync(path.join(T, ".github/workflows/deploy-site.yml"), "utf8")), "the public copy's site deploy refuses to run");
} catch (e) { ok(false, "crashed: " + e.message.split("\n")[0]); }
finally { fs.rmSync(T, { recursive: true, force: true }); }
console.log(`${pass} passed, ${fail} failed`);
