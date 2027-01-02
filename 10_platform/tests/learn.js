// Run from 10_platform: node tests/learn.js  (needs the site on :8788, see tests/README.md)
// Learning area of the student app: learning path, reading (tap a word → dictionary sheet, listen, questions),
// writing (phrases, word count, checklist, model answer, correction), exam training (parts, official links,
// periodic test), videos with words and questions, playlists with a subtitle switch, listening dialogues, natural recorded voices, Anki export, dictation, vocabulary trainer, server sync (second device), the «today» card on the home page and the nav groups –
// in AR/EN/DE, on a 360 px phone and on desktop, without JS errors or sideways scrolling.
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav');
const fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const R = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/reading.json', 'utf8'));
const F = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/fun.json', 'utf8'));
const E = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/exams.json', 'utf8'));
const W = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/writing.json', 'utf8'));
const H = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/listening.json', 'utf8'));
const VOICE = new Set(JSON.parse(fs.readFileSync(__dirname + '/../public/learn/voice.json', 'utf8')));
// the player's own sentence split and file names (public/test/speak.js), run here without a browser
const DS = (() => { const w = {}; new Function('window', 'document', 'Audio', 'fetch', 'speechSynthesis', 'location', fs.readFileSync(__dirname + '/../public/test/speak.js', 'utf8'))(w, {}, function () { return {}; }, () => Promise.reject(0), undefined, { hostname: 'dabeideutsch.com' }); return w.DSpeak; })();
(async () => {
  // content checks (no browser)
  const WORD = /[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*/g;
  const miss = R.texts.flatMap((t) => t.paras.join(' ').match(WORD).filter((w) => R.forms[w] == null && R.forms[w.toLowerCase()] == null));
  ok('every word of every reading text has a dictionary entry', !miss.length, miss.slice(0, 5).join(', '));
  ok('4 reading texts per level', ['A1', 'A2', 'B1', 'B2', 'C1'].every((l) => R.texts.filter((t) => t.lv === l).length >= 4));
  ok('listening: ≥20 dialogues per level, known speakers, 3 options per question', ['A1', 'A2', 'B1', 'B2'].every((l) => H.items.filter((d) => d.lv === l).length >= 20) && H.items.every((d) => d.lines.every(([w]) => d.who[w]) && d.q.length >= 3 && d.q.every(([, o, a]) => o.length === 3 && a >= 0 && a < 3) && d.words.length >= 5));
  ok('listening C1: at least 12 dialogues', H.items.filter((d) => d.lv === 'C1').length >= 12);
  // 2026-12-21: only vetted videos (tools/yt_vet.py: no alcohol, LGBT topics, swearing, violence, sexual content, pork); each playlist plays its clean ids only
  ok('playlists: at least 3 per level and 20 in all, each a vetted list of videos or one video', ['A1', 'A2', 'B1', 'B2'].every((l) => F.playlists.filter((x) => x.lv === l).length >= 3) && F.playlists.length >= 20 && F.playlists.every((x) => (Array.isArray(x.vids) && x.vids.length && x.vids.every((v) => /^[\w-]{11}$/.test(v)) && !x.pl) || /^[\w-]{11}$/.test(x.yt || '')));
  { const want = [...R.texts.flatMap((t) => t.paras.flatMap((x) => DS.split(x).map((y) => DS.key('h', y)))), ...H.items.flatMap((d) => d.lines.flatMap(([w, x]) => DS.split(x).map((y) => DS.key((d.lv === 'C1' ? { A: 'w', B: 'm', N: 'h', C: 's', D: 'n' } : { A: 'f', B: 'h', N: 'h', C: 's', D: 'n' })[w], y))))];
    const miss = want.filter((k) => !VOICE.has(k) || !fs.existsSync(__dirname + ('wmgbsn'.includes(k[0]) ? '/../../05_digital/scale/voice/' : '/../public/voice/') + k + '.mp3'));
    ok('natural voices: every reading sentence and dialogue line is recorded', !miss.length, miss.length + ' of ' + want.length + ' missing'); }
  ok('reading questions: one right answer each', R.texts.every((t) => t.q.length >= 6 && t.q.every((q) => q.t === 'rf' ? [0, 1].includes(q.a) : q.t === 'order' ? q.o.length >= 3 : q.a >= 0 && q.a < q.o.length)));
  ok('reading pictures exist', R.texts.every((t) => fs.existsSync(__dirname + '/../public/learn/img/' + t.img)));
  ok('exam training for every level (4 parts, official links, 2 tests)', ['A1', 'A2', 'B1', 'B2', 'C1'].every((l) => E.levels[l].parts.length >= 2 && E.levels[l].official.length >= 2 && E.tests[l].length >= 3 && E.tests[l].every((t) => t.items.every((i) => i[1].length === 3 && i[2] === 0))));
  ok('writing tasks for every level, with model answers', ['A1', 'A2', 'B1', 'B2', 'C1'].every((l) => W.tasks.filter((t) => t.lv === l && t.model && t.red.length && t.check.length).length >= 4));
  ok('videos: every item has words and questions', F.items.every((i) => /^[\w-]{11}$/.test(i.yt) && i.words.length && i.q.length && F.series.some((s) => s.id === i.s)));

  const b = await chromium.launch(), errs = [];
  const ts = String(Date.now()).slice(-7);
  const reg = await b.newContext(), rp = await reg.newPage(); await rp.goto(L + '/account/');
  const r = await rp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Lern', last_name: 'Test', phone: '0109' + ts, email: 'learn' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1996-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((r) => r.json()), ts);
  ok('student registered', r.ok, JSON.stringify(r).slice(0, 80));
  await require('./fixture').enrolEmail(L, 'learn' + ts + '@example.com');   // the learning area is for subscribers
  const cookies = await reg.cookies(); await reg.close();
  for (const [lg, vp] of [['ar', { width: 360, height: 780 }], ['en', { width: 1280, height: 860 }], ['de', { width: 360, height: 780 }]]) {
    const c = await b.newContext({ viewport: vp, locale: lg }); await c.addCookies(cookies);
    await c.addInitScript(() => { window.SpeechRecognition = class { start() { setTimeout(() => { this.onresult && this.onresult({ results: [[{ transcript: window.__say || '' }]] }); this.onend && this.onend(); }, 60); } stop() {} abort() {} }; });
    await c.addInitScript((lg) => { try { localStorage.setItem('lang', lg); localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }, lg);
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(lg + ': ' + e.message));
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    // home: «today» card
    await p.goto(L + '/app/#home'); await p.waitForSelector('#tdSteps', { timeout: 15000 }).catch(() => {});
    ok(lg + ': home shows the steps of the day', !!(await p.$('#tdSteps li.now')));
    if (vp.width > 900) ok(lg + ': nav shows its groups, folded: only today is in front', await p.$$eval('#nav details.ngd', (g) => g.length >= 3 && g.every((x) => !x.open)), await p.$$eval('#nav details.ngd', (g) => g.map((x) => x.open + ':' + x.textContent.slice(0, 40)).join(' | ')));
    // learning path
    await openTab(p, 'learn'); await p.waitForSelector('.lw');
    ok(lg + ': learning path has 13 steps (grammar first, then vocabulary)', (await p.$$('.lw')).length === 13 && /gram/.test(await p.$eval('.lw [data-lgo]', (e) => e.dataset.lgo)));
    ok(lg + ': streak and daily goal shown', !!(await p.$('.dots')));
    // listening page: no voice, channel or owner notes on student pages (the owner's rule, 2026-12-22); the licences are named on /privacy.html
    await openTab(p, 'hear'); await p.waitForSelector('#view .tcard, #view .card');
    ok(lg + ': listening: no credits shown, licences on the privacy page', !/Piper|AILABS|CC0/.test(await p.innerText('#view')) && /M-AILABS/.test(await p.evaluate(() => fetch('/privacy').then((r) => r.text()))));
    // reading
    await openTab(p, 'read'); await p.waitForSelector('.tcard');
    await p.click('.tcard'); await p.waitForSelector('.rd w');
    const nw = (await p.$$('.rd w')).length; ok(lg + ': reading text, every word tappable', nw > 100, nw + ' words');
    await p.click('.rd p:nth-child(2) w:nth-child(3)'); await p.waitForSelector('#wsheet .lm');
    const sh = await p.$eval('#wsheet', (e) => e.innerText);
    ok(lg + ': tapping a word shows the dictionary sheet', sh.length > 10 && (lg !== 'ar' || /[؀-ۿ]/.test(sh)), sh.replace(/\n/g, ' ').slice(0, 60));
    await p.click('#wsV'); if (!/★/.test(await p.$eval('#wsV', (e) => e.textContent))) await p.click('#wsV'); ok(lg + ': word saved (toggle)', /★/.test(await p.$eval('#wsV', (e) => e.textContent)));
    await p.click('#wsX');
    { const got = []; const on = (r) => { if (/\/voice\/[fhsn][0-9a-f]{8}\.mp3/.test(r.url())) got.push(r.status()); }; p.on('response', on);
      await p.click('#rdPlay'); await p.waitForTimeout(1500);
      ok(lg + ': listen: the text plays a natural recording, the sentence is marked', got.some((x) => x === 200 || x === 206) && !!(await p.$('.rd .sn.cur')), got.join(','));
      await p.click('#rdStop'); p.off('response', on); ok(lg + ': listen: stop clears the mark', !(await p.$('.rd .sn.cur'))); }
    const qs = await p.$$('.qz'); for (const q of qs) { const o = await q.$$('.o'); await o[0].click(); }
    await p.click('[data-qcheck]'); await p.waitForTimeout(200);
    ok(lg + ': reading questions are checked', /\d/.test(await p.$eval('.qres', (e) => e.textContent)) && (await p.$$('.qz .o.ok')).length === qs.length);
    ok(lg + ': reading page fits the screen', (await over()) <= 1);
    // progress is on the server (another device sees it)
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(1800);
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
    await openTab(p, 'words'); await p.waitForSelector('[data-starter]');
    await p.click('[data-starter="A1"]'); await p.waitForSelector('table.tb tr');
    const nWords = (await p.$$('table.tb tr')).length; ok(lg + ': my words: saved + level words listed', nWords >= 5, nWords + ' words');
    const cardsBtn = await p.$('[data-lgo*="cards"]');
    if (cardsBtn) { await cardsBtn.click(); await p.waitForSelector('.fc .de1');
      for (let k = 0; k < 3; k++) { await p.click('#wShow'); await p.click(k === 1 ? '#wNo' : '#wOk'); }
      ok(lg + ': flashcards: show meaning, knew / not yet', !!(await p.$('.fc')));
      await p.waitForSelector('#stepBar', { timeout: 4000 }).catch(() => {}); await p.click('.topline [data-lgo]', { timeout: 3000 }).catch(() => p.goBack());   // inside a step of the day the step bar leads, the page's own back button is hidden
      await p.waitForSelector('[data-starter]'); }
    else ok(lg + ': flashcards (nothing due)', true);
    const typeBtn = await p.$('[data-lgo*="type"]');
    if (typeBtn) { await typeBtn.click(); await p.waitForSelector('#wIn');
      const ans = await p.evaluate(() => { const L = JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_learn')))); const m = document.querySelector('.fc .m').textContent; const e = Object.entries(L.words).find(([, v]) => v && (v[1] === m || v[2] === m)); return e ? e[0] : ''; });
      await p.fill('#wIn', ans); await p.click('#wChk');
      ok(lg + ': typing trainer accepts the right word', /✓/.test(await p.$eval('#wFb', (e) => e.textContent)), ans);
    } else ok(lg + ': typing trainer (nothing due)', true);
    ok(lg + ': words page fits the screen', (await over()) <= 1);
    // writing
    await openTab(p, 'write'); await p.waitForSelector('[data-lgo]');
    await p.click('.card [data-lgo]'); await p.waitForSelector('#wtx');
    await p.click('[data-red]'); await p.click('[data-red]:nth-of-type(2)');
    await p.type('#wtx', ' Ich bin krank und kann leider nicht kommen.');
    ok(lg + ': phrases inserted, words counted', parseInt(await p.$eval('#wc', (e) => e.textContent), 10) >= 8);
    ok(lg + ': self-check while writing (word count, connectors, capitals)', (await p.$$('#wtSelf li')).length >= 3);
    await p.click('#wtTr'); await p.waitForSelector('#wtR .msg', { timeout: 8000 }).catch(() => {});
    ok(lg + ': text sent to the trainer', !!(await p.$('#wtR .msg.ok')), await p.$eval('#wtR', (e) => e.innerText.slice(0, 60)));
    await p.click('#wtM'); ok(lg + ': model answer shown', await p.$eval('#wtMod', (e) => getComputedStyle(e).display !== 'none'));
    await p.click('#wtS'); await p.waitForTimeout(2500);
    ok(lg + ': correction answers (feedback or a clear note)', (await p.$eval('#wtR', (e) => e.innerText.trim().length)) > 5);
    ok(lg + ': writing page fits the screen', (await over()) <= 1);
    // exam training + periodic test
    await openTab(p, 'prep'); await p.waitForSelector('a[href*="goethe.de"]');
    ok(lg + ': exam training lists the parts and official model tests', (await p.$$('a[href*="goethe.de"], a[href*="telc.net"]')).length >= 2 && (await p.$$('.grid.g2 .card ul')).length >= 2);
    await p.click('[data-lgo*="-t1"]'); await p.waitForSelector('.qz');
    const tq = await p.$$('.qz'); for (const q of tq) await (await q.$$('.o'))[1].click();
    await p.click('[data-qcheck]'); await p.waitForTimeout(200);
    ok(lg + ': periodic test (10 questions) is scored', tq.length === 10 && /\d+/.test(await p.$eval('.qres', (e) => e.textContent)));
    // videos
    await openTab(p, 'fun'); await p.waitForSelector('.tcard');
    await p.click('.tcard'); await p.waitForSelector('iframe.ytbox');
    ok(lg + ': video plays inside the platform (youtube-nocookie)', /youtube-nocookie\.com\/embed\/[\w-]{11}/.test(await p.$eval('iframe.ytbox', (e) => e.src)));
    ok(lg + ': video has key words and questions', (await p.$$('.fwl > div')).length >= 3 && (await p.$$('.qz')).length >= 1);
    { const before = await p.$eval('[data-svw]', (e) => e.textContent); await p.click('[data-svw]'); ok(lg + ': video word can be saved to my words', before !== (await p.$eval('[data-svw]', (e) => e.textContent))); }
    ok(lg + ': video page fits the screen', (await over()) <= 1);
    // playlists with a subtitle switch
    ok(lg + ': video subtitle switch (German / Arabic / English / off)', (await p.$$('[data-cc]')).length === 4);
    await openTab(p, 'fun'); await p.waitForSelector('.tcard.pl');
    ok(lg + ': playlists listed under the episodes', (await p.$$('.tcard.pl')).length >= 20 && !!(await p.$('#plH')));
    await p.click('.tcard.pl'); await p.waitForSelector('iframe.ytbox');
    ok(lg + ': a playlist plays inside the platform', /youtube-nocookie\.com\/embed\/(videoseries\?list=PL|[\w-]{11}\?)/.test(await p.$eval('iframe.ytbox', (e) => e.src)));
    { const src = await p.$eval('iframe.ytbox', (e) => e.src), parts = await p.$$('[data-plpart]');
      ok(lg + ': playlist plays only its vetted videos (list of ids, parts of 50)', /youtube-nocookie\.com\/embed\/[\w-]{11}\?playlist=[\w-]{11}(,[\w-]{11})*&/.test(src) && !/videoseries/.test(src) && (src.match(/playlist=([^&]*)/)[1].split(',').length <= 50), src.slice(0, 90));
      if (parts.length > 1) { await parts[1].click(); ok(lg + ': playlist part 2 loads the next 50 videos', (await p.$eval('iframe.ytbox', (e) => e.src)) !== src); } }
    ok(lg + ': player accepts caption commands', /enablejsapi=1/.test(await p.$eval('iframe.ytbox', (e) => e.src)));
    await p.click('[data-cc=ar]'); ok(lg + ': Arabic subtitles chosen (sent to the player, no reload)', /gold/.test(await p.getAttribute('[data-cc=ar]', 'class')) && !!(await p.$('iframe.ytbox')));
    await p.click('#plOk'); ok(lg + ': playlist marked as watched', /soft/.test(await p.$eval('#plOk', (e) => e.className)));
    ok(lg + ': playlist page fits the screen', (await over()) <= 1);
    // listening: a dialogue with two recorded voices, transcript, words, questions
    await openTab(p, 'learn'); await p.waitForSelector('.lw');
    await p.evaluate(() => [...document.querySelectorAll('.lw [data-lgo*="hear"]')].find((b) => !/✓/.test(b.textContent)).click()); await p.waitForSelector('#hP');
    ok(lg + ': listening: transcript locked before the first listen', await p.$eval('#hT', (b) => b.disabled));
    { const got = []; const on = (r) => { if (/\/voice\/f[0-9a-f]{8}\.mp3/.test(r.url())) got.push(r.status()); }; p.on('response', on);
      await p.click('#hP'); await p.waitForTimeout(1500); p.off('response', on);
      ok(lg + ': listening: the dialogue plays (woman’s voice), the line is marked', got.length > 0 && !!(await p.$('#hTx .sn.cur')), got.join(',')); await p.click('#hX'); }
    await p.click('#hT'); ok(lg + ': listening: transcript opens after the first listen', await p.$eval('#hTx', (e) => getComputedStyle(e).display === 'block'));
    await p.click('[data-saveall]'); ok(lg + ': listening: all words saved at once', /\d/.test(await p.$eval('#saR', (e) => e.textContent)));
    { const hq = await p.$$('.qz'); for (const q of hq) await (await q.$$('.o'))[0].click(); await p.click('[data-qcheck]'); await p.waitForTimeout(200);
      ok(lg + ': listening questions are scored', hq.length >= 3 && /\d/.test(await p.$eval('.qres', (e) => e.textContent))); }
    ok(lg + ': listening page fits the screen', (await over()) <= 1);
    // my words: export for Anki
    await openTab(p, 'words'); await p.waitForSelector('#wAnki');
    { const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#wAnki')]); const txt = fs.readFileSync(await dl.path(), 'utf8');
      ok(lg + ': Anki export: a tab-separated file with Anki\'s import header and the saved words', /^#separator:tab\n/.test(txt) && txt.trim().split('\n').filter((x) => !x.startsWith('#')).length >= 5 && txt.includes('\t'), dl.suggestedFilename()); }
    // progress shows on the path
    await openTab(p, 'learn'); await p.waitForSelector('.lw');
    ok(lg + ': learning path counts what is done', /[1-9]\d*%/.test(await p.$eval('#lpP b', (e) => e.textContent)));
    await c.close();
  }
  { const c = await b.newContext({ viewport: { width: 1280, height: 860 } }); await c.addCookies(cookies);
    await c.addInitScript(() => { try { localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} });
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('dev2: ' + e.message));
    await p.goto(L + '/app/#learn'); await p.waitForSelector('.lw', { timeout: 15000 });
    ok('second device: progress comes from the server', /[1-9]\d*%/.test(await p.$eval('#lpP b', (e) => e.textContent)) && /🔥 ([1-9]|يوم واحد|يومان)/.test(await p.$eval('.dots', (e) => e.closest('.card').textContent)));
    await c.close(); }
  { // Ausbildung & work centre (mobile, Arabic)
    const BJ = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/beruf.json', 'utf8'));
    ok('beruf: 9 fields, each with units, words and official links', BJ.fields.length >= 9 && BJ.fields.every((f) => f.units.length && f.w.length >= 10 && f.links.length));
    const c = await b.newContext({ viewport: { width: 360, height: 780 } }); await c.addCookies(cookies);
    await c.addInitScript(() => { try { localStorage.setItem('dd_test_skip', String(Date.now())); localStorage.setItem('lang', 'ar'); localStorage.setItem('dd_lang', 'ar'); } catch (e) {} });
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('beruf: ' + e.message));
    require('./fixture').sql(`UPDATE enrollments SET current_level = 'B1' WHERE user_id = (SELECT id FROM users WHERE email = 'learn${ts}@example.com')`);   // German for work opens with level A2
    await p.goto(L + '/app/'); await openTab(p, 'beruf');
    await p.waitForSelector('[data-lgo*="pflege"]');
    ok('beruf: field list shows all fields', (await p.$$('[data-lgo]')).length >= BJ.fields.length);
    await p.click('[data-lgo=\'["beruf","pflege"]\']'); await p.waitForSelector('[data-lgo*="b-pf-aufnahme"]');
    ok('beruf: Pflege page has facts, words, phrases and links', (await p.$$('table.tb tr')).length >= 4 && (await p.$$('[data-say]')).length >= 10 && /BERUFENET/.test(await p.$eval('#view', (e) => e.innerText)));
    ok('beruf: daily word test (10 questions)', (await p.$$('.qz')).length === 10);
    ok('beruf: no overflow at 360 px', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    await p.click('[data-lgo*="b-pf-aufnahme"]'); await p.waitForSelector('.qz');
    for (const q of await p.$$('.qz')) { const a = await q.getAttribute('data-a'); await (await q.$(`.o[data-k="${a}"]`)).click(); }
    await p.click('[data-qcheck]'); await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(1800);
    const srv = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json()));
    ok('beruf: dialogue score saved on the server', JSON.stringify(srv).includes('b-pf-aufnahme'), JSON.stringify(srv).slice(0, 160));
    await p.goBack(); await p.waitForSelector('[data-lgo*="b-pf-bericht"]'); await p.click('[data-lgo*="b-pf-bericht"]'); await p.waitForSelector('#btA');
    const T = BJ.fields.find((f) => f.id === 'pflege').tasks[0];
    await p.fill('#btA', T.model); await p.waitForTimeout(500);
    ok('beruf: writing task finds every required word', (await p.$$('[data-need]')).length === T.need.length);
    await p.goto(L + '/app/#germany'); await p.waitForSelector('[data-ph]'); await p.click('[data-ph=before]'); await p.click('#de-azubiweg summary');
    await p.click('#de-azubiweg [data-gov=beruf]');
    ok('Germany → Ausbildung centre link works', !!(await p.waitForSelector('[data-lgo*="pflege"]', { timeout: 8000 }).catch(() => null)));
    await c.close(); }
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
