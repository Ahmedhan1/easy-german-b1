// Walks the whole student app like a student: every menu page, the pages behind them, and every kind of control on each.
// Fails on: page error, dead button, sideways scroll, covered button, empty page without explanation, English in the Arabic screen.
//   node tests/everybutton.js                      Arabic 390x844, full click walk
//   EB_MODE=look EB_LANG=de EB_W=1280 node tests/everybutton.js   open every page found by the click walk (EB_PAGES file)
//   EB_CK=account.json ({ck:[..]})  EB_VIEWS=home,learn  EB_OUT=dir  EB_PER=2 (controls of one kind)  EB_DEPTH=2
// Without EB_CK it makes its own local account with the package «komplett». Local server only.
const { chromium } = require('playwright'), fs = require('fs'), F = require('./fixture');
const E = process.env, L = E.BASE || 'http://127.0.0.1:8788', LANG = E.EB_LANG || 'ar', W = +(E.EB_W || 390), MODE = E.EB_MODE || 'click';
const OUT = E.EB_OUT || require('os').tmpdir() + '/everybutton', PER = +(E.EB_PER || 2), DEPTH = +(E.EB_DEPTH || 2), tag = `${LANG}${W}`;
const PAGES = E.EB_PAGES || `${OUT}/pages.jsonl`, BUDGET = +(E.EB_SECONDS || 280) * 1000, T0 = Date.now();
fs.mkdirSync(`${OUT}/shots`, { recursive: true });
const log = (kind, page, what) => { fs.appendFileSync(`${OUT}/${MODE}-${tag}.tsv`, [kind, page, what].join('\t').replace(/\n/g, ' ') + '\n'); if (kind !== 'ok' && kind !== 'not_checked') { bad++; console.log(kind, '|', page, '|', what); } };
let bad = 0;
async function account() {
  if (E.EB_CK) return JSON.parse(fs.readFileSync(E.EB_CK)).ck;
  const ts = String(Date.now()).slice(-8), email = `eb${ts}@example.com`;
  const r = await fetch(L + '/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Test', last_name: 'Walk', phone: '010' + ts, email, password: 'secret123', country: 'Egypt', city: 'X', birth_date: '1990-01-01', birth_place: 'X', lang: LANG }) });
  const ck = r.headers.getSetCookie().map((x) => x.split(';')[0]);
  await F.enrolEmail(L, email, ['A1', 'A2', 'B1', 'B2'], undefined, { gate: true, sessions: 48 });
  F.sql(`UPDATE enrollments SET package='komplett' WHERE user_id=(SELECT id FROM users WHERE email='${email}')`);
  return ck;
}
// hooks: sounds, speech, new windows, clipboard, print, share and file pickers count as a visible result
const HOOK = `window.__fx=[];const f=(n)=>window.__fx.push(n);
const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){f('play');return P.apply(this,arguments)};
if(window.speechSynthesis){const s=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=(u)=>{f('speak');return s(u)}}
window.open=()=>{f('open');return null};window.print=()=>f('print');
if(navigator.clipboard)navigator.clipboard.writeText=async()=>f('copy');navigator.share=async()=>f('share');
const C=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file')f('file');return C.apply(this,arguments)};
addEventListener('click',(e)=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){const h=a.getAttribute('href')||'';if(h&&h[0]!=='#'){f('nav:'+h);e.preventDefault()}}},true);`;
const LIST = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[hidden],details:not([open])>:not(summary)'); };
  const out = [], seen = new Set();
  for (const e of document.body.querySelectorAll('*')) {
    if (e.closest('#nav,#bnav,script,style,#famRow')) continue;
    const s = getComputedStyle(e);
    const is = e.matches('button,a[href],input,select,textarea,summary,[role=button],[role=tab],[contenteditable=true],audio,video') || (s.cursor === 'pointer' && getComputedStyle(e.parentElement).cursor !== 'pointer' && !e.closest('button,a,summary,label'));
    if (!is || !vis(e) || e.type === 'hidden' || e.matches('label')) continue;
    if (e.parentElement.closest('button,a[href],summary')) continue;
    const data = [...e.attributes].filter((a) => a.name.startsWith('data-') && a.name !== 'data-eb').map((a) => a.name + (a.name === 'data-go' ? '=' + a.value : '')).join(',');
    const sig = [e.tagName, e.id.replace(/\d+/g, ''), [...e.classList].filter((c) => !/^(on|open|done|sel)$/.test(c)).join('.'), data, e.type || '', (e.getAttribute('href') || '').split(/[\/?#]/)[0]].join('|');
    e.setAttribute('data-eb', out.length);
    out.push({ i: out.length, sig, tag: e.tagName, type: e.type || '', dis: !!e.disabled || e.getAttribute('aria-disabled') === 'true', cur: e.classList.contains('on') || e.getAttribute('aria-current') !== null || e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true' || !!e.checked || (/\b(gold|navy)\b/.test(e.className) && e.getAttributeNames().some((a) => a.startsWith('data-') && a !== 'data-eb' && [...e.parentElement.children].some((o) => o !== e && o.hasAttribute(a) && !/\b(gold|navy)\b/.test(o.className)))),
      href: e.getAttribute('href'), text: (e.innerText || e.getAttribute('aria-label') || e.value || e.title || e.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 40) });
  }
  return out;
};
const CHECKS = (ar) => {
  const r = [], de = document.documentElement, vw = de.clientWidth, v = document.querySelector('#view') || document.body;
  if (de.scrollWidth > vw + 1) r.push(['sideways', 'page ' + de.scrollWidth + ' > ' + vw]);
  for (const e of v.querySelectorAll('button,a[href],input,select,h1,h2,h3,p,li,.card,img')) {
    const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || (b.right <= vw + 2 && b.left >= -2)) continue;
    let s = false; for (let p = e.parentElement; p; p = p.parentElement) if (/auto|scroll|hidden/.test(getComputedStyle(p).overflowX) && p !== de && p !== document.body) { s = true; break; }
    if (!s) { r.push(['cut-off', e.tagName + '.' + e.className + ' ' + (e.innerText || '').slice(0, 30) + ' ' + Math.round(b.left) + '..' + Math.round(b.right)]); break; }
  }
  if (v.innerText.trim().length < 40 && !v.querySelector('input,textarea,iframe,canvas')) r.push(['empty', v.innerText.trim().slice(0, 60)]);
  const c = v.querySelector('[data-crash]'); if (c) r.push(['pageerror', 'crash card ' + c.dataset.crash]);
  if (/\b(undefined|NaN|\[object Object\]|Invalid Date)\b/.test(v.innerText)) r.push(['junk', (v.innerText.match(/.{0,40}(undefined|NaN|\[object Object\]|Invalid Date).{0,20}/) || [''])[0]]);
  if (ar) {
    const EN = /\b(the|your|you|with|and|please|not|this|submit|save|cancel|loading|error|failed|back|next|days?|week|lesson|sorry|available|yet|of|to|for|is|are)\b/g;
    const w = document.createTreeWalker(v, 4), hit = [];
    for (let n; (n = w.nextNode());) { const p = n.parentElement; if (!p || !p.getClientRects().length || p.closest('[lang=en],[dir=ltr],.de,script,style')) continue; const m = n.data.match(EN); if (m && m.length > 1 && !/[äöüß]|\b(der|die|das|und|ich|ist|nicht)\b/i.test(n.data)) hit.push(n.data.trim().slice(0, 60)); if (/^(Save|Cancel|Back|Next|Submit|Loading…?|Close|Open|Start|Send|Play|Stop|Check|Done)$/i.test(n.data.trim())) hit.push(n.data.trim()); }
    if (hit.length) r.push(['english', hit.slice(0, 3).join(' / ')]);
  }
  return r;
};
const COVER = () => { const r = []; for (const e of document.querySelectorAll('#view button,#view a[href],#view input,#view select,#view textarea,#view summary')) {
  if (!e.getClientRects().length || e.disabled || e.type === 'radio' || e.type === 'checkbox' || e.type === 'file' || e.closest('[hidden],details:not([open])>:not(summary)')) continue; const s = getComputedStyle(e); if (s.visibility === 'hidden' || +s.opacity === 0) continue;
  e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); const b = e.getClientRects()[0]; if (!b || b.width < 2) continue; const h = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
  if (h && h !== e && !e.contains(h) && !h.contains(e)) r.push((e.innerText || e.id || e.className || e.tagName).slice(0, 30) + ' under ' + h.tagName + '#' + h.id + '.' + h.className); if (r.length > 2) break; } window.scrollTo(0, 0); return r; };
const STATE = () => { const s = history.state || {}; return JSON.stringify([s.v, s.lv, s.id]); };
const SNAP = () => [location.href, /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName) ? document.activeElement.id : '', Math.round(scrollY / 20), document.body.innerHTML.replace(/ data-eb="\d+"/g, ''), [...document.querySelectorAll('input,select,textarea')].map((e) => e.value + e.checked).join(), [...document.querySelectorAll('details')].map((e) => +e.open).join(''), window.__fx.length, [...document.querySelectorAll('audio,video')].map((e) => e.paused).join()].join('~');

(async () => {
  const ck = await account(), b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const c = await b.newContext({ viewport: { width: W, height: W < 900 ? 844 : 800 }, isMobile: W < 900, hasTouch: W < 900, permissions: ['microphone'] });
  await c.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); localStorage.removeItem('dd_last'); } catch {} }, LANG); await c.addInitScript(HOOK);
  await c.addCookies(ck.map((x) => { const i = x.indexOf('='); return { name: x.slice(0, i), value: x.slice(i + 1), url: L }; }));
  await c.route(/youtube|google|gstatic/, (r) => r.abort());
  const p = await c.newPage(); let errs = [], reqs = 0, dl = 0, dlg = 0;
  p.on('pageerror', (e) => errs.push(e.message)); p.on('request', (r) => { if (/\/(api|content)\//.test(r.url()) || r.method() !== 'GET') reqs++; }); p.on('download', () => dl++); p.on('dialog', (d) => { dlg++; d.dismiss().catch(() => {}); }); p.on('popup', (x) => x.close().catch(() => {}));
  // the recordings of the daily text lie in the live bucket, a local copy has none (magazine.js allows for that too)
  p.on('response', (r) => { if (r.status() >= 500 || (r.status() === 404 && r.url().startsWith(L) && !/\/api\/mag\/[\w-]+\.mp3$/.test(r.url()))) errs.push('HTTP ' + r.status() + ' ' + r.url().replace(L, '')); });
  const flush = (page) => { for (const e of errs.filter((x) => !/solveSimpleChallenge|gis is not defined/.test(x))) log('pageerror', page, e); errs = []; };
  const settle = async (ms = 250) => { await p.waitForFunction(() => !document.querySelector('#view > [aria-busy], #view [aria-busy=true]'), null, { timeout: 6000 }).catch(() => {}); await p.waitForTimeout(ms); };
  let n = 0;
  const open = async (path) => {
    await p.goto(`${L}/app/?eb=${++n}#${path.v}`); await p.waitForSelector('#nav button[data-v]', { state: 'attached', timeout: 8000 }).catch(() => {}); await settle(500);
    for (const s of path.clicks) { const list = await p.evaluate(LIST), m = list.filter((x) => x.sig === s.sig)[s.nth]; if (!m) return false; await p.locator(`[data-eb="${m.i}"]`).click({ timeout: 2000 }).catch(() => {}); await settle(400); }
    return true;
  };
  const look = async (name) => {
    for (const [k, w] of await p.evaluate(CHECKS, LANG === 'ar')) log(k, name, w);
    const file = name.replace(/[^\w.-]+/g, '_').slice(0, 80);
    await p.screenshot({ path: `${OUT}/shots/${tag}-${file}.jpg`, type: 'jpeg', quality: 60, fullPage: true }).catch(() => {});
    for (const x of await p.evaluate(COVER)) log('covered', name, x);
    flush(name);
  };
  if (MODE === 'look') {
    const done = new Set((() => { try { return fs.readFileSync(`${OUT}/looked-${tag}.txt`, 'utf8').split('\n'); } catch { return []; } })());
    for (const l of fs.readFileSync(PAGES, 'utf8').trim().split('\n')) { const x = JSON.parse(l); if (done.has(x.name)) continue; if (Date.now() - T0 > BUDGET) { console.log('TIME, run again to continue'); break; }
      if (await open(x.path)) await look(x.name); else log('not_reached', x.name, ''); fs.appendFileSync(`${OUT}/looked-${tag}.txt`, x.name + '\n'); }
  } else {
    await open({ v: 'home', clicks: [] });
    const all = await p.$$eval('#nav button[data-v]', (a) => [...new Set(a.map((x) => x.dataset.v))]);
    const views = E.EB_VIEWS ? E.EB_VIEWS.split(',') : all.concat(['profile', 'alerts', 'fix']);
    if (!E.EB_VIEWS) log('ok', 'menu', all.join(' '));
    const seenPage = new Set(), triedSig = new Set();
    for (const v of views) {
      const queue = [{ v, clicks: [] }]; let sub = 0;
      while (queue.length) {
        if (Date.now() - T0 > BUDGET) { log('not_checked', v, 'time budget, ' + queue.length + ' pages of this section left'); break; }
        const path = queue.shift(); if (!(await open(path))) continue;
        const key = await p.evaluate(STATE), head = await p.evaluate(() => (document.querySelector('#view h1,#view h2,#view h3') || {}).innerText || '');
        const name = `${v}${path.clicks.length ? '/' + path.clicks.map((s) => s.label).join('/') : ''}`;
        await look(name); fs.appendFileSync(PAGES, JSON.stringify({ name, path, key, head }) + '\n');
        if (path.clicks.length) {   // reload keeps the page, back goes to where one came from
          await p.reload(); await p.waitForSelector('#nav button[data-v]', { state: 'attached', timeout: 15000 }); await settle(700);
          const again = await p.evaluate(STATE); if (again !== key) log('reload', name, `${key} -> ${again}`); else log('ok', name, 'reload');
          if (await open(path)) { await p.goBack().catch(() => {}); await settle(400); const back = await p.evaluate(STATE), left = !p.url().includes(`eb=${n}`); if ((back === key && !left) || !/\/app\//.test(p.url())) log('back', name, `still ${back}`); else log('ok', name, 'back'); await open(path); }
          flush(name);
        }
        const list = await p.evaluate(LIST), count = {}; let dirty = false;
        for (const x of list) {
          const nth = (count[x.sig] = (count[x.sig] || 0) + 1) - 1, per = x.tag === 'BUTTON' && /data-go/.test(x.sig) ? 8 : PER;
          if (nth >= per || (triedSig.has(x.sig + x.text) && path.clicks.length)) continue; triedSig.add(x.sig + x.text);
          if (Date.now() - T0 > BUDGET) break;
          const what = `${x.tag}${x.type ? ':' + x.type : ''} «${x.text}» [${x.sig.split('|').slice(1, 4).filter(Boolean).join(' ')}]`;
          if (x.dis) { log('ok', name, 'disabled ' + what); continue; }
          if (/logout|data-logout|acctOut/i.test(x.sig)) { log('ok', name, 'skipped (sign-out) ' + what); continue; }
          if (dirty) { await open(path); dirty = false; }
          const cur = (await p.evaluate(LIST)).filter((y) => y.sig === x.sig)[nth]; if (!cur) { log('not_checked', name, 'gone ' + what); continue; }
          const el = p.locator(`[data-eb="${cur.i}"]`);
          if (x.tag === 'AUDIO' || x.tag === 'VIDEO') { const okk = await el.evaluate((m) => new Promise((r) => { m.muted = true; m.play().then(() => setTimeout(() => r(m.currentTime > 0 ? '' : 'no progress'), 900), (e) => r(e.message)); })); log(okk ? 'dead' : 'ok', name, what + ' ' + okk); continue; }
          if (x.tag === 'TEXTAREA' || (x.tag === 'INPUT' && /^(text|search|email|tel|password|number|date)$/.test(x.type)) || x.type === 'textarea') { const val = x.type === 'date' ? '1990-01-01' : x.type === 'number' ? '3' : 'Ich lerne Deutsch'; const got = await el.fill(val, { timeout: 2000 }).then(() => el.inputValue()).catch((e) => e.message.split('\n')[0]); log(got === val ? 'ok' : 'dead', name, what + ' typed ' + got.slice(0, 40)); dirty = true; continue; }
          if (x.tag === 'SELECT') { const o = await el.evaluate((s) => [...s.options].filter((o) => !o.disabled && o.value !== s.value).map((o) => o.value)); if (!o.length) { log('ok', name, 'one choice ' + what); continue; } await el.selectOption(o[0]).catch(() => {}); await settle(); flush(name); log('ok', name, 'selected ' + what); dirty = true; continue; }
          const href = x.href || ''; if (x.tag === 'A' && href && href[0] !== '#') {
            if (/^\//.test(href) && !/^\/api\/me\/books/.test(href)) { const r = await fetch(new URL(href, L), { headers: { cookie: ck.join('; ') }, redirect: 'manual' }); const noFile = r.status === 404 && /plan-pdf/.test(href);   // the plan files lie in the live bucket, a local copy has none
              log(noFile ? 'not_checked' : r.status < 400 ? 'ok' : 'badlink', name, what + ' ' + href.split('?')[0] + ' ' + r.status); }
            else log('ok', name, what + ' -> ' + href.slice(0, 60)); continue; }
          await el.scrollIntoViewIfNeeded({ timeout: 1500 }).catch(() => {});
          const before = await p.evaluate(SNAP), r0 = reqs, d0 = dl, g0 = dlg, k0 = await p.evaluate(STATE);
          let err = await el.click({ timeout: 2500 }).then(() => null, (e) => e.message.split('\n').slice(0, 6).join(' '));
          if (err && !/intercepts/.test(err) && await el.evaluate((n) => getComputedStyle(n).animationName !== 'none').catch(() => false)) err = await el.click({ force: true, timeout: 2500 }).then(() => null, (e) => e.message);   // a pulsing button is never «stable»
          if (err) { log('covered', name, what + ' cannot be tapped: ' + ((err.match(/<[^>]{0,80}> (from .{0,40})?intercepts/) || [err.slice(0, 120)])[0])); dirty = true; continue; }
          await settle(350);
          let changed = before !== (await p.evaluate(SNAP).catch(() => 'gone')) || reqs > r0 || dl > d0 || dlg > g0;
          if (!changed) { await p.waitForTimeout(1200); changed = before !== (await p.evaluate(SNAP)) || reqs > r0; }
          flush(name + ' after ' + what);
          const idle = /^(■|⏹|✓)/.test(x.text);   // «stop» while nothing is playing
          if (!changed) { log(x.cur || idle ? 'ok' : 'dead', name, (x.cur ? 'already chosen ' : idle ? 'stop with nothing playing ' : 'nothing happens ') + what); continue; }
          log('ok', name, 'tap ' + what); dirty = true;
          const k1 = await p.evaluate(STATE).catch(() => k0);
          for (const [k, w] of p.url().startsWith(L) ? await p.evaluate(CHECKS, LANG === 'ar').catch(() => []) : []) if (k !== 'empty') log(k, name + ' after ' + what, w);
          if (path.clicks.length < DEPTH && x.tag !== 'INPUT' && !/ddBack/.test(x.sig)) {
            const id = k1 !== k0 ? k1 : null;
            if (id && !seenPage.has(id) && (JSON.parse(id)[0] === JSON.parse(k0)[0] || /^(dict|vocab|maga|book|words|speak)$/.test(JSON.parse(id)[0])) && sub < 14) { seenPage.add(id); sub++; queue.push({ v, clicks: path.clicks.concat({ sig: x.sig, nth, label: (x.text || x.sig.split('|')[2] || x.tag).slice(0, 18) }) }); }
          }
        }
      }
    }
  }
  console.log(MODE, tag, 'faults:', bad, 'seconds:', Math.round((Date.now() - T0) / 1000));
  await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('SCRIPT', e.stack); process.exit(2); });
