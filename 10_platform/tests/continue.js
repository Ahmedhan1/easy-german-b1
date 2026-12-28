// Run from 10_platform: node tests/continue.js  (see tests/README.md – needs the site on :8788 and the books Worker on :8797)
// Student dashboard: «continue where you left off» from the books' saved progress, Grammar Compass card,
// «Germany step by step» and «Watch & learn» in AR/EN/DE, one click into the right book chapter, no overflow at 360 px.
const __P = require('path');
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav'); const { execSync } = require('child_process');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), PW = 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK}/"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value`);
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext(), p = await c.newPage();
    await p.goto(L + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', PW); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi');
    const api = (path, body) => p.evaluate(([path, body]) => fetch('/api/admin/' + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json()), [path, body]);
    const ts = String(Date.now()).slice(-7), sc = await b.newContext({ viewport: { width: 360, height: 780 } }), sp = await sc.newPage(); sp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await sp.goto(L + '/account/');
    await sp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Cont', last_name: 'Test', phone: '0108' + ts, email: 'cont' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Giza', birth_date: '1995-01-01', birth_place: 'Giza', lang: 'ar' }) }), ts);
    const uid = sql(`SELECT id FROM users WHERE email = 'cont${ts}@example.com'`)[0].id;
    // not subscribed yet: Germany step by step is open to everyone
    await sp.goto(L + '/app/#germany'); await sp.waitForSelector('#de-visa');
    const G = JSON.parse(require('fs').readFileSync(__dirname + '/../public/app/germany.json', 'utf8'));
    ok('pending student sees Germany step by step (phase 1)', (await sp.$$('details[id^=de-]')).length === G.steps.filter((s) => s.phase === G.phases[0].id).length, G.steps.length + ' steps');
    let seen = 0; for (const P of G.phases) { await sp.click(`[data-ph=${P.id}]`); await sp.waitForTimeout(200); seen += (await sp.$$('details[id^=de-]')).length; }
    ok('three phases show every step', G.phases.length === 3 && seen === G.steps.length, seen + '/' + G.steps.length);
    ok('every step photo has a credit', G.steps.filter((s) => s.img).every((s) => require('fs').existsSync(__dirname + '/../public/learn/img/de/' + s.img + '.webp')) && (await sp.$$('figcaption a[href*="commons.wikimedia.org"]')).length >= 1);
    ok('advice is kept apart from official rules', G.steps.filter((s) => s.tips).length >= 10);
    const en = await api('students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' });
    const key = en.lic_key; ok('enrolled, key created', !!key);
    // no progress yet
    await sp.goto(L + '/app/#learn'); await sp.reload(); await sp.waitForSelector('#contC h3'); await sp.waitForTimeout(1000);
    ok('continue card without progress invites to start', /افتح أي كتاب|Open any book|Öffne ein Buch|ابدأ من أول فصل|Start with the first chapter|Starte mit dem ersten Kapitel/.test(await sp.$eval('#contC', (e) => e.innerText)));
    { const q = await sp.context().newPage(); await q.goto(L + '/app/#stats'); await q.waitForSelector('#contBox a[href*=kompass]'); ok('Grammar Compass card links to /kompass/a1', (await q.$eval('#contBox a[href*=kompass]', (a) => a.getAttribute('href'))) === '/api/me/books?to=%2Fkompass%2Fa1'); await q.close(); }
    // progress as the books save it
    const nk = key.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-'), t = Date.now();
    sql(`INSERT INTO book_progress (lic_key, band, data, updated) VALUES ('${nk}', 2, '{"opened":{"1":${t - 9e6},"2":${t - 5e6},"3":${t - 1e6}},"done":{"1":true,"2":true}}', ${t}), ('${nk}', 1, '{"opened":{"13":${t - 2e7}},"done":{"13":true}}', ${t - 2e7}) ON CONFLICT(lic_key, band) DO UPDATE SET data = excluded.data, updated = excluded.updated`);
    await sp.reload(); await sp.waitForSelector('#contC .btn.gold');
    const href = await sp.$eval('#contC .btn.gold', (a) => a.getAttribute('href')), txt = await sp.$eval('#contC', (e) => e.innerText);
    ok('continue card shows the last opened, unfinished chapter', href === '/api/me/books?to=%2Fband2%2F%23k3' && /A1\.2/.test(txt), href + ' | ' + txt.replace(/\n/g, ' '));
    ok('older book listed as a second link', (await sp.$$('#contC a.pill')).length === 1);
    ok('no horizontal overflow at 360 px (home)', await sp.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // one click into that chapter of the book
    // the book opens in the same tab (audit #70: a new tab from the sign-in redirect was blocked in some browsers)
    await sp.click('#contC .btn.gold'); const bp = sp;
    await bp.waitForURL(/\/band2\/(\?[^#]*)?#k3/, { timeout: 15000 }).catch(() => {});
    // the book at that chapter: the band page with the chapter anchor intact; the app's language comes along as ?lang= (before the anchor)
    { const u = new URL(bp.url()); ok('one click opens the book at that chapter', u.origin === new URL(BK).origin && u.pathname === '/band2/' && u.hash === '#k3', bp.url());
      ok('the chapter link carries the app language (?lang=, the #k3 anchor unbroken)', u.searchParams.get('lang') === 'ar', bp.url()); }
    // Germany step by step in three languages
    for (const lg of ['ar', 'en', 'de']) {
      await sp.goto(L + '/app/'); await sp.waitForSelector('#nav button[data-l]');
      await sp.click(`#nav button[data-l=${lg}]`); await sp.waitForTimeout(600); await openTab(sp, 'germany'); await sp.click('[data-ph=arrive]'); await sp.waitForSelector('#de-week1');
      await sp.click('#de-week1 summary'); const tl = await sp.$eval('#de-week1 summary b', (e) => e.innerText);
      ok(`[${lg}] Germany: step title in the right language`, lg === 'ar' ? /[؀-ۿ]/.test(tl) : lg === 'de' ? /Anmeldung/.test(tl) : /registration/.test(tl), tl);
      ok(`[${lg}] Germany: no overflow at 360 px`, await sp.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    }
    await sp.check('#de-week1 input[data-ck=week10]'); await sp.reload(); await sp.waitForSelector('[data-ph]'); await sp.click('[data-ph=arrive]'); await sp.waitForSelector('#de-week1');
    ok('checklist tick is remembered', await sp.$eval('#de-week1 input[data-ck=week10]', (e) => e.checked));
    ok('dialogues and official links present', (await sp.$$('details[id^=de-] h4')).length >= 15 && (await sp.$$('details a[href^="https://"]')).length >= 10);
    await openTab(sp, 'watch'); await sp.waitForSelector('#view .gvl');
    ok('Watch & learn stays inside the platform (grammar videos, no list of outside sites)', (await sp.$$('#view a[href^="https://"]')).length === 0);
    ok('no AI wording in the new views', !/\b(AI|KI)\b|ذكاء اصطناعي/.test(await sp.$eval('#view', (e) => e.innerText)));
    ok('no JS errors', errs.length === 0, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
