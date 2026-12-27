// Run from 10_platform: node tests/flow97c.js  (site on :8788)
// Owner requests of December: (1) lessons open one after the other like a course platform, with a dialog that takes the
// student to the step they are on; (2) the free trial is a small A1 taste (2 grammar rules, 3 videos, entertainment closed)
// and the rest of A1 is shown blurred with a lock and the way to subscribe; (3) a separate checkout page and an order page
// with a tracking timeline (placed → payment → review → unlocked), on phone and desktop.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const call = (pg, u, method = 'GET', data, type) => pg.evaluate(async ([u, method, data, type]) => {
  const body = data == null ? undefined : type ? new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))], { type }) : JSON.stringify(data);
  const r = await fetch(u, { method, headers: type ? { 'content-type': type } : { 'content-type': 'application/json' }, body });
  const ct = r.headers.get('content-type') || ''; return { s: r.status, j: /json/.test(ct) ? await r.json() : null };
}, [u, method, data, type]);
const PNG = Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), Buffer.alloc(3000, 7)]).toString('base64');
const register = async (p, tag) => { const ts = String(Date.now()).slice(-7) + Math.floor(Math.random() * 9), email = `${tag}${ts}@example.com`;
  await p.goto(L + '/account/');
  const r = await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Flow', last_name: 'Test', phone: '0109' + ts.slice(-8), email, password: 'secret12345', country: 'Egypt', birth_date: '1990-01-01' }) }).then((r) => r.json()), [ts, email]);
  return { email, ok: r.ok }; };
(async () => {
  sql('DELETE FROM hits');
  const b = await chromium.launch(), errs = [];
  const watch = (p, n) => p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(n + ': ' + e.message));
  try {
    const ac = await b.newContext(), ap = await ac.newPage(); watch(ap, 'admin');
    await ap.goto(L + '/robots.txt'); await call(ap, '/api/admin/login', 'POST', { password: ADMIN_PW });
    const uidOf = async (email) => (await call(ap, '/api/admin/students')).j.students.find((s) => s.email === email)?.id;

    // ---------------- 1. one lesson after the other ----------------
    // Since the mastery course (80 %, enforced on the server) the order is the course's own (grammar → words → text …) and the
    // locks come from the server (class clk, dialog #seqDlg); the browser-only guide (seqlock) is only for accounts outside
    // the course. So this student is enrolled in the real course (course_gate), not with the local test exemption.
    const c1 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'en' }), p1 = await c1.newPage(); watch(p1, 'seq');
    await c1.addInitScript(() => { localStorage.setItem('dd_seq', '1'); localStorage.setItem('dd_wl', '1'); });
    const s1 = await register(p1, 'seq'); const id1 = await uidOf(s1.email);
    await call(ap, '/api/admin/students', 'POST', { id: id1, action: 'enroll', levels: ['A1'], package: 'pro', months: 3, sessions: 0, trainer_id: '', course_gate: true });
    const next = (await call(p1, '/api/me/course?level=A1')).j;
    const step = next && next.next ? next.next : (next && next.course && next.course.next) || null;
    await p1.goto(L + '/app/?lang=en#read'); await p1.waitForSelector('#view [data-lgo]', { timeout: 20000 }); await p1.waitForTimeout(800);
    ok('reading list renders for a course student (locked cards are title cards)', !/Cannot read|✗/.test(await p1.$eval('#view', (e) => e.innerText)));
    const locks = await p1.$$('#view .clk'); ok('reading list: later texts carry a lock', locks.length >= 2, String(locks.length));
    const lockedQs = await p1.$$eval('#view .clk', (bs) => bs.map((x) => +((x.innerText.match(/(\d+)\s+questions/) || [])[1] || 0)));
    ok('a locked card still shows how many questions it has (counts kept, content not sent)', lockedQs.length > 0 && lockedQs.every((n) => n > 0), lockedQs.join(','));
    await p1.goto(L + '/app/?lang=en#gram'); await p1.waitForSelector('#view [data-lgo]', { timeout: 20000 }); await p1.waitForTimeout(800);
    for (const v of ['gram', 'hear', 'prep', 'fun']) { if (v !== 'gram') { await p1.goto(L + '/app/?lang=en#' + v); await p1.waitForTimeout(1500); }
      const tx = await p1.$eval('#view', (e) => e.innerText); ok(`${v} list renders for a course student`, !/Cannot read|✗/.test(tx) && tx.length > 80, tx.slice(0, 60)); }
    await p1.goto(L + '/app/?lang=en#gram'); await p1.waitForSelector('#view [data-lgo]', { timeout: 20000 }); await p1.waitForTimeout(800);
    ok('the first lesson of the course (grammar) is open', !(await p1.$eval('#view [data-lgo*="\\"a1-"]', (e) => e.classList.contains('clk')).catch(() => true)));
    await p1.goto(L + '/app/?lang=en#read'); await p1.waitForSelector('#view .clk'); await p1.waitForTimeout(500);
    await (await p1.$$('#view .clk')).pop().click(); await p1.waitForSelector('#seqDlg, #tdLock', { timeout: 5000 }).catch(() => {});
    ok('a later lesson opens the «still locked» dialog with what is missing', /locked|opens/i.test((await p1.textContent('#seqDlg, #tdLock').catch(() => '')) || '') && !!(await p1.$('#seqDlg #seqGo, #tdLock [data-h]')));
    const byPlan = !!(await p1.$('#tdLock')); await p1.click('#seqGo, #tdLock [data-h]'); await p1.waitForTimeout(1500);   // the plan's own dialog leads to «my day»
    const hs = await p1.evaluate(() => history.state);
    ok('«go to that step» opens the step the student is on (or the day page with it)', byPlan ? !!(await p1.$('#tdSteps')) : !(await p1.$('#seqDlg')) && !!hs && !!hs.id && !(await p1.$('#view .clk[aria-current]')) && (!step || !step.id || String(hs.id) === String(step.id)), JSON.stringify(hs) + ' next=' + JSON.stringify(step));
    await p1.goto(L + '/app/?lang=en#read'); await p1.waitForSelector('#view .clk'); await (await p1.$$('#view .clk'))[0].click(); await p1.waitForSelector('#seqDlg, #tdLock');
    await p1.click('#seqNo, #tdLock [data-c]'); ok('«not now» closes the dialog', !(await p1.$('#seqDlg, #tdLock')));
    ok('no sideways scrolling on the phone', await p1.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));

    // ---------------- 2. the free trial: small taste + blurred locked rest ----------------
    const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'en' }), p2 = await c2.newPage(); watch(p2, 'trial');
    await c2.addInitScript(() => localStorage.setItem('dd_wl', '1'));
    await register(p2, 'tri');
    const st = await call(p2, '/api/me/trial', 'POST', {}); ok('trial starts', st.j && st.j.ok !== false, JSON.stringify(st.j).slice(0, 80));
    ok('trial may read the titles-only teaser', (await call(p2, '/learn/lv/teaser/reading.json')).s === 200);
    ok('trial may not read the full A1 files', (await call(p2, '/learn/lv/A1/reading.json')).s === 403);
    const tg = (await call(p2, '/learn/lv/trial/grammar.json')).j, tv = (await call(p2, '/learn/lv/trial/videos.json')).j, tf = (await call(p2, '/learn/lv/trial/fun.json')).j;
    ok('trial: exactly 2 grammar rules', tg.topics.length === 2, String(tg.topics.length));
    ok('trial: 3 videos', tv.topics.length === 3, String(tv.topics.length));
    ok('trial: entertainment closed', !(tf.items || []).length);
    const tz = (await call(p2, '/learn/lv/teaser/reading.json')).j;
    ok('teaser holds titles only (no text, no questions)', tz.texts.length > 0 && tz.texts.every((x) => !x.text && !x.q && !x.voc && x.title));
    await p2.goto(L + '/app/?lang=en#read'); await p2.waitForSelector('#view .paycard', { timeout: 20000 });
    ok('reading: 3 open texts + the locked rest below', (await p2.$$('#view [data-lgo*="\\"a1-"]')).length === 3 && (await p2.$$('#view .paycard .paylock')).length >= 5);
    ok('locked items are blurred', await p2.$eval('#view .paylock .plt', (e) => /blur/.test(getComputedStyle(e).filter)));
    ok('locked area has the subscribe button', /Subscribe/i.test(await p2.textContent('#view .paycard')) && !!(await p2.$('#view .paycard a.btn[href="#shop"]')));
    await p2.click('#view .paycard a.btn[href="#shop"]'); await p2.waitForTimeout(1200);
    ok('subscribe button opens the packages', /#shop/.test(p2.url()) && !(await p2.$('#view .paycard')), p2.url());
    await p2.goto(L + '/app/?lang=en#gram'); await p2.waitForSelector('#view .paycard', { timeout: 20000 });
    ok('grammar: 2 open rules + locked rest', (await p2.$$('#view [data-lgo*="\\"gram\\""][data-lgo*="a1-"]')).length <= 2 && (await p2.$$('#view .paycard .paylock')).length >= 5);
    await p2.goto(L + '/app/?lang=en#fun'); await p2.waitForSelector('#view .paycard', { timeout: 20000 });
    ok('entertainment: locked for the trial', (await p2.$$('#view .paycard .paylock')).length >= 1);
    await p2.goto(L + '/app/?lang=en#learn'); await p2.waitForSelector('#view .paylock', { timeout: 20000 });
    ok('learning path: locked lessons shown with a lock', (await p2.$$('#view details .paylock')).length >= 10);
    ok('trial note tells what is open', /2 grammar rules/.test(await p2.textContent('#view')));
    ok('trial pages: no sideways scrolling', await p2.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));

    // ---------------- 3. checkout page + order tracking ----------------
    for (const [vw, tag] of [[{ width: 390, height: 844 }, 'phone'], [{ width: 1366, height: 860 }, 'desktop']]) {
      const c3 = await b.newContext({ viewport: vw, locale: 'en' }), p3 = await c3.newPage(); watch(p3, 'shop ' + tag);
      await c3.addInitScript(() => localStorage.setItem('dd_wl', '1'));
      await register(p3, 'co');
      await p3.goto(L + '/shop/?lang=en'); await p3.waitForSelector('[data-addb]', { timeout: 20000 });
      await p3.click('[data-addb]'); await p3.waitForSelector('#drawer:not(.hide) [data-go]', { timeout: 5000 }).catch(() => p3.click('#cartBtn'));
      await p3.click('#drawer [data-go]'); await p3.waitForURL(/\/shop\/checkout\//, { timeout: 10000 });
      ok(tag + ': «Checkout» opens the separate checkout page', /\/shop\/checkout\//.test(p3.url()));
      await p3.waitForSelector('#cf');
      ok(tag + ': checkout shows steps, account, contact, payment, review and summary', (await p3.$$('.stp li')).length === 4 && (await p3.$$('.sc')).length === 4 && !!(await p3.$('.sum #place')));
      ok(tag + ': payment method cards', (await p3.$$('.pmo input[name=method]')).length === 2);
      ok(tag + ': no sideways scrolling (checkout)', await p3.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      await p3.fill('#cf input[name=phone]', '01091234567'); await p3.click('#place');
      await p3.waitForURL(/\/shop\/orders\/\?id=/, { timeout: 15000 }); await p3.waitForSelector('.tl');
      const oid = new URL(p3.url()).searchParams.get('id');
      ok(tag + ': order placed → tracking page with timeline', !!oid && (await p3.$$('.tl li')).length === 4 && (await p3.$$('.tl li.done')).length === 1);
      ok(tag + ': status «waiting for your payment» + pay box', /Waiting for your payment/.test(await p3.textContent('.hero')) && !!(await p3.$('.paybox #rf')));
      await p3.setInputFiles('#rf input[type=file]', { name: 'r.png', mimeType: 'image/png', buffer: Buffer.from(PNG, 'base64') });
      await p3.click('#rf button[type=submit]'); await p3.waitForSelector('.hero.b', { timeout: 10000 }).catch(() => {});
      ok(tag + ': receipt uploaded → «checking your receipt», payment step done', /checking your receipt/i.test(await p3.textContent('.hero')) && (await p3.$$('.tl li.done')).length === 2);
      ok(tag + ': payment time shown on the timeline', ((await p3.$$eval('.tl li small', (x) => x.map((e) => e.textContent.trim()))).filter(Boolean)).length >= 2);
      const ap2 = await call(ap, '/api/admin/shop/order', 'POST', { id: oid, action: 'approve' }); ok(tag + ': admin approves', ap2.j && ap2.j.ok, JSON.stringify(ap2.j).slice(0, 100));
      await p3.reload(); await p3.waitForSelector('.hero');
      ok(tag + ': approved → green, all four steps done, download offered', /Unlocked/.test(await p3.textContent('.hero')) && (await p3.$$('.tl li.done')).length === 4 && !!(await p3.$('.dls')));
      await p3.goto(L + '/shop/orders/'); await p3.waitForSelector('.oc');
      ok(tag + ': «Your orders» lists the order with its status', (await p3.textContent('.oc')).includes(oid) && !!(await p3.$('.oc .chip.g')));
      ok(tag + ': no sideways scrolling (orders)', await p3.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      await p3.goto(L + '/shop/orders/?id=NOTMINE1'); await p3.waitForSelector('.emptyc');
      ok(tag + ': someone else\'s / unknown order is not shown', /not on your account/.test(await p3.textContent('.emptyc')));
      await c3.close();
    }
    const c4 = await b.newContext(), p4 = await c4.newPage();
    await p4.goto(L + '/shop/orders/'); await p4.waitForSelector('#main a.btn', { timeout: 15000 });
    ok('signed out: orders page asks to sign in', /account\/\?next=/.test(await p4.getAttribute('#main a.btn', 'href')));
    ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { fail++; console.log('FAIL exception: ' + e.message.split('\n')[0]); }
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
