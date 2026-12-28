// Run from 10_platform: BASE=http://127.0.0.1:8824 node tests/placement_runs.js  (wrangler pages dev, AI_MOCK=1)
// Every finished placement test is recorded, also from visitors who leave no contact: level, section scores, goal,
// country (from Cloudflare, no IP kept), device. A registration from the same browser links to the run. Only staff
// with the «placements» permission sees the list; bad input and floods are refused.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits");
  const b = await chromium.launch(), errs = [];
  try {
    const ts = String(Date.now()).slice(-7), sidV = 'vis' + ts + 'aaaa', sidS = 'stu' + ts + 'bbbb';
    const V = await b.newContext({ extraHTTPHeaders: { 'X-Test-Market': 'DE' } }), vp = await V.newPage(); await vp.goto(L + '/');
    const run = (page, body) => page.evaluate((body) => fetch('/api/placement/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.status), body);
    // a visitor finishes the test and leaves no contact
    ok('visitor run accepted', (await run(vp, { sid: sidV, level: 'A2', label: 'A2+', scores: { Grammatik: 66.6, Lesen: 140, Hören: null, x: 9 }, goal: 'Arbeit', lang: 'en', minutes: 23 })) === 200);
    const r1 = sql(`SELECT * FROM placement_runs WHERE sid = '${sidV}'`)[0] || {};
    ok('stored: level, clamped scores only, goal, country, no IP column', r1.level === 'A2' && r1.label === 'A2+' && r1.scores === '{"Grammatik":67,"Lesen":100}' && r1.goal === 'Arbeit' && r1.country === 'DE' && r1.minutes === 23 && !('ip' in r1), JSON.stringify(r1));
    ok('same browser run again → one row, updated', (await run(vp, { sid: sidV, level: 'B1', label: 'B1', scores: {} })) === 200 && sql(`SELECT COUNT(*) n, MAX(level) lv FROM placement_runs WHERE sid = '${sidV}'`)[0].lv === 'B1' && sql(`SELECT COUNT(*) n FROM placement_runs WHERE sid = '${sidV}'`)[0].n === 1);
    ok('missing or bad sid refused', (await run(vp, { level: 'A1' })) === 400 && (await run(vp, { sid: "x'; DROP", level: 'A1' })) === 400);
    ok('bad level refused', (await run(vp, { sid: 'zzz' + ts + 'cccc', level: 'Z9' })) === 400);
    // a student registers after the test: the run links to the lead
    const S = await b.newContext(), sp = await S.newPage(); await sp.goto(L + '/account/');
    const email = `run${ts}@example.com`, phone = '0105' + ts;
    const reg = await sp.evaluate(([email, phone]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Run', last_name: 'Test', phone, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((r) => r.json()), [email, phone]);
    ok('student registered', reg.ok, JSON.stringify(reg));
    await run(sp, { sid: sidS, level: 'B1', label: 'B1', scores: { Grammatik: 80 }, goal: 'Studium' });
    const pl = await sp.evaluate((sid) => fetch('/api/placement', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ goal: 'Studium', level: 'B1', scores: { label: 'B1' }, detail: {}, sid }) }).then((r) => r.json()), sidS);
    const r2 = sql(`SELECT lead_id, user_id FROM placement_runs WHERE sid = '${sidS}'`)[0] || {};
    ok('registration links to the run (lead and account)', pl.ok && r2.lead_id === pl.id && r2.user_id > 0, JSON.stringify(r2));
    // the student cannot read the list; the admin can
    ok('student cannot read the runs', (await sp.evaluate(() => fetch('/api/admin/placement-runs').then((r) => r.status))) >= 401);
    const A = await b.newContext({ viewport: { width: 1366, height: 900 } }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const list = await ap.evaluate(() => fetch('/api/admin/placement-runs?days=7').then((r) => r.json()));
    const vis = list.runs.find((x) => x.level === 'B1' && !x.lead_id && x.country === 'DE'), stu = list.runs.find((x) => x.lead_id === pl.id);
    ok('admin list: visitor without contact + student with name/phone', !!vis && !!stu && stu.phone === phone && stu.name, JSON.stringify(list.runs.slice(0, 2)));
    const ov = await ap.evaluate(() => fetch('/api/admin/overview').then((r) => r.json()));
    ok('overview counts finished tests (24 h / 7 days)', ov.runs_24h >= 2 && ov.runs_7d >= 2, `${ov.runs_24h}/${ov.runs_7d}`);
    await ap.click('[data-v="placements"]'); await ap.waitForSelector('#runsBox table', { timeout: 15000 });
    const txt = await ap.textContent('#runsBox');
    ok('admin placements view shows the runs table', txt.includes('كل اللي خلّصوا الاختبار') && txt.includes('زائر') && txt.includes(phone), txt.slice(0, 160));
    // flood: 300 runs per IP and day (one classroom or one mobile network shares an address)
    let last = 0, i = 0; for (; i < 320 && last !== 429; i++) last = await run(vp, { sid: 'fl' + i + ts + 'dddd', level: 'A1' });
    ok('a class of 100 on one address fits, a flood is stopped', last === 429 && i > 100, String(i));
    ok('no page errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
