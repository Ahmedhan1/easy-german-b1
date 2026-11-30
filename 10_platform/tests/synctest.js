// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/synctest.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium } = require('playwright');
const B = 'http://127.0.0.1:8799/band21/';
let server = null, puts = 0; // fake /api/progress with the same rules as the Worker
const route = async (r) => { const q = r.request(); if (q.method() === 'GET') return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, data: server ? server.data : null, updated: server ? server.updated : 0 }) });
  const b = JSON.parse(q.postData()); puts++; if (!server || b.updated >= server.updated) server = { data: b.data, updated: b.updated }; return r.fulfill({ contentType: 'application/json', body: '{"ok":true}' }); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const device = async (seed) => { const c = await b.newContext(); await c.route('**/api/progress*', route); await c.route('https://www.youtube.com/**', (r) => r.fulfill({ body: '' }));
    if (seed) await c.addInitScript((s) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('eg-a1-band21', JSON.stringify(s)); sessionStorage.setItem('seeded', '1'); } }, seed);
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  const state = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('eg-a1-band21') || '{}'));
  // device A: offline progress, server empty -> uploaded
  const A = await device({ done: { 'k1': true }, cards: { 'c1': { box: 2 } }, _t: 1000 }); await A.goto(B); await A.waitForTimeout(1500);
  console.log('1 A uploads its progress:', JSON.stringify(server && server.data.done), JSON.stringify(server && server.data.cards));
  // device B: different progress, newer -> merged (nothing lost), merged copy uploaded
  const Bd = await device({ done: { 'k2': true }, notes: { 'k2': 'meine Notiz' }, _t: 2000 }); await Bd.goto(B); await Bd.waitForTimeout(1500);
  const sb = await state(Bd); console.log('2 B merged locally:', JSON.stringify(sb.done), JSON.stringify(sb.cards), JSON.stringify(sb.notes));
  console.log('  server now has:', JSON.stringify(server.data.done), JSON.stringify(server.data.notes));
  // device A reloads: gets B's progress too
  await A.reload(); await A.waitForTimeout(1500); const sa = await state(A); console.log('3 A after reload:', JSON.stringify(sa.done), JSON.stringify(sa.notes));
  // a change on A is pushed a few seconds later
  const before = puts; await A.goto(B + '#k3/start'); await A.waitForTimeout(800); await A.goto(B + '#k3/words'); await A.waitForTimeout(5500);
  console.log('4 change on A pushed:', puts > before, '| opened on server:', JSON.stringify(server.data.opened || {}));
  // closing the page pushes immediately (beacon)
  const n2 = puts; await A.goto(B + '#k4/start'); await A.waitForTimeout(300); await A.close(); await new Promise((r) => setTimeout(r, 1500));
  console.log('5 close pushes at once:', puts > n2);
  console.log('6 notice text:', await Bd.evaluate(() => document.body.innerHTML.includes('synced to your licence') || 'only on progress page'));
  console.log('JS ERRORS:', errs.join(' | ') || 'none'); await b.close();
})();
