// Run from 10_platform: node tests/learn2.js  (needs the site on :8788, see tests/README.md)
// The content overhaul: grammar topics, speaking curriculum, writing vocabulary, listening library, reading order questions,
// recommendations — content checks without a browser, then every level in AR (360 px phone), EN (desktop) and DE.
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav');
const fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const J = (f) => JSON.parse(fs.readFileSync(__dirname + '/../public/learn/' + f + '.json', 'utf8'));
const R = J('reading'), H = J('listening'), W = J('writing'), S = J('speaking'), G = J('grammar'), VOICE = new Set(J('voice'));
const LV = ['A1', 'A2', 'B1', 'B2'];
(async () => {
  // content: amounts per level, nothing empty, every line recorded
  for (const lv of LV) {
    ok(lv + ': ≥15 reading texts', R.texts.filter((t) => t.lv === lv).length >= 15);
    ok(lv + ': ≥20 listening activities', H.items.filter((t) => t.lv === lv).length >= 20);
    ok(lv + ': 10 writing tasks', W.tasks.filter((t) => t.lv === lv).length >= 10);
    ok(lv + ': 8 speaking units', S.units.filter((t) => t.lv === lv).length >= 8);
    ok(lv + ': ≥6 grammar topics', G.topics.filter((t) => t.lv === lv).length >= 6);
  }
  ok('reading: every new text has key words, expressions and a grammar note', R.texts.filter((t) => (t.voc || []).length).every((t) => t.voc.length >= 6 && t.ex.length >= 2 && t.gram));
  ok('reading: there are order questions', R.texts.some((t) => t.q.some((q) => q.t === 'order')));
  ok('listening: new items have a kind, a task before listening and ≥4 questions', H.items.filter((d) => d.kind).length >= 68 && H.items.filter((d) => d.kind).every((d) => d.pre && d.q.length >= 4 && d.words.length >= 5));
  ok('listening: four different voices are used', new Set(H.items.flatMap((d) => d.lines.map((l) => l[0]))).size >= 5);
  ok('writing: every task has points, phrases, checklist and a model answer', W.tasks.every((t) => t.points.length >= 3 && t.red.length >= 3 && t.check.length >= 3 && t.model.length > 60));
  ok('writing: tasks are marked as practice, not official exams', W.tasks.every((t) => /^Übung im Format/.test(t.exam)));
  ok('grammar: every topic has rule, forms, mistakes, 6 exercises and 2 videos', G.topics.every((g) => g.r.ar && g.r.en && g.f.length >= 3 && g.x.length >= 3 && g.q.length >= 6 && g.v.length === 2));
  ok('grammar: every exercise has 3 different options and an explanation, or is a sentence to build from its meaning, or a form to write', G.topics.every((g) => g.q.every((q) => (q.t === 'gap' ? q.q.split('___').length === 2 && q.o.length && q.x.ar && q.x.en : q.t === 'order' ? q.w && q.m.ar && q.m.en && q.o.length >= 3 : new Set(q.o).size === 3 && q.x.ar && q.x.en))));
  ok('grammar: every topic explains itself: short answer, table, steps, a translation for every example', G.topics.every((g) => g.a.ar && g.a.en && g.t.r.length >= 2 && g.s.length >= 3 && g.e.length === g.f.length && g.e.every((r, i) => r.every((c, j) => (g.f[i][j] === '–') === (c[0] === '–') && c[1]))));
  { const DS = (() => { const w = {}; new Function('window', 'document', 'Audio', 'fetch', 'speechSynthesis', 'location', fs.readFileSync(__dirname + '/../public/test/speak.js', 'utf8'))(w, {}, function () { return {}; }, () => Promise.resolve({ json: () => [] }), undefined, { hostname: 'dabeideutsch.com' }); return w.DSpeak; })();
    const V1 = { A: 'f', B: 'h', N: 'h', C: 's', D: 'n' }, VC = { ...V1, A: 'w', B: 'm' }, miss = [];
    for (const u of S.units) for (const [w, t] of u.lines) for (const x of DS.split(t)) if (!VOICE.has(DS.key((u.lv === 'C1' ? VC : V1)[w], x))) miss.push(x);
    for (const d of H.items) for (const [w, t] of d.lines) for (const x of DS.split(t)) if (!VOICE.has(DS.key((d.lv === 'C1' ? VC : V1)[w], x))) miss.push(x);
    ok('audio: every listening and speaking line is recorded', !miss.length, miss.length + ' missing: ' + miss.slice(0, 2).join(' | ')); }

  const b = await chromium.launch(); const errs = [];
  const ts = String(Date.now()).slice(-7);
  const reg = await b.newContext(), rp = await reg.newPage(); await rp.goto(L + '/account/');
  const r = await rp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Lern', last_name: 'Zwei', phone: '0108' + ts, email: 'learn2' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1996-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((x) => x.json()), ts);
  ok('student registered', r.ok, JSON.stringify(r).slice(0, 80));
  await require('./fixture').enrolEmail(L, 'learn2' + ts + '@example.com');   // the learning area is for subscribers
  const cookies = await reg.cookies(); await reg.close();
  for (const [lg, vp] of [['ar', { width: 360, height: 780 }], ['en', { width: 1280, height: 860 }], ['de', { width: 360, height: 780 }]]) {
    const c = await b.newContext({ viewport: vp, locale: lg }); await c.addCookies(cookies);
    await c.addInitScript(() => { window.SpeechRecognition = class { start() { setTimeout(() => { this.onresult && this.onresult({ results: [[{ transcript: 'Ich heiße Leila und ich komme aus dem Libanon. Ich wohne in Köln und spreche Arabisch.' }]] }); this.onend && this.onend(); }, 60); } stop() {} abort() {} }; });
    await c.addInitScript((lg) => { try { localStorage.setItem('lang', lg); localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }, lg);
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(lg + ': ' + e.message));
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const voices = []; p.on('response', (x) => { if (/\/voice\/[fmgh][0-9a-f]{8}\.mp3/.test(x.url())) voices.push(x.url().match(/voice\/(\w)/)[1] + x.status()); });
    await p.goto(L + '/app/#learn'); await p.waitForSelector('.lw', { timeout: 15000 }).catch(() => {});
    // grammar: list per level, topic page, exercises
    for (const lv of LV) {
      await p.evaluate((lv) => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['gram', lv]); document.body.appendChild(b); b.click(); }, lv);
      await p.waitForSelector('[data-lgo*="gram"][data-lgo*="-"]'); const n = (await p.$$('.card [data-lgo*="\\"gram\\""]')).length;
      ok(`${lg} ${lv}: grammar list shows every topic`, n === G.topics.filter((g) => g.lv === lv).length, String(n));
    }
    const g = G.topics.find((x) => x.lv === 'A2');
    await p.evaluate((id) => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['gram', 'A2', id]); document.body.appendChild(b); b.click(); }, g.id);
    await p.waitForSelector('.gst');
    ok(lg + ': grammar topic shows the table, the steps, every example with its translation, the videos', (await p.$$('.gtt tr')).length === g.t.r.length + 1 && (await p.$$('.gst li')).length === g.s.length && (await p.$$('.gx .gtr')).length === g.f.flat().filter((x) => x !== '–').length && (await p.$$('.gvp')).length === 2);
    await p.click('.gvp'); ok(lg + ': grammar video plays inside the platform', /youtube-nocookie\.com\/embed\/[\w-]{11}\?autoplay=1/.test(await p.$eval('iframe.ytbox', (e) => e.src)));
    await p.$$eval('#qz-g-' + g.id + ' .qz', (qs, forms) => qs.forEach((q, n) => { if (q.dataset.gap) ((i, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); })(q.querySelector('.gapin'), forms[n]); else if (q.dataset.order) [...q.querySelectorAll('.o')].sort((a, b) => a.dataset.k - b.dataset.k).forEach((b) => b.click()); else q.querySelector('.o[data-k="0"]').click(); }), g.q.map((q) => q.o[0]));
    await p.click('[data-qcheck="g-' + g.id + '"]');
    ok(lg + ': grammar exercises all right, sentences to build too', new RegExp('^✓ .*' + g.q.length).test(await p.$eval('#qz-g-' + g.id + ' .qres', (e) => e.textContent)) && (await p.$$('#qz-g-' + g.id + ' .x')).length > 0);
    ok(lg + ': grammar page fits the screen', (await over()) <= 1);
    // speaking: list, unit with photo, phrases, recorded model, speech check, checklist
    await openTab(p, 'speak'); await p.waitForSelector('[data-lgo*="s-a"], [data-lgo*="s-b"]');
    ok(lg + ': speaking list shows the units', (await p.$$('[data-lgo*="\\"s-"]')).length >= 8);
    await p.evaluate(() => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['speak', 'A1', 's-a1-vorstellen']); document.body.appendChild(b); b.click(); }); await p.waitForSelector('#spMp');
    voices.length = 0; await p.click('#spMp'); await p.waitForTimeout(1500);
    ok(lg + ': speaking model answer plays a recorded voice', voices.some((v) => /200$/.test(v)), voices.join(','));
    await p.click('#spMx'); ok(lg + ': model text shown', await p.$eval('#spMl', (e) => getComputedStyle(e).display === 'block'));
    if (await p.$('#spSr')) { await p.click('#spSr'); await p.waitForTimeout(300); ok(lg + ': speech check lists the key words used', (await p.$$eval('#spSo .chip', (x) => x.filter((c) => /✓/.test(c.textContent)).length)) >= 3); }
    await p.$$eval('.spCk', (x) => x.forEach((c) => (c.checked = true))); const dn = await p.$('#spDn'); if (dn) await dn.click();
    // a homework unit is handed in by recording (tests/hw_in_lesson.js): no button that only marks it on the device
    ok(lg + ': speaking unit: done button, or the homework box', dn ? /✓/.test(await p.$eval('#spDn', (e) => e.textContent)) : !!(await p.$('#spHw.hwin')));
    ok(lg + ': speaking page fits the screen', (await over()) <= 1);
    await p.evaluate(() => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['speak', 'B1', 's-b1-bild-pflege']); document.body.appendChild(b); b.click(); }); await p.waitForFunction(() => (history.state || {}).id === 's-b1-bild-pflege'); await p.waitForSelector('#spMp');
    ok(lg + ': picture description shows the licensed photo', await p.waitForFunction(() => { const e = document.querySelector('.wt img'); return e && e.complete && e.naturalWidth > 0; }, null, { timeout: 8000 }).then(() => true, () => false));
    // writing: practice note and vocabulary
    await p.evaluate(() => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['write', 'B2', 'b2-w6']); document.body.appendChild(b); b.click(); }); await p.waitForSelector('#wtx');
    ok(lg + ': writing task shows its vocabulary', (await p.$$('.wt .vtab tr')).length >= 4);
    // reading with an order question; text without a photo has no broken image
    const t = R.texts.find((x) => x.lv === 'B1' && x.q.some((q) => q.t === 'order'));
    await p.evaluate((id) => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['read', 'B1', id]); document.body.appendChild(b); b.click(); }, t.id); await p.waitForSelector('.ordP');
    const ordQ = t.q.find((q) => q.t === 'order'); for (let k = 0; k < ordQ.o.length; k++) await p.click(`.ordP .o[data-k="${k}"]`);
    await p.click('[data-qcheck]'); ok(lg + ': reading order question checks the order', (await p.$$('.ordA .o.ok')).length === ordQ.o.length);
    ok(lg + ': no broken images on the reading list', await p.evaluate(async () => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['read', 'A2']); document.body.appendChild(b); b.click(); await new Promise((r) => setTimeout(r, 1500)); for (const i of document.querySelectorAll('img[loading=lazy]')) { i.scrollIntoView({ block: 'center', behavior: 'instant' }); for (let k = 0; k < 40 && !i.complete; k++) await new Promise((r) => setTimeout(r, 50)); } return [...document.querySelectorAll('img')].every((i) => i.complete && i.naturalWidth > 0); }));
    // learning path: grammar step and recommendations after a weak result
    await openTab(p, 'learn'); await p.waitForSelector('.lw');
    ok(lg + ': learning path starts with grammar', /gram/.test(await p.$eval('.lw [data-lgo]', (e) => e.dataset.lgo)));
    // vocabulary set of a text: words go into the deck as flash cards, the step is marked, and progress reaches the server
    const vt = R.texts.find((x) => x.lv === 'A1' && (x.voc || []).length);
    await p.evaluate((id) => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(['words', 'A1', 't:' + id]); document.body.appendChild(b); b.click(); }, vt.id);
    await p.waitForSelector('.fc .de1');
    ok(lg + ': vocabulary set opens flash cards with a word of the text', vt.voc.map((k) => R.lex[k][0]).includes(await p.$eval('.fc .de1', (e) => e.textContent)));
    ok(lg + ': vocabulary set fits the screen', (await over()) <= 1);
    // audit #79: opening the set is not progress; it counts once all its cards are done
    if (lg === 'ar') ok(lg + ': opening a vocabulary set does not count as done', !(await p.evaluate((id) => { const k = Object.keys(localStorage).find((x) => x.startsWith('dd_learn')); const P = k ? JSON.parse(localStorage.getItem(k)) : {}; return P.voc && P.voc[id] != null; }, vt.id)));
    for (let i = 0; i < 80 && !(await p.$('.fc .done-ic')); i++) { await p.keyboard.press(' '); await p.waitForTimeout(60); await p.keyboard.press('1'); await p.waitForTimeout(90); }
    ok(lg + ': the set ends with a result', !!(await p.$('.fc .done-ic')));
    await p.evaluate(() => dispatchEvent(new Event('pagehide')));   // progress is sent every 20 s and on leaving; the first save of a server just started took over a second
    let sv; for (let i = 0; i < 10; i++) { await p.waitForTimeout(600); sv = await p.evaluate(() => fetch('/api/me/learn').then((x) => x.json())); if (JSON.stringify(sv).includes(vt.id)) break; }
    ok(lg + ': grammar and vocabulary progress saved on the server', JSON.stringify(sv).includes(vt.id) && JSON.stringify(sv).includes('"gram"'), JSON.stringify(sv).slice(0, 120));
    await c.close();
  }
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
