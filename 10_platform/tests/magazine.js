// Run from 10_platform: node tests/magazine.js  (site on :8788 with AI_MOCK=1; content/magazine/bank.json loaded with tools/mag_load.py)
// The daily magazine: one topic a day at five levels, published once (a second call and a second visitor change nothing);
// the cron needs the key; the automation writes a topic level by level and rejects what fails a check; the reader: level
// switch, key words, grammar, recordings only for signed-in users, saving all words, quiz, answer correction; admin page.
const { chromium, devices } = require('playwright'); const { sql, enrolEmail } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123', OUT = process.env.SHOTS || '';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
const call = async (p, body, cookie, method, h = {}) => { const o = { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', connection: 'close', ...(cookie ? { Cookie: cookie } : {}), ...h }, body: body ? JSON.stringify(body) : undefined }; const r = await fetch(L + p, o).catch(() => fetch(L + p, o)); let j = null; try { j = await r.json(); } catch {} return { s: r.status, j, r }; };
(async () => {
  const T = Date.now(), day = new Date().toISOString().slice(0, 10), A = cookieOf((await call('/api/admin/login', { password: PW })).r); ok('admin logs in', !!A);
  const before = ((await call('/api/admin/settings', null, A)).j || {}).reading || {}; await call('/api/admin/settings', { reading: { ...before, enabled: true, who: 'enrolled', mag: true, mag_ai: true, daily: false } }, A, 'PUT');
  const email = `mag${T}@example.com`, r0 = await call('/api/auth/register', { first_name: 'Rana', last_name: 'Leser', phone: '0105' + String(T).slice(-7), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '2000-01-02', birth_place: 'Cairo', address: 'Str. 1' }), C = cookieOf(r0.r); await enrolEmail(L, email, ['A1']);
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id, key = sql("SELECT v FROM service_state WHERE k = 'tick_key'")[0].v;
  await call('/api/me/reading', null, C);   // a freshly started server creates its tables and fills the text bank with its first visit
  sql(`DELETE FROM magazine_days; DELETE FROM reading_articles WHERE topic LIKE 'mag:%'; DELETE FROM magazine_topics; DELETE FROM magazine_bank WHERE by = 'ai'; UPDATE magazine_bank SET used = NULL, status = 'ready'; DELETE FROM service_state WHERE k <> 'tick_key'`);
  try {
    ok('the cron call without the key is refused', (await call('/api/cron/tick', {}, null, 'POST', { 'X-Tick': 'x' })).s === 403);
    // two visitors at the same moment: one topic
    const [a, b] = await Promise.all([call('/api/me/reading', null, C), call('/api/me/reading', null, C)]), it = (a.j.items.length ? a : b).j.items.filter((x) => x.k);
    ok('the first visit publishes today\'s topic at five levels', it.map((x) => x.lv).join() === 'A1,A2,B1,B2,C1' && sql(`SELECT COUNT(*) n FROM reading_articles WHERE topic LIKE 'mag:%'`)[0].n === 5, it.map((x) => x.lv + x.id).join());
    const t = await call('/api/cron/tick', {}, null, 'POST', { 'X-Tick': key }); ok('the cron then finds the day done', t.j.ok && t.j.mag.done === true, JSON.stringify(t.j).slice(0, 200));
    const A1 = it.find((x) => x.lv === 'A1'), R = (await call('/api/me/reading/a?id=' + A1.id, null, C)).j.a;
    ok('article: pack, sister levels, own key words marked, no answers', R.pack.gram && R.pack.talk && R.sib.length === 5 && R.words.some((w) => w.k && w.ar) && R.quiz.every((q) => q.a === undefined));
    ok('every key word is found in the text', R.pack.key.every((k) => R.words.some((w) => w.k && w.l === k.l)));
    if (R.pack.audio.length) { const f = '/api/mag/' + R.pack.audio[0]; ok('recordings: 401 for a visitor, allowed for the student', (await call(f)).s === 401 && [200, 404].includes((await call(f, null, C)).s)); }
    const bank = JSON.parse(sql(`SELECT data FROM magazine_bank WHERE key = '${A1.k}' AND lv = 'A1'`)[0].data), ans = bank.quiz.map((q) => q.o[q.a]);
    let d = await call('/api/me/reading/done', { id: A1.id, ans }, C); ok('all answers right: 100 % and XP', d.j.score === 100 && d.j.xp > 0, 'xp ' + d.j.xp);
    ok('the bank\'s right answers are not always at the same place', new Set(bank.quiz.map((q) => q.a)).size > 1);
    d = await call('/api/me/vocab', { a: A1.id, all: 1 }, C); const v = (await call('/api/me/vocab', null, C)).j; ok('all key words saved with meaning and sentence', d.j.ok && v.total === R.pack.key.length && v.items.every((x) => x.info.ar && x.sentence), v.total + '');
    ok('the answer to the question is corrected', (await call('/api/me/reading/talk', { id: A1.id, text: 'Ich kaufe oft Brot und Milch im Supermarkt.', lang: 'ar' }, C)).j.ok === true);
    ok('a too short answer is not sent to the AI', (await call('/api/me/reading/talk', { id: A1.id, text: 'Ja.' }, C)).s === 400);
    // the automation: stock empty → topic → five levels → ready for a day
    sql(`UPDATE magazine_bank SET used = '2026-01-01' WHERE used IS NULL`);
    const step = () => call('/api/admin/reading', { action: 'mag', op: 'step' }, A); const s1 = (await step()).j, key2 = s1.key; const lvs = []; for (let i = 0; i < 6; i++) { const s = (await step()).j; if (s.written) lvs.push(s.lv); else if (s.issues) console.log('   ', s.lv, s.issues.join(' | ').slice(0, 200)); if (s.done) break; }
    const n2 = sql(`SELECT COUNT(*) n FROM magazine_bank WHERE key = '${key2}'`)[0].n; ok('the automation starts a topic and judges every text', s1.topic === true && (n2 === lvs.length), `${key2}: ${n2} written, ${JSON.stringify(sql(`SELECT tries, reason FROM magazine_topics WHERE key = '${key2}'`)[0]).slice(0, 160)}`);
    ok('an incomplete topic is never published', n2 === 5 || (await call('/api/admin/reading', { action: 'mag', op: 'today', key: key2 }, A)).s === 400);
    // tomorrow with an empty stock: the oldest topic returns
    sql(`DELETE FROM magazine_days`); const old = (await call('/api/cron/tick', {}, null, 'POST', { 'X-Tick': key })).j.mag; ok('stock empty: the page still gets a topic', old.published === true, JSON.stringify(old));
    ok('admin: magazine overview', (await call('/api/admin/reading?mag=1', null, A)).j.rows.length >= 10);
    // the public side: the B1 text of today's topic, valid structured data, nothing written by the automation, plain facts file
    { const k0 = sql('SELECT key FROM magazine_days ORDER BY day DESC LIMIT 1')[0].key, r = await fetch(L + `/magazin/${k0}/`), h = await r.text(), ld = JSON.parse(h.match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'], art = ld.find((q) => q.articleBody);
      ok('public page: text, words and Article data', r.status === 200 && !!art && h.includes('<table>') && /canonical" href="https:\/\/dabeideutsch\.com\/magazin\//.test(h) && !h.includes('<!--mag:'));
      ok('public list, sitemap and facts file name it', (await (await fetch(L + '/magazin/')).text()).includes(`/magazin/${k0}/`) && (await (await fetch(L + '/sitemap-magazin.xml')).text()).includes(`/magazin/${k0}/`) && /EGP/.test(await (await fetch(L + '/llms-full.txt')).text()));
      ok('unknown topic: 404', (await fetch(L + '/magazin/gibt-es-nicht/')).status === 404);
      sql(`UPDATE magazine_bank SET by = 'ai' WHERE key = '${k0}'`); ok('a text of the automation is not public', (await fetch(L + `/magazin/${k0}/`)).status === 404); sql(`UPDATE magazine_bank SET by = 'editor' WHERE key = '${k0}'`); }
    // ---- in the browser
    const br = await chromium.launch(), errs = [];
    for (const [n, lg, opt] of [['phone', 'ar', { ...devices['Pixel 7'] }], ['desk', 'en', { viewport: { width: 1280, height: 900 } }]]) {
      const c = await br.newContext({ ...opt, locale: lg }); await c.addCookies([{ name: C.split('=')[0], value: C.split('=').slice(1).join('='), url: L }]); await c.addInitScript((g) => { try { localStorage.setItem('dd_lang', g); } catch (e) {} }, lg);
      const p = await c.newPage(); p.on('pageerror', (e) => { if (!/gis is not/.test(e.message)) errs.push(e.message); }); await p.goto(L + '/app/#mag'); await p.waitForSelector('#mgHero', { timeout: 20000 });
      await p.click('[data-mlv="B1"]'); const t1 = await p.$eval('#mgHero h3', (e) => e.textContent); if (OUT) await p.screenshot({ path: OUT + `/mag_${n}_list.png`, fullPage: true });
      await p.click('#mgHero'); await p.waitForSelector('#rdText .w'); ok(n + ': the hero opens the chosen level', (await p.$eval('.mga h1', (e) => e.textContent)) === t1 && (await p.$eval('.mglv [aria-pressed=true]', (e) => e.textContent)) === 'B1');
      ok(n + ': no sideways scrolling', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)); if (OUT) await p.screenshot({ path: OUT + `/mag_${n}_read.png`, fullPage: true });
      await p.click('#rdText .w.k'); await p.waitForSelector('#rdPop'); ok(n + ': key word shows its meaning', /[\u0600-\u06FFa-z]{3}/.test(await p.$eval('#rdPop dd b', (e) => e.textContent))); await p.keyboard.press('Escape');
      await p.click('.mglv [data-slv="A2"]'); await p.waitForFunction((x) => { const h = document.querySelector('.mga h1'); return h && h.textContent !== x; }, t1); ok(n + ': level switch in the article', true); await c.close();
    }
    { const c = await br.newContext({ viewport: { width: 1280, height: 900 } }); await c.addCookies([{ name: A.split('=')[0], value: A.split('=').slice(1).join('='), url: L }]); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); await p.goto(L + '/admin/'); await p.click('[data-v="reading"]'); await p.waitForSelector('#mgNow'); ok('admin page: today and the queue', (await p.$$('table.t tr')).length > 3); if (OUT) await p.screenshot({ path: OUT + '/mag_admin.png', fullPage: true }); }
    ok('no page errors', !errs.length, errs.slice(0, 3).join(' | ')); await br.close();
  } finally { await call('/api/admin/settings', { reading: before }, A, 'PUT'); sql(`DELETE FROM magazine_bank WHERE by = 'ai'; DELETE FROM magazine_topics; DELETE FROM magazine_days; DELETE FROM reading_articles WHERE topic LIKE 'mag:%'; UPDATE magazine_bank SET used = NULL`); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL', e); process.exit(1); });
