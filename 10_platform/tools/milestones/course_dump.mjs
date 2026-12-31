// the course weeks of every level exactly as the platform builds them (courseWeeks in platform/src/course/lessons.ts) -> course.json; run from 10_platform
import fs from "fs"; import os from "os"; import path from "path"; import { stripTypeScriptTypes } from "module";
const s = fs.readFileSync("../platform/src/course/lessons.ts", "utf8").replace(/^import .*$/gm, "").replace(/^export const courseIndex =[\s\S]*?;$/m, "");
const order = "\nexport const RANK = (item) => ORDER[item.k] + (item.opt ? OPTIONAL_LATER : 0);\n";
const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "cm-")), "cm.mjs"); fs.writeFileSync(f, stripTypeScriptTypes(s) + order);
const { courseWeeks, COURSE_WEEKS, RANK } = await import(f), index = JSON.parse(fs.readFileSync("public/learn/index.json"));
const week = (items, i) => ({ w: i + 1, items: items.map((x) => ({ ...x, r: RANK(x) })) });
fs.writeFileSync("tools/milestones/course.json", JSON.stringify(Object.fromEntries(Object.keys(COURSE_WEEKS).map((l) => [l, courseWeeks(index, l).map(week)]))));
