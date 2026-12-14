// TEST 2 – Learning, as an enrolled student (A1–B2) would use it (local copy; books from the local books Worker).
// App learning area: every learning tab × every level, one task opened per tab, audio sources answer, writing task with
// model answer → progress saved → reload → logout/login → a second device sees it.
// Books: every installed release book (23), every chapter × every tab rendered through the reader's own router,
// every media file the chapter pages reference answers, a written note survives reload and reaches a second device.
// Screens of paid content go to qa/evidence-private/ (see qa/lib/h.js).
const { suite, sql, student, login, BASE, ENV_NAME, http, ADMIN_PW } = require('../lib/h');
if (ENV_NAME !== 'local') { console.log('TEST 2 writes progress: local copy only'); process.exit(2); }
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, '');
const { execFileSync } = require('child_process');
const liveIndex = (n) => { try { return new Set(JSON.parse(execFileSync('python3', [require('path').join(__dirname, '..', 'lib', 'books_index.py'), String(n)], { encoding: 'utf8', env: { ...process.env, DABEI_KV_CACHE_HOURS: process.env.DABEI_KV_CACHE_HOURS || '100000', CLOUDFLARE_API_TOKEN: process.env.CLOUDFLARE_API_TOKEN || 'offline-cache-only' } }))); } catch (e) { return null; } };
const TABS = ['learn', 'gram', 'read', 'hear', 'words', 'write', 'speak', 'watch', 'fun', 'prep', 'beruf'];

(async () => {
  const S = await suite('t2_learning', { title: 'TEST 2 – Learning (levels, lessons, media, progress, books)' }).start();
  sql('DELETE FROM hits');
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK}/"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value`);
  const st = await student('t2', { enrol: ['A1', 'A2', 'B1', 'B2'] });
  const A = await S.person('student', 'desktop', { keep: true }), p = A.page;
  await S.step(A, 'enrolled student signs in', async () => { await login(A, st.email, st.password); return true; }, { at: '/account/' });

  // ---- app learning area: every tab, every level
  for (const tab of TABS) {
    await S.step(A, `tab «${tab}» opens with content`, async () => {
      const b = p.locator(`#nav button[data-v="${tab}"]`); if (!(await b.count())) return `tab ${tab} missing for a student enrolled in every level`;
      if (await b.first().evaluate((x) => x.classList.contains('lk'))) return `tab ${tab} locked for a student enrolled in every level`;
      await b.first().click(); await p.waitForTimeout(1200); return ((await p.textContent('#view')) || '').trim().length > 40 || 'empty view';
    }, { at: `/app/#${tab}`, private: true });
    const levels = await p.$$eval('#view [data-lv]:not([disabled])', (xs) => [...new Set(xs.map((x) => x.dataset.lv))]).catch(() => []);
    for (const lv of levels.filter(Boolean)) {
      await S.step(A, `«${tab}» level ${lv}: list renders, media answer`, async () => {
        await p.click(`#view [data-lv="${lv}"]`); await p.waitForTimeout(700);
        const txt = ((await p.textContent('#view')) || '').trim(); if (txt.length < 40) return 'empty level view';
        const srcs = await p.$$eval('#view audio[src], #view audio source[src], #view img[src], #view video[src]', (xs) => [...new Set(xs.map((x) => x.src))].filter((u) => u.startsWith(location.origin)).slice(0, 12));
        const bad = []; for (const u of srcs) { const s = await p.evaluate((u) => fetch(u, { method: 'HEAD' }).then((r) => r.status).catch(() => 0), u); if (s !== 200) bad.push(`${u.replace(BASE, '')} ${s}`); }
        return !bad.length || bad.join(', ');
      }, { private: true, shots: lv === 'A1' });
    }
    await S.step(A, `«${tab}»: every clickable element is reachable with the keyboard`, async () => {
      const bad = await p.$$eval('#view *', (xs) => xs.filter((x) => getComputedStyle(x).cursor === 'pointer' && x.offsetParent !== null && !x.closest('a,button,input,select,textarea,label,summary,[tabindex],[role=button]') && !(x.parentElement && getComputedStyle(x.parentElement).cursor === 'pointer')).map((x) => x.tagName.toLowerCase() + '.' + [...x.classList].join('.')).slice(0, 6));
      return !bad.length || 'pointer cursor without keyboard access: ' + bad.join(', ');
    }, { shots: false });
    await S.step(A, `«${tab}»: first item opens`, async () => {
      const go = p.locator('#view .tcard[data-lgo], #view .gvp, #view .pc .btn, #view .card a.btn, #view .card button.btn:not([data-lv])').first();
      if (!(await go.count())) return { skip: 'no item to open on this tab' };
      const sig = () => p.evaluate(() => location.href + '|' + Math.round(scrollY) + '|' + document.body.innerHTML.length + '|' + document.querySelectorAll('iframe, dialog[open], .ov, [role=dialog]').length);
      // items inside a closed topic (<details>, e.g. the videos on «watch»): open the topic first, as a student would
      if (await go.evaluate((e) => !!e.closest('details:not([open])'))) { await go.locator('xpath=ancestor::details[1]/summary').click(); await p.waitForTimeout(400); }
      const before = await sig(); await go.click(); await p.waitForTimeout(1500); const after = await sig();
      return before !== after || 'click changed nothing on the page';
    }, { private: true });
  }
  await S.step(A, 'keyboard only: Tab to the first reading text, Enter opens it', async () => {
    await p.click('#nav button[data-v="read"]'); await p.waitForTimeout(900); await p.click('#view [data-lv="A1"]'); await p.waitForTimeout(500);
    await p.focus('#view [data-lv="B2"]'); let hit = false; for (let i = 0; i < 6 && !hit; i++) { await p.keyboard.press('Tab'); hit = await p.evaluate(() => !!(document.activeElement && document.activeElement.matches('.tcard[data-lgo]'))); }
    if (!hit) return 'Tab never reaches a reading card';
    const before = await p.textContent('#view'); await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
    return (await p.textContent('#view')) !== before || 'Enter did not open the text';
  }, { at: '/app/#read (keyboard)', private: true });
  // ---- progress: a writing task → model answer marks it → server copy → reload → second device
  let taskId = null;
  await S.step(A, 'writing task: open, type, show the model answer (marks progress)', async () => {
    await p.click('#nav button[data-v="write"]'); await p.waitForTimeout(800); await p.click('#view [data-lv="A1"]'); await p.waitForTimeout(500);
    await p.locator('#view .pc .btn').first().click(); await p.waitForSelector('#wtx', { timeout: 10000 });
    await p.fill('#wtx', 'Liebe Anna, ich wohne jetzt in Köln, weil ich hier arbeite. Viele Grüße, Salma');
    await p.click('#wtM'); await p.waitForTimeout(2000);
    const srv = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json())); taskId = Object.keys((srv.data || {}).write || {})[0];
    return !!taskId || 'server copy has no writing progress: ' + JSON.stringify(srv).slice(0, 200);
  }, { at: '/app/#write', private: true });
  await S.step(A, 'reload keeps the typed text and the progress mark', async () => {
    await p.reload(); await p.waitForSelector('#nav button[data-v]', { timeout: 15000 }); await p.waitForTimeout(800);
    if (!(await p.$('#wtx'))) { await p.click('#nav button[data-v="write"]'); await p.waitForTimeout(800); await p.click('#view [data-lv="A1"]'); await p.waitForTimeout(500); await p.locator('#view .pc .btn').first().click(); await p.waitForSelector('#wtx', { timeout: 10000 }); }
    const v = await p.$eval('#wtx', (e) => e.value).catch(() => null);
    const mark = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json())).then((j) => Object.keys((j.data || {}).write || {}).length);
    return (v && v.includes('Köln') && mark > 0) || `textarea after reload: ${v}, marks ${mark}`;
  }, { private: true });
  await S.step(A, 'logout and login again: progress still there', async () => {
    await p.click('#logout'); await p.waitForURL((u) => !/\/app\//.test(u.pathname)); await login(A, st.email, st.password);
    const srv = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json())); return !!((srv.data || {}).write || {})[taskId] || 'lost';
  }, { at: '/app/ (re-login)' });
  const D = await S.person('student', 'phone');
  await S.step(D, 'second device (phone, empty browser) shows the done mark', async () => {
    await login(D, st.email, st.password); await D.page.click('#nav button[data-v="write"]').catch(async () => { await D.page.evaluate(() => { location.hash = '#write'; }); });
    await D.page.waitForTimeout(1200); await D.page.click('#view [data-lv="A1"]').catch(() => {}); await D.page.waitForTimeout(800);
    return (await D.page.$$eval('#view .pill', (xs) => xs.some((x) => x.textContent.includes('✓')))) || 'no ✓ on the second device';
  }, { at: '/app/#write (phone)', private: true });

  // ---- books (books Worker): one-click sign-in from the dashboard, then every book and every chapter
  const bp = A.page;
  await S.step(A, 'dashboard → books: one click signs in on the books site', async () => {
    await bp.goto(BASE + '/api/me/books?to=/a1'); await bp.waitForURL(BK + '/a1', { timeout: 15000 }); await bp.waitForLoadState('load');
    const ck = await bp.evaluate(() => fetch('/api/check').then((r) => r.json()).catch(() => ({}))); return ck.ok === true || JSON.stringify(ck);
  }, { at: 'books /a1', private: true });
  const bands = [];
  bp.__expect4xx = true;   // books this licence does not own answer 403: expected while looking for the installed ones
  for (let n = 1; n <= 40; n++) { const s = await bp.evaluate((n) => fetch(`/band${n}/book-data.js`, { method: 'HEAD' }).then((r) => r.status).catch(() => 0), n); if (s === 200) bands.push(n); }
  bp.__expect4xx = false;
  await S.step(A, `release books installed for this student (${bands.length})`, async () => bands.length === 23 || `found ${bands.length}: ${bands.join(' ')}`, { at: 'books', shots: false });
  const mediaSeen = new Set(); let mediaBad = [], localOnly = 0;
  for (const n of bands) {
    await S.step(A, `book band ${n}: every chapter × tab renders, media answer`, async () => {
      await bp.goto(`${BK}/band${n}/`); await bp.waitForFunction(() => window.__eg && window.__eg.CH, null, { timeout: 20000 });
      const r = await bp.evaluate(() => { const { CH, route } = window.__eg, bad = [], media = new Set();
        for (const c of CH) for (const t of ['start', 'video', 'words', 'grammar', 'practice', 'speak']) {
          try { history.replaceState(null, '', `#k${c.kap}/${t}`); route(); const b = document.getElementById('tabBody'); if (!b || b.innerHTML.length < 50) bad.push(`Kap ${c.kap} ${t}: empty`);
            b && b.querySelectorAll('audio[src],audio source[src],img[src],video[src],source[src]').forEach((m) => { if (m.src.startsWith(location.origin)) media.add(m.src); }); }
          catch (e) { bad.push(`Kap ${c.kap} ${t}: ${String(e.message).slice(0, 60)}`); } }
        history.replaceState(null, '', '#k1/start'); route(); return { kaps: CH.length, bad, media: [...media] }; });
      const miss = [];
      for (const u of r.media) { if (mediaSeen.has(u)) continue; mediaSeen.add(u); const s = await bp.evaluate((u) => fetch(u, { method: 'HEAD' }).then((x) => x.status).catch(() => 0), u); if (s !== 200 && s !== 206) miss.push(`${u.replace(BK, '')} ${s}`); }
      // the local test data carries no book pictures (12_ops/check/seed_test_data.py); a local 404 is a defect only when
      // the file is missing from the live books index as well (read-only, cached: qa/lib/books_index.py)
      const live = miss.length ? liveIndex(n) : null; const realMiss = live ? miss.filter((m) => !live.has(m.split(' ')[0])) : miss;
      if (miss.length) localOnly += miss.length - realMiss.length; miss.length = 0; miss.push(...realMiss);
      mediaBad = mediaBad.concat(miss);
      S.results.at(-1); console.log(`   band ${n}: ${r.kaps} chapters, ${r.media.length} media files`);
      return (!r.bad.length && !miss.length) || [...r.bad.slice(0, 4), ...miss.slice(0, 4)].join(' | ') + ` (${r.bad.length} render, ${miss.length} media problems)`;
    }, { at: `books /band${n}`, private: true });
  }
  await S.step(A, 'book note: typed → reload → restored → second device (fresh sign-in) sees it', async () => {
    const n = bands[0]; const note = `QA-Notiz ${Date.now()} äöüß`;
    await bp.goto(`${BK}/band${n}/#k1/speak`); await bp.waitForSelector('#notes', { timeout: 15000 }); await bp.fill('#notes', note);
    await bp.reload(); await bp.waitForSelector('#notes', { timeout: 15000 }); const v1 = await bp.$eval('#notes', (e) => e.value);
    await bp.waitForTimeout(2500);
    await D.page.goto(BASE + `/api/me/books?to=/band${n}/`); await D.page.waitForURL(BK + `/band${n}/`, { timeout: 15000 }).catch(() => {}); await D.page.waitForLoadState('load');
    await D.page.goto(`${BK}/band${n}/#k1/speak`); await D.page.waitForSelector('#notes', { timeout: 15000 });
    let v2 = ''; for (let i = 0; i < 15 && v2 !== note; i++) { await D.page.waitForTimeout(700); v2 = await D.page.$eval('#notes', (e) => e.value); }
    return (v1 === note && v2 === note) || `reload: ${v1 === note}, second device: ${JSON.stringify(v2).slice(0, 60)}`;
  }, { at: 'books note sync', private: true });
  console.log(`media files checked: ${mediaSeen.size}, missing locally but present in the live books: ${localOnly}, missing everywhere: ${mediaBad.length}`);
  S.results.push({ id: 'note', suite: 't2_learning', route: 'books media', who: '-', step: `media: ${mediaSeen.size} files referenced; ${localOnly} absent from the local test data but present in the live books index; ${mediaBad.length} missing everywhere`, status: mediaBad.length ? 'Failed' : 'Passed', reason: mediaBad.slice(0, 5).join(', '), evidence: [] });
  await A.close(); await D.close();
  const sum = await S.end(); process.exit(sum.failed ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
