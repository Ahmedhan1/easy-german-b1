// Run from 10_platform: node tests/icons.mjs   (no site needed)
// Every icon a page asks for exists in the icon file; a missing one leaves an empty gap in front of the text (found 25 Dec 2026: «My orders»).
import fs from 'node:fs'; import path from 'node:path';
const have = new Set([...fs.readFileSync('public/assets/icons.svg', 'utf8').matchAll(/id="i-([\w-]+)"/g)].map((m) => m[1])), miss = {}; let n = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (!/vendor|img|lv|voice|fonts|audio/.test(e.name)) walk(f); } else if (/\.(js|html)$/.test(e.name) && fs.statSync(f).size < 4e6) { const s = fs.readFileSync(f, 'utf8');
  for (const m of [...s.matchAll(/\bicon\(\s*["'`]([\w-]+)["'`]/g), ...s.matchAll(/icons\.svg(?:\?[\w=.-]*)?#i-([\w-]+)["'`]/g), ...s.matchAll(/\bicon\(\s*[^"'`()]*\?\s*["'`]([\w-]+)["'`]\s*:\s*["'`]([\w-]+)["'`]/g)]) for (const k of m.slice(1).filter(Boolean)) { n++; if (!have.has(k)) (miss[k] = miss[k] || new Set()).add(f); } } } };
walk('public'); const bad = Object.entries(miss);
console.log((bad.length ? 'FAIL ' : 'PASS ') + `every icon used exists (${n} uses, ${have.size} icons)` + bad.map(([k, f]) => `\n  ${k}: ${[...f].join(', ')}`).join('')); console.log(`\n${bad.length ? 0 : 1} passed, ${bad.length} failed`); process.exit(bad.length ? 1 : 0);
