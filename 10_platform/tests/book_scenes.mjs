// Time buttons of the books play on the page (brief 4: questions sent students to YouTube).   node tests/book_scenes.mjs
// No network, no server: a small book from 02_content/B1, the program as it is delivered (patch_app.py, reader.js), a stand-in for YouTube's player.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), D = R + '/05_digital', rd = (f) => fs.readFileSync(f, 'utf8');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' - ' + JSON.stringify(x))); };
const app = execFileSync('python3', ['-c', 'import sys,patch_app;sys.stdout.reconfigure(encoding="utf-8");sys.stdout.write(patch_app.patch(open(sys.argv[1],encoding="utf-8").read()))', D + '/source/app.js'], { cwd: D + '/scale', encoding: 'utf8', maxBuffer: 1e8 });
const chapters = ['001', '016'].map((e, i) => ({ ...JSON.parse(rd(`${R}/02_content/B1/ep${e}.json`)), kap: i + 1, exnum: { first: 1, second: 2 }, frames: [] }));
const book = { book: { no: 21, code: 'B1.1', label: 'Band 1', subtitle: 'Test', episodes: [1, 16] }, series: 'Easy German B1', edition: 'dabei Deutsch', chapters };
const page0 = rd(D + '/source/index.html').replace('<link rel="stylesheet" href="app.css">', '<link rel="stylesheet" href="app.css"><link rel="stylesheet" href="/_dabei/reader.css">').replace('<script src="app.js"></script>', '<script src="/_dabei/reader.js" data-main="https://dabeideutsch.com"></script><script src="app.js"></script>');
// the player tells its time and does what it is told; the film "gone" cannot be shown
const PLAYER = `<script>const q=new URL(location).searchParams,id=location.pathname.split('/').pop();let t=+q.get('start')||0,on=false,play=true;const say=(m)=>parent.postMessage(JSON.stringify(m),'*');
addEventListener('message',(e)=>{const m=JSON.parse(e.data);if(m.event==='listening')on=true;if(m.func==='seekTo')t=m.args[0];if(m.func==='playVideo')play=true;document.title=String(t)});
setInterval(()=>{if(play)t+=.1;document.body.dataset.t=t;if(on){say({event:'infoDelivery',info:{currentTime:t,playerState:1}});if(id.startsWith('gone'))say({event:'onError',info:150})}},100)</script><body>film</body>`;
const FILES = { '/band21/': ['text/html', page0], '/band21/app.js': ['text/javascript', app], '/band21/app.css': ['text/css', rd(D + '/source/app.css')], '/band21/book-data.js': ['text/javascript', 'window.BOOK = ' + JSON.stringify(book)], '/_dabei/reader.js': ['text/javascript', rd(D + '/scale/reader/reader.js')], '/_dabei/reader.css': ['text/css', rd(D + '/scale/reader/reader.css')] };
const B = 'http://books.test', b = await chromium.launch();
for (const [name, viewport] of [['phone', { width: 390, height: 780 }], ['desktop', { width: 1280, height: 800 }]]) {
  const c = await b.newContext({ viewport, reducedMotion: 'reduce' }), p = await c.newPage(), errs = [], out = [];
  p.on('pageerror', (e) => errs.push(e.message)); c.on('page', (x) => x !== p && out.push(x.url()));
  await c.route('**/*', (r) => { const u = new URL(r.request().url());
    if (u.hostname === 'www.youtube-nocookie.com') return r.fulfill({ contentType: 'text/html', body: PLAYER });
    if (u.host !== 'books.test') { if (r.request().isNavigationRequest()) out.push(u.href); return r.abort(); }
    const f = FILES[u.pathname]; return f ? r.fulfill({ contentType: f[0] + '; charset=utf-8', body: f[1] }) : r.fulfill({ status: 404, body: '' }); });
  const film = () => p.frames().find((f) => f.url().includes('youtube-nocookie')), at = async () => +(await film().evaluate(() => document.body.dataset.t));
  // 1. a question: the scene plays beside it, the answers stay
  await p.goto(B + '/band21/#k1/practice'); await p.waitForSelector('.jumpv[data-t]');
  const n = await p.locator('.jumpv').count(); ok(`${name}: the exercises have time buttons`, n > 3, n);
  const item = p.locator('.item:has(.jumpv)').nth(2), other = p.locator('.item:has(.opt)').first();
  await other.locator('.opt').first().click(); await item.locator('.opt').nth(1).click();
  const gap = p.locator('input.gap').first(); await gap.fill('mein Wort');
  const t = +(await item.locator('.jumpv').getAttribute('data-t')); await item.locator('.jumpv').click(); await p.waitForSelector('.dabei-yt iframe'); await p.waitForTimeout(900);
  ok(`${name}: the film of this chapter, at the second of the button`, film().url().includes('/embed/' + chapters[0].video_id) && Math.abs((await at()) - t) < 3, [film().url(), t]);
  ok(`${name}: still on the same page, no new window`, p.url().endsWith('#k1/practice') && !out.length, [p.url(), out]);
  ok(`${name}: answers that are not checked yet are still there`, (await gap.inputValue()) === 'mein Wort' && (await item.locator('.opt[aria-pressed=true]').count()) === 1 && (await other.locator('.opt[aria-pressed=true]').count()) === 1);
  const box = await p.locator('.dabei-yt').boundingBox(), q = await item.boundingBox();
  ok(`${name}: the question is not hidden by the film`, q.y >= box.y + box.height - 1 || q.y + q.height <= box.y + 1 || q.x + q.width <= box.x + 1, [box, q]);
  // 2. the next question goes on in the same player
  const it2 = p.locator('.item:has(.jumpv)').nth(3), t2 = +(await it2.locator('.jumpv').getAttribute('data-t')), f1 = film();
  await it2.locator('.jumpv').click(); await p.waitForTimeout(500);
  ok(`${name}: another time button jumps in the same player`, film() === f1 && Math.abs((await at()) - t2) < 2 && (await p.locator('.dabei-yt').count()) === 1, [await at(), t2]);
  await p.waitForTimeout(1200); await p.locator('.dabei-yt-again').click(); await p.waitForTimeout(150);
  ok(`${name}: "again" goes back to the second of the question`, Math.abs((await at()) - t2) < .8, await at());
  await p.locator('.dabei-yt-back').click(); await p.waitForTimeout(150); ok(`${name}: five seconds back`, (await at()) < t2 - 3.5 || t2 < 5, [await at(), t2]);
  await p.keyboard.press('Escape'); ok(`${name}: Escape closes the film`, !(await p.locator('.dabei-yt').count()));
  // 3. words and grammar
  for (const [tab, sel] of [['words', '.jump'], ['grammar', '.jumpv']]) { await p.goto(B + '/band21/#k1/' + tab); await p.waitForSelector(sel); await p.locator(sel).first().click(); await p.waitForTimeout(400);
    ok(`${name}: ${tab}: plays on the page`, (await p.locator('.dabei-yt iframe').count()) === 1 && !out.length && !(await p.locator('#main a[href*="youtube.com/watch"]').count()), out);
    await p.locator('.dabei-yt-x').click(); }
  await p.goto(B + '/band21/#k1/grammar'); await p.waitForSelector('.jumpv'); await p.locator('.jumpv').first().click(); await p.goto(B + '/band21/#k2/practice'); await p.waitForTimeout(300);
  ok(`${name}: another page closes the film`, !(await p.locator('.dabei-yt').count()));
  // 4. a film that is gone or may not be shown here
  await p.waitForSelector('.jumpv'); await p.evaluate(() => { window.DabeiPlay('gone-film', 30, document.querySelector('.jumpv')); }); await p.waitForSelector('.dabei-yt-no:not([hidden])');
  ok(`${name}: a blocked film is explained, YouTube is only an offer`, !(await p.locator('.dabei-yt-film').isVisible()) && /cannot be played here/.test(await p.locator('.dabei-yt-no').innerText()) && !out.length);
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${name}: nothing wider than the screen`, wide <= 0, wide);
  ok(`${name}: no error on the page`, !errs.length, errs);
  if (process.env.SHOT) { await p.locator('.dabei-yt-x').click(); await p.locator('.jumpv').nth(2).click(); await p.waitForTimeout(500); await p.screenshot({ path: `${process.env.SHOT}/scene_${name}.png` }); }
  await c.close();
}
await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
