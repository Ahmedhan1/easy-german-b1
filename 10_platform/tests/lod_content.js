// Run from 10_platform: node tests/lod_content.js
// LIE OR DIE content check for all built stages (no server needed): 7 levels × 5 stages, every picture and voice file
// present, all 20 pictures of a stage used, answers only in key.json, every judged step has a valid answer,
// order/match puzzles never start in the solved order, points add up, and the server's release list names every stage.
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'arcade_media', 'lieordie');
let fails = 0, passes = 0; const ok = (c, m) => { if (c) passes++; else { fails++; console.log('FAIL', m); } };
const idx = JSON.parse(fs.readFileSync(path.join(D, 'index.json'), 'utf8'));
const want = Array.from({ length: 35 }, (_, i) => `s0${1 + Math.floor(i / 5)}0${1 + (i % 5)}`);
ok(JSON.stringify(idx.stages.map((s) => s.id)) === JSON.stringify(want), `index lists the 35 stages in order (${idx.stages.length})`);
const CEFR = ['A1', 'A2', 'A2+', 'B1', 'B1+', 'B2', 'B2+'];
for (const sid of want) {
  const dir = path.join(D, sid), has = (f) => fs.existsSync(path.join(dir, f));
  if (!has('stage.json') || !has('key.json')) { ok(false, `${sid}: stage.json and key.json exist`); continue; }
  const raw = fs.readFileSync(path.join(dir, 'stage.json'), 'utf8'), S = JSON.parse(raw), K = JSON.parse(fs.readFileSync(path.join(dir, 'key.json'), 'utf8'));
  ok(!/"answers?"\s*:|"whys?"\s*:/.test(raw), `${sid}: stage.json holds no answers or explanations`);
  ok(S.meta.cefr === CEFR[S.meta.level - 1], `${sid}: level ${S.meta.level} is ${CEFR[S.meta.level - 1]} (${S.meta.cefr})`);
  for (const f of ['title', 'title_ar', 'title_en', 'case', 'case_ar', 'case_en']) ok(S.meta[f], `${sid}: meta ${f}`);
  const imgs = new Set(), audio = new Set();
  const lines = (arr) => (arr || []).forEach((l) => { ok(l.de && l.ar && l.en, `${sid}: line in de/ar/en: ${(l.de || '').slice(0, 40)}`); if (l.audio) audio.add(l.audio); else ok(false, `${sid}: line has audio: ${l.de}`); });
  S.steps.forEach((s, i) => {
    [s.img, s.bg].forEach((x) => x && imgs.add(x)); (s.shots || []).forEach((sh) => { imgs.add(sh.img); lines(sh.lines); }); (s.cards || []).forEach((c) => imgs.add(c.img));
    lines(s.lines); lines(s.intro); (s.qs || []).forEach((q) => lines(q.lines)); lines(s.stmts);
    if (!s.judged) return;
    const k = K.steps[String(i)]; ok(k && k.type === s.type, `${sid} step ${i}: key for ${s.type}`); if (!k) return;
    if (s.type === 'rhythm') ok(s.stmts.every((x) => ['WAHR', 'LUEGE', 'IRRTUM'].includes(k.answers[x.id])) && s.stmts.every((x) => k.whys[x.id]), `${sid} step ${i}: every statement has a verdict and a reason`);
    else if (s.type === 'interview') ok(k.need <= s.qs.length, `${sid} step ${i}: interview needs ${k.need} of ${s.qs.length}`);
    else ok(k.why && k.why.de && k.why.ar && k.why.en, `${sid} step ${i}: explanation in de/ar/en`);
    if (s.type === 'choice' || s.type === 'inspect') ok((s.opts || s.cards).some((o) => o.id === k.answer), `${sid} step ${i}: answer ${k.answer} is an option`);
    if (s.type === 'compare') ok(JSON.stringify(s).includes(`"${k.answer}"`), `${sid} step ${i}: answer ${k.answer} is a paragraph`);
    if (s.type === 'order') { const a = k.answer.split(','); ok(a.length === s.items.length && a.every((x) => s.items.some((it) => it.id === x)), `${sid} step ${i}: order answer uses every item`); ok(s.items.map((x) => x.id).join(',') !== k.answer, `${sid} step ${i}: order does not start solved`); }
    if (s.type === 'match') { const pr = Object.fromEntries(k.answer.split(',').map((x) => x.split('='))); ok(s.left.every((l) => s.right.some((r) => r.id === pr[l.id])), `${sid} step ${i}: every left card has a right card`); ok(s.right.slice(0, s.left.length).map((r) => r.id).join() !== s.left.map((l) => pr[l.id]).join(), `${sid} step ${i}: match does not start solved`); }
  });
  for (const im of imgs) ok(has(im + '.webp') && has(im + '_d.webp'), `${sid}: picture + depth map ${im}`);
  const all = fs.readdirSync(dir).filter((f) => /^sc\d\d[a-d]\.webp$/.test(f)).map((f) => f.slice(0, -5));
  ok(all.length === 20, `${sid}: 20 pictures (${all.length})`);
  ok(all.every((x) => imgs.has(x)), `${sid}: all 20 pictures used (${all.filter((x) => !imgs.has(x)).join(' ')})`);
  for (const a of audio) ok(has(a) && fs.statSync(path.join(dir, a)).size > 1500, `${sid}: voice file ${a}`);
  const sum = Object.values(K.steps).reduce((n, v) => n + v.pts, 0); ok(sum === K.total && S.total === K.total, `${sid}: points add up (${sum})`);
}
const W = fs.readFileSync(path.join(__dirname, '..', 'public', '_worker.js'), 'utf8');
ok(/lieordie: Array\.from\(\{ length: 35 \}/.test(W), 'worker releases the 35 stages (arcade itself still behind its flag)');
console.log(`${passes} passed, ${fails} failed`); process.exit(fails ? 1 : 0);
