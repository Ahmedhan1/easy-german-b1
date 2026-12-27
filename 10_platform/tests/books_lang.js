// Run from 10_platform: node tests/books_lang.js   (site on :8788 with the local D1, books on :8797)
// The language chosen on dabeideutsch.com follows the student to the books site (another address, own language cookie "bl"):
// a student with an Arabic browser who picked English opens a book from the app and the books site is in English (and back).
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = process.env.BOOKS || 'http://127.0.0.1:8797', PW = process.env.ADMIN_PW || 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const J = { 'content-type': 'application/json' };
(async () => {
  sql('DELETE FROM hits');
  const prevLinks = sql("SELECT value FROM settings WHERE key = 'links'")[0];
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK.replace(/\/$/, '')}/"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value`);
  const ts = String(Date.now()).slice(-7), S = { first_name: 'Lang', last_name: 'Books', phone: '0105' + ts, email: `bklang${ts}@example.com`, password: 'secret12345', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01' };
  let r = await fetch(L + '/api/auth/register', { method: 'POST', headers: J, body: JSON.stringify(S) }); ok('register', r.ok, r.status);
  const UC = r.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ');
  const ar = await fetch(L + '/api/admin/login', { method: 'POST', headers: J, body: JSON.stringify({ password: PW }) }), AC = ar.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ');
  const uid = sql(`SELECT id FROM users WHERE email = '${S.email}'`)[0].id;
  r = await fetch(L + '/api/admin/students', { method: 'POST', headers: { ...J, cookie: AC }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['A1'], package: 'pro', months: 3, sessions: 0, trainer_id: '' }) }); ok('enroll A1', r.ok);

  // ---- the site passes the language on (no browser) ----
  for (const lg of ['en', 'ar', 'de']) {
    r = await fetch(L + '/api/me/books?to=%2Fa1&lang=' + lg, { headers: { cookie: UC }, redirect: 'manual' });
    const loc = r.headers.get('location') || '';
    ok(`/api/me/books?lang=${lg} → the books address carries lang=${lg}`, r.status === 302 && new URL(loc).searchParams.get('lang') === lg, loc.replace(/t=[^&]+/, 't=…'));
  }
  r = await fetch(L + '/api/me/books?to=%2Fa1&lang=xx', { headers: { cookie: UC }, redirect: 'manual' });
  ok('an unknown language is not passed on', r.status === 302 && !/[?&]lang=/.test(r.headers.get('location') || ''));

  // ---- in the browser: Arabic browser, English chosen on the site, book opened from the app ----
  const b = await chromium.launch(), errs = [];
  try {
    for (const [lg, dir] of [['en', 'ltr'], ['ar', 'rtl'], ['en', 'ltr']]) {   // en → ar → en: the books follow every change
      const c = await b.newContext({ locale: lg === 'en' ? 'ar-EG' : 'en-US', viewport: { width: 390, height: 844 } }), p = await c.newPage();
      p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(lg + ': ' + e.message));
      await p.goto(L + '/account/'); await p.evaluate(async ([l, pw]) => { await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: l, password: pw }) }); }, [S.email, S.password]);
      await p.goto(L + '/?lang=' + lg); await p.goto(L + '/app/#mybooks');   // chosen on the home page, then the app without ?lang
      ok(`[${lg}] the app is in the chosen language`, (await p.evaluate(() => document.documentElement.lang)) === lg);
      const link = await p.waitForSelector('#view a[href*="/api/me/books"]', { timeout: 20000 }).catch(() => null);
      ok(`[${lg}] «My books» has a link to the books`, !!link);
      if (!link) { await c.close(); continue; }
      let sent = ''; p.on('request', (q) => { if (q.url().includes('/api/me/books')) sent = q.url(); });
      await Promise.all([p.waitForURL((u) => u.href.startsWith(BK), { timeout: 30000 }).catch(() => {}), link.click()]);
      ok(`[${lg}] the click sends the chosen language (lang=${lg})`, sent && new URL(sent).searchParams.get('lang') === lg, sent);
      await p.waitForLoadState('load').catch(() => {});
      ok(`[${lg}] the link opened the books`, p.url().startsWith(BK), p.url());
      // /sso activates the device and then moves on by itself (location.replace): wait for that before reading or navigating
      await p.waitForURL((u) => u.href.startsWith(BK) && !new URL(u.href).pathname.startsWith('/sso'), { timeout: 30000 }).catch(() => {});
      await p.waitForLoadState('load').catch(() => {});
      // the cookie is Secure: Playwright leaves Secure cookies out when filtering by an http:// address, so read all and match the host
      const bl = (await c.cookies()).find((x) => x.name === 'bl' && x.domain.replace(/^\./, '') === new URL(BK).hostname);
      ok(`[${lg}] the books remember the language (cookie bl=${lg})`, bl && bl.value === lg, bl ? bl.value : 'no cookie');
      await p.goto(BK + '/'); await p.waitForLoadState('load');
      const h = await p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir }));
      ok(`[${lg}] the books library is in ${lg} (${dir})`, h.lang === lg && h.dir === dir, JSON.stringify(h));
      await c.close();
    }
    ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('exception: ' + e.message.split('\n')[0], false); }
  finally {
    await b.close();
    if (prevLinks) sql(`UPDATE settings SET value = '${String(prevLinks.value).replace(/'/g, "''")}' WHERE key = 'links'`); else sql("DELETE FROM settings WHERE key = 'links'");
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
