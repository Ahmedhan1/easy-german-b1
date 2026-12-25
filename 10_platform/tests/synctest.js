// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/synctest.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium } = require('playwright');
const B = process.env.BOOK || 'http://127.0.0.1:8799/band21/';
let server = null, puts = 0, pass = 0, fail = 0;
const ok = (name, c) => { c ? pass++ : fail++; console.log((c ? 'OK   ' : 'FAIL ') + name); }; // fake /api/progress with the same rules as the Worker
const route = async (r) => { const q = r.request(); if (q.method() === 'GET') return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, data: server ? server.data : null, updated: server ? server.updated : 0 }) });
  const b = JSON.parse(q.postData()); puts++; if (!server || b.updated >= server.updated) server = { data: b.data, updated: b.updated }; return r.fulfill({ contentType: 'application/json', body: '{"ok":true}' }); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const device = async (seed) => { const c = await b.newContext(); await c.route('**/api/progress*', route); await c.route('https://www.youtube.com/**', (r) => r.fulfill({ body: '' }));
    // Playwright cannot intercept sendBeacon, so count the beacons the page sends (the real Worker accepts them as POST)
    await c.addInitScript(() => { if (location.protocol !== 'http:') return; const o = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = (u, d) => { const r = o(u, d); if (r && /\/api\/progress/.test(u)) localStorage.setItem('__beacons', (+localStorage.getItem('__beacons') || 0) + 1); return r; }; });
    if (seed) await c.addInitScript((s) => { if (location.protocol !== 'http:') return; if (!sessionStorage.getItem('seeded')) { localStorage.setItem('eg-a1-band21', JSON.stringify(s)); sessionStorage.setItem('seeded', '1'); } }, seed);
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); return p; };
  const state = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('eg-a1-band21') || '{}'));
  // device A: offline progress, server empty -> uploaded
  const A = await device({ done: { 'k1': true }, cards: { 'c1': { box: 2 } }, _t: 1000 }); await A.goto(B); await A.waitForTimeout(1500);
  console.log('1 A uploads its progress:', JSON.stringify(server && server.data.done), JSON.stringify(server && server.data.cards));
  ok('A progress reaches the server', !!(server && server.data.done && server.data.done.k1 && server.data.cards && server.data.cards.c1));
  // device B: different progress, newer -> merged (nothing lost), merged copy uploaded
  const Bd = await device({ done: { 'k2': true }, notes: { 'k2': 'meine Notiz' }, _t: 2000 }); await Bd.goto(B); await Bd.waitForTimeout(1500);
  const sb = await state(Bd); console.log('2 B merged locally:', JSON.stringify(sb.done), JSON.stringify(sb.cards), JSON.stringify(sb.notes));
  console.log('  server now has:', JSON.stringify(server.data.done), JSON.stringify(server.data.notes));
  ok('B merges A + B (nothing lost)', !!(sb.done && sb.done.k1 && sb.done.k2 && sb.cards && sb.cards.c1 && sb.notes && sb.notes.k2));
  ok('server holds the merged copy', !!(server.data.done.k1 && server.data.done.k2 && server.data.notes && server.data.notes.k2));
  // device A reloads: gets B's progress too
  await A.reload(); await A.waitForTimeout(1500); const sa = await state(A); console.log('3 A after reload:', JSON.stringify(sa.done), JSON.stringify(sa.notes));
  ok('A gets B progress after reload', !!(sa.done && sa.done.k1 && sa.done.k2 && sa.notes && sa.notes.k2));
  // a change on A is pushed a few seconds later
  const before = puts; await A.goto(B + '#k3/start'); await A.waitForTimeout(800); await A.goto(B + '#k3/words'); await A.waitForTimeout(5500);
  console.log('4 change on A pushed:', puts > before, '| opened on server:', JSON.stringify(server.data.opened || {}));
  ok('a change is pushed within seconds', puts > before);
  // leaving the page (close tab / go elsewhere) pushes immediately (beacon on pagehide)
  const n2 = puts; await A.evaluate(() => localStorage.removeItem('__beacons')); await A.goto(B + '#k4/start'); await A.waitForTimeout(300); await A.goto('about:blank'); await A.waitForTimeout(800);
  await A.goto(B.replace(/band21\/$/, 'nothing-here')); const beacons = +(await A.evaluate(() => localStorage.getItem('__beacons'))) || 0; await A.close();
  console.log('5 leaving the page pushes at once:', puts > n2 || beacons > 0, '| beacons:', beacons);
  ok('leaving the page pushes at once (beacon)', puts > n2 || beacons > 0);
  console.log('6 notice text:', await Bd.evaluate(() => document.body.innerHTML.includes('synced to your licence') || 'only on progress page'));
  ok('no JS errors', errs.length === 0);
  console.log('JS ERRORS:', errs.join(' | ') || 'none'); console.log(`${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})();
