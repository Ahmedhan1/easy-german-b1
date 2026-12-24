// Correction keys added from the panel: many at once, by the admin and by trainers (AI_MOCK=1 skips the provider check).
// Run from 10_platform against the local copy: node tests/keys.js
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0, BR;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const ctx = async () => { const c = await BR.newContext(); const pg = await c.newPage(); pg.on('pageerror', (e) => { fail++; console.log('  ✗ JS error: ' + e.message); }); await pg.goto(L + '/robots.txt'); return { pg,
  call: (u, method, data) => pg.evaluate(async ([u, method, data]) => { const r = await fetch(u, { method, headers: { 'content-type': 'application/json' }, body: data == null ? undefined : JSON.stringify(data) }); let j = null; try { j = await r.json(); } catch {} return { s: r.status, j }; }, [u, method, data]) }; };
const rnd = (n) => Array.from({ length: n }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]).join('');

(async () => {
  BR = await chromium.launch(); const T = Date.now();
  const A = await ctx(); await A.call('/api/admin/login', 'POST', { password: ADMIN_PW });
  const before = (await A.call('/api/admin/ai-keys', 'GET')).j.total.groq;
  const ten = Array.from({ length: 10 }, () => 'gsk_' + rnd(48));
  const r = await A.call('/api/admin/ai-keys', 'POST', { keys: ten.join('\n') + '\n' + ten[0] + '\nsk-or-v1-' + rnd(40) + '\nAIza' + rnd(35) + '\nnot-a-key', provider: 'auto', label: 'batch ' + T });
  ok(r.j?.added === 12, 'admin pastes 10 Groq + 1 OpenRouter + 1 Gemini at once → 12 added (duplicate line ignored), got ' + r.j?.added);
  ok(r.j.results.some((x) => !x.ok && /أي مزوّد/.test(x.why)), 'an unknown key is reported, not saved');
  const g = (await A.call('/api/admin/ai-keys', 'GET')).j;
  ok(g.total.groq === before + 10, 'the 10 Groq keys work right away (total ' + g.total.groq + ')');
  ok(!JSON.stringify(g).includes(ten[3]), 'keys are never sent back in full');
  ok((await A.call('/api/admin/ai-keys', 'POST', { keys: ten[1] })).s === 400, 'adding the same key again is refused');
  // a trainer adds keys too and sees only their own
  const email = `keys_${T}@example.com`; await A.call('/api/admin/trainers', 'POST', { name: 'Keys ' + T, phone: '0127' + String(T).slice(-7), email, password: 'trainerpass123' });
  const P = await ctx(); await P.call('/api/admin/login', 'POST', { email, password: 'trainerpass123' });
  const tk = 'gsk_' + rnd(48), tr = await P.call('/api/admin/ai-keys', 'POST', { keys: tk });
  ok(tr.j?.added === 1, 'a trainer adds a key');
  const tg = (await P.call('/api/admin/ai-keys', 'GET')).j;
  ok(tg.keys.groq.length === 1 && tg.total.groq === before + 11, 'trainer sees only their own key, but the total of the whole platform');
  const adminKeyId = g.keys.groq.find((k) => k.label === 'batch ' + T).id;
  ok((await P.call('/api/admin/ai-keys', 'DELETE', { provider: 'groq', id: adminKeyId })).s === 404, 'a trainer cannot delete the admin\'s keys');
  const ag = (await A.call('/api/admin/ai-keys', 'GET')).j; ok(ag.keys.groq.some((k) => /^Keys /.test(k.by)), 'admin sees which trainer added a key');
  ok((await P.call('/api/admin/ai-keys', 'DELETE', { provider: 'groq', id: tg.keys.groq[0].id })).j?.ok, 'a trainer deletes their own key');
  // panel
  await P.pg.goto(L + '/admin/'); await P.pg.waitForSelector('.sdMore > summary'); await P.pg.click('.sdMore > summary'); await P.pg.click('.side button[data-v=keys]'); await P.pg.waitForSelector('#kKeys');
  await P.pg.fill('#kKeys', 'gsk_' + rnd(48) + '\n' + 'gsk_' + rnd(48)); await P.pg.click('#kAdd'); await P.pg.waitForTimeout(1500);
  ok(/اتضاف 2/.test(await P.pg.textContent('#kMsg')), 'trainer page: pasting 2 keys adds both');
  await A.pg.goto(L + '/admin/'); await A.pg.waitForSelector('.kpi'); await A.pg.click('.side button[data-v=ai]'); await A.pg.waitForSelector('#kKeys');
  ok((await A.pg.locator('#kList').innerText()).includes('Groq'), 'admin AI page shows the key manager');
  // clean up the test keys
  const all = (await A.call('/api/admin/ai-keys', 'GET')).j;
  for (const pv of ['groq', 'openrouter', 'gemini']) for (const k of all.keys[pv]) if (/^batch |^$/.test(k.label) && (k.by !== 'الأدمن' || /^batch /.test(k.label))) await A.call('/api/admin/ai-keys', 'DELETE', { provider: pv, id: k.id });
  await BR.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
