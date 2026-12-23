// Which chapter of the interactive books teaches which grammar lesson (and the chapter titles), for the links between
// the course and the books. node tools/build_bookmap.js <folder with band<N>.js>  →  public/app/bookmap.json
// The topic rules are the ones of the Grammar Compass (05_digital/scale/i18n/kompass/<level>.txt).
const fs = require('fs'), path = require('path'), SRC = process.argv[2], K = path.join(__dirname, '../../05_digital/scale/i18n/kompass');
const LV = { A1: [1, 2, 3, 4, 5], A2: [6, 7, 8, 9, 10, 11], B1: [21, 22, 23, 24, 25, 26, 27], B2: [12, 13, 14, 15, 16] };
const T = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/learn/grammar.json'))).topics.map((t) => t.id), out = { lv: LV, b: {}, pub: {}, ch: {}, gram: {} };
const W = fs.readFileSync(path.join(__dirname, '../public/_worker.js'), 'utf8').match(/const PUB_BOOKS = (\[\[[\s\S]*?\]\])\.map/)[1];
for (const [code, n, lv, title, pub] of eval(W)) (out.pub[lv] = out.pub[lv] || []).push([code, title, pub, n ? `/band${n}/` : `/buch/${code.toLowerCase()}`]);
for (const [lv, bands] of Object.entries(LV)) {
  const rules = fs.readFileSync(path.join(K, lv + '.txt'), 'utf8').split('\n').filter((l) => l.startsWith('@ ')).map((l) => l.slice(2).split('¦').map((x) => x.trim())).map((r) => ({ id: r[0], rx: r[4] && new RegExp(r[4]), p: +r[5] || 0 })).filter((r) => r.rx).sort((a, b) => b.p - a.p);
  for (const r of rules) if (!T.includes(r.id)) console.log('no lesson for compass topic', r.id);
  for (const n of bands) { const w = {}; new Function('window', fs.readFileSync(path.join(SRC, `band${n}.js`), 'utf8'))(w);
    out.b[n] = [w.BOOK.book.code, w.BOOK.book.subtitle];
    out.ch[n] = w.BOOK.chapters.map((c) => { const g = [...new Set((c.grammar || []).map((x) => (rules.find((r) => r.rx.test(x.title_de)) || {}).id).filter((x) => T.includes(x)))]; for (const x of g) (out.gram[x] = out.gram[x] || []).push([n, c.kap]); return g.length ? [c.title_de, g] : [c.title_de]; }); }
}
// the interactive C1 book lives in the app (tools/c1_ebook.py): one book, 16 chapters, one grammar lesson each
const C1 = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/learn/lv/C1/book.json'))).ch;
out.lv.C1 = ['C1']; out.b.C1 = ['C1', 'Interaktives C1-Buch']; out.ch.C1 = C1.map((c, i) => { (out.gram[c.g.id] = out.gram[c.g.id] || []).push(['C1', i + 1]); return [c.t, [c.g.id]]; });
fs.writeFileSync(path.join(__dirname, '../public/app/bookmap.json'), JSON.stringify(out));
const tot = Object.values(out.ch).flat(); console.log(tot.length, 'chapters,', tot.filter((c) => c[1]).length, 'with a lesson; lessons without a chapter:', T.filter((t) => !out.gram[t]).join(' '));
