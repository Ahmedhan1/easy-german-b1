// Run from 10_platform: node tests/bookwriting.js  (books Worker on :8797 with the local data of 12_ops/check/seed_test_data.py)
// Student writing in EVERY installed book, book by book (no generalising from one book):
//  - open answer (textarea of an open exercise), "predictions" note and chapter notes: typed → reload → restored
//  - the text reaches the server copy of this licence + book (/api/progress) and opens on a second device (empty browser)
//  - another student (other licence) never sees it, neither from the server nor on a shared browser after sign-out
//  - a gap exercise solved with its answer key is graded correct and its result survives a reload
//  - offline typing is kept and pushed when the connection comes back (band 1)
//  - band 1, Kap 2, Übung 7: the numbered order answer ("2 – 4 – 1 – 5 – 3") is graded correct
// Writes $OUT/bookwriting.tsv (one row per book). Local data only: two test licences created here.
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), ROOT = path.resolve(__dirname, '..'), OUT = process.env.OUT || os.tmpdir();
const ONLY = (process.env.BANDS || '').split(',').filter(Boolean).map(Number);
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); return c; };
const ts = String(Date.now()).slice(-6), now = new Date().toISOString();
// LIC_A / LIC_B: two existing standalone test licences (production check, see 12_ops/release/live_behaviour.cjs);
// without them two local test licences are created in the local data
const LIVE = !!(process.env.LIC_A && process.env.LIC_B);
const KA = process.env.LIC_A || `BWAA-${ts.slice(0, 4)}-${ts.slice(2, 6)}-STDA`, KB = process.env.LIC_B || `BWBB-${ts.slice(0, 4)}-${ts.slice(2, 6)}-STDB`;
const NS = '17a4d70090de4f6ebdebd0bcf622b5d2', ST = path.join(ROOT, '.wrangler', 'state');
const lic = (key, name) => ({ key: 'lic:' + key, value: JSON.stringify({ key, name, email: '', note: 'local test (bookwriting)', books: Array.from({ length: 40 }, (_, i) => i + 1), maxDevices: 10, expires: null, active: true, created: now, devices: [] }) });
if (!LIVE) {
const lf = path.join(os.tmpdir(), 'bookwriting_lic.json'); fs.writeFileSync(lf, JSON.stringify([lic(KA, 'Writer A'), lic(KB, 'Writer B')]));
execSync(`npx wrangler@4 kv bulk put "${lf}" --namespace-id ${NS} --local --persist-to "${ST}"`, { cwd: ROOT, stdio: 'ignore' });
{ // earlier runs from this address may have used up the failed-attempt budget (local data only)
  const W = `npx wrangler@4 kv key %s --namespace-id ${NS} --local --persist-to "${ST}"`;
  const rl = JSON.parse(execSync(W.replace('%s', 'list --prefix rl:'), { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString() || '[]');
  if (rl.length) { const d = path.join(os.tmpdir(), 'bookwriting_rl.json'); fs.writeFileSync(d, JSON.stringify(rl.map((x) => x.name))); execSync(`npx wrangler@4 kv bulk delete "${d}" --force --namespace-id ${NS} --local --persist-to "${ST}"`, { cwd: ROOT, stdio: 'ignore' }); }
}
}
const IGN = /cover\.jpg|status of (40[134]|429)|ERR_FAILED|ERR_INTERNET_DISCONNECTED|Failed to fetch|youtube|ytimg|net::/i;

(async () => {
  const b = await chromium.launch(), errs = [], rows = [['band', 'code', 'kap', 'chapter_tabs', 'open_exercise', 'reload_restore', 'server_copy', 'second_device', 'other_student', 'gap_graded_and_kept', 'note']];
  const ctx = async () => { const c = await b.newContext({ viewport: { width: 1280, height: 860 } });
    await c.route(/youtube\.com|ytimg\.com|youtube-nocookie\.com/, (r) => r.fulfill({ status: 204, body: '' }));
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('response',(r)=>r.status()>=500&&console.log('5XX',r.url()));p.on('console', (m) => { if (m.type() === 'error' && !IGN.test(m.text())) errs.push(m.text()); }); return { c, p }; };
  const login = async (p, key) => { await p.goto(BK + '/'); await p.fill('#k', key); await p.keyboard.press('Enter'); await p.waitForURL(BK + '/', { timeout: 15000 }).catch(() => {}); await p.waitForSelector('.lvgrid', { timeout: 15000 }).catch(() => {}); };
  const open = async (p, n, hash = '') => { await p.goto(`${BK}/band${n}/${hash}`); await p.waitForFunction(() => window.__eg && window.__eg.CH, null, { timeout: 20000 }); await p.waitForTimeout(400); };
  const tab = async (p, kap, t, sel) => { await p.evaluate((h) => { location.hash = h; }, `#k${kap}/${t}`); await p.waitForSelector(sel, { timeout: 10000 }); };
  const server = (p, n) => p.evaluate((n) => fetch('/api/progress?band=' + n, { cache: 'no-store' }).then((r) => r.json()).catch(() => null), n);
  const waitServer = async (p, n, test, ms = 12000) => { const t0 = Date.now(); let j; while (Date.now() - t0 < ms) { j = await server(p, n); if (j && j.data && test(j.data)) return j; await p.waitForTimeout(700); } return j; };
  const val = (p, sel) => p.$eval(sel, (e) => e.value).catch(() => null);
  const waitVal = async (p, sel, want, ms = 8000) => { const t0 = Date.now(); let v; while (Date.now() - t0 < ms) { v = await val(p, sel); if (v === want) return v; await p.waitForTimeout(400); } return v; };

  const A = await ctx(), B2 = await ctx(), Bs = await ctx();
  await login(A.p, KA); await login(B2.p, KA); await login(Bs.p, KB);
  ok('two test licences sign in', /band|lvgrid/.test(await A.p.content()) && /lvgrid/.test(await Bs.p.content()));
  // which books are installed on this server (book page answers for this licence)
  const bands = [];
  for (let n = 1; n <= 40; n++) { if (ONLY.length && !ONLY.includes(n)) continue; const s = await A.p.evaluate((n) => fetch(`/band${n}/book-data.js`).then((r) => r.status).catch(() => 0), n); if (s === 200) bands.push(n); }
  console.log('books installed here:', bands.join(' '));
  ok('books are installed for the test (at least 20)', ONLY.length ? bands.length === ONLY.length : bands.length >= 20, bands.length + ' books');

  for (const n of bands) {
    const row = { band: n, code: '', kap: '', tabs: '', open: '', reload: '', srv: '', dev2: '', other: '', gap: '', note: '' };
    try {
      await open(A.p, n);
      const info = await A.p.evaluate(() => { const { B, CH } = window.__eg; const c = CH.find((c) => (c.exercises || []).some((e) => e.type === 'open')) || CH[0];
        const e = (c.exercises || []).find((e) => e.type === 'open'); const g = CH.map((c) => ({ kap: c.kap, e: (c.exercises || []).find((e) => e.type === 'gap' && (e.items || []).length) })).find((x) => x.e);
        return { code: B.book.code, kap: c.kap, eid: e ? e.id : null, nOpen: CH.reduce((s, c) => s + (c.exercises || []).filter((e) => e.type === 'open').length, 0), gk: g ? g.kap : null, gid: g ? g.e.id : null }; });
      Object.assign(row, { code: info.code, kap: info.kap, open: info.eid ? `e${info.eid} (${info.nOpen} open exercises in the book)` : 'none in this book' });
      // every chapter, every tab renders (no exception, tab not empty)
      const tabsBad = await A.p.evaluate(() => { const { CH, route } = window.__eg, bad = [];
        for (const c of CH) for (const t of ['start', 'video', 'words', 'grammar', 'practice', 'speak']) {
          try { history.replaceState(null, '', `#k${c.kap}/${t}`); route(); const b = document.getElementById('tabBody'); if (!b || b.innerHTML.length < 50) bad.push(`Kap ${c.kap} ${t}: empty`); }
          catch (e) { bad.push(`Kap ${c.kap} ${t}: ${String(e.message).slice(0, 60)}`); } }
        history.replaceState(null, '', '#home'); route(); return { n: CH.length * 6, bad }; });
      row.tabs = ok(`band ${n}: all ${tabsBad.n} chapter tabs render`, !tabsBad.bad.length, tabsBad.bad.slice(0, 4).join(' | ') + (tabsBad.bad.length > 4 ? ` … ${tabsBad.bad.length} in all` : '')) ? `${tabsBad.n} ok` : `${tabsBad.bad.length} of ${tabsBad.n} broken`;
      const tA = `A-${n}-${ts} Meine Antwort: Ich wohne in Berlin.`, pA = `A-${n}-${ts} pred`, nA = `A-${n}-${ts} Notiz äöüß`;
      const noteSel = info.eid ? `textarea[data-note="${info.kap}:e${info.eid}:0"]` : null;
      // 1. type in the three writing places
      if (noteSel) { await tab(A.p, info.kap, 'practice', noteSel); await A.p.fill(noteSel, tA); }
      await tab(A.p, info.kap, 'start', '#pred'); await A.p.fill('#pred', pA);
      await tab(A.p, info.kap, 'speak', '#notes'); await A.p.fill('#notes', nA);
      // 2. reload (pagehide pushes) → restored
      await A.p.reload(); await A.p.waitForFunction(() => window.__eg, null, { timeout: 20000 });
      const r1 = await val(A.p, '#notes'); await tab(A.p, info.kap, 'start', '#pred'); const r2 = await val(A.p, '#pred');
      let r3 = tA; if (noteSel) { await tab(A.p, info.kap, 'practice', noteSel); r3 = await val(A.p, noteSel); }
      row.reload = ok(`band ${n}: writing restored after reload (open answer, predictions, notes)`, r1 === nA && r2 === pA && r3 === tA, `${r1 === nA}/${r2 === pA}/${r3 === tA}`) ? 'ok' : 'FAIL';
      // 3. server copy for this licence + book, keyed to the chapter/exercise
      const sk = (d) => d.notes && d.notes[info.kap] === nA && d.notes[info.kap + ':pred'] === pA && (!info.eid || d.notes[`${info.kap}:e${info.eid}:0`] === tA);
      const j = await waitServer(A.p, n, sk);
      row.srv = ok(`band ${n}: server copy holds the text under book/chapter/exercise`, !!(j && j.data && sk(j.data))) ? 'ok' : 'FAIL';
      // 4. second device of the same student (empty browser storage)
      await open(B2.p, n, `#k${info.kap}/speak`); const d2 = await waitVal(B2.p, '#notes', nA);
      let d3 = tA; if (noteSel) { await tab(B2.p, info.kap, 'practice', noteSel); d3 = await waitVal(B2.p, noteSel, tA); }
      row.dev2 = ok(`band ${n}: second device shows the same writing`, d2 === nA && d3 === tA) ? 'ok' : 'FAIL';
      // 5. another student: nothing of A, on screen or on the server
      await open(Bs.p, n, `#k${info.kap}/speak`); await Bs.p.waitForTimeout(1200);
      const o1 = await val(Bs.p, '#notes'), js = await server(Bs.p, n), leak = JSON.stringify((js && js.data) || {}).includes(`A-${n}-${ts}`);
      row.other = ok(`band ${n}: another student sees none of it`, o1 === '' && !leak && js && js.ok, `screen "${o1}", server leak ${leak}`) ? 'ok' : 'FAIL';
      // 6. gap exercise: answer key typed in → graded correct → result kept after reload
      if (info.gid != null) {
        const id = `${info.gk}:e${info.gid}`; await open(A.p, n); await tab(A.p, info.gk, 'practice', `.ex[data-ex="${id}"] input.gap`);
        await A.p.evaluate((id) => { const { CH } = window.__eg, [k, e] = id.split(':'), ex = CH.find((c) => c.kap == k).exercises.find((x) => 'e' + x.id === e);
          document.querySelectorAll(`.ex[data-ex="${id}"] .item`).forEach((it) => { const i = +it.dataset.i, d = ex.items[i], ins = it.querySelectorAll('input.gap'), a = d.answers || [];
            ins.forEach((inp, k) => { const x = ins.length > 1 ? a[k] : (Array.isArray(a[0]) ? a[0] : a); inp.value = String(Array.isArray(x) ? x[0] : x); inp.dispatchEvent(new Event('input', { bubbles: true })); }); }); }, id);
        await A.p.click(`.ex[data-ex="${id}"] .check`); await A.p.waitForTimeout(300);
        const sc = await A.p.evaluate((id) => { const s = window.__eg.S.ex[id]; return s ? [s.got, s.max] : null; }, id);
        await A.p.reload(); await A.p.waitForFunction(() => window.__eg, null, { timeout: 20000 }); await tab(A.p, info.gk, 'practice', `.ex[data-ex="${id}"] .score`);
        const kept = await A.p.$eval(`.ex[data-ex="${id}"] .score`, (e) => e.textContent);
        row.gap = ok(`band ${n}: gap exercise Kap ${info.gk} Übung ${info.gid}: answer key graded correct, result kept`, !!sc && sc[0] === sc[1] && kept.includes(`${sc[1]}/${sc[1]}`), `${sc} · "${kept}"`) ? 'ok' : 'FAIL';
      } else row.gap = 'no gap exercise';
    } catch (e) { ok(`band ${n}: test ran through`, false, e.message.split('\n')[0]); row.note = e.message.split('\n')[0]; }
    rows.push([row.band, row.code, row.kap, row.tabs, row.open, row.reload, row.srv, row.dev2, row.other, row.gap, row.note]);
  }

  if (bands.includes(1)) {
    // 7. offline typing: kept on the device, pushed when the connection returns (no reload)
    await open(A.p, 1, '#k1/speak'); const off = `offline-${ts}`;
    await A.c.setOffline(true); await A.p.fill('#notes', off); await A.p.waitForTimeout(5000);
    const keptLocal = await A.p.evaluate(() => window.__eg.S.notes[1]); await A.c.setOffline(false);
    const j = await waitServer(A.p, 1, (d) => d.notes && d.notes[1] === off, 10000);
    ok('band 1: text typed offline stays on the device', keptLocal === off);
    ok('band 1: offline text reaches the server when the connection returns', !!(j && j.data && j.data.notes[1] === off));
    // 8. shared browser: A signs out, B signs in on the same browser → B sees nothing of A; A signs in again → A's work is back
    //    (book notes, course-book answers of band 2 and "My words": the three copies the book pages keep in the browser)
    const kbOn = bands.includes(2), kbTxt = `KB-A-${ts}`; let kbUnit = null, wordId = null;
    const kbOpen = async (p, u) => { await p.goto(`${BK}/band2/kursbuch${u ? '#u=' + u : ''}`); await p.waitForSelector('.kb-ex', { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(500); };
    const kbVal = (p) => p.evaluate(() => { const t = document.querySelector('.kb-ex .kb-notes textarea'); return t ? t.value : null; });
    if (kbOn) {
      await kbOpen(A.p); const ids = await A.p.evaluate(async () => (await (await fetch('/band2/kursbuch.json')).json()).units.map((u) => u.id));
      for (const id of ids) { await kbOpen(A.p, id); if (await A.p.$('.kb-ex .kb-notes textarea')) { kbUnit = id; break; } }
      // SYNC-03 set-up: an OLDER answer first, then the book app of band 2 is opened so its local copy holds that older answer
      await A.p.$eval('.kb-ex .kb-notes', (d) => { d.open = true; }); await A.p.fill('.kb-ex .kb-notes textarea', kbTxt + '-old'); await A.p.waitForTimeout(3500);
      await open(A.p, 2, '#k1/start'); await A.p.waitForTimeout(5000);
      const staleOk = await A.p.evaluate(() => JSON.stringify((window.__eg.S || {}).kb || {})); await kbOpen(A.p, kbUnit);
      if (!staleOk.includes('-old')) console.log('note: the book app copy did not pick up the older course-book answer: ' + staleOk.slice(0, 120));
      await A.p.$eval('.kb-ex .kb-notes', (d) => { d.open = true; }); await A.p.fill('.kb-ex .kb-notes textarea', kbTxt); await A.p.waitForTimeout(3500);
      const kOk0 = JSON.stringify((await server(A.p, 2)).data || {}).includes(kbTxt);
      await open(A.p, 2, '#k1/words'); await A.p.waitForSelector('.dabei-save', { timeout: 10000 });
      // a word this licence has not saved yet (an existing test licence may already hold some words)
      wordId = await A.p.evaluate(() => { const get = () => JSON.parse(localStorage.getItem('dabei-words') || '{}'), was = get(), on = (o, k) => o[k] && typeof o[k] === 'object' && !o[k].x;
        const b = [...document.querySelectorAll('.dabei-save')].find((x) => x.getAttribute('aria-pressed') !== 'true'); if (!b) return null; b.click();
        const now = get(); return Object.keys(now).find((k) => !k.includes('who') && on(now, k) && !on(was, k)) || null; });
      await A.p.waitForTimeout(2500);
      const sw = await A.p.evaluate(() => fetch('/api/words', { cache: 'no-store' }).then((r) => r.json()));
      const wOk = !!wordId && !!(sw.data && sw.data.w && sw.data.w[wordId]), kOk = JSON.stringify((await server(A.p, 2)).data || {}).includes(kbTxt);
      ok('band 2: course-book answer and a saved word reach the server (student A)', wOk && kOk0, `word ${wordId} on server ${wOk}, course-book answer on server ${kOk0}`);
      // SYNC-03: the book app of band 2, opened afterwards on a device that holds an older copy of the answers, must not put the older copy back
      ok('band 2: opening the book app keeps the newer course-book answer on the server (SYNC-03)', kOk, `course-book answer still on server after opening the book app: ${kOk}`);
    }
    await A.p.goto(BK + '/logout'); await login(A.p, KB); await open(A.p, 1, '#k1/speak'); await A.p.waitForTimeout(1500);
    const shown = await val(A.p, '#notes'), jb = await server(A.p, 1);
    ok('shared browser: the next student does not see the previous student\'s notes', shown !== off && !(shown || '').includes(ts), `"${shown}"`);
    ok('shared browser: the previous student\'s notes are not copied to the next student\'s account', !JSON.stringify((jb && jb.data) || {}).includes(ts));
    if (kbOn) {
      await kbOpen(A.p, kbUnit); const kv = await kbVal(A.p); await open(A.p, 2, '#k1/words'); await A.p.waitForTimeout(2500);
      const bw = await A.p.evaluate(() => fetch('/api/words', { cache: 'no-store' }).then((r) => r.json())), bl = await A.p.evaluate(() => localStorage.getItem('dabei-words') || '');
      const b2 = JSON.stringify((await server(A.p, 2)).data || {});
      const bls = await A.p.evaluate(async () => Object.keys(localStorage).filter((k) => /dabei-kb-2|eg-a1-band2/.test(k)).join(',') + ' | app S._who ' + (window.__eg && window.__eg.S && window.__eg.S._who) + ' | server who ' + (await (await fetch('/api/progress?band=2', { cache: 'no-store' })).json()).who + ' | scripts ' + [...document.scripts].map((x) => x.src.replace(location.origin, '')).filter(Boolean).join(' '));
      ok('shared browser: the next student does not see the previous student\'s course-book answers', kv !== null && !kv.includes(ts) && !b2.includes(kbTxt), `shown "${kv}", on B's server ${b2.includes(kbTxt)}, keys ${bls}, B band 2: ${b2.slice(0, 300)}`);
      ok('shared browser: the previous student\'s saved words are not shown or copied', !(bw.data && bw.data.w && bw.data.w[wordId]) && !bl.includes(wordId));
    }
    await A.p.goto(BK + '/logout'); await login(A.p, KA); await open(A.p, 1, '#k1/speak');
    ok('shared browser: the first student signs in again and finds the notes', await waitVal(A.p, '#notes', off) === off);
    if (kbOn) {
      await kbOpen(A.p, kbUnit); let kv = await kbVal(A.p); for (let i = 0; i < 10 && kv !== kbTxt; i++) { await A.p.waitForTimeout(500); kv = await kbVal(A.p); }
      await open(A.p, 2, '#k1/words'); await A.p.waitForTimeout(2500); const al = await A.p.evaluate(() => localStorage.getItem('dabei-words') || '');
      ok('shared browser: the first student finds the course-book answer and the saved word again', kv === kbTxt && al.includes(wordId), `"${kv}"`);
    }
    // 9. band 1, Kap 2, Übung 7 "Ein Telefonat", item 1: numbered order (back in band 1: the shared-browser part ends in band 2)
    await open(A.p, 1, '#k2/practice');
    await tab(A.p, 2, 'practice', '.ex[data-ex="2:e7"] .item[data-i="0"] .chips .chip');
    for (const k of [2, 4, 1, 5, 3]) await A.p.click(`.ex[data-ex="2:e7"] .item[data-i="0"] .chips .chip:has-text("(${k})")`);
    await A.p.click('.ex[data-ex="2:e7"] .check');
    const fb = await A.p.$eval('.ex[data-ex="2:e7"] .item[data-i="0"] .fb', (e) => e.className + ' ' + e.textContent);
    ok('band 1 Kap 2 Übung 7: the correct numbered order (2 – 4 – 1 – 5 – 3) is graded correct', /\bok\b/.test(fb), fb.slice(0, 80));
    await A.p.click('.ex[data-ex="2:e7"] .retry').catch(() => {});
    await tab(A.p, 2, 'practice', '.ex[data-ex="2:e7"] .item[data-i="0"] .chips .chip');
    for (const k of [1, 2, 3, 4, 5]) await A.p.click(`.ex[data-ex="2:e7"] .item[data-i="0"] .chips .chip:has-text("(${k})")`).catch(() => {});
    await A.p.click('.ex[data-ex="2:e7"] .check');
    ok('band 1 Kap 2 Übung 7: a wrong order is still graded wrong', /\bno\b/.test(await A.p.$eval('.ex[data-ex="2:e7"] .item[data-i="0"] .fb', (e) => e.className)));
  }
  ok('no JavaScript errors in the books', errs.length === 0, errs.slice(0, 5).join(' | '));
  fs.writeFileSync(path.join(OUT, 'bookwriting.tsv'), rows.map((r) => r.join('\t')).join('\n') + '\n');
  console.log(`${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
