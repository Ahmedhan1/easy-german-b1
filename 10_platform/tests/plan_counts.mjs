// The lesson numbers in the package texts (LV_COUNT in _worker.js) must match the content that students really get.
import fs from "node:fs";
const src = fs.readFileSync(new URL("../public/_worker.js", import.meta.url), "utf8"), C = eval("(" + /const LV_COUNT = (\{[^;]+\});/.exec(src)[1] + ")");
let bad = 0;
for (const [lv, want] of Object.entries(C)) ["grammar:topics", "reading:texts", "listening:items", "writing:tasks", "speaking:units"].forEach((x, i) => {
  const [f, k] = x.split(":"), n = JSON.parse(fs.readFileSync(new URL(`../public/learn/lv/${lv}/${f}.json`, import.meta.url)))[k].filter((g) => !g.xt).length;
  if (n !== want[i]) { bad++; console.log("FAIL", lv, f, "content", n, "text", want[i]); } });
console.log(bad ? bad + " wrong" : "PASS all package numbers match the content"); process.exit(bad ? 1 : 0);
