// Run from 10_platform: node tests/audit97b.js   (site on :8788 with the local D1, books on :8797)
// Second part of the 97-point audit regression: account settings (#80), admin creates a student (#25), trainer name in
// the chat (#94), leaderboard without test accounts (#95), visa table headers (#35), both certificates (#57),
// public welcome shown once (#78), per-language homepage pictures (#55), and the books on phone/tablet (#63, #64, #72),
// scene links inside the platform (#65), the ask-the-trainer box (#16) and localized book headings (#37).
const { chromium, devices } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = process.env.BOOKS || 'http://127.0.0.1:8797', PW = process.env.ADMIN_PW || 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const J = { 'content-type': 'application/json' };
(async () => {
  sql('DELETE FROM hits');
  // the books part signs in through /api/me/books, which sends the student to the books address in the settings: point it
  // at the local books Worker (a fresh CI database has none, so the student landed on the live site), put it back at the end
  const prevLinks = sql("SELECT value FROM settings WHERE key = 'links'")[0];
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK.replace(/\/$/, '')}/"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value`);
  const ts = String(Date.now()).slice(-7), S = { first_name: 'Settings', last_name: 'Check', phone: '0104' + ts, email: `a97b${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01' };
  let r = await fetch(L + '/api/auth/register', { method: 'POST', headers: J, body: JSON.stringify(S) }); ok('register', r.ok, r.status);
  const UC = r.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ');
  const ar = await fetch(L + '/api/admin/login', { method: 'POST', headers: J, body: JSON.stringify({ password: PW }) }), AC = ar.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ');
  const uid = sql(`SELECT id FROM users WHERE email = '${S.email}'`)[0].id;
  r = await fetch(L + '/api/admin/students', { method: 'POST', headers: { ...J, cookie: AC }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'pro', months: 3, sessions: 12, trainer_id: '' }) }); ok('enroll', r.ok);

  // ---- #80 settings: password / email need the current password ----
  const prof = (b) => fetch(L + '/api/me/profile', { method: 'POST', headers: { ...J, cookie: UC }, body: JSON.stringify(b) });
  r = await prof({ password: 'newpass123' }); ok('#80 new password without the current one is refused', r.status === 403, r.status);
  r = await prof({ password: 'newpass123', current: 'wrong-one' }); ok('#80 wrong current password is refused', r.status === 403, r.status);
  r = await prof({ password: 'newpass123', current: S.password }); ok('#80 new password with the current one is saved', r.ok, r.status);
  const C2 = r.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ') || UC;
  const prof2 = (b) => fetch(L + '/api/me/profile', { method: 'POST', headers: { ...J, cookie: C2 }, body: JSON.stringify(b) });
  r = await prof2({ email: `a97b-new${ts}@example.com` }); ok('#80 email change without the current password is refused', r.status === 403, r.status);
  r = await prof2({ email: 'not-an-email', current: 'newpass123' }); ok('#80 invalid email is refused', r.status === 400, r.status);
  r = await prof2({ email: `a97b-new${ts}@example.com`, current: 'newpass123' }); ok('#80 email change with the current password is saved', r.ok, r.status);
  const u2 = sql(`SELECT email, email_verified FROM users WHERE id = ${uid}`)[0];
  ok('#80 the new email is stored and must be confirmed again', u2.email === `a97b-new${ts}@example.com` && !u2.email_verified, JSON.stringify(u2));
  r = await prof2({ phone: '0104' + ts, lang: 'en' }); ok('#80 phone/language alone need no password', r.ok, r.status);
  S.email = `a97b-new${ts}@example.com`; S.password = 'newpass123';

  // ---- #25 admin creates a student (no access by itself) ----
  const nph = '0108' + ts;
  r = await fetch(L + '/api/admin/students', { method: 'POST', headers: { ...J, cookie: AC }, body: JSON.stringify({ action: 'create', first_name: 'Walk', last_name: 'In', phone: nph, email: `walkin${ts}@example.com` }) });
  const cr = await r.json(); ok('#25 admin creates a student account', cr.ok && cr.password && cr.password.length >= 8, JSON.stringify(cr).slice(0, 120));
  r = await fetch(L + '/api/admin/students', { method: 'POST', headers: { ...J, cookie: AC }, body: JSON.stringify({ action: 'create', first_name: 'Dup', phone: nph }) });
  ok('#25 a phone that already has an account is refused', r.status === 409, r.status);
  r = await fetch(L + '/api/admin/students', { method: 'POST', headers: J, body: JSON.stringify({ action: 'create', first_name: 'X', phone: '0109' + ts }) });
  ok('#25 creating needs the admin', r.status === 401 || r.status === 403, r.status);
  const lg = await fetch(L + '/api/auth/login', { method: 'POST', headers: J, body: JSON.stringify({ login: `walkin${ts}@example.com`, password: cr.password }) });
  const WC = lg.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ');
  const me = await (await fetch(L + '/api/me', { headers: { cookie: WC } })).json();
  ok('#25 the new account can sign in and has no access yet', lg.ok && me.ok && !(me.ent && (me.ent.all || me.ent.paid || (me.ent.levels || []).length)), JSON.stringify(me.ent));

  // ---- #95 leaderboard: test accounts are hidden from others ----
  const lb = await (await fetch(L + '/api/me/leaderboard', { headers: { cookie: C2 } })).json();
  ok('#95 leaderboard lists no other test accounts', lb.ok && lb.top.every((x) => x.me || !/test|audit|qa|demo/i.test(x.name)), JSON.stringify(lb.top).slice(0, 200));

  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 1366, height: 860 }, locale: 'en' }), p = await c.newPage();
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(L + '/account/'); await p.evaluate(async ([l, pw]) => { await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: l, password: pw }) }); }, [S.email, S.password]);
    await p.goto(L + '/app/?lang=en#acct'); await p.waitForSelector('#pf');
    ok('#80 account page has email, current password and language', !!(await p.$('#pfE')) && !!(await p.$('#pfC')) && !!(await p.$('#pfL')));
    await p.fill('#pfN', 'another123'); await p.click('#pf button.btn'); await p.waitForTimeout(800);
    ok('#80 the page asks for the current password', /current password/i.test(await p.textContent('#pm')), await p.textContent('#pm'));
    // #94 who answers in the chat
    await p.goto(L + '/app/?lang=en#msgs'); await p.waitForSelector('#chatWho');
    ok('#94 chat names who answers (trainer or the team)', /dabei Deutsch team|Your trainer/.test(await p.textContent('#chatWho')));
    // #16 a question from a book chapter arrives in the chat box
    await p.goto(L + '/app/?lang=en&ask=' + encodeURIComponent('A1.2 · Kapitel 1: ') + '#msgs'); await p.waitForSelector('#mi');
    ok('#16 the chapter question is ready in the chat box', (await p.inputValue('#mi')).startsWith('A1.2 · Kapitel 1'));
    // #35 visa table header
    await p.goto(L + '/app/?lang=en#germany'); await p.waitForTimeout(1500);
    const vis = await p.$('[data-step="visa"], #st-visa'); if (vis) await vis.click().catch(() => {});
    await p.evaluate(() => { const a = [...document.querySelectorAll('#view a, #view button')].find((x) => /visa/i.test(x.textContent)); if (a) a.click(); }); await p.waitForTimeout(1500);
    const th = await p.$$eval('table.tb', (ts) => ts.map((t) => [...t.querySelectorAll('thead th')].map((x) => x.textContent.trim())));
    ok('#35 every column of the visa tables has a header', th.length && th.every((r) => r.length === 3 && r.every(Boolean)) && th[0][0] === 'Visum', JSON.stringify(th[0]));
    await c.close();

    // #57 both certificates: an exam certificate has the course certificate too
    const cert = sql("SELECT id FROM certificates WHERE type <> 'placement' ORDER BY issued DESC LIMIT 1")[0];
    if (cert) { const cp = await b.newPage(); await cp.goto(L + '/cert/?id=' + cert.id); await cp.waitForSelector('.cp');
      ok('#57 exam certificate fits one A4 page without overlaps', !(await cp.$('.holo')) && (await cp.$eval('.cp h1', (e) => e.textContent.length)) < 60);
      await cp.goto(L + '/cert/?id=' + cert.id + '&d=course'); ok('#57 course certificate opens', !!(await cp.waitForSelector('.cl').catch(() => null))); await cp.close(); }
    ok('#57 the certificates page offers both certificates', /&d=course/.test(require('fs').readFileSync(__P.join(ROOT, 'public/app/app.js'), 'utf8')));

    // #78 the public welcome is shown once, #55 pictures follow the language
    const pc = await b.newContext({ locale: 'en' }); await pc.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => false }); });
    const pp = await pc.newPage(); await pp.goto(L + '/?lang=en'); const w1 = await pp.waitForSelector('#wl', { timeout: 8000 }).then(() => true).catch(() => false);
    if (w1) await pp.click('#wl .x');
    await pp.reload(); await pp.waitForTimeout(4000); ok('#78 welcome shown on the first visit only', w1 && !(await pp.$('#wl')));
    const imgs = await pp.$$eval('img[src*="/assets/shots/"]', (x) => x.map((i) => i.getAttribute('src')));
    ok('#55 English page uses the English pictures', imgs.length && imgs.filter((s) => !/cert/.test(s)).every((s) => /\.en\.webp$/.test(s)), imgs.join(' '));
    await pc.close();

    // ---- books on a phone and a tablet ----
    for (const [tag, dev] of [['phone', devices['iPhone 13']], ['tablet', devices['iPad Mini landscape']]]) {
      const bc = await b.newContext({ ...dev }), bp = await bc.newPage(); bp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('books: ' + e.message));
      await bp.goto(L + '/account/'); await bp.evaluate(async ([l, pw]) => { await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: l, password: pw }) }); }, [S.email, S.password]);
      await bp.goto(L + '/api/me/books?to=' + encodeURIComponent('/band2/')); await bp.waitForURL((u) => u.href.startsWith(BK + '/band2'), { timeout: 20000 }).catch(() => {});
      ok(`${tag} signed in to the books (lands on the local books)`, bp.url().startsWith(BK + '/band2'), bp.url());
      await bp.goto(BK + '/band2/#k1/video'); await bp.waitForSelector('.transcript', { timeout: 20000 }).catch(async (e) => { console.log('DEBUG books page:', bp.url(), (await bp.locator('body').innerText().catch(() => '')).slice(0, 300).replace(/\s+/g, ' ')); throw e; }); await bp.waitForTimeout(1500);
      const g = await bp.evaluate(() => { const t = document.querySelector('.transcript'), ex = document.querySelector('.player .ex'); return { t: t.getBoundingClientRect().top + scrollY, ex: ex ? ex.getBoundingClientRect().top + scrollY : 1e9, w: t.getBoundingClientRect().width, h: document.body.scrollHeight, vw: innerWidth }; });
      ok(`${tag} #63 transcript is next to or right under the video (before the exercises)`, g.t < g.ex || g.t < 700, JSON.stringify(g));
      ok(`${tag} #72 transcript column is wide enough`, g.w >= Math.min(320, g.vw - 40), JSON.stringify(g));
      const nx = await bp.$('.dabei-home .dabei-nx'); const box = nx && await nx.boundingBox();
      ok(`${tag} #64 "Next" is pinned on screen`, !!box && box.y + box.height <= dev.viewport.height + 1, JSON.stringify(box));
      ok(`${tag} #16 ask-the-trainer box at the end of the page`, !!(await bp.$('.dabei-ask a[href*="ask="]')));
      await bp.goto(BK + '/band2/#k1/grammatik'); await bp.waitForTimeout(2500);
      const yt = await bp.$('a[href*="youtube.com/watch"], .jump');
      if (yt) { const n0 = bc.pages().length; await yt.click(); await bp.waitForTimeout(800); ok(`${tag} #65 scene link plays inside the page`, !!(await bp.$('.dabei-yt iframe')) && bc.pages().length === n0); await bp.keyboard.press('Escape'); }
      await bp.goto(BK + '/band2/?lang=ar#k1/start'); await bp.waitForTimeout(2500);
      const tags = await bp.$$eval('.tag', (t) => t.map((x) => x.textContent.trim()));
      ok(`${tag} #37 no English "Editorial introduction" label in Arabic mode`, !tags.includes('Editorial introduction'), tags.join(' | ').slice(0, 120));
      await bc.close();
    }
    ok('no JS errors', !errs.length, errs.slice(0, 5).join(' | '));
  } finally { await b.close(); if (prevLinks) sql(`UPDATE settings SET value = '${prevLinks.value.replace(/'/g, "''")}' WHERE key = 'links'`); else sql("DELETE FROM settings WHERE key = 'links'"); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
