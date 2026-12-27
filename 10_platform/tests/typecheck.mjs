// Run from 10_platform: node tests/typecheck.mjs   (no site needed)
// Type-check of the site Worker (public/_worker.js) with TypeScript in JSDoc / checkJs mode, Cloudflare Workers types.
// 1. checkJs (tools/typecheck/tsconfig.json): 0 errors – this is the gate.
// 2. strict mode: a ratchet. The number of strict errors may not grow above tools/typecheck/strict_baseline.txt; lower
//    the number in that file when types are added (2026-12-12: 673, mostly parameters without a type, TS7006).
// The tools are pinned in tools/typecheck/package-lock.json and installed there on first use (npm ci); nothing is deployed.
import { execSync, execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), TC = join(ROOT, 'tools/typecheck');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
if (!existsSync(join(TC, 'node_modules/.bin/tsc'))) execSync('npm ci --no-audit --no-fund --silent', { cwd: TC, stdio: 'inherit' });
const run = (strict = false) => {
  try {
    return execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.json', '--pretty', 'false', ...(strict ? ['--strict'] : [])],
      {cwd:TC, encoding:'utf8', maxBuffer:16*1024*1024,stdio:'pipe'});
  } catch(e) {
    if (!e.status || !/error TS\d+/.test(e.stdout || '')) throw e;
    return e.stdout;
  }
};
const errs = (out) => out.split('\n').filter((l) => /error TS\d+/.test(l));
const base = errs(run());
ok('worker: 0 type errors (checkJs, Workers types)', base.length === 0, base.slice(0, 5).map((l) => l.replace(/^.*_worker\.js/, '_worker.js')).join(' | '));
const SE = errs(run(true)), cfgErr = SE.filter((l) => /error TS(2688|6053|5\d{3})/.test(l)), strict = SE.length, limit = +readFileSync(join(TC, 'strict_baseline.txt'), 'utf8').trim();
ok(`worker: strict-mode errors do not grow (${strict} ≤ ${limit})`, strict <= limit && !cfgErr.length, cfgErr.length ? 'configuration error: ' + cfgErr[0] : strict < limit ? `lower tools/typecheck/strict_baseline.txt to ${strict}` : '');
// inside a request env inherits its bindings (Object.create): a copy with {...env} loses all of them (27 Dec 2026, magazine)
const copies = readFileSync(join(ROOT, 'public/_worker.js'), 'utf8').split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /\{\s*\.\.\.env\b|Object\.assign\(\{\},\s*env\b/.test(l.replace(/\/\/.*$/, '')) && !/ops\(env\.LIC/.test(l));
ok('worker: env is never copied with a spread', !copies.length, copies.map(([n]) => 'line ' + n).join(', '));
// Cloudflare refuses to wait in one request for a promise that another request started: under load that was a 500 (load test, 27 Dec 2026). Variables of the file keep finished values only
const kept = readFileSync(join(ROOT, 'public/_worker.js'), 'utf8').split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /^(?:const|let) \w+ = [^=]*Promise</.test(l) && !/=>/.test(l) && !/WeakMap/.test(l));
ok('worker: no variable of the file keeps a promise', !kept.length, kept.map(([n]) => 'line ' + n).join(', '));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
