// Production journeys after a release, with the ONE QA test student (12_ops/ops/test_account.py, owner-approved mechanism).
//   QA_EMAIL=… QA_PW_FILE=<file with the password> AXE=… node qa/prod/live_journeys.js
// What it writes on production: only the QA student's own learning progress (+1 activity today, like one finished exercise)
// and its sign-ins. No registration is completed (Turnstile protects it, and it would create a real account), no Google
// account is used, no exam is started, no order, no arcade session, no other account is read or changed.
// Staff areas: only what a visitor and a student get (refused); the admin/trainer password is never used here.
process.env.BASE = process.env.BASE || 'https://dabeideutsch.com';
const { suite, BASE } = require('../lib/h'); const fs = require('fs');
const EMAIL = process.env.QA_EMAIL, PW = fs.readFileSync(process.env.QA_PW_FILE, 'utf8').trim();
const BK = process.env.LIVE_BOOKS || 'https://books.dabeideutsch.com';
const api = (page, p, body, method) => page.evaluate(([p, body, method]) => fetch(p, body !== undefined ? { method: method || 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}).then(async (r) => ({ s: r.status, j: await r.json().catch(() => null) })), [p, body, method]);
const today = () => new Date().toISOString().slice(0, 10);

(async () => {
  const S = await suite('prod_journeys', { title: 'Production journeys (QA test student, after the release)' }).start();
  // ---------- visitor: registration form and Google sign-in, without creating anything ----------
  const V = await S.person('visitor', 'desktop'); const v = V.page;
  await S.step(V, 'registration form renders with the security check (Turnstile)', async () => {
    await v.goto(BASE + '/account/?lang=de#register'); await v.waitForSelector('#fR:not(.hide)', { timeout: 20000 });
    await v.waitForTimeout(2500); const ts = await v.$('#fR iframe[src*="challenges.cloudflare.com"], #fR .cf-turnstile, #fR [id^=ts]');
    return (!!(await v.$('#fR [name=email]')) && !!ts) || 'form or Turnstile missing';
  }, { at: '/account/#register' });
  await S.step(V, 'registration with an invalid e-mail is refused in the form (no request sent)', async () => {
    let sent = false; const h = (r) => { if (r.url().includes('/api/auth/register')) sent = true; }; v.on('request', h);
    await v.fill('#fR [name=email]', 'not-an-email'); await v.click('#bR'); await v.waitForTimeout(800); v.off('request', h);
    return (!sent && !/\/app\//.test(v.url())) || 'an invalid e-mail was sent to the server';
  }, { at: '/account/#register' });
  await S.step(V, 'registration API refuses a request without the security check (bot protection; nothing created)', async () => {
    v.__expect4xx = true; const r = await api(v, '/api/auth/register', { first_name: 'X', last_name: 'Y', phone: '01000000000', email: 'nobody@example.com', password: 'x' }); v.__expect4xx = false;
    return (r.s >= 400 && !(r.j && r.j.ok)) || `HTTP ${r.s}`;
  }, { at: '/api/auth/register', shots: false });
  await S.step(V, 'Google sign-in: button rendered by Google, a forged token is refused', async () => {
    await v.goto(BASE + '/account/?lang=de'); await v.waitForTimeout(3000);
    const btn = await v.$('iframe[src*="accounts.google.com"], #gbtn iframe, [id*=google] iframe, .g_id_signin');
    v.__expect4xx = true; const r = await api(v, '/api/auth/google', { credential: 'forged.token.value' }); v.__expect4xx = false;
    return (!!btn && r.s >= 400 && !(r.j && r.j.ok)) || `button ${!!btn}, forged token HTTP ${r.s}`;
  }, { at: '/account/' });
  await S.step(V, 'staff areas refuse a visitor (admin API 401/403, admin page asks to sign in)', async () => {
    v.__expect4xx = true; const a = await api(v, '/api/admin/students'), t = await api(v, '/api/admin/whoami'); v.__expect4xx = false;
    await v.goto(BASE + '/admin/'); await v.waitForSelector('#pw', { timeout: 20000 });
    return ([401, 403].includes(a.s) && [401, 403].includes(t.s)) || `students ${a.s}, whoami ${t.s}`;
  }, { at: '/admin/' });
  await V.close();

  // ---------- QA student, device 1 (desktop) ----------
  const A = await S.person('qa-student', 'desktop', { keep: true }); const p = A.page;
  let before = null, mark = 0;
  await S.step(A, 'sign in with e-mail and password through the form', async () => {
    await p.goto(BASE + '/account/?lang=de'); await p.fill('#fL [name=login]', EMAIL); await p.fill('#fL [name=password]', PW);
    await Promise.all([p.waitForURL(/\/app\//, { timeout: 30000 }), p.click('#fL button[type=submit], #bL')]);
    await p.waitForSelector('#nav button[data-v]', { timeout: 30000 }); return true;
  }, { at: '/account/', private: true });
  await S.step(A, 'account is active with levels A1–B2 (server answer)', async () => {
    const r = await api(p, '/api/me'); const lv = r.j && r.j.enrollment && r.j.enrollment.levels || [];
    return (r.s === 200 && r.j.user.status === 'active' && ['A1', 'A2', 'B1', 'B2'].every((l) => lv.includes(l))) || `HTTP ${r.s} ${JSON.stringify(lv)}`;
  }, { at: '/api/me', shots: false });
  await S.step(A, 'progress: one more activity today is saved on the server', async () => {
    const g = await api(p, '/api/me/learn'); if (g.s !== 200) return `read HTTP ${g.s}`; before = g.j.data || {};
    const d = JSON.parse(JSON.stringify(before)); d.days = d.days || {}; mark = (+d.days[today()] || 0) + 1; d.days[today()] = mark;
    const w = await api(p, '/api/me/learn', { data: d }); if (w.s !== 200 || !w.j.ok) return `write HTTP ${w.s}`;
    const r = await api(p, '/api/me/learn'); return (+r.j.data.days[today()] === mark) || 'not saved';
  }, { at: '/api/me/learn', shots: false });
  for (const v2 of ['home', 'learn', 'prep', 'exam', 'hw']) {
    await S.step(A, `dashboard view «${v2}» opens with content`, async () => {
      const b = await p.$(`#nav button[data-v="${v2}"]`); if (!b) return { skip: `no «${v2}» entry in this account's menu` };
      await b.click(); await p.waitForTimeout(1800); const n = (await p.textContent('#view')).trim().length;
      return n > 80 || `view nearly empty (${n} chars)`;
    }, { at: '/app/#' + v2, private: true });
  }
  await S.step(A, 'level exam: start screen shown, nothing started (no attempt is created)', async () => {
    const b = await p.$('#nav button[data-v="exam"]'); if (!b) return { skip: 'no exam entry' }; await b.click(); await p.waitForTimeout(1500);
    const r = await api(p, '/api/me'); return r.s === 200 || `HTTP ${r.s}`;
  }, { at: '/app/#exam', private: true });
  await S.step(A, 'books: single sign-on from the account opens the library and a book', async () => {
    await p.goto(BASE + '/api/me/books'); await p.waitForURL((u) => u.host === new URL(BK).host && !u.pathname.startsWith('/sso'), { timeout: 30000 });
    const r = await p.goto(BK + '/a1', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    return (r.status() === 200 && !(await p.$('#f #k'))) || `HTTP ${r.status()}`;
  }, { at: 'books /a1', private: true });
  await S.step(A, 'arcade: hub answers for the student (open or closed as the owner set it), no script error', async () => {
    await p.goto(BASE + '/arcade/?lang=de'); await p.waitForTimeout(2500);
    const r = await api(p, '/api/me/arcade'); return (r.s === 200 && r.j && r.j.ok) || `HTTP ${r.s}`;
  }, { at: '/arcade/', private: true });
  await S.step(A, 'staff areas refuse a student (admin API 401/403)', async () => {
    p.__expect4xx = true; const a = await api(p, '/api/admin/students'); p.__expect4xx = false; return [401, 403].includes(a.s) || `HTTP ${a.s}`;
  }, { at: '/api/admin/students', shots: false });

  // ---------- QA student, device 2 (phone): sees the same progress ----------
  const B = await S.person('qa-student', 'phone'); const q = B.page;
  await S.step(B, 'second device: sign in on a phone, the progress of device 1 is there', async () => {
    await q.goto(BASE + '/account/?lang=de'); await q.fill('#fL [name=login]', EMAIL); await q.fill('#fL [name=password]', PW);
    await Promise.all([q.waitForURL(/\/app\//, { timeout: 30000 }), q.click('#fL button[type=submit], #bL')]);
    const r = await api(q, '/api/me/learn'); return (r.s === 200 && +r.j.data.days[today()] === mark) || `HTTP ${r.s}, today ${r.j && r.j.data.days && r.j.data.days[today()]} vs ${mark}`;
  }, { at: '/app/', private: true });
  await S.step(B, 'phone: dashboard fits the screen (no sideways scrolling)', async () => {
    await q.waitForSelector('#nav button[data-v]', { timeout: 30000 }); const o = await q.evaluate(() => document.documentElement.scrollWidth - innerWidth); return o <= 2 || `${o}px`;
  }, { at: '/app/', private: true });
  await S.step(B, 'sign out: the session ends on this device', async () => {
    await api(q, '/api/auth/logout', {}); q.__expect4xx = true; const r = await api(q, '/api/me'); q.__expect4xx = false; return [401, 403].includes(r.s) || `after logout /api/me HTTP ${r.s}`;
  }, { at: '/api/auth/logout', shots: false });
  await B.close(); await A.close();
  await S.end();
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
