// the course weeks of every level exactly as the server builds them (courseMap in public/_worker.js) -> course.json; run from 10_platform
import fs from "fs"; import os from "os"; import path from "path";
const s = fs.readFileSync("public/_worker.js", "utf8"), cut = (a, b) => { const i = s.indexOf(a); return s.slice(i, s.indexOf(b, i)); };
const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "cm-")), "cm.mjs");
fs.writeFileSync(f, cut("const CWEEKS =", "let courseReady") + cut("function courseMap(", "// the mark of a homework hand-in") + "\nexport { courseMap, CWEEKS };");
const { courseMap, CWEEKS } = await import(f), F = {};
for (const n of ["grammar", "reading", "listening", "speaking", "writing", "fun", "exams"]) F[n] = JSON.parse(fs.readFileSync(`public/learn/${n}.json`));
fs.writeFileSync("tools/milestones/course.json", JSON.stringify(Object.fromEntries(Object.keys(CWEEKS).map((l) => [l, courseMap(F, l, null).M]))));
