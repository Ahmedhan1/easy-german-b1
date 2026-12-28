// Run from 10_platform: node tests/e2e_platform.mjs  (the new Worker on :8788, see 12_ops/check/full_check.sh)
// The browser tests of the new platform (platform/tests/e2e) against the local copy. Only here do the ones that need an
// administrator run (a subscriber's views, the lessons, German for work, daily reading): staging has no password for them.
// PART=i/n runs the i-th share. A skipped test counts as a failure: here everything needed for it is there.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { PART, NODE_OPTIONS, ...env } = process.env;   // suite_setup.cjs is for the older suites
const password = /^ADMIN_PASSWORD=(.*)$/m.exec(readFileSync('.dev.vars', 'utf8'))?.[1].trim();
// all tests come from one address: the site's limits for sign-ups and tests (which full_check.sh empties before each suite) stay empty
const { sql } = createRequire(import.meta.url)('./fixture'); const free = () => { try { sql('DELETE FROM hits'); } catch { /* the next round */ } };
free(); const timer = setInterval(free, 20000);
const child = spawn('npx', ['playwright', 'test', '--trace', 'off', '--reporter', 'json', ...(PART ? [`--shard=${PART}`] : [])],
  { cwd: '../platform', env: { ...env, CI: '', BASE_URL: env.BASE || 'http://127.0.0.1:8788', E2E_ADMIN_PASSWORD: password }, stdio: ['ignore', 'pipe', 'pipe'] });
const run = { stdout: '', stderr: '' }; for (const k of ['stdout', 'stderr']) child[k].setEncoding('utf8').on('data', (d) => { run[k] += d; });
await new Promise((done) => child.on('close', done)); clearInterval(timer);
let report; try { report = JSON.parse(run.stdout.slice(run.stdout.indexOf('{'))); } catch { console.log('FAIL no report\n' + (run.stdout + run.stderr).slice(-3000)); process.exit(1); }
let pass = 0, fail = 0;
const walk = (suite) => { for (const s of suite.suites || []) walk(s);
  for (const spec of suite.specs || []) for (const t of spec.tests) {
    const good = t.status === 'expected'; good ? pass++ : fail++;
    console.log(`${good ? 'PASS' : 'FAIL'} [${t.projectName}] ${spec.title}`);
    if (!good) console.log(t.results.map((r) => r.status + ' ' + (r.errors || []).map((e) => e.message).join('\n')).join('\n').slice(0, 2000));
  } };
for (const s of report.suites) walk(s);
for (const e of report.errors || []) { fail++; console.log('FAIL ' + e.message); }
console.log(`${pass} passed, ${fail} failed`); process.exit(fail || !pass ? 1 : 0);
