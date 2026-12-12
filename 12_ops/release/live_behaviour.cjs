// Behaviour check of the live site and books after a release (test accounts only). Run from the repository root:
//
//   LIC_A=… LIC_B=… node 12_ops/release/live_behaviour.cjs
//   (optional) APP_LOGIN=… APP_PASSWORD=…   a test student of the website (is_test account, A1-only plan)
//   (optional) ALLOW_TEST_WRITES=1          also click an «add words» button for that test student
//   (optional) BOOKS=https://books.dabeideutsch.com SITE=https://dabeideutsch.com BANDS=1,2,11,12,13,14,15,16
//
// LIC_A / LIC_B: two STANDALONE test licence keys of the books (not bound to a platform account, all books,
// at least 3 free device slots each). Keys and passwords are read from the environment and never printed or written.
//
// What it does:
//   1. signs both test licences in through the API (device "release check") and saves their book data
//      (/api/progress of every band in BANDS, /api/words) to a private file in $OUT
//   2. runs 10_platform/tests/bookwriting.js against BOOKS with these licences: books 11–16 (and 1, 2) open,
//      every chapter tab renders, writing (open answer, predictions, notes) survives a reload, reaches the server
//      copy and a second device, the other student sees none of it, gap grading, offline typing is synced when
//      the connection returns, shared browser (sign-out A → sign-in B → nothing of A; A again → everything back,
//      including band-2 course-book answers and a saved word), band 1 Kap 2 Übung 7 numbered order (CNT-01)
//   3. puts the saved book data of both licences back and checks that it is back
//   4. student app (only with APP_LOGIN): «add words» buttons only for levels this student can load (UI-15);
//      with ALLOW_TEST_WRITES=1 one click must add words or say why not
// Exit code: 0 every check passed and the test data was restored; 2 only known pre-existing defects (KNOWN lines) failed;
// 1 anything else failed (a new failure: see RELEASE_PROCEDURE.md, rollback rules).
const { chromium } = require('playwright');
const { spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const BOOKS = (process.env.BOOKS || 'https://books.dabeideutsch.com').replace(/\/$/, '');
const SITE = (process.env.SITE || 'https://dabeideutsch.com').replace(/\/$/, '');
const BANDS = (process.env.BANDS || '1,2,11,12,13,14,15,16').split(',').filter(Boolean).map(Number);
const OUT = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'live-behaviour-'));
// defects that are already in production before this release (registered in docs/audit/defect_register.md):
// a FAIL line naming one of them is reported as KNOWN, is not a regression of this release and no reason to roll back
const KNOWN = [], knownFails = [];   // SYNC-03 was listed here until its fix (books Worker keepKb)
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); return c; };
const stamp = () => new Date().toISOString().replace(/\.\d+Z$/, 'Z');

// ---- books API as a test licence (node fetch, cookie kept here, never printed) ----
// a dropped keep-alive connection after the long book test is not a result: try a request up to 4 times
const retry = async (f) => { for (let i = 1; ; i++) { try { return await f(); } catch (e) { if (i >= 4) throw e; await new Promise((r) => setTimeout(r, 2000 * i)); } } };
async function session(key, dev) {
  const r = await fetch(BOOKS + '/api/activate', { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'dabei-release-check' },
    body: JSON.stringify({ key, id: dev, name: 'release check' }) });
  const j = await r.json().catch(() => ({}));
  const c = (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || '']).map((x) => x.split(';')[0]).find((x) => x.startsWith('egs='));
  if (!j.ok || !c) throw new Error(`a test licence cannot sign in (${r.status} ${j.code || ''}): check LIC_A / LIC_B (standalone keys with a free device slot)`);
  const call = async (p, init = {}) => { const res = await retry(() => fetch(BOOKS + p, { ...init, headers: { ...(init.headers || {}), cookie: c, 'content-type': 'application/json', 'user-agent': 'dabei-release-check' }, cache: 'no-store' })); return { status: res.status, j: await res.json().catch(() => null) }; };
  return call;
}
async function snapshot(call) {
  const s = { progress: {}, updated: {}, words: null };
  for (const n of BANDS) { const r = await call('/api/progress?band=' + n); if (r.status !== 200 || !r.j || !r.j.ok) throw new Error(`band ${n}: progress cannot be read (${r.status})`); s.progress[n] = r.j.data; s.updated[n] = +r.j.updated || 0; }
  const w = await call('/api/words'); if (w.status !== 200 || !w.j || !w.j.ok) throw new Error(`words cannot be read (${w.status})`); s.words = w.j.data;
  return s;
}
async function restore(call, s) {
  // progress: the server keeps the newest write, so the old data goes back one millisecond after the test's last write
  // (not further ahead: a later stamp would make the server refuse the licence's next real writes for a while)
  const cur = await snapshot(call);
  // course-book answers ("kb"): the server keeps the newest kb.t (SYNC-03), so the original answers go back with a new t
  // (no answers before → an empty set)
  for (const n of BANDS) { const d = Object.assign({}, s.progress[n] || {}), had = cur.progress[n] && cur.progress[n].kb;
    if (had) d.kb = Object.assign({ a: {}, d: {} }, d.kb || {}, { t: Math.max(Date.now(), (+had.t || 0) + 1) });
    await call('/api/progress?band=' + n, { method: 'PUT', body: JSON.stringify({ data: d, updated: Math.max(Date.now(), cur.updated[n] + 1) }) }); }
  await call('/api/words', { method: 'PUT', body: JSON.stringify({ data: { w: (s.words && s.words.w) || {} }, updated: Date.now() }) });
  // compare without the kb timestamp; an empty kb counts as none
  const norm = (x) => { const o = Object.assign({}, x || {}); if (o.kb) { const k = Object.assign({}, o.kb); delete k.t;
    if (!Object.keys(k.a || {}).length && !Object.keys(k.d || {}).length) delete o.kb; else o.kb = k; } return o; };
  const now = await snapshot(call), same = (a, b) => JSON.stringify(norm(a)) === JSON.stringify(norm(b));
  const bad = BANDS.filter((n) => !same(now.progress[n], s.progress[n])); if (JSON.stringify((now.words && now.words.w) || {}) !== JSON.stringify((s.words && s.words.w) || {})) bad.push('words');
  return bad;
}

(async () => {
  console.log(`[${stamp()}] live behaviour check: books ${BOOKS}, site ${SITE}, bands ${BANDS.join(' ')}`);
  let books = null;
  if (process.env.LIC_A && process.env.LIC_B) {
    if (process.env.LIC_A === process.env.LIC_B) { ok('LIC_A and LIC_B are two different licences', false); process.exit(1); }
    const ca = await session(process.env.LIC_A, 'release-check-a'), cb = await session(process.env.LIC_B, 'release-check-b');
    const sa = await snapshot(ca), sb = await snapshot(cb);
    const snapFile = path.join(OUT, 'book_data_before.json'); fs.writeFileSync(snapFile, JSON.stringify({ at: stamp(), a: sa, b: sb }), { mode: 0o600 });
    console.log(`[${stamp()}] book data of both test licences saved (${snapFile})`);
    const r = spawnSync(process.execPath, ['tests/bookwriting.js'], { cwd: path.join(ROOT, '10_platform'), stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, BOOKS_BASE: BOOKS, BANDS: BANDS.join(','), OUT }, timeout: 45 * 60e3 });
    const out = String(r.stdout || '') + String(r.stderr || '');
    for (const k of [process.env.LIC_A, process.env.LIC_B]) if (out.includes(k)) { console.log('the book test printed a licence key: output withheld'); process.exit(1); }
    process.stdout.write(out.split('\n').filter((l) => /^(PASS|FAIL|books installed|\d+ passed)/.test(l)).map((l) => '  books: ' + l).join('\n') + '\n');
    books = /(\d+) passed, (\d+) failed/.exec(out);
    const fails = out.split('\n').filter((l) => /^FAIL /.test(l)), known = fails.filter((l) => KNOWN.some((k) => l.includes(`(${k})`)));
    knownFails.push(...known);
    ok('books behaviour (bookwriting.js against the live books), apart from known pre-existing defects', !!books && fails.length === known.length && (r.status === 0 || known.length > 0),
      books ? books[0] + (known.length ? ` (${known.length} of them known pre-existing: ${KNOWN.join(', ')})` : '') : 'no result: ' + out.split('\n').slice(-3).join(' '));
    const ba = await restore(ca, sa), bb = await restore(cb, sb);
    ok('test licences: book data put back as it was before the check', !ba.length && !bb.length, [...ba.map((x) => 'A ' + x), ...bb.map((x) => 'B ' + x)].join(', '));
  } else console.log('SKIP books behaviour: set LIC_A and LIC_B (two standalone test licences) to run it');

  { // PERF-03 (no account needed): the sign-in view does not load the anti-bot script; the register form does
    const b = await chromium.launch(), p = await (await b.newContext()).newPage(), seen = [];
    p.on('request', (r) => { if (/challenges\.cloudflare\.com/.test(r.url())) seen.push(r.url()); });
    await p.goto(SITE + '/account/', { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(2000);
    const atLogin = seen.length; await p.click('#tR').catch(() => {}); await p.waitForTimeout(4000);
    ok('PERF-03: the sign-in page does not load Turnstile; the register form does', atLogin === 0 && seen.length > 0, `at sign-in ${atLogin}, after «register» ${seen.length}`);
    await b.close(); }

  if (process.env.APP_LOGIN && process.env.APP_PASSWORD) {
    const b = await chromium.launch(), p = await (await b.newContext()).newPage(), errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(SITE + '/account/');
    const lg = await p.evaluate(([login, password]) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login, password }) }).then((r) => r.status), [process.env.APP_LOGIN, process.env.APP_PASSWORD]);
    if (ok('test student signs in to the website', lg === 200, 'status ' + lg)) {
      await p.goto(SITE + '/app/#words'); await p.waitForSelector('#view [data-starter], #view .card', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(1500);
      const levels = await p.$$eval('#view [data-starter]', (x) => x.map((e) => e.dataset.starter));
      // a button is right only if its level's word list loads for this student and has words
      const loadable = await p.evaluate(async (lv) => { const res = {}; for (const l of lv) {
        const urls = ['/learn/fun.json', '/learn/lv/' + l + '/fun.json']; let n = 0;
        for (const u of urls) { try { const r = await fetch(u); if (r.ok) { const j = await r.json(); n += ((j.items || []).filter((x) => x.lv === l && (x.words || []).length)).length; } } catch (e) {} }
        res[l] = n; } return res; }, levels);
      const none = await p.$eval('#view', (v) => v.textContent).catch(() => '');
      ok('student app: «add words» buttons only for levels this student can load (UI-15)', levels.every((l) => loadable[l] > 0), JSON.stringify(loadable) + (levels.length ? '' : ' (no buttons; page says: ' + none.slice(0, 80) + ')'));
      if (process.env.ALLOW_TEST_WRITES === '1' && levels.length) {
        await p.click(`#view [data-starter="${levels[0]}"]`); await p.waitForTimeout(2000);
        const note = await p.evaluate(() => ((document.querySelector('#view [role=status]') || {}).textContent || '').trim());
        ok('student app: a click on «add words» says what happened', note.length > 0, `"${note}"`);
      }
      ok('student app: no JavaScript errors on the words page', !errs.length, errs.slice(0, 3).join(' | '));
    }
    await b.close();
  } else console.log('SKIP student app: set APP_LOGIN and APP_PASSWORD (a test student) to run it');

  for (const l of knownFails) console.log('KNOWN ' + l.slice(5) + ' — pre-existing defect, not a regression of this release');
  console.log(`[${stamp()}] ${pass} passed, ${fail} failed` + (knownFails.length ? `, ${knownFails.length} known pre-existing` : ''));
  // 0: every check passed · 2: only known pre-existing defects failed · 1: a new failure (see the rollback rules)
  process.exit(fail || !pass ? 1 : knownFails.length ? 2 : 0);
})().catch((e) => { console.error('FAIL ' + String(e.message || e).replace(process.env.LIC_A || '\u0000', '***').replace(process.env.LIC_B || '\u0000', '***')); process.exit(1); });
