// WhatsApp catalog: one 1080x1080 card per live package (prices and wording exactly as on the site), a PDF for sales, a CSV for Commerce Manager
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
// usage: curl -s https://dabeideutsch.com/api/config -o cfg.json && node tools/whatsapp_catalog.js cfg.json out/
const root = path.join(__dirname, '..', 'public'), C = JSON.parse(fs.readFileSync(process.argv[2] || 'cfg.json', 'utf8')), OUT = process.argv[3] || 'catalog_out';
fs.mkdirSync(OUT, { recursive: true }); process.chdir(OUT);
const P = C.packages.filter((p) => !p.coming_soon && p.active !== 0 && p.price_new > 0);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fmt = (n) => Number(n).toLocaleString('en-US');
const cat = { level: ['مستوى', '#1E2A44'], bundle: ['باقة مع ترينر', '#5B3A8E'], special: ['برنامج خاص', '#0F766E'] };
const sales = (C.phones.sales || []).find((x) => x.whatsapp) || {};
const head = `<meta charset="utf-8"><link rel="stylesheet" href="/assets/fonts/main.css"><style>*{box-sizing:border-box;margin:0}body{font-family:"IBM Plex Sans Arabic",Inter,sans-serif;direction:rtl}
.card{width:1080px;height:1080px;position:relative;overflow:hidden;background:#FBFAF7;display:flex;flex-direction:column;padding:72px 80px 64px}
.card:before{content:"";position:absolute;inset:0;background:radial-gradient(900px 500px at 110% -10%,rgba(242,183,5,.18),transparent 60%),radial-gradient(700px 500px at -20% 110%,rgba(30,42,68,.08),transparent 60%)}
.top{display:flex;justify-content:space-between;align-items:center;position:relative}.top img{height:64px}.tag{font:700 26px "IBM Plex Sans Arabic";color:#fff;padding:10px 24px;border-radius:40px}
h1{font:800 84px/1.05 Inter;color:#141B2D;margin-top:56px;direction:ltr;text-align:right;position:relative}
.tl{font:600 38px/1.4 "IBM Plex Sans Arabic";color:#5D6678;margin-top:14px;position:relative}
ul{list-style:none;margin-top:40px;padding:0;position:relative}li{font:500 33px/1.35 "IBM Plex Sans Arabic";color:#1E2A44;margin:0 0 16px;padding-right:52px;position:relative}li:before{content:"✓";position:absolute;right:0;top:0;width:38px;height:38px;border-radius:50%;background:#F2B705;color:#0B1222;font:800 24px/38px Inter;text-align:center}
.bot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;position:relative}
.pr{font:900 92px/1 Inter;color:#141B2D;direction:ltr}.pr small{font:700 34px Inter;color:#5D6678;margin-left:10px}.old{font:600 36px Inter;color:#9AA1B2;text-decoration:line-through;direction:ltr;text-align:right}
.du{font:600 30px "IBM Plex Sans Arabic";color:#fff;background:#1E2A44;border-radius:18px;padding:16px 26px;text-align:center}.du b{display:block;font-size:22px;color:#F2B705;font-weight:600}
.off{position:absolute;left:80px;top:170px;width:150px;height:150px;border-radius:50%;background:#D7263D;color:#fff;display:grid;place-items:center;text-align:center;font:800 40px/1 Inter;transform:rotate(-10deg)}.off span{display:block;font:700 22px "IBM Plex Sans Arabic"}
.ft{position:absolute;left:80px;right:80px;bottom:22px;font:600 22px Inter;color:#8A93A6;display:flex;justify-content:space-between;direction:ltr}
</style>`;
const card = (p) => { const f = (p.features.ar || []).slice(0, 6), off = p.price_old > p.price_new ? Math.round((1 - p.price_new / p.price_old) * 100) : 0, k = cat[p.category] || cat.level;
  return `<div class="card"><div class="top"><img src="/assets/logo.svg"><span class="tag" style="background:${k[1]}">${k[0]}</span></div>
  ${off ? `<div class="off"><b dir="ltr">−${off}%</b><span>خصم</span></div>` : ''}<h1>${esc(p.name)}</h1><div class="tl">${esc(p.tagline.ar)}</div>
  <ul>${f.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  <div class="bot"><div>${off ? `<div class="old">${fmt(p.price_old)} EGP</div>` : ''}<div class="pr">${fmt(p.price_new)}<small>EGP</small></div></div><div class="du"><b>المدة</b>${esc(p.duration.ar)}</div></div>
  <div class="ft"><span>dabeideutsch.com</span><span>WhatsApp ${esc(sales.number || '')}</span></div></div>`; };
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  await pg.route('**/*', (r) => { const u = new URL(r.request().url()); if (u.hostname !== 'local.test') return r.abort();
    if (u.pathname === '/') return r.fulfill({ contentType: 'text/html', body: pg._html });
    const f = path.join(root, u.pathname); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.css') ? 'text/css' : f.endsWith('.svg') ? 'image/svg+xml' : 'font/woff2' }); });
  fs.mkdirSync('cards', { recursive: true });
  for (const [i, p] of P.entries()) { pg._html = `<!doctype html><html><head>${head}</head><body>${card(p)}</body></html>`; await pg.goto('http://local.test/'); await pg.evaluate(() => document.fonts.ready);
    const of = await pg.evaluate(() => { const c = document.querySelector('.card'), ul = document.querySelector('ul'), bot = document.querySelector('.bot'); return ul.getBoundingClientRect().bottom > bot.getBoundingClientRect().top - 10; });
    await pg.screenshot({ path: `cards/${String(i + 1).padStart(2, '0')}_${p.id}.jpg`, type: 'jpeg', quality: 90 }); console.log(p.id, of ? 'OVERLAP' : 'ok'); }
  // the sales PDF: every card, one per page
  pg._html = `<!doctype html><html><head>${head}<style>@page{size:1080px 1080px;margin:0}.card{page-break-after:always}</style></head><body>${P.map(card).join('')}</body></html>`;
  await pg.goto('http://local.test/'); await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: 'dabei_catalog.pdf', width: '1080px', height: '1080px', printBackground: true }); await b.close();
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
  fs.writeFileSync('whatsapp_catalog.csv', '﻿' + ['id,title,description,availability,condition,price,sale_price,link,brand',
    ...P.map((p) => [p.id, p.name, `${p.tagline.ar} · ${p.duration.ar} · ${(p.features.ar || []).join(' · ')}`, 'in stock', 'new', `${p.price_old || p.price_new} EGP`, `${p.price_new} EGP`, 'https://dabeideutsch.com/courses/', 'dabei Deutsch'].map(q).join(','))].join('\n'));
})();
