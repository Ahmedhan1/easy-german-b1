// Search engines and assistants: node tests/bots.js  (BASE=… for another address)
// 1. The open pages, landing pages and bot files are static: not in public/_routes.json, so visits cost no Worker requests.
// 2. Every open page can be read without JavaScript: question as h1, direct answer, table, FAQ data = visible text, links that exist.
// 3. A crawler that visits from the USA sees the Arabic page in Arabic and the English page in English (no redirect).
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const B = process.env.BASE || 'http://127.0.0.1:8788', PUB = path.join(__dirname, '..', 'public'), D = 'https://dabeideutsch.com';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c || !/^·/.test(n)) console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const R = JSON.parse(fs.readFileSync(path.join(PUB, '_routes.json'), 'utf8')), hit = (l, p) => l.some((r) => r.endsWith('*') ? p.startsWith(r.slice(0, -1)) : r === p), worker = (p) => hit(R.include, p) && !hit(R.exclude, p);
const file = (p) => { const f = path.join(PUB, p.split(/[?#]/)[0]); return p.endsWith('/') || /\/[?#]/.test(p) ? path.join(f, 'index.html') : fs.existsSync(f) && fs.statSync(f).isFile() ? f : f + '.html'; };
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[\u200e\u200f]/g, '').replace(/\s+/g, ' ');
(async () => {
  const locs = [...fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8').matchAll(/<url>\s*<loc>([^<]+)</g)].map((m) => m[1].replace(D, '') || '/');
  const dyn = locs.filter(worker);
  ok(`sitemap: ${locs.length} pages, only pages with live prices, forms or accounts go through the Worker`, dyn.every((p) => ['/', '/test/', '/shop/', '/contact', '/privacy', '/verify/', '/account/'].includes(p)), dyn.join(' '));
  const st = ['/robots.txt', '/llms.txt', '/sitemap.xml', '/bots/grammar-ar.md', '/bots/grammar-en.md', '/bots/guides-ar.md', '/bots/guides-en.md', '/assets/pub.js', '/assets/pub.css', '/voice/x.mp3', '/learn/img/gen/a1-artikel.webp'];
  ok('bot files, pictures and recordings are static too', !st.some(worker), st.filter(worker).join(' '));
  const open = locs.filter((p) => /class="pubp"/.test(fs.readFileSync(file(p), 'utf8')));
  ok('open pages: 101 grammar topics in two languages, the lists, 11 guides in two languages, two home pages', open.length === 228, String(open.length));
  const titles = {}, descs = {};
  for (const p of open) {
    const h = fs.readFileSync(file(p), 'utf8'), t = text(h.split('<body')[1]), probs = [], head = h.split('</head>')[0];
    const g = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'], faq = g.find((x) => x['@type'] === 'FAQPage');
    const title = head.match(/<title>([^<]*)/)[1], desc = head.match(/name="description" content="([^"]*)/)[1];
    if (titles[title]) probs.push('same title as ' + titles[title]); titles[title] = p; if (descs[desc]) probs.push('same description as ' + descs[desc]); descs[desc] = p;
    if (desc.length < 70 || desc.length > 175) probs.push('description ' + desc.length);
    if (/\/grammar\/./.test(p) && !(faq && /<table/.test(h) && /class="say"/.test(h))) probs.push('answer, table or recording missing');
    for (const q of faq ? faq.mainEntity : []) if (!t.includes(q.name.replace(/\s+/g, ' ')) || !t.includes(q.acceptedAnswer.text.replace(/\s+/g, ' '))) probs.push('FAQ data is not on the page: ' + q.name.slice(0, 50));
    for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { const u = m[1].split(/[?#]/)[0]; if (!/^\/(magazin|contact|verify)/.test(u) && !fs.existsSync(file(m[1].split(/[?#]/)[0]))) probs.push('no such file ' + u); }
    for (const m of h.matchAll(/data-v="(\w+)"/g)) if (!fs.existsSync(path.join(PUB, 'voice', m[1] + '.mp3'))) probs.push('no recording ' + m[1]);
    for (const m of head.matchAll(/hreflang="(\w\w)" href="([^"]+)"/g)) { const o = fs.readFileSync(file(m[2].replace(D, '')), 'utf8').split('</head>')[0]; if (!o.includes(`href="${D + p}"`)) probs.push('hreflang not returned by ' + m[2]); }
    if (/~|\[\[|undefined|\bNone\b/.test(t)) probs.push('raw text ' + (t.match(/.{20}(~|\[\[|undefined|\bNone\b).{10}/) || [''])[0]);
    ok('· ' + p, !probs.length, probs.slice(0, 4).join('; '));
  }
  for (const f of ['grammar-ar', 'grammar-en', 'guides-ar', 'guides-en']) { const r = await fetch(`${B}/bots/${f}.md`), s = await r.text(); ok(`/bots/${f}.md is served as text`, r.status === 200 && /charset=utf-8/i.test(r.headers.get('content-type') || '') && s.length > 8000 && !/~|\[\[/.test(s), `${r.headers.get('content-type')} ${s.length}`); }
  const ll = await (await fetch(B + '/llms.txt')).text(), miss = [...ll.matchAll(/\]\(https:\/\/dabeideutsch\.com(\/[^)]*)\)/g)].map((m) => m[1]).filter((u) => !/magazin|llms-full/.test(u) && !fs.existsSync(file(u)));
  ok('llms.txt: every link exists', !miss.length, miss.join(' '));
  const b = await chromium.launch(), c = await b.newContext({ locale: 'en-US', userAgent: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Googlebot/2.1; +http://www.google.com/bot.html) Chrome/141.0.0.0 Safari/537.36' });
  const u = await b.newContext({ locale: 'en-US' });
  await Promise.all([[c, '/', 'ar'], [c, '/courses/a1/', 'ar'], [c, '/grammar/a1-artikel/', 'ar'], [c, '/en/grammar/a1-artikel/', 'en'], [c, '/de/', 'de'], [u, '/courses/a1/', 'ar'], [u, '/en/courses/a1/', 'en']].map(async ([x, p, l]) => {
    const g = await x.newPage(); await g.goto(B + p); await g.waitForSelector('footer', { timeout: 15000 }).catch(() => {}); const s = await g.evaluate(() => [location.pathname, document.documentElement.lang]);
    ok(`${x === c ? 'crawler from the USA' : 'first visit in English'} on ${p}: stays, language ${l}`, s[0] === p && s[1] === l, s.join(' ')); }));
  for (const [x, n, max] of [[c, 'a crawler', 0], [u, 'a returning reader', 0]]) { const g = await x.newPage(), api = []; g.on('request', (r) => { const q = new URL(r.url()); if (r.url().startsWith(B) && worker(q.pathname)) api.push(q.pathname); });
    await g.goto(B + '/grammar/a1-plural/'); await g.waitForSelector('footer'); await g.goto(B + '/exam/'); await g.waitForSelector('footer'); await g.waitForTimeout(500); ok(`open pages cost ${n} no Worker request`, api.filter((q) => q !== '/api/activity').length <= max && (x === u || !api.length), api.join(' ')); }
  { const g = await u.newPage(), got = []; g.on('response', (r) => { if (/\/voice\//.test(r.url())) got.push(r.status()); }); await g.goto(B + '/grammar/a1-artikel/'); await g.click('.say'); await g.waitForTimeout(1200); ok('grammar page: the speaker plays a recording', got.some((x) => x === 200 || x === 206), got.join()); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
