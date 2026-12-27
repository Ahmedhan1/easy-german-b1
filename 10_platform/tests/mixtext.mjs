// Arabic text with German words in the student app: endings never break after the hyphen, full stops stay where they belong.
// Run from 10_platform: node tests/mixtext.mjs   (no server)
import fs from 'node:fs';
const t = fs.readFileSync('public/app/learn.js', 'utf8'), a = t.indexOf('  const MW ='), b = t.indexOf('  const quiz = (id, items, kx)');
const mix = new Function('esc', t.slice(a, b) + ';return mix')((s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'));
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; if (!c) console.log('FAIL ' + n + (x ? ': ' + x : '')); };
const runs = (s) => [...mix(s).matchAll(/<bdi[^>]*>(.*?)<\/bdi>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
ok('ending stays whole', /<span style="white-space:nowrap">-e<\/span>/.test(mix('أضف: ich -e، وdu -st')));
ok('full stop of the Arabic sentence', runs('وsie/Sie -en. إذا انتهى').join() === 'sie/Sie -en', runs('وsie/Sie -en. إذا انتهى').join());
ok('full stop of a German sentence', runs('مثل: Ich lerne Deutsch. هذا مثال').join() === 'Ich lerne Deutsch.', runs('مثل: Ich lerne Deutsch. هذا مثال').join());
ok('brackets', runs('الفعل (gehen) هنا').join() === '(gehen)' || runs('الفعل (gehen) هنا').join() === 'gehen', runs('الفعل (gehen) هنا').join());
// every Arabic text of the grammar lessons: nothing lost or doubled, no German run opens with an Arabic full stop, every ending protected
let n = 0; const walk = (o) => { if (typeof o === 'string') { if (!/[\u0621-\u064a]/.test(o) || !/[A-Za-z]/.test(o)) return; n++; const h = mix(o), plain = h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  if (plain !== o) ok('text kept', false, o.slice(0, 80)); for (const r of runs(o)) if (/(^|\s)[-–][a-zäöüß]+\.$/.test(r)) ok('stop inside an ending', false, r);
  if (/<bdi[^>]*>[^<]*(^|[\s(/])-[a-zäöüß]+/.test(h)) ok('unprotected ending', false, o.slice(0, 80)); } else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) walk(JSON.parse(fs.readFileSync(`public/learn/lv/${lv}/grammar.json`)));
ok('texts read', n > 500, String(n)); console.log(`${n} texts\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
