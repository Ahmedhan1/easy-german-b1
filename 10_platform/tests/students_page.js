// Run from 10_platform: node tests/students_page.js   (site on :8788)
// The list of students in the admin area, every button pressed as the owner does: «صفحته», «ملفه وإجاباته», «تقدّم الكورس», also
// after the list was drawn a second time; permanent delete of a test account with everything that belongs to it (all tables, the
// recording in the bucket, the sign-in), and the second question when there is a subscription, a payment or a certificate.
const { chromium } = require('playwright'); const { enrolEmail, sql } = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); };
const call = async (u, b, c, raw) => { const r = await fetch(L + u, { method: b ? 'POST' : 'GET', headers: { 'content-type': raw || 'application/json', ...(c ? { Cookie: c } : {}) }, body: raw ? b : b ? JSON.stringify(b) : undefined }); return { s: r.status, c: r.headers.getSetCookie().map((x) => x.split(';')[0]).join('; '), j: await r.json().catch(() => ({})) }; };
(async () => {
  const ts = String(Date.now()).slice(-8), email = `delme${ts}@example.com`, other = `keepme${ts}@example.com`;
  const reg = (e, n) => call('/api/auth/register', { first_name: 'Weg', last_name: 'Damit' + n, phone: '01' + n + ts, email: e, password: 'secret123', country: 'Egypt', city: 'Cairo', dob: '2000-01-01', gender: 'f', terms: true, consent: true });
  const S = (await reg(email, 1)).c; await reg(other, 2); await enrolEmail(L, email, ['A1', 'A2']); await enrolEmail(L, other, ['A1']);
  const id = sql(`SELECT id FROM users WHERE email='${email}'`)[0].id, oid = sql(`SELECT id FROM users WHERE email='${other}'`)[0].id;
  const wav = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4000, 7)]), up = (await call('/api/upload?kind=hw', wav, S, 'audio/webm')).j, hw = (await call('/api/me/assignments', null, S)).j.items.filter((x) => !x.lock);
  await call('/api/me/submit', { assignment_id: hw[0].id, text: 'Ich heiße Anna und ich komme aus Kairo. Ich lerne Deutsch.', audio_key: up.key }, S); await call('/api/me/messages', { body: 'Hallo!' }, S);
  sql(`INSERT INTO certificates (id, user_id, level, name, issued) VALUES ('T-${ts}', ${id}, 'A1', 'Weg Damit', '2026-01-01')`); sql(`INSERT INTO shop_orders (id, created, user_id, name, phone, items, bands, total, status) VALUES ('DEL${ts}', '2026-01-01', ${id}, 'Weg', '1', '[]', '[1]', 100, 'approved')`);
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 1366, height: 900 } }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(L + '/admin/'); await p.fill('#pw', 'local-test-pass-123'); await p.click('#lf button'); await p.waitForSelector('.kpi');
    const list = async () => { await p.click('.side [data-v="students"]'); await p.waitForSelector('#stT'); await p.fill('#flt', email); }, row = `#stT tr:has([data-sfile="${id}"])`;
    for (const round of [1, 2]) {   // the second time the list is drawn again on the same page
      await list(); await p.click(`${row} [data-desk1]`); await p.waitForSelector('#dkV', { timeout: 15000 }).catch(() => {}); ok(`round ${round}: «صفحته» opens the page of the student`, await p.locator('#dkV').count() === 1 && (await p.innerText('#view, #V, main').catch(() => p.innerText('body'))).includes('Damit1'));
      await list(); await p.click(`${row} [data-sfile]`); await p.waitForSelector('[id^="fs-"]', { timeout: 15000 }).catch(() => {}); ok(`round ${round}: «ملفه وإجاباته» opens the file with the answers`, !(await p.$('#stT')) && /Ich heiße Anna/.test(await p.textContent('body')));
      await list(); await p.click(`${row} [data-course]`); await p.waitForSelector(`#crs${id} .crsCard`, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(400); ok(`round ${round}: «تقدّم الكورس» opens and stays open`, await p.locator(`#crs${id} .crsCard`).count() >= 1);
    }
    await list(); await p.click(`${row} [data-del]`); await p.waitForSelector('#dlg:not(.hide) input'); const t1 = await p.innerText('#dlg'); ok('delete names the account', t1.includes('Damit1') && t1.includes(email), t1);
    await p.fill('#dlg input', 'xx'); await p.click('#dlg .btn.gold, #dlg .btn.navy'); await p.waitForTimeout(600); ok('a wrong word deletes nothing', sql(`SELECT id FROM users WHERE id=${id}`).length === 1);
    await p.click(`${row} [data-del]`); await p.waitForSelector('#dlg:not(.hide) input'); await p.fill('#dlg input', 'حذف'); await p.click('#dlg .btn.gold, #dlg .btn.navy'); await p.waitForFunction(() => /شهادة/.test((document.querySelector('#dlg:not(.hide)') || {}).innerText || ''), null, { timeout: 10000 }).catch(() => {});
    ok('subscription, payment and certificate: asked a second time', /اشتراك[\s\S]*دفع[\s\S]*شهادة/.test(await p.innerText('#dlg'))); await p.click('#dlg .btn.gold, #dlg .btn.navy'); await p.waitForFunction((i) => !document.querySelector(`[data-sfile="${i}"]`) && document.querySelector('#stT'), id, { timeout: 15000 }).catch(() => {});
    ok('gone from the list at once', !(await p.$(`[data-sfile="${id}"]`)) && !!(await p.$(`[data-sfile="${oid}"]`)));
    const T = sql("SELECT name, sql FROM sqlite_master WHERE type='table'").filter((t) => /[(,\s]user_id\s+INT/i.test(t.sql || '')).map((t) => t.name), left = sql(T.map((t) => `SELECT '${t}' t, COUNT(*) n FROM ${t} WHERE user_id=${id}`).slice(0, 5).join(' UNION ALL ')).concat(...Array.from({ length: Math.ceil(T.length / 5) - 1 }, (_, i) => sql(T.slice((i + 1) * 5, (i + 2) * 5).map((t) => `SELECT '${t}' t, COUNT(*) n FROM ${t} WHERE user_id=${id}`).join(' UNION ALL ')))).filter((x) => x.n);
    ok(`nothing left in ${T.length} tables`, !left.length && T.length > 20, JSON.stringify(left)); ok('the other student keeps everything', sql(`SELECT (SELECT COUNT(*) FROM users WHERE id=${oid}) + (SELECT COUNT(*) FROM enrollments WHERE user_id=${oid}) n`)[0].n === 2);
    ok('the payment stays in the accounts without the name', JSON.stringify(sql(`SELECT user_id, name, phone, total FROM shop_orders WHERE id='DEL${ts}'`)[0]) === JSON.stringify({ user_id: 0, name: 'حساب محذوف', phone: null, total: 100 }));
    ok('the account is signed out and cannot sign in', (await call('/api/me', null, S)).s === 401 && (await call('/api/auth/login', { email, login: email, password: 'secret123' })).s !== 200);
    const f = await p.evaluate((k) => fetch('/api/admin/file?key=' + encodeURIComponent(k)).then((r) => r.status), up.key); ok('the recording is gone from the storage', !!up.key && f !== 200, f);
    ok('no script errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); sql(`DELETE FROM shop_orders WHERE id='DEL${ts}'`); }
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
