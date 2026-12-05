// Facebook page kit: logo set, profile picture, cover, campaign ads (feed 4:5 + story 9:16) and organic posts.
// Prices/features are copied from the live /api/config and /api/shop/catalog (Dec 2026); update here if they change.
// Photos: ../photos/*.webp (made offline with 10_platform/tools/learn_photo.py, see ../photos.tsv).
// Run from 11_marketing/facebook:  node src/render.js            (needs Playwright + internet for the Google font)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), PH = (id) => 'file://' + path.join(ROOT, 'photos', id + '.webp');
const SITE = 'dabeideutsch.com', WA = '01011876425';
const C = { navy: '#0B1222', navy2: '#1E2A44', gold: '#F2B705', gold2: '#FFD34D', red: '#D7263D', ink: '#C9D2E6' };

const mark = (bg = C.gold, fg = C.navy) => `<svg viewBox="0 0 120 124" xmlns="http://www.w3.org/2000/svg"><path d="M30 4h60a26 26 0 0 1 26 26v46a26 26 0 0 1-26 26H52l-24 20v-20A26 26 0 0 1 4 76V30A26 26 0 0 1 30 4z" fill="${bg}"/><path d="M33 55l18 18 37-38" fill="none" stroke="${fg}" stroke-width="12.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const flag = (w = 60, h = 6) => `<span class="flag" style="width:${w}px;height:${h}px"><i style="background:#111"></i><i style="background:${C.red}"></i><i style="background:${C.gold}"></i></span>`;
const word = (fg = '#fff', sub = '#8A93A6', s = 1) => `<div class="word" style="--s:${s}"><div class="wm" style="color:${fg}"><b>dabei</b><span>Deutsch</span></div><div class="tag" style="color:${sub}">ICH BIN DABEI · أنا معاكم ${flag(46 * s, 5 * s)}</div></div>`;
const logo = (h, fg, sub, mbg, mfg) => `<div class="logo" style="--h:${h}px"><div class="mk">${mark(mbg, mfg)}</div>${word(fg, sub, h / 100)}</div>`;

const CSS = `@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:"IBM Plex Sans Arabic","Inter",sans-serif;direction:rtl;color:#fff;background:${C.navy};position:relative}
.de,.word,.url{font-family:"Inter",sans-serif;direction:ltr;unicode-bidi:isolate}
.logo{display:flex;align-items:center;gap:calc(var(--h)*.22);direction:ltr}
.logo .mk{width:var(--h);height:var(--h)}.logo .mk svg,.mk svg{width:100%;height:100%;display:block}
.word .wm{font-size:calc(var(--s)*64px);letter-spacing:-.03em;line-height:1}.word .wm b{font-weight:800}.word .wm span{font-weight:300;margin-left:.18em}
.word .tag{font:600 calc(var(--s)*14.5px) "Inter","IBM Plex Sans Arabic";letter-spacing:.2em;margin-top:calc(var(--s)*10px);display:flex;align-items:center;gap:calc(var(--s)*10px)}
.flag{display:inline-flex;border-radius:3px;overflow:hidden}.flag i{flex:1}
.bgph{position:absolute;inset:0;background-size:cover;background-position:center;filter:contrast(1.12) saturate(1.12)}
.shade{position:absolute;inset:0}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:54px 54px}
.pill{display:inline-flex;align-items:center;gap:10px;background:rgba(242,183,5,.16);border:1.5px solid rgba(242,183,5,.55);color:${C.gold2};border-radius:999px;font-weight:600}
h1{font-weight:700;line-height:1.2;letter-spacing:-.01em}h1 em{font-style:normal;color:${C.gold}}
.chips{display:flex;flex-wrap:wrap;gap:12px}.chips span{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:14px;font-weight:600}
.btn{display:inline-block;background:${C.gold};color:${C.navy};font-weight:700;border-radius:18px;box-shadow:0 14px 36px rgba(242,183,5,.35)}
.price{display:flex;align-items:baseline;gap:18px}.price b{font:800 1em "Inter";color:${C.gold}}.price s{font:500 .45em "Inter";color:#9AA6C4}.price small{font-size:.32em;font-weight:600;color:#fff}
ul.ck{list-style:none;display:grid;gap:14px}ul.ck li{display:flex;gap:14px;align-items:flex-start;font-weight:500;line-height:1.45}
ul.ck li:before{content:"";flex:none;width:1.05em;height:1.05em;margin-top:.22em;border-radius:50%;background:${C.gold} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='%230B1222' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/80% no-repeat}
.foot{display:flex;justify-content:space-between;align-items:center}
.url{font-weight:700;color:#fff}.url small{display:block;font:500 .7em "IBM Plex Sans Arabic",sans-serif;color:#9AA6C4;direction:rtl;text-align:left}
.wcard{background:#fff;color:${C.navy};border-radius:26px}
`;
const page = (w, h, body, bg = '') => `<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>:root{--w:${w}px;--h:${h}px}${CSS}</style></head><body style="${bg}">${body}</body></html>`;

// ---------- the kit ----------
const J = [];
const add = (file, w, h, body, opt = {}) => J.push({ file, w, h, html: page(w, h, body, opt.bg || ''), transparent: !!opt.transparent });

// logo set
add('logo/logo_horizontal_on_white.png', 1600, 440, `<div style="position:absolute;inset:0;display:grid;place-items:center">${logo(240, C.navy2, '#8A93A6', C.gold, C.navy)}</div>`, { bg: 'background:#fff' });
add('logo/logo_horizontal_on_navy.png', 1600, 440, `<div style="position:absolute;inset:0;display:grid;place-items:center">${logo(240, '#fff', '#9AA6C4', C.gold, C.navy)}</div>`);
add('logo/logo_horizontal_transparent.png', 1600, 440, `<div style="position:absolute;inset:0;display:grid;place-items:center">${logo(240, C.navy2, '#8A93A6', C.gold, C.navy)}</div>`, { bg: 'background:transparent', transparent: true });
add('logo/logo_mark_transparent.png', 1024, 1024, `<div class="mk" style="position:absolute;inset:112px">${mark()}</div>`, { bg: 'background:transparent', transparent: true });
add('logo/logo_stacked_on_white.png', 1200, 1200, `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px"><div class="mk" style="width:420px;height:430px">${mark()}</div>${word(C.navy2, '#8A93A6', 2.4)}</div>`, { bg: 'background:#fff' });

// profile picture (shown as a circle; everything inside the middle 70 %)
add('page/profile_720.png', 720, 720, `<div class="mk" style="position:absolute;left:170px;top:160px;width:380px;height:393px">${mark()}</div><div class="de" style="position:absolute;bottom:118px;width:100%;text-align:center;font-size:44px;letter-spacing:-.02em;color:#fff"><b style="font-weight:800">dabei</b> <span style="font-weight:300">Deutsch</span></div>`,
  { bg: `background:radial-gradient(500px 420px at 50% 30%,#22325A,${C.navy} 75%)` });

// cover 1640x624 – text kept in the middle 1100 px (phones crop the sides) and away from the bottom corners (profile picture)
add('page/cover_1640x624.png', 1640, 624, `<div class="bgph" style="background-image:url(${PH('m-student')});background-position:center 30%;left:0;right:auto;width:900px"></div>
  <div class="shade" style="background:linear-gradient(90deg,rgba(11,18,34,.1) 0,rgba(11,18,34,.55) 380px,${C.navy} 820px)"></div><div class="grid" style="left:820px;mask-image:linear-gradient(90deg,transparent,#000 40%)"></div>
  <div style="position:absolute;right:300px;top:84px;width:640px">
    <span class="pill" style="font-size:24px;padding:8px 20px">من <span class="de">A1</span> لـ <span class="de">B2</span> · كتب تفاعلية + ترينرز</span>
    <h1 style="font-size:62px;margin-top:22px">اتعلّم ألماني بجد…<br><em>وكمّل لحد ما توصل</em></h1>
    <div class="chips" style="margin-top:26px">${['اختبار مستوى مجاني', 'فصل مجاني 24 ساعة', 'سيشن كلام كل أسبوع'].map((x) => `<span style="font-size:22px;padding:8px 16px">${x}</span>`).join('')}</div>
    <div class="url" style="font-size:30px;margin-top:26px;text-align:right">${SITE}</div>
  </div>`);

// ---------- campaigns: feed 1080x1350 + story 1080x1920 ----------
const camp = (id, o) => {
  for (const [kind, w, h] of [['feed', 1080, 1350], ['story', 1080, 1920]]) {
    const st = kind === 'story', ph = st ? 900 : 540, pad = 64;
    add(`campaigns/${id}_${kind}.png`, w, h, `<div class="bgph" style="background-image:url(${PH(o.photo)});height:${ph}px;bottom:auto;background-position:${o.pos || 'center'}"></div>
      <div class="shade" style="height:${ph + 2}px;bottom:auto;background:linear-gradient(180deg,rgba(11,18,34,.35),rgba(11,18,34,0) 30%,rgba(11,18,34,.2) 60%,${C.navy})"></div>
      <div style="position:absolute;top:${st ? 120 : 52}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;align-items:center">${logo(70, '#fff', 'rgba(255,255,255,.8)', C.gold, C.navy)}${o.badge ? `<span style="background:${C.red};color:#fff;font-weight:700;font-size:28px;padding:10px 22px;border-radius:14px">${o.badge}</span>` : ''}</div>
      <div style="position:absolute;left:${pad}px;right:${pad}px;top:${ph - 90}px;bottom:${st ? 150 : 56}px;display:flex;flex-direction:column">
        <span class="pill" style="font-size:28px;padding:10px 24px;align-self:flex-start">${o.pill}</span>
        <h1 style="font-size:${st ? 82 : 70}px;margin-top:20px">${o.h}</h1>
        ${o.sub ? `<p style="font-size:${st ? 36 : 32}px;line-height:1.55;color:${C.ink};margin-top:16px;font-weight:500">${o.sub}</p>` : ''}
        ${o.body ? o.body(st) : ''}
        <div class="foot" style="margin-top:auto"><span class="btn" style="font-size:${st ? 40 : 36}px;padding:20px 36px">${o.cta} ←</span><span class="url" style="font-size:30px">${SITE}<small>واتساب: ${WA}</small></span></div>
      </div>`);
  }
};
const list = (items, fs) => (st) => `<ul class="ck" style="margin-top:${st ? 40 : 26}px;font-size:${st ? fs + 4 : fs}px">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;

camp('c1_free_test', { photo: 'm-student', pos: 'center 30%', pill: 'مجانًا 100%', h: 'مش عارف مستواك في الألماني؟<br><em>اختبره مجانًا في 25 دقيقة</em>', sub: 'اختبار بنظام جوته وtelc، وبعده فصل كامل تجربه 24 ساعة ببلاش.',
  body: list(['قواعد، قراءة، استماع، كتابة وكلام', 'يطلعلك مستواك ومنين تبدأ والباقة المناسبة', 'فصل مجاني فيه فيديوهات وتمارين وصوت'], 34), cta: 'اعمل الاختبار مجانًا' });
camp('c2_ausbildung', { photo: 'm-nurse', pill: 'ألماني للشغل والـ <span class="de">Ausbildung</span>', h: 'هتشتغل في ألمانيا؟<br><em>اتعلّم ألماني المهنة نفسها</em>', sub: 'تمريض، مساعد طبيب، فنادق، مطبخ، محلات، مخازن، عربيات، IT، وتقديم وإنترفيو.',
  body: list(['26 حوار شغل حقيقي بصوت ألماني', 'كلمات وجمل كل مهنة بالعربي', 'اختبارات بعد كل حوار + فيديوهات رسمية'], 34), cta: 'ابدأ دلوقتي' });
camp('c3_pdf_books', { photo: 'm-books', pill: 'كتب <span class="de">PDF</span> من <span class="de">A1</span> لـ <span class="de">B2</span>', h: '23 كتاب ألماني<br><em>تذاكر منهم في أي مكان</em>', sub: 'الكتاب الواحد 85 ج.م، والباقات أوفر:',
  body: (st) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:${st ? 40 : 24}px">${[['باقة A1 · 5 كتب', 299, 425], ['باقة A2 · 6 كتب', 349, 510], ['باقة B1 · 7 كتب', 399, 595], ['باقة B2 · 5 كتب', 299, 425]].map(([n, p, o]) => `<div style="background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:${st ? 22 : 16}px 20px"><div style="font-size:26px;font-weight:600">${n.replace(/(A1|A2|B1|B2)/, '<span class="de">$1</span>')}</div><div class="price" style="font-size:52px;margin-top:4px"><b>${p}</b><small>ج.م</small><s>${o}</s></div></div>`).join('')}</div>
    <div style="margin-top:14px;background:${C.gold};color:${C.navy};border-radius:18px;padding:16px 22px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:30px"><span>المكتبة كاملة: 23 كتاب</span><span class="de" style="font-size:44px;font-weight:800">999 <small style="font-size:24px">EGP</small> <s style="font-size:24px;font-weight:500;opacity:.6">1955</s></span></div>`, cta: 'اطلب كتبك' });
camp('c4_pro_trainer', { photo: 'm-call', badge: 'عرض الافتتاح', pill: 'الأكثر طلبًا', h: '<span class="de">Pro + Trainer</span><br><em>مستوى كامل مع ترينر خاص</em>',
  body: (st) => `<div class="price" style="font-size:${st ? 110 : 96}px;margin-top:${st ? 30 : 14}px"><b>2,999</b><small>ج.م</small><s>4,500</s></div>` + list(['ترينر خاص يتابعك ويصحح بنفسه', '12 سيشن كلام أسبوعية', 'امتحان المستوى + شهادة برقم تحقق'], 34)(st) + `<p style="font-size:24px;color:#9AA6C4;margin-top:14px">الأسعار دي لأول 100 مشترك</p>`, cta: 'احجز مكانك' });
camp('c5_ziel_deutschland', { photo: 'm-travel', badge: 'عرض الافتتاح', pill: 'من الصفر لـ <span class="de">B1</span>', h: '<span class="de">Ziel Deutschland</span><br><em>امتحان وسفر وشغل</em>',
  body: (st) => `<div class="price" style="font-size:${st ? 100 : 86}px;margin-top:${st ? 30 : 12}px"><b>7,999</b><small>ج.م</small><s>12,000</s></div>` + list(['A1 + A2 + B1 كاملين مع ترينر', 'تحضير جوته / telc / ÖSD', 'CV وخطاب دافع وتدريب مقابلات', 'مساعدة في خطوات السفر والأوراق'], 32)(st), cta: 'كلّمنا على واتساب' });

// ---------- organic posts 1080x1080 ----------
const post = (id, o) => add(`posts/${id}.png`, 1080, 1080, `${o.photo ? `<div class="bgph" style="background-image:url(${PH(o.photo)});${o.pos ? 'background-position:' + o.pos + ';' : ''}${o.size ? 'background-size:' + o.size : ''}"></div><div class="shade" style="background:linear-gradient(180deg,rgba(11,18,34,.55),rgba(11,18,34,.15) 35%,rgba(11,18,34,.92) 70%)"></div>` : '<div class="grid"></div>'}
  <div style="position:absolute;inset:56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:center">${logo(58, '#fff', 'rgba(255,255,255,.8)', C.gold, C.navy)}<span class="pill" style="font-size:26px;padding:8px 20px">${o.pill}</span></div>
    <div style="margin:auto 0 ${o.photo ? '0' : 'auto'}">${o.inner}</div>
    <div class="foot" style="margin-top:28px;border-top:1px solid rgba(255,255,255,.18);padding-top:22px"><span style="font-size:28px;font-weight:600;color:${C.gold2}">${o.cta}</span><span class="url" style="font-size:28px">${SITE}</span></div>
  </div>`, { bg: o.photo ? '' : `background:radial-gradient(800px 600px at 90% 0,rgba(242,183,5,.22),transparent 60%),linear-gradient(160deg,#16213A,${C.navy} 70%)` });

post('p1_der_die_das', { pill: 'كلمة النهارده', inner: `<h1 style="font-size:64px">دايمًا احفظ الكلمة <em>مع أداتها</em></h1>
  <div style="display:grid;gap:16px;margin-top:34px">${[['der', 'Tisch', 'الترابيزة', '#2563EB'], ['die', 'Tür', 'الباب', '#DC2626'], ['das', 'Fenster', 'الشباك', '#16A34A']].map(([a, n, m, c]) => `<div class="wcard" style="display:flex;justify-content:space-between;align-items:center;padding:22px 30px;border-inline-start:12px solid ${c}"><span class="de" style="font-size:54px;font-weight:700"><span style="color:${c}">${a}</span> ${n}</span><span style="font-size:36px;font-weight:600;color:#475069">${m}</span></div>`).join('')}</div>
  <p style="font-size:30px;color:${C.ink};margin-top:24px">في المنصة كل كلمة بلونها وبصوت ألماني.</p>`, cta: 'جرّب فصل مجاني 24 ساعة' });
post('p2_perfekt', { pill: 'قاعدة في دقيقة', inner: `<h1 style="font-size:66px">الماضي في الكلام: <em class="de">Perfekt</em></h1>
  <div class="wcard de" style="margin-top:30px;padding:30px 34px;font-size:46px;font-weight:600;line-height:1.5;text-align:left">Ich <span style="color:${C.red}">habe</span> Pizza <span style="color:#2563EB">gegessen</span>.<br>Ich <span style="color:${C.red}">bin</span> nach Berlin <span style="color:#2563EB">gefahren</span>.</div>
  <ul class="ck" style="font-size:32px;margin-top:26px"><li><span><span class="de">haben</span> / <span class="de">sein</span> في المكان التاني</span></li><li><span>والـ <span class="de">Partizip II</span> في آخر الجملة</span></li><li><span>أفعال الحركة والتغيير غالبًا مع <span class="de">sein</span></span></li></ul>`, cta: 'فيديو القاعدة + تمارين في المنصة' });
post('p3_ausbildung', { photo: 'm-work', pos: 'center 25%', pill: '<span class="de">Ausbildung</span>', inner: `<h1 style="font-size:70px">9 مهن… <em>وألماني كل مهنة</em></h1>
  <div class="chips" style="margin-top:26px">${['التمريض', 'مساعد طبيب', 'الفندقة', 'الطبخ', 'البيع', 'المخازن', 'ميكانيكا العربيات', 'IT', 'التقديم والإنترفيو'].map((x) => `<span style="font-size:28px;padding:10px 18px">${x}</span>`).join('')}</div>`, cta: 'حوارات بصوت ألماني + اختبارات' });
post('p4_exam', { photo: 'm-exam', pill: 'امتحان <span class="de">B1</span>', inner: `<h1 style="font-size:66px">3 حاجات تفرق معاك<br><em>في امتحان B1</em></h1>
  <ul class="ck" style="font-size:36px;margin-top:26px"><li>اتدرّب بالوقت زي الامتحان بالظبط</li><li>اكتب رسالة كل يوم واتصحّحلك</li><li>اتكلم بصوت عالي: سجّل وقارن</li></ul>`, cta: '4 امتحانات تجريبية في <span class="de">Prüfungstraining</span>' });
post('p5_berlin', { photo: 'm-berlin', size: 'auto 135%', pos: 'center 100%', pill: 'رايح ألمانيا؟', inner: `<h1 style="font-size:66px">الطريق لألمانيا<br><em>خطوة بخطوة</em></h1>
  <p style="font-size:34px;line-height:1.6;color:${C.ink};margin-top:18px">اللغة، الفيزا، الورق، السكن، أول أسبوع… كله مشروح بالعربي في دليل ألمانيا على المنصة.</p>`, cta: 'افتح دليل ألمانيا' });
post('p6_speaking', { photo: 'm-classroom', pill: '<span class="de">Speaking Club</span>', inner: `<h1 style="font-size:66px">بتفهم بس <em>مش بتتكلم؟</em></h1>
  <div class="price" style="font-size:84px;margin-top:14px"><b>599</b><small>ج.م / شهريًا</small><s>900</s></div>
  <p style="font-size:32px;color:${C.ink};margin-top:10px">4 سيشن جماعية في الشهر، مواضيع حسب مستواك، وتصحيح بعد كل سيشن.</p>`, cta: 'احجز على واتساب ' + WA });

(async () => {
  const only = process.argv[2] ? new RegExp(process.argv[2]) : null;
  const b = await chromium.launch();
  for (const j of J) {
    if (only && !only.test(j.file)) continue;
    const p = await b.newPage({ viewport: { width: j.w, height: j.h } });
    const hf = path.join(ROOT, 'src', 'html', j.file.replace(/\//g, '_') + '.html'); fs.mkdirSync(path.dirname(hf), { recursive: true }); fs.writeFileSync(hf, j.html); await p.goto('file://' + hf, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const out = path.join(ROOT, j.file); fs.mkdirSync(path.dirname(out), { recursive: true });
    await p.screenshot({ path: out, omitBackground: j.transparent }); await p.close(); console.log('ok', j.file);
  }
  fs.mkdirSync(path.join(ROOT, 'logo'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'logo', 'logo_mark.svg'), mark());
  await b.close();
})();
