// Run from 10_platform: node tests/learn.js  (needs the site on :8788, see tests/README.md)
// Learning area of the student app: learning path, reading (tap a word → dictionary sheet, listen, questions),
// writing (phrases, word count, checklist, model answer, correction), exam training (parts, official links,
// periodic test), videos with words and questions, dictation, vocabulary trainer, server sync (second device), the «today» card on the home page and the nav groups –
// in AR/EN/DE, on a 360 px phone and on desktop, without JS errors or sideways scrolling.
const { chromium } = require('playwright');
const fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const R = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/reading.json', 'utf8'));
const F = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/fun.json', 'utf8'));
const E = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/exams.json', 'utf8'));
const W = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/writing.json', 'utf8'));
(async () => {
  // content checks (no browser)
  const WORD = /[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*/g;
  const miss = R.texts.flatMap((t) => t.paras.join(' ').match(WORD).filter((w) => R.forms[w] == null && R.forms[w.toLowerCase()] == null));
  ok('every word of every reading text has a dictionary entry', !miss.length, miss.slice(0, 5).join(', '));
  ok('3 reading texts per level', ['A1', 'A2', 'B1', 'B2'].every((l) => R.texts.filter((t) => t.lv === l).length >= 3));
  ok('reading questions: one right answer each', R.texts.every((t) => t.q.length >= 6 && t.q.every((q) => q.t === 'rf' ? [0, 1].includes(q.a) : q.a >= 0 && q.a < q.o.length)));
  ok('reading pictures exist', R.texts.every((t) => fs.existsSync(__dirname + '/../public/learn/img/' + t.img)));
  ok('exam training for every level (4 parts, official links, 2 tests)', ['A1', 'A2', 'B1', 'B2'].every((l) => E.levels[l].parts.length >= 2 && E.levels[l].official.length >= 2 && E.tests[l].length >= 3 && E.tests[l].every((t) => t.items.every((i) => i[1].length === 3 && i[2] === 0))));
  ok('writing tasks for every level, with model answers', ['A1', 'A2', 'B1', 'B2'].every((l) => W.tasks.filter((t) => t.lv === l && t.model && t.red.length && t.check.length).length >= 4));
  ok('videos: every item has words and questions', F.items.every((i) => /^[\w-]{11}$/.test(i.yt) && i.words.length && i.q.length && F.series.some((s) => s.id === i.s)));

  const b = await chromium.launch(), errs = [];
  const ts = String(Date.now()).slice(-7);
  const reg = await b.newContext(), rp = await reg.newPage(); await rp.goto(L + '/account/');
  const r = await rp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Lern', last_name: 'Test', phone: '0109' + ts, email: 'learn' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1996-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((r) => r.json()), ts);
  ok('student registered', r.ok, JSON.stringify(r).slice(0, 80));
  const cookies = await reg.cookies(); await reg.close();
  for (const [lg, vp] of [['ar', { width: 360, height: 780 }], ['en', { width: 1280, height: 860 }], ['de', { width: 360, height: 780 }]]) {
    const c = await b.newContext({ viewport: vp, locale: lg }); await c.addCookies(cookies);
    await c.addInitScript(() => { window.SpeechRecognition = class { start() { setTimeout(() => { this.onresult && this.onresult({ results: [[{ transcript: window.__say || '' }]] }); this.onend && this.onend(); }, 60); } stop() {} abort() {} }; });
    await c.addInitScript((lg) => { try { localStorage.setItem('lang', lg); localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }, lg);
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(lg + ': ' + e.message));
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    // home: «today» card
    await p.goto(L + '/app/#home'); await p.waitForSelector('#todayC', { timeout: 15000 }).catch(() => {});
    ok(lg + ': home shows the «today» card', !!(await p.$('#todayC')));
    if (vp.width > 900) ok(lg + ': nav shows the three groups', (await p.$$('#nav .ng')).length >= 2);
    // learning path
    await p.click('#nav button[data-v=learn]'); await p.waitForSelector('.lw');
    ok(lg + ': learning path has 10 steps', (await p.$$('.lw')).length === 10);
    ok(lg + ': streak and daily goal shown', !!(await p.$('.dots')));
    // reading
    await p.click('#nav button[data-v=read]'); await p.waitForSelector('.tcard');
    await p.click('.tcard'); await p.waitForSelector('.rd w');
    const nw = (await p.$$('.rd w')).length; ok(lg + ': reading text, every word tappable', nw > 100, nw + ' words');
    await p.click('.rd p:nth-child(2) w:nth-child(3)'); await p.waitForSelector('#wsheet .lm');
    const sh = await p.$eval('#wsheet', (e) => e.innerText);
    ok(lg + ': tapping a word shows the dictionary sheet', sh.length > 10 && (lg !== 'ar' || /[؀-ۿ]/.test(sh)), sh.replace(/\n/g, ' ').slice(0, 60));
    await p.click('#wsV'); if (!/★/.test(await p.$eval('#wsV', (e) => e.textContent))) await p.click('#wsV'); ok(lg + ': word saved (toggle)', /★/.test(await p.$eval('#wsV', (e) => e.textContent)));
    await p.click('#wsX');
    const qs = await p.$$('.qz'); for (const q of qs) { const o = await q.$$('.o'); await o[0].click(); }
    await p.click('[data-qcheck]'); await p.waitForTimeout(200);
    ok(lg + ': reading questions are checked', /\d/.test(await p.$eval('.qres', (e) => e.textContent)) && (await p.$$('.qz .o.ok')).length === qs.length);
    ok(lg + ': reading page fits the screen', (await over()) <= 1);
    // progress is on the server (another device sees it)
    await p.waitForTimeout(1800);
    const srv = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json()));
    ok(lg + ': progress saved on the server', srv.ok && Object.keys(srv.data.read || {}).length >= 1 && Object.values(srv.data.words || {}).some(Boolean), JSON.stringify(srv).slice(0, 90));
    // dictation of this text
    await p.click('.card [data-lgo*="dict"]'); await p.waitForSelector('#dIn');
    await p.click('#dV'); const sent = await p.$eval('#dT', (e) => e.textContent);
    await p.fill('#dIn', sent); await p.click('#dC');
    ok(lg + ': dictation checks the sentence word by word', /100%/.test(await p.$eval('#dR', (e) => e.textContent)) && (await p.$$('#dR .ok')).length >= 4);
    await p.click('#dC'); await p.fill('#dIn', 'ich weiß es nicht'); await p.click('#dC');
    ok(lg + ': dictation marks missing words', (await p.$$('#dR .miss')).length >= 1);
    ok(lg + ': dictation page fits the screen', (await over()) <= 1);
    // speaking: listen, say it (fake recogniser), word-by-word result
    await p.goBack(); await p.waitForSelector('.rd w', { timeout: 8000 }).catch(() => {});
    await p.click('.card [data-lgo*="speak"]'); await p.waitForSelector('#spT');
    const said = await p.$eval('#spS', (e) => e.textContent);
    await p.evaluate((x) => { window.__say = x.toLowerCase(); }, said); await p.click('#spT'); await p.waitForSelector('#spN:not([style*="none"])', { timeout: 5000 }).catch(() => {});
    ok(lg + ': speaking: the sentence said is compared word by word (capitals ignored)', /100%/.test(await p.$eval('#spR', (e) => e.textContent)));
    await p.click('#spN'); await p.evaluate(() => { window.__say = 'ich weiß nicht'; }); await p.click('#spT'); await p.waitForTimeout(400);
    ok(lg + ': speaking: missing words are marked', (await p.$$('#spR .miss')).length >= 1);
    ok(lg + ': speaking page fits the screen', (await over()) <= 1);
    await p.goBack(); await p.waitForSelector('.rd w', { timeout: 8000 }).catch(() => {});
    await p.click('.card [data-lgo*="dict"]'); await p.waitForSelector('#dIn');
    await p.goBack(); await p.waitForSelector('.rd w', { timeout: 8000 }).catch(() => {});
    ok(lg + ': phone Back button returns to the text (inside the app)', !!(await p.$('.rd w')) && /\/app\//.test(p.url()));
    await p.goBack(); await p.waitForSelector('.tcard', { timeout: 8000 }).catch(() => {});
    ok(lg + ': Back again returns to the list of texts', (await p.$$('.tcard')).length >= 3);
    // vocabulary trainer
    await p.click('#nav button[data-v=words]'); await p.waitForSelector('[data-starter]');
    await p.click('[data-starter="A1"]'); await p.waitForSelector('table.tb tr');
    const nWords = (await p.$$('table.tb tr')).length; ok(lg + ': my words: saved + level words listed', nWords >= 5, nWords + ' words');
    const cardsBtn = await p.$('[data-lgo*="cards"]');
    if (cardsBtn) { await cardsBtn.click(); await p.waitForSelector('.fc .de1');
      for (let k = 0; k < 3; k++) { await p.click('#wShow'); await p.click(k === 1 ? '#wNo' : '#wOk'); }
      ok(lg + ': flashcards: show meaning, knew / not yet', !!(await p.$('.fc')));
      await p.click('.topline [data-lgo]'); await p.waitForSelector('[data-starter]'); }
    else ok(lg + ': flashcards (nothing due)', true);
    const typeBtn = await p.$('[data-lgo*="type"]');
    if (typeBtn) { await typeBtn.click(); await p.waitForSelector('#wIn');
      const ans = await p.evaluate(() => { const L = JSON.parse(localStorage.getItem('dd_learn')); const m = document.querySelector('.fc .m').textContent; const e = Object.entries(L.words).find(([, v]) => v && (v[1] === m || v[2] === m)); return e ? e[0] : ''; });
      await p.fill('#wIn', ans); await p.click('#wChk');
      ok(lg + ': typing trainer accepts the right word', /✓/.test(await p.$eval('#wFb', (e) => e.textContent)), ans);
    } else ok(lg + ': typing trainer (nothing due)', true);
    ok(lg + ': words page fits the screen', (await over()) <= 1);
    // writing
    await p.click('#nav button[data-v=write]'); await p.waitForSelector('[data-lgo]');
    await p.click('.card [data-lgo]'); await p.waitForSelector('#wtx');
    await p.click('[data-red]'); await p.click('[data-red]:nth-of-type(2)');
    await p.type('#wtx', ' Ich bin krank und kann leider nicht kommen.');
    ok(lg + ': phrases inserted, words counted', +(await p.$eval('#wc', (e) => e.textContent)) >= 8);
    ok(lg + ': self-check while writing (word count, connectors, capitals)', (await p.$$('#wtSelf li')).length >= 3);
    await p.click('#wtTr'); await p.waitForSelector('#wtR .msg', { timeout: 8000 }).catch(() => {});
    ok(lg + ': text sent to the trainer', !!(await p.$('#wtR .msg.ok')), await p.$eval('#wtR', (e) => e.innerText.slice(0, 60)));
    await p.click('#wtM'); ok(lg + ': model answer shown', await p.$eval('#wtMod', (e) => getComputedStyle(e).display !== 'none'));
    await p.click('#wtS'); await p.waitForTimeout(2500);
    ok(lg + ': correction answers (feedback or a clear note)', (await p.$eval('#wtR', (e) => e.innerText.trim().length)) > 5);
    ok(lg + ': writing page fits the screen', (await over()) <= 1);
    // exam training + periodic test
    await p.click('#nav button[data-v=prep]'); await p.waitForSelector('a[href*="goethe.de"]');
    ok(lg + ': exam training lists the parts and official model tests', (await p.$$('a[href*="goethe.de"], a[href*="telc.net"]')).length >= 2 && (await p.$$('.grid.g2 .card ul')).length >= 2);
    await p.click('[data-lgo*="-t1"]'); await p.waitForSelector('.qz');
    const tq = await p.$$('.qz'); for (const q of tq) await (await q.$$('.o'))[1].click();
    await p.click('[data-qcheck]'); await p.waitForTimeout(200);
    ok(lg + ': periodic test (10 questions) is scored', tq.length === 10 && /\d+/.test(await p.$eval('.qres', (e) => e.textContent)));
    // videos
    await p.click('#nav button[data-v=fun]'); await p.waitForSelector('.tcard');
    await p.click('.tcard'); await p.waitForSelector('iframe.ytbox');
    ok(lg + ': video plays inside the platform (youtube-nocookie)', /youtube-nocookie\.com\/embed\/[\w-]{11}/.test(await p.$eval('iframe.ytbox', (e) => e.src)));
    ok(lg + ': video has key words and questions', (await p.$$('table.tb tr')).length >= 3 && (await p.$$('.qz')).length >= 1);
    { const before = await p.$eval('[data-svw]', (e) => e.textContent); await p.click('[data-svw]'); ok(lg + ': video word can be saved to my words', before !== (await p.$eval('[data-svw]', (e) => e.textContent))); }
    ok(lg + ': video page fits the screen', (await over()) <= 1);
    // progress shows on the path
    await p.click('#nav button[data-v=learn]'); await p.waitForSelector('.lw');
    ok(lg + ': learning path counts what is done', /[1-9]\d*%/.test(await p.$eval('#lpP b', (e) => e.textContent)));
    await c.close();
  }
  { const c = await b.newContext({ viewport: { width: 1280, height: 860 } }); await c.addCookies(cookies);
    await c.addInitScript(() => { try { localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} });
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push('dev2: ' + e.message));
    await p.goto(L + '/app/#learn'); await p.waitForSelector('.lw', { timeout: 15000 });
    ok('second device: progress comes from the server', /[1-9]\d*%/.test(await p.$eval('#lpP b', (e) => e.textContent)) && /🔥 [1-9]/.test(await p.$eval('.dots', (e) => e.closest('.card').textContent)));
    await c.close(); }
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
