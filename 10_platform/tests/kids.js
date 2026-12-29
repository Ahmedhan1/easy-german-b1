// Kids' course: package kids opens only the kids section (30 units, books), a child account shows only the kids tabs,
// every step can be played, progress is kept on the server, the parents' link shows the report and can be switched off,
// and other students get the first unit as a taster. BASE=http://127.0.0.1:8788 node tests/kids.js
const { chromium } = require('playwright'); const F = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', SHOT = process.env.SHOTS || '/tmp';
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) { pass++; console.log('PASS', n); } else { fail++; console.log('FAIL', n, d === undefined ? '' : d); } };
const call = async (path, body, cookie) => { const r = await fetch(L + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined }); let j = {}; try { j = await r.clone().json(); } catch {} return { r, j }; };
(async () => {
  const b = await chromium.launch(), ts = String(Date.now()).slice(-7);
  const mk = async (k, pkg, levels, lang) => {
    const email = `kid${k}${ts}@example.com`, c = await b.newContext({ viewport: { width: 390, height: 800 }, locale: lang || 'ar', baseURL: L }), p = await c.newPage(); p.errs = [];
    p.on('pageerror', (e) => { if (/\/(app|parent)\//.test(p.url())) p.errs.push(e.message); });
    await p.goto(L + '/account/'); const r = await p.evaluate((a) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) }).then((x) => x.json()), { first_name: 'Salma', last_name: 'Kind', phone: '0107' + k + ts.slice(1), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '2017-01-01', birth_place: 'Cairo', lang: 'ar' });
    if (!r.ok) throw new Error('register ' + JSON.stringify(r));
    const a = await call('/api/admin/login', { password: 'local-test-pass-123' }), ac = (a.r.headers.get('set-cookie') || '').split(';')[0], uid = F.sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: pkg, months: 6, sessions: 0, trainer_id: '' }, ac); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j));
    await p.addInitScript((l) => { try { localStorage.setItem('lang', l); localStorage.setItem('dd_lang', l); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (x) {} }, lang || 'ar');
    return { p, c, uid, email, st: (u) => p.evaluate((x) => fetch(x).then((q) => q.status), u) };
  };
  const K = await mk('1', 'kids', ['A1', 'A2']), p = K.p;
  ok('kids account: all units open', (await K.st('/learn/lv/paid/kids.json')) === 200);
  ok('kids account: both books open', (await K.st('/learn/lv/paid/kids-a1.pdf')) === 200 && (await K.st('/learn/lv/paid/kids-a2.pdf')) === 200 && (await K.st('/learn/lv/paid/kids-a1-en.pdf')) === 200 && (await K.st('/learn/lv/paid/kids-a2-de.pdf')) === 200);
  ok('kids account: adult content closed', (await K.st('/learn/lv/A1/reading.json')) === 403 && (await K.st('/learn/lv/paid/hire.json')) === 403);
  await p.goto(L + '/app/'); await p.waitForSelector('.kd-hero', { timeout: 15000 }).catch(() => {});
  ok('kids account starts on the kids map', await p.locator('.kd-hero').count() === 1, (await p.evaluate(() => document.getElementById('view')?.innerText || '')).slice(0, 200));
  ok('30 units on the map', await p.locator('.kq-u').count() === 30);
  const tabs = await p.evaluate(() => [...new Set([...document.querySelectorAll('nav [data-tab],aside [data-tab],[data-tab]')].map((x) => x.dataset.tab))]);
  ok('no adult tabs', !tabs.some((t) => /learn|hw|books|games|prep|germany|hire/.test(t)), tabs.join());
  ok('no sideways scroll', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0);
  await p.screenshot({ path: SHOT + '/kids_map.png' });
  const step = async (s) => { await p.evaluate((x) => { const e = document.createElement('button'); e.dataset.lgo = JSON.stringify(['kids', 'k1-hallo', x]); document.body.append(e); e.click(); e.remove(); }, s); await p.waitForSelector(`[data-kst="${s}"] [data-body] *`, { timeout: 8000 }); };
  const D = (await p.evaluate(() => fetch('/learn/lv/paid/kids.json').then((r) => r.json()))).units[0], done = async (s) => ok('step ' + s + ' finished', await p.waitForFunction((x) => document.querySelector(`[data-kst="${x}"].ok`), s, { timeout: 20000 }).then(() => 1).catch(() => 0));
  await step('words'); for (const x of await p.locator('[data-kst="words"] [data-i]').all()) await x.click(); await p.screenshot({ path: SHOT + '/kids_words.png' }); await done('words');
  await step('listen'); for (let i = 0; i < 8; i++) { await p.locator('[data-kst="listen"] [data-k="1"]').click({ timeout: 6000 }).catch(() => {}); await p.waitForTimeout(1600); } await done('listen');
  await step('memory'); { const seen = {}; const N = await p.locator('[data-kst="memory"] [data-k]').count(), key = async (k) => { await p.locator(`[data-kst="memory"] [data-k="${k}"]`).click(); return p.locator(`[data-kst="memory"] [data-k="${k}"]`).getAttribute('aria-label'); };
    for (let k = 0; k < N; k += 2) { for (const x of [k, k + 1]) { const l = await key(x); (seen[l] = seen[l] || []).push(x); } await p.waitForTimeout(1150); }
    for (const v of Object.values(seen)) for (const x of v) if (await p.locator(`[data-kst="memory"] [data-k="${x}"].dn`).count()) await p.locator(`[data-kst="memory"] [data-k="${x}"]`).click(); } await done('memory');
  await step('build'); for (const s of D.s) { for (const w of s[0].split(' ')) await p.locator('#kdQ .kd-w').filter({ hasText: new RegExp('^' + w.replace(/[.?!]/g, '\\$&') + '$') }).first().click(); await p.waitForTimeout(1900); } await done('build');
  await step('spell'); for (let i = 0; i < 6; i++) { const mean = await p.locator('[data-kst="spell"] form p').first().innerText(); await p.fill('#kdI', D.w.find((w) => w[1] === mean.trim())[0]); await p.press('#kdI', 'Enter'); await p.waitForTimeout(1900); } await done('spell');
  await step('quiz'); await p.screenshot({ path: SHOT + '/kids_quiz.png' }); const order = await p.evaluate(() => [...document.querySelectorAll('[data-kst="quiz"] [data-a],[data-kst="quiz"] input,[data-kst="quiz"] .opt,[data-kst="quiz"] button')].map((x) => x.outerHTML.slice(0, 110)).slice(0, 5)); console.log(order.join('\n'));
  await step('read'); ok('second story: six sentences', await p.locator('[data-kst="read"] .kd-rs').count() === 6); await p.click('[data-kst="read"] [data-t]'); ok('second story: translation opens', await p.locator('[data-kst="read"] .kd-rs small').first().isVisible()); for (let i = 0; i < 3; i++) await p.locator('[data-kst="read"] .qz').nth(i).locator('.o[data-k="0"]').click(); await p.click('[data-kst="read"] [data-qcheck]'); await done('read');
  { const U = (await p.evaluate(() => fetch('/learn/lv/paid/kids.json').then((r) => r.json()))).units, miss = await p.evaluate((x) => x.filter((t) => !DSpeak.split(t).every((s) => DSpeak.has(s, 'W'))), U.flatMap((u) => u.more.e.map((e) => e[0]))); ok('second stories are recorded', !miss.length, miss.length + ' ' + miss.slice(0, 3).join(' | ')); }
  await step('story'); await p.screenshot({ path: SHOT + '/kids_story.png', fullPage: true });
  await step('riddle'); await p.screenshot({ path: SHOT + '/kids_riddle.png' }); for (let i = 0; i < 8; i++) { await p.locator('[data-kst="riddle"] [data-k="1"]').click({ timeout: 6000 }).catch(() => {}); await p.waitForTimeout(1600); } await done('riddle');
  { // the videos inside the pages, with a stand-in player that reports its time like YouTube's and obeys pause / play
    await p.route('https://www.youtube-nocookie.com/**', (r) => r.fulfill({ contentType: 'text/html', body: `<script>let t=0,go=0,on=1;addEventListener('message',(e)=>{const m=JSON.parse(e.data);if(m.event==='listening')go=1;if(m.func==='pauseVideo')on=0;if(m.func==='playVideo')on=1;document.title=String(on)});setInterval(()=>{if(on)t+=12;if(go)parent.postMessage(JSON.stringify({event:'infoDelivery',info:{currentTime:t,playerState:on?1:2}}),'*')},200)</script>` }));
    const seenV = []; for (const s of ['words', 'story', 'memory', 'build', 'speak']) { await step(s); seenV.push(await p.locator('#kdBody iframe.ytbox').getAttribute('src')); }
    ok('a different video plays inside every page', new Set(seenV).size === 5 && seenV.every((x) => /youtube-nocookie\.com\/embed\/[\w-]{11}/.test(x)));
    await step('video'); ok('videos page: list and picture order', await p.locator('[data-vn]').count() >= 6); await p.screenshot({ path: SHOT + '/kids_video.png', fullPage: true });
    // the questions are about the words of the unit, not about a scene: they come after the film, one after the other, never in the middle of it
    const secs = await p.evaluate(async (id) => { const U = (await fetch('/learn/lv/paid/kids.json').then((r) => r.json())).units, v = U.flatMap((u) => u.v).find((x) => x[0] === id), [m, s] = String(v[3]).split(':').map(Number); return s === undefined ? m : m * 60 + s; }, (await p.locator('#kdBody iframe.ytbox').getAttribute('src')).match(/embed\/([\w-]+)/)[1]);
    await p.waitForSelector('.kq-ask', { timeout: 60000 }); const reached = await p.frames().find((f) => /nocookie/.test(f.url())).evaluate(() => t); ok('the film is over before the first question', reached >= secs - 1, reached + ' of ' + secs);
    for (let i = 1; i <= 3; i++) { await p.waitForSelector('.kq-ask [data-a]:not([disabled])', { timeout: 15000 }); ok('the film stands still for question ' + i, (await p.frames().find((f) => /nocookie/.test(f.url())).title()) === '0' && await p.locator('.kq-ask [data-a]').count() === 3); await p.waitForTimeout(700); ok('its answers stand above the menu bar ' + i, await p.evaluate(() => { const bar = document.querySelector('#bnav'), top = bar && bar.offsetHeight ? bar.getBoundingClientRect().top : innerHeight; return [...document.querySelectorAll('.kq-ask [data-a]')].every((e) => e.getBoundingClientRect().bottom <= top); })); await p.click('.kq-ask [data-a="1"]'); await p.waitForTimeout(1500); }
    ok('no question is left', await p.locator('.kq-ask').count() === 0);
    await done('video'); const txt = await p.innerText('.kq'); ok('no owner or YouTube notes', !/youtube|يوتيوب|قناة|يملك|Kanal/i.test(txt), txt.slice(0, 200));
    ok('video page: no sideways scroll', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0); }
  await step('mission'); await p.click('#kdOk'); await done('mission');
  await p.waitForTimeout(3500); await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(800);
  const srv = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json())); ok('progress on the server', srv.data && srv.data.kids && srv.data.kids['k1-hallo'] && srv.data.kids['k1-hallo'].st.words === 100, JSON.stringify(srv).slice(0, 200));
  // parents' link
  const t = await p.evaluate(() => fetch('/api/me/parent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).then((r) => r.json())); ok('parents link created', t.ok && /^[0-9a-f]{48}$/.test(t.token));
  const rep = (await call('/api/parent', { token: t.token })).j; ok('report without login', rep.ok && rep.units.some((u) => u.id === 'k1-hallo'), JSON.stringify(rep).slice(0, 300));
  ok('report holds no contact data', !JSON.stringify(rep).includes(K.email) && !/phone|email|address|secret/i.test(JSON.stringify(rep)));
  const pc = await b.newContext({ viewport: { width: 390, height: 800 } }), pp = await pc.newPage(), pe = []; pp.on('pageerror', (e) => e.message === 'gis is not defined' || pe.push(e.message)); await pp.goto(L + '/parent/#' + t.token); await pp.waitForSelector('header h1'); ok('report page shows the name', /Salma/.test(await pp.innerText('header h1'))); await pp.click('[data-l="ar"]'); await pp.screenshot({ path: SHOT + '/parent.png', fullPage: true }); ok('report page has no errors', !pe.length, pe.join());
  ok('wrong token refused', (await call('/api/parent', { token: 'a'.repeat(48) })).r.status === 404);
  await p.evaluate(() => fetch('/api/me/parent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"off":1}' })); ok('link switched off', (await call('/api/parent', { token: t.token })).r.status === 404);
  ok('no page errors', !p.errs.length, p.errs.join(' | '));
  // others
  const A = await mk('2', 'a1', ['A1']); ok('A1 student: kids units closed', (await A.st('/learn/lv/paid/kids.json')) === 403 && (await A.st('/learn/lv/paid/kids-a1.pdf')) === 403); ok('A1 student: taster open', (await A.st('/learn/lv/teaser/kids.json')) === 200); ok('A1 student: C1 book closed', (await A.st('/learn/lv/C1/book-c1-1.pdf')) === 403);
  const Z = await mk('3', 'komplett', ['A1', 'A2', 'B1', 'B2', 'C1'], 'en'); ok('complete package: kids + C1 book open', (await Z.st('/learn/lv/paid/kids.json')) === 200 && (await Z.st('/learn/lv/C1/book-c1-1.pdf')) === 200, [await Z.st('/learn/lv/paid/kids.json'), await Z.st('/learn/lv/C1/book-c1-1.pdf')]);
  await Z.p.goto(L + '/app/#kids'); await Z.p.waitForSelector('.kd-hero', { timeout: 15000 }).catch(() => {}); ok('complete package: kids map in English', /Kids|German/.test(await Z.p.innerText('#view'))); await Z.p.screenshot({ path: SHOT + '/kids_en.png' });
  await b.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
