// TEST 1 – Onboarding and account, as a new student would do it (local copy, synthetic *@example.com accounts).
// Registration with invalid and valid input, e-mail verification, login/logout, wrong password, forgot/reset password,
// Google sign-in (local mock only), profile and certificate details, language and level, dashboard, session expiry and
// recovery, log out everywhere, phone and tablet navigation.
const { suite, sql, stamp, BASE, ENV_NAME, appReady, openTab } = require('../lib/h');
if (ENV_NAME !== 'local') { console.log('TEST 1 writes accounts: local copy only'); process.exit(2); }
const lastMail = (to, kind) => (sql(`SELECT body FROM mail_log WHERE to_addr = '${to}' AND kind = '${kind}' ORDER BY id DESC LIMIT 1`)[0] || {}).body || '';
const api = (page, p, body) => page.evaluate(([p, body]) => fetch(p, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}).then(async (r) => ({ s: r.status, j: await r.json().catch(() => null) })), [p, body]);

(async () => {
  const S = await suite('t1_onboarding', { title: 'TEST 1 – Onboarding and account' }).start();
  sql('DELETE FROM hits');
  // the local copy has the production mail cap (verification mails pause after 95 a day); earlier suites on the same day
  // use it up, so today's earlier local test mails are moved to an old date (local fixture only; nothing deleted, cap logic untouched)
  sql("UPDATE mail_log SET created = '2000-01-01T00:00:00.000Z' WHERE created >= date('now')");
  const t = stamp(), email = `qa_t1_${t}@example.com`, pw = 'QaStart-' + t, phone = '011' + t.slice(-8);
  const A = await S.person('new-student', 'desktop', { keep: true }), p = A.page;

  await S.step(A, 'landing page opens with a way to register', async () => {
    await p.goto(BASE + '/?lang=de'); return (await p.locator('a[href*="/account/"]').count()) > 0 || 'no link to the account page';
  }, { at: '/' });
  await S.step(A, 'register tab shows the form', async () => {
    await p.goto(BASE + '/account/?lang=de#register'); await p.waitForSelector('#fR:not(.hide)'); return true;
  }, { at: '/account/#register' });
  await S.step(A, 'empty form is not sent (browser validation)', async () => {
    const n0 = sql('SELECT COUNT(*) n FROM users')[0].n; await p.click('#bR'); await p.waitForTimeout(600);
    const inv = await p.$$eval('#fR :invalid', (x) => x.length); return (inv > 0 && sql('SELECT COUNT(*) n FROM users')[0].n === n0) || `invalid fields ${inv}`;
  });
  await S.step(A, 'too short password is refused with a message', async () => {
    await p.fill('#fR [name=first_name]', 'Salma'); await p.fill('#fR [name=last_name]', 'Qa'); await p.fill('#fR [name=phone]', phone); await p.fill('#fR [name=email]', email); await p.fill('#fR [name=password]', '12');
    p.__expect4xx = true; await p.click('#bR'); await p.waitForTimeout(900); p.__expect4xx = false;
    const inv = await p.$$eval('#fR :invalid', (x) => x.map((e) => e.name)); const msg = (await p.textContent('#m').catch(() => '')) || '';
    return (inv.includes('password') || msg.trim().length > 0) && !/\/app\//.test(p.url()) || 'no feedback for a 2-character password';
  });
  await S.step(A, 'invalid e-mail address is refused', async () => {
    await p.fill('#fR [name=password]', pw); await p.fill('#fR [name=email]', 'not-an-email'); await p.click('#bR'); await p.waitForTimeout(600);
    return !/\/app\//.test(p.url()) || 'registered with an invalid e-mail';
  });
  await S.step(A, 'valid registration opens the dashboard', async () => {
    await p.fill('#fR [name=email]', email); await Promise.all([p.waitForURL(/\/app\//, { timeout: 20000 }), p.click('#bR')]);
    await appReady(p, { timeout: 20000 }); return true;
  }, { at: '/app/' });
  await S.step(A, 'the same mobile/e-mail cannot register twice', async () => {
    p.__expect4xx = true; const r = await api(p, '/api/auth/register', { first_name: 'X', last_name: 'Y', phone, email, password: pw }); p.__expect4xx = false; return (r.s >= 400 && !(r.j && r.j.ok)) || `HTTP ${r.s} ${JSON.stringify(r.j)}`;
  });
  await S.step(A, 'verification e-mail is written (mail mock) and the dashboard asks to confirm', async () => {
    await p.goto(BASE + '/app/'); await appReady(p); await p.waitForTimeout(600);
    return (!!lastMail(email, 'verify') && !!(await p.$('#veR'))) || 'no verify mail or no reminder card';
  });
  await S.step(A, 'verification link confirms the address and is single-use', async () => {
    const link = (lastMail(email, 'verify').match(/https:\/\/dabeideutsch\.com(\/api\/auth\/verify\?t=[a-f0-9]{64})/) || [])[1];
    if (!link) return 'no link in the mail';
    // the link redirects to the live address (https://dabeideutsch.com/app/?verified=1): read the redirect, do not follow it
    const first = await p.request.get(BASE + link, { maxRedirects: 0 }); if (!/\/app\/\?verified=1$/.test(first.headers().location || '')) return 'redirect ' + first.headers().location;
    await p.goto(BASE + '/app/?verified=1'); await appReady(p);
    const again = await p.request.get(BASE + link, { maxRedirects: 0 });
    return (sql(`SELECT email_verified v FROM users WHERE email='${email}'`)[0].v === 1 && /verify=failed/.test(again.headers().location || '')) || 'not verified or link reusable';
  });
  for (const v of ['home', 'placement', 'msgs', 'germany', 'acct', 'shop']) {
    await S.step(A, `dashboard tab «${v}» opens without an error`, async () => {
      const b = p.locator(`#nav button[data-v="${v}"]`); if (!(await b.count())) return { skip: `tab ${v} not offered to a new account` };
      await openTab(p, v); await p.waitForTimeout(900); const txt = (await p.textContent('#view')) || '';
      return txt.trim().length > 20 || 'empty view';
    }, { at: `/app/#${v}` });
  }
  await S.step(A, 'profile: certificate details are saved', async () => {
    await p.evaluate(() => { location.hash = '#profile'; }); await p.waitForSelector('#cpf [name=birth_date]', { timeout: 10000 });
    await p.fill('#cpf [name=birth_date]', '1999-02-03'); await p.fill('#cpf [name=birth_place]', 'Alexandria'); await p.fill('#cpf [name=country]', 'Egypt');
    await p.click('#cpf button'); await p.waitForTimeout(900);
    const r = sql(`SELECT birth_place, country FROM users WHERE email='${email}'`)[0]; return (r.birth_place === 'Alexandria' && r.country === 'Egypt') || JSON.stringify(r);
  }, { at: '/app/#profile' });
  await S.step(A, 'language switch DE → EN → AR changes the dashboard', async () => {
    const out = [];
    for (const l of ['en', 'ar', 'de']) { await p.click(`#nav .lsw button[data-l="${l}"]`); await appReady(p); await p.waitForTimeout(500); out.push(await p.evaluate(() => document.documentElement.lang + '/' + document.documentElement.dir)); }
    return (out[0].startsWith('en') && out[1] === 'ar/rtl' && out[2].startsWith('de')) || out.join(' ');
  }, { at: '/app/ (language)' });
  await S.step(A, 'logout returns to the public site and ends the session', async () => {
    await p.click('#logout'); await p.waitForURL((u) => !/\/app\//.test(u.pathname), { timeout: 10000 });
    p.__expect4xx = true; const r = await api(p, '/api/me'); p.__expect4xx = false; return r.s === 401 || `api/me ${r.s}`;
  }, { at: '/app/ (logout)' });
  await S.step(A, 'wrong password is refused with a message', async () => {
    await p.goto(BASE + '/account/?lang=de'); await p.fill('#fL [name=login]', email); await p.fill('#fL [name=password]', 'wrong-' + pw);
    p.__expect4xx = true; await p.click('#bL'); await p.waitForTimeout(1200); p.__expect4xx = false;
    return (!/\/app\//.test(p.url()) && ((await p.textContent('#m')) || '').trim().length > 0) || 'no message';
  }, { at: '/account/' });
  await S.step(A, 'login with the e-mail works', async () => {
    await p.fill('#fL [name=password]', pw); await Promise.all([p.waitForURL(/\/app\//, { timeout: 20000 }), p.click('#bL')]); await appReady(p); return true;
  });
  // the second device exists before its step, so the step's screenshots show the phone itself (staging 49348324042 only
  // had the first device's screen when this step failed); the login answer is reported when it is not a success
  S._B = await S.person('new-student', 'phone');
  await S.step(S._B, 'login with the mobile number works (second device)', async () => {
    const B = S._B; await B.page.goto(BASE + '/account/?lang=de');
    await B.page.fill('#fL [name=login]', phone); await B.page.fill('#fL [name=password]', pw);
    const [res] = await Promise.all([B.page.waitForResponse((r) => r.url().includes('/api/auth/login'), { timeout: 20000 }), B.page.click('#bL')]);
    if (!res.ok()) return `login answered HTTP ${res.status()}: ${(await res.text()).slice(0, 160)} · message: ${(await B.page.textContent('#m').catch(() => '')) || '-'}`;
    await B.page.waitForURL(/\/app\//, { timeout: 20000 }); await appReady(B.page);
    return true;
  }, { at: '/account/ (phone)' });
  await S.step(S._B, 'phone: navigation tabs are reachable and the layout has no horizontal scroll', async () => {
    // phone navigation (recovery P1, owner's rule «at most five primary destinations»): a bottom bar with 1–5 destinations
    // and a Menu; every section of the account is reachable from the bar or the opened menu. Overflow is measured against
    // the visual viewport (mobile Chromium widens the layout viewport to fit too-wide content, so innerWidth hides it).
    const q = S._B.page;
    const shown = (sel) => q.locator(sel).evaluateAll((xs) => xs.filter((x) => { const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0 && x.checkVisibility({ visibilityProperty: true }); }).map((x) => x.dataset.v || x.dataset.bv));
    const over = await q.evaluate(() => Math.round(document.documentElement.scrollWidth - visualViewport.width));
    const bar = await shown('#bnav button[data-bv]'), all = await q.$$eval('#nav button[data-v]', (x) => x.map((e) => e.dataset.v));
    await q.click('#bnav button[data-menu]'); await q.waitForFunction(() => { const s = document.getElementById('navSheet'); return s && getComputedStyle(s).visibility === 'visible' && Math.abs(new DOMMatrix(getComputedStyle(s).transform).m42) < 1; }, null, { timeout: 5000 });
    const sheet = await shown('#nav button[data-v]'); const missing = all.filter((v) => !bar.includes(v) && !sheet.includes(v));
    await q.keyboard.press('Escape');
    return (over <= 2 && bar.length >= 1 && bar.length <= 5 && all.length > 3 && !missing.length) || `overflow ${over}px, bar ${bar.length} (${bar}), sections ${all.length}, not reachable: ${missing}`;
  }, { at: '/app/ (phone)' });
  await S.step(A, 'session expiry: a removed session sends the student back to sign in, sign-in recovers', async () => {
    // sessions are signed cookies; the server ends them by the account's signed_out time (what «expired» means here)
    // the app adds this column lazily (POST /api/auth/logout-all: ALTER TABLE … ADD COLUMN signed_out); a fresh CI
    // database does not have it yet, so add it the same way first (an «already exists» error is expected and ignored)
    try { sql('ALTER TABLE users ADD COLUMN signed_out TEXT'); } catch {}
    sql(`UPDATE users SET signed_out = '${new Date(Date.now() + 1000).toISOString()}' WHERE email='${email}'`); await p.waitForTimeout(1200);
    await p.goto(BASE + '/app/'); await p.waitForURL(/\/account\//, { timeout: 15000 });
    await p.fill('#fL [name=login]', email); await p.fill('#fL [name=password]', pw); await Promise.all([p.waitForURL(/\/app\//, { timeout: 20000 }), p.click('#bL')]);
    await appReady(p); return true;
  }, { at: '/app/ (expired session)' });
  await S.step(A, 'forgot password: same answer for known and unknown addresses, mail only for the real one', async () => {
    const C = await S.person('forgot', 'desktop'); S._C = C; const q = C.page; await q.goto(BASE + '/account/?lang=de');
    await q.click('#fgLink'); await q.fill('#fF [name=login]', email); await q.click('#fgB'); await q.waitForTimeout(1000); const m1 = await q.textContent('#m');
    const nb = `nobody_${t}@example.com`; await q.fill('#fF [name=login]', nb); await q.click('#fgB'); await q.waitForTimeout(1000); const m2 = await q.textContent('#m');
    return (m1 && m1 === m2 && !!lastMail(email, 'reset') && sql(`SELECT COUNT(*) n FROM mail_log WHERE to_addr='${nb}'`)[0].n === 0) || `${m1} / ${m2}`;
  }, { at: '/account/ (forgot)' });
  await S.step(S._C, 'reset: mismatching passwords refused, new password works, other devices logged out', async () => {
    const q = S._C.page; const link = (lastMail(email, 'reset').match(/https:\/\/dabeideutsch\.com(\/account\/reset\/\?t=[a-f0-9]{64})/) || [])[1]; if (!link) return 'no reset link';
    await q.goto(BASE + link); await q.waitForSelector('#pw1'); await q.fill('#pw1', 'NewPass-' + t); await q.fill('#pw2', 'NewPass-x'); await q.click('#b'); await q.waitForTimeout(400);
    const stillThere = /\/reset\//.test(q.url()); await q.fill('#pw2', 'NewPass-' + t); await Promise.all([q.waitForURL(/\/app\//, { timeout: 10000 }), q.click('#b')]);
    S._B.page.__expect4xx = true; const other = await api(S._B.page, '/api/me'); S._B.page.__expect4xx = false;
    return (stillThere && other.s === 401) || `mismatch kept page: ${stillThere}, other device /api/me ${other.s}`;
  }, { at: '/account/reset/' });
  await S.step(S._C, 'log out on all devices ends every session', async () => {
    const q = S._C.page; await q.evaluate(() => { location.hash = '#acct'; }); await q.waitForSelector('#acctOutAll', { timeout: 10000 });
    const copied = (await S._C.ctx.cookies()).filter((c) => c.name === 'dds').map((c) => `${c.name}=${c.value}`).join('; ');
    await q.click('#acctOutAll'); await q.waitForURL((u) => !/\/app\//.test(u.pathname), { timeout: 10000 });
    const r = await fetch(BASE + '/api/me', { headers: { cookie: copied } }); return (copied && r.status === 401) || `copied cookie → /api/me ${r.status}`;
  }, { at: '/app/#acct' });
  // Google sign-in: the local copy answers a mock credential (GOOGLE_MOCK=1, only on 127.0.0.1); production is never used
  const G = await S.person('google-student', 'tablet');
  await S.step(G, 'Google sign-in (mock): new user gives only the mobile number and reaches the dashboard', async () => {
    const q = G.page; await q.goto(BASE + '/account/?lang=de'); const cid = await q.evaluate(() => fetch('/api/config').then((r) => r.json()).then((j) => j.google));
    if (!cid) return { blocked: 'no Google client id configured locally' };
    const gm = `qa_g_${t}@example.com`;
    const r = await api(q, '/api/auth/google', { credential: 'mock:' + JSON.stringify({ aud: cid, sub: 'qa' + gm, email: gm, email_verified: 'true', name: 'Gina Qa', given_name: 'Gina', family_name: 'Qa' }) });
    if (!(r.j && r.j.ok)) return JSON.stringify(r.j);
    await q.goto(BASE + '/app/'); await q.waitForSelector('#cpf'); await q.fill('#cpf [name=phone]', '012' + t.slice(-8)); await q.click('#cpf button');
    await appReady(q, { timeout: 20000 }); return true;
  }, { at: '/account/ (google)' });
  await S.step(null, 'placement test page opens for a visitor', async () => {
    const r = await fetch(BASE + '/test/'); return r.status === 200 || `HTTP ${r.status}`;
  }, { at: '/test/' });
  for (const P of [A, S._B, S._C, G]) if (P) await P.close();   // a person whose step failed was never created
  const sum = await S.end(); process.exit(sum.failed ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
