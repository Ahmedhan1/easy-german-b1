// Run from 10_platform: node tests/words.js  (see tests/README.md – needs the site on :8788 and the books Worker on :8797)
// My word bank: ☆ save words in a book, 🧠 review with spaced repetition (again / good / easy, keyboard), Arabic meaning,
// export for Anki, synced per licence to a second device, «My words» card in the student app with one click into the review,
// and the word bank never shows up as a book in «continue where you left off».
const __P = require('path');
const { chromium } = require('playwright'); const { execSync } = require('child_process');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), PW = 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK}/"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value`);
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext(), p = await c.newPage();
    await p.goto(L + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', PW); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi');
    const api = (path, body) => p.evaluate(([path, body]) => fetch('/api/admin/' + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json()), [path, body]);
    const ts = String(Date.now()).slice(-7), sc = await b.newContext({ viewport: { width: 390, height: 800 } }), sp = await sc.newPage(); sp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('app: ' + e.message));
    await sp.goto(L + '/account/');
    await sp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Word', last_name: 'Bank', phone: '0109' + ts, email: 'words' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Giza', birth_date: '1995-01-01', birth_place: 'Giza', lang: 'ar' }) }), ts);
    const uid = sql(`SELECT id FROM users WHERE email = 'words${ts}@example.com'`)[0].id;
    const en = await api('students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' });
    const key = en.lic_key, nk = key.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-'); ok('enrolled, key created', !!key);
    await sp.goto(L + '/app/#stats'); await sp.waitForSelector('#wordsC', { timeout: 15000 });
    ok('«My words» card invites to save words while the bank is empty', /☆/.test(await sp.$eval('#wordsC', (e) => e.innerText)) && !(await sp.$('#wordsC a')));
    // into the book with one click (signed link), then the Words tab of chapter 1
    // the book opens in the same tab (audit #70); the app stays reachable in a second tab
    const bp = await sc.newPage(); await sp.goto(L + '/app/#learn'); await sp.waitForSelector('#contC a.btn', { timeout: 15000 }); await bp.goto(await sp.$eval('#contC a.btn', (a) => a.href));
    bp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('book: ' + e.message)); const cons = []; bp.on('console', (m) => cons.push(m.type() + ': ' + m.text()));
    await bp.waitForURL((u) => String(u).startsWith(BK) && !/sso/.test(String(u)), { timeout: 15000 }); await bp.waitForTimeout(800);
    await bp.goto(BK + '/band2/?lang=ar#k1/words'); await bp.waitForSelector('.vcard .dabei-save', { timeout: 15000 });
    const nCards = (await bp.$$('.vcard')).length, nSave = (await bp.$$('.vcard .dabei-save')).length;
    ok('every word card has a save button', nCards > 3 && nCards === nSave, nCards + ' / ' + nSave);
    ok('review button in the header', !!(await bp.$('#dabeiRev')));
    await bp.click('.vcard:nth-of-type(1) .dabei-save').catch(async () => { await (await bp.$$('.vcard .dabei-save'))[0].click(); });
    await bp.waitForTimeout(300);
    ok('saved word is marked', (await bp.$$('.dabei-save[aria-pressed=true]')).length === 1);
    await bp.click('.dabei-wbar [data-a=all]'); await bp.waitForTimeout(300);
    ok('«save all words of this chapter» marks every card', (await bp.$$('.dabei-save[aria-pressed=true]')).length === nCards);
    ok('header shows the number due', new RegExp('\\b' + nCards + '\\b').test(await bp.$eval('#dabeiRev', (e) => e.innerText)), await bp.$eval('#dabeiRev', (e) => e.innerText));
    ok('no horizontal overflow at 390 px (words tab)', await bp.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // review: Arabic meaning, keyboard, again goes back into the queue
    await bp.click('#dabeiRev');
    if (!(await bp.waitForSelector('#dabeiReview .rv-de', { timeout: 10000 }).catch(() => null))) {
      const st = await bp.evaluate(() => ({ dlg: !!document.getElementById('dabeiReview'), body: (document.querySelector('#dabeiReview') || {}).innerText || '', btn: (document.getElementById('dabeiRev') || {}).outerHTML || 'no button', top: (() => { const r = document.getElementById('dabeiRev').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e ? e.tagName + '#' + e.id + '.' + e.className : 'none'; })() }));
      console.log('DEBUG review did not open:', JSON.stringify(st).slice(0, 600), 'errors:', errs.join(' | ').slice(0, 400));
      await bp.evaluate(() => document.getElementById('dabeiRev').click());
      if (!(await bp.waitForSelector('#dabeiReview .rv-de', { timeout: 10000 }).catch(() => null))) {
        // still closed: log the console, reload the page once (the saved words stay) and try again
        console.log('DEBUG console:', cons.slice(-15).join(' | ').slice(0, 1500));
        await bp.reload(); await bp.waitForSelector('#dabeiRev', { timeout: 15000 }); await bp.waitForTimeout(800);
        await bp.click('#dabeiRev'); await bp.waitForSelector('#dabeiReview .rv-de', { timeout: 15000 });
      }
    }
    const w1 = await bp.$eval('.rv-de', (e) => e.innerText);
    ok('meaning hidden before «show»', await bp.$eval('.rv-back', (e) => e.hidden));
    ok('listen on the card, no links to outside sites', !!(await bp.$('.rv-tools [data-a=hear]')) && !(await bp.$('.rv-tools a[href^="http"]')));
    await bp.keyboard.press(' ');
    const m = await bp.$eval('.rv-m', (e) => e.innerText);
    ok('space shows the meaning, in Arabic', /[؀-ۿ]/.test(m), m);
    ok('no overflow inside the review at 390 px', await bp.evaluate(() => { const x = document.querySelector('.rv-box'); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1; }));
    await bp.keyboard.press('1'); await bp.waitForTimeout(150);
    ok('«again» shows the next word', (await bp.$eval('.rv-de', (e) => e.innerText)) !== w1 || nCards === 1);
    for (let i = 0; i < nCards + 2; i++) {
      if (!(await bp.$('.rv-show'))) break;
      await bp.click('.rv-show'); await bp.click('.rv-grade [data-g="1"]'); await bp.waitForTimeout(60);
    }
    ok('all due words reviewed', /أحسنت|خلّصت/.test(await bp.$eval('.rv-body', (e) => e.innerText)), await bp.$eval('.rv-body', (e) => e.innerText));
    // export for Anki
    const [dl] = await Promise.all([bp.waitForEvent('download'), bp.click('.rv-anki')]);
    const txt = require('fs').readFileSync(await dl.path(), 'utf8'), lines = txt.trim().split('\n').filter((x) => !x.startsWith('#'));
    ok('Anki file: one tab-separated line per word, with tags', lines.length === nCards && lines.every((x) => x.split('\t').length === 4) && /#separator:tab/.test(txt) && /dabei-deutsch Band2 Kap1/.test(txt), lines.length + ' lines');
    await bp.keyboard.press('Escape'); await bp.waitForTimeout(1800);
    // saved on the server per licence, with the schedule
    const row = sql(`SELECT data FROM book_progress WHERE lic_key = '${nk}' AND band = 0`)[0], W = row ? JSON.parse(row.data).w : {};
    const live = Object.values(W).filter((o) => !o.x);
    ok('word bank saved with the licence', live.length === nCards, live.length + ' words');
    ok('reviewed words are scheduled in the future', live.every((o) => o.due > Date.now() && o.box >= 1));
    ok('Arabic meaning stored with the word', live.some((o) => /[؀-ۿ]/.test(o.ar || '')));
    // remove one word (in the book), then a second device sees the same bank
    await bp.waitForTimeout(1500); await bp.reload(); await bp.waitForSelector('.vcard .dabei-save[aria-pressed=true]', { timeout: 45000 });   // the bank is saved in the background: give a slow CI runner time
    await (await bp.$$('.vcard .dabei-save'))[0].click(); await bp.waitForTimeout(2200);
    const c2 = await b.newContext(), p2 = await c2.newPage(); p2.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('device2: ' + e.message));
    // account keys are not typed on the books site any more: the second device signs in through the platform link
    await p2.goto(L + '/account/'); await p2.evaluate((ts) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: 'words' + ts + '@example.com', password: 'secret123' }) }), ts);
    await sp.goto(L + '/app/#learn'); await sp.waitForSelector('#contC a.btn', { timeout: 15000 }); await p2.goto(await sp.$eval('#contC a.btn', (a) => a.href)); await p2.waitForURL((u) => String(u).startsWith(BK) && !/sso/.test(String(u)), { timeout: 15000 }).catch(() => {}); await p2.waitForTimeout(800);   // the book sets its own #k1 after the signed landing
    await p2.goto(BK + '/band2/?lang=en#k1/words'); await p2.waitForSelector('.vcard .dabei-save'); await p2.waitForTimeout(1500);
    ok('second device: same saved words (minus the removed one)', (await p2.$$('.dabei-save[aria-pressed=true]')).length === nCards - 1, String((await p2.$$('.dabei-save[aria-pressed=true]')).length));
    ok('second device: nothing due right now', !/\d/.test(await p2.$eval('#dabeiRev', (e) => e.querySelector('b') ? e.querySelector('b').innerText : '')));
    await p2.click('#dabeiRev'); await p2.waitForSelector('.rv-empty');
    ok('second device: review says all done (English)', /All done/.test(await p2.$eval('.rv-empty', (e) => e.innerText)));
    await p2.keyboard.press('Escape');
    // a word that is due again shows up in the student app, one click opens the review in the book
    const W2 = JSON.parse(sql(`SELECT data FROM book_progress WHERE lic_key = '${nk}' AND band = 0`)[0].data); const ids = Object.keys(W2.w).filter((i) => !W2.w[i].x);
    W2.w[ids[0]].due = Date.now() - 1000; W2.w[ids[0]].u = Date.now(); W2.w[ids[1]].due = Date.now() - 1000; W2.w[ids[1]].u = Date.now();
    sql(`UPDATE book_progress SET data = '${JSON.stringify(W2).replace(/'/g, "''")}', updated = ${Date.now()} WHERE lic_key = '${nk}' AND band = 0`);
    await sp.goto(L + '/app/#stats'); await sp.reload(); await sp.waitForSelector('#wordsC a');
    const wt = await sp.$eval('#wordsC', (e) => e.innerText), wh = await sp.$eval('#wordsC a', (a) => a.getAttribute('href'));
    ok('«My words» card: totals and 2 due', new RegExp('\\b' + (nCards - 1) + '\\b').test(wt) && /\b2\b/.test(wt), wt.replace(/\n/g, ' '));
    ok('card links into the review of the book', wh === '/api/me/books?to=%2Fband2%2F%3Freview%3D1', wh);
    const cont = await sp.evaluate(() => fetch('/api/me/continue').then((r) => r.json()));
    ok('word bank never listed as a book in «continue»', (cont.items || []).every((i) => i.band > 0));
    const rp = await sc.newPage(); await rp.goto(await sp.$eval('#wordsC a', (a) => a.href));
    rp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('review: ' + e.message));
    await rp.waitForSelector('#dabeiReview .rv-de', { timeout: 20000 }).catch(() => {});
    ok('one click opens the review with the due words', !!(await rp.$('#dabeiReview .rv-de')) && /\b2 /.test(await rp.$eval('.rv-stat', (e) => e.innerText).catch(() => '')), await rp.$eval('.rv-stat', (e) => e.innerText).catch(() => 'no review'));
    // three languages of the student card, no AI wording
    for (const lg of ['en', 'de']) {
      await sp.click(`#nav button[data-l=${lg}]`); await sp.waitForTimeout(600); await sp.goto(L + '/app/#stats'); await sp.reload(); await sp.waitForSelector('#wordsC a');
      const tt = await sp.$eval('#wordsC', (e) => e.innerText);
      ok(`[${lg}] «My words» card translated`, lg === 'en' ? /My words/.test(tt) : /Meine Wörter/.test(tt), tt.split('\n')[0]);
    }
    ok('no AI wording', !/\b(AI|KI)\b|ذكاء اصطناعي/.test((await sp.$eval('#wordsC', (e) => e.innerText)) + (await bp.$eval('body', (e) => e.innerText))));
    // API guards
    const anon = await (await b.newContext()).newPage(); await anon.goto(BK + '/');
    ok('word bank API needs a licence session', (await anon.evaluate(() => fetch('/api/words').then((r) => r.status))) === 401);
    ok('word bank API refuses malformed data', (await bp.evaluate(() => fetch('/api/words', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ data: { w: [] } }) }).then((r) => r.status))) === 400);
    ok('no JS errors', errs.length === 0, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
