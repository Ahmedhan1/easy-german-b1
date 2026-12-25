// Local Wrangler and Playwright. Exercise the ordinary course player and its D1 persistence.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { enrolEmail, sql } = require('./fixture');
const { openTab } = require('./_nav');
const base = process.env.BASE || 'http://127.0.0.1:8794';
assert(['127.0.0.1', 'localhost'].includes(new URL(base).hostname));
(async () => {
  const b = await chromium.launch();
  try {
    const c = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
    await c.addInitScript(() => localStorage.setItem('dd_lang', 'ar'));
    const p = await c.newPage();
    await p.goto(base + '/account/');
    const stamp = String(Date.now()).slice(-8), email = 'quiz' + stamp + '@example.com';
    const post = async (route, body) => p.evaluate(async ([route, body]) => {
      const r = await fetch(route, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
      return [r.status, await r.json()];
    }, [route, body]);
    assert.equal((await post('/api/auth/register', { first_name:'Quiz', last_name:'Fixture', phone:'011' + stamp, email, password:'fixture-password' }))[0], 200);
    await enrolEmail(base, email, ['A1'], undefined, {gate:true});
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    await p.goto(base + '/app/');
    await openTab(p, 'learn');
    await p.locator('#cw1 .crow:not(.bkw)').first().click();
    const ctrl = p.locator('[data-qcheck]');
    await ctrl.waitFor();
    const counts = () => sql(`SELECT COUNT(*) AS n FROM course_tries WHERE user_id = ${uid}`)[0].n;
    const submit = () => p.waitForResponse(r => r.url().endsWith('/api/me/course/check'));
    await p.route('**/api/me/course/check', route => {
      const input = route.request().postDataJSON();
      return route.continue({ postData: JSON.stringify({ ...input, version: 'stale' }) });
    });
    // nothing answered yet: nothing is sent and the page says what is missing
    await ctrl.click(); await p.waitForFunction(() => document.querySelector('.qres')?.textContent.trim().length > 10); assert.equal(counts(), 0);
    const one = () => p.locator('.qz .o:not(.done .o)').first().click();   // one question answered, the others left blank
    await one();
    let res = submit();
    await ctrl.click();
    assert.equal((await res).status(), 409);
    await p.waitForFunction(() => document.querySelector('.qres')?.textContent.includes('النسخة الجديدة'));
    assert.equal(counts(), 0);
    if (process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/quiz-stale-ar.png'});
    await p.unroute('**/api/me/course/check');
    await p.waitForEvent('load'); await ctrl.waitFor();   // the new questions open by themselves, on the same lesson
    await one();
    res = submit();
    await ctrl.click();
    const fresh = await res;
    assert(fresh.request().postDataJSON().version?.length >= 32);
    const marked = await fresh.json();
    assert.equal(fresh.status(), 200);
    assert(marked.right <= 1);
    assert.equal(marked.keys, null);
    assert.equal(counts(), 1);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    await p.reload();
    const state = await p.evaluate(() => fetch('/api/me/course?lv=A1').then(r => r.json()));
    assert.equal(state.weeks[0].items[0].tries, 1);
    const denied = await b.newContext();
    assert.equal((await denied.request.post(base + '/api/me/course/check', {data:{lv:'A1',k:'gram',id:'a1-sein-haben',ans:[]}})).status(),401);
    console.log('PASS stale quiz rejected without an attempt, valid browser version persisted, an empty check is not sent, blanks are wrong, mobile fit, guest denied');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
