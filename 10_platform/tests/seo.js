// Search and answer engines: node tests/seo.js  (BASE=http://127.0.0.1:8788 by default; BASE=https://dabeideutsch.com for live)
// Every page of the sitemap: 200, a title and description, canonical = its sitemap address, the site icons, valid JSON-LD,
// a 1200×630 share image that loads, a real <h1> in the HTML before JavaScript, no "AI" wording.
// Site files: /favicon.ico (16/32/48), /favicon.svg, /favicon-48x48.png, /apple-touch-icon.png, robots.txt, llms.txt, sitemap.
const B = process.env.BASE || 'http://127.0.0.1:8788', D = 'https://dabeideutsch.com';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const get = (u) => fetch(B + u, { redirect: 'manual' });
const size = (buf) => { // PNG / JPEG width×height
  if (buf[0] === 0x89) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  for (let i = 2; i < buf.length;) { if (buf[i] !== 0xFF) return null; const m = buf[i + 1], l = buf.readUInt16BE(i + 2); if (m >= 0xC0 && m <= 0xC3) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]; i += 2 + l; }
};
(async () => {
  for (const [u, type, min] of [['/favicon.ico', /icon/, 1000], ['/favicon.svg', /svg/, 200], ['/favicon-48x48.png', /png/, 500], ['/favicon-96x96.png', /png/, 500], ['/apple-touch-icon.png', /png/, 500], ['/robots.txt', /text/, 100], ['/llms.txt', /text/, 1000], ['/sitemap.xml', /xml/, 1000]]) {
    const r = await get(u), b = Buffer.from(await r.arrayBuffer());
    ok(`${u} is served`, r.status === 200 && type.test(r.headers.get('content-type') || '') && b.length >= min, `${r.status} ${r.headers.get('content-type')} ${b.length}`);
  }
  const ico = Buffer.from(await (await get('/favicon.ico')).arrayBuffer());
  const n = ico.readUInt16LE(4), sizes = [...Array(n)].map((_, i) => ico[6 + i * 16] || 256);
  ok('favicon.ico has 16, 32 and 48 px', [16, 32, 48].every((s) => sizes.includes(s)), sizes.join(','));
  const fav48 = size(Buffer.from(await (await get('/favicon-48x48.png')).arrayBuffer()));
  ok('favicon PNG is 48×48 (Google: a multiple of 48)', fav48 && fav48[0] === 48 && fav48[1] === 48, String(fav48));
  const robots = await (await get('/robots.txt')).text();
  ok('robots.txt does not block the icons or the pages', !/Disallow: \/(\s|$|favicon|assets)/m.test(robots) && /Sitemap:/.test(robots));
  const sm = await (await get('/sitemap.xml')).text(), locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  ok(`sitemap lists the public pages (${locs.length}), the shop among them`, locs.length > 15 && locs.includes(D + '/shop/'));
  const seenImg = {};
  for (const loc of locs) {
    const path = loc.replace(D, '') || '/', r = await get(path), h = await r.text(), head = h.split('</head>')[0];
    const title = (head.match(/<title>([^<]*)<\/title>/) || [])[1] || '', desc = (head.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    const can = (head.match(/<link rel="canonical" href="([^"]+)"/) || [])[1], img = (head.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
    const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
    const h1 = ((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '').trim();
    const text = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
    const probs = [];
    if (r.status !== 200) probs.push('status ' + r.status);
    if (title.length < 15 || title.length > 110) probs.push('title ' + title.length);
    if (desc.length < 50) probs.push('description ' + desc.length);
    if (can !== loc) probs.push('canonical ' + can);
    if (!/href="\/favicon\.ico"/.test(head) || !/href="\/favicon\.svg"/.test(head) || !/rel="apple-touch-icon" href="\/apple-touch-icon\.png"/.test(head)) probs.push('icons');
    if (lds.some((x) => !x)) probs.push('JSON-LD does not parse');
    if (!h1) probs.push('no <h1> text before JavaScript');
    if (/\bAI\b|\bKI\b|ذكاء اصطناعي/.test(text + title + desc)) probs.push('"AI" wording');
    if (!img) probs.push('no og:image'); else if (!(img in seenImg)) {
      const ir = await get(img.replace(D, '')), wh = ir.status === 200 && size(Buffer.from(await ir.arrayBuffer()));
      seenImg[img] = wh && wh[0] === 1200 && wh[1] === 630;
    }
    if (img && !seenImg[img]) probs.push('og:image not 1200×630 ' + img);
    ok(`${path}: SEO head, icons, JSON-LD, h1, share image`, !probs.length, probs.join('; '));
  }
  const home = await (await get('/')).text(), g = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const org = g.find((x) => /Organization/.test(x['@type'])), site = g.find((x) => x['@type'] === 'WebSite');
  ok('home: organisation with a logo (≥112 px) and the site name for Google', org && org.logo?.width >= 112 && site?.name === 'dabei Deutsch' && g.some((x) => x['@type'] === 'FAQPage'));
  const shop = await (await get('/shop/')).text(), sg = JSON.parse(shop.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const prod = sg.find((x) => x['@type'] === 'Product'), faq = sg.find((x) => x['@type'] === 'FAQPage');
  ok('shop: product with prices in EGP, FAQ and breadcrumb in JSON-LD', prod?.offers?.priceCurrency === 'EGP' && +prod.offers.lowPrice > 0 && faq?.mainEntity?.length >= 3 && sg.some((x) => x['@type'] === 'BreadcrumbList'));
  ok('shop: the FAQ is in the HTML before JavaScript', (shop.match(/<details[ >]/g) || []).length >= 3);
  const llms = await (await get('/llms.txt')).text();
  ok('llms.txt names the PDF shop', /dabeideutsch\.com\/shop\//.test(llms));
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
