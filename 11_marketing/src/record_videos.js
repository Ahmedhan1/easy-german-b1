// Records the 3 marketing videos (1080x1920) from the real platform (local copy with demo data).
// The app runs inside a phone frame (video_stage.html), with captions, tap markers, intro/outro cards.
// Usage: node record_videos.js <outDir> [1|2|3]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const L = 'http://127.0.0.1:8788', HERE = __dirname, OUT = process.argv[2], ONLY = process.argv[3];
const USER = { login: 'nour1795978591827@example.com', password: 'secret123' }, CERT = 'DD-A1-LCEL-EP';
const WA = '01011876425';

// Fake YouTube player (the real one does not play in this headless environment): shows the episode image
// and runs a real clock, so the transcript highlighting is the real engine following real timings.
const FAKE_YT = () => {
  window.YT = { PlayerState: { PLAYING: 1, PAUSED: 2 }, Player: function (id, o) {
    const el = document.getElementById(id); el.innerHTML = '<img src="/trial/img/VTN-Qys9fCA.jpg" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover">';
    let pos = (o.playerVars && o.playerVars.start) || 0, rate = 1, playing = true, at = performance.now();
    const now = () => playing ? pos + (performance.now() - at) / 1000 * rate : pos, set = (p) => { pos = p; at = performance.now(); };
    let rep = now(); setInterval(() => { rep = now(); }, 250);
    const self = { getCurrentTime: () => rep, getPlayerState: () => playing ? 1 : 2, getPlaybackRate: () => rate, setPlaybackRate: (r) => { set(now()); rate = r; },
      seekTo: (t) => { set(t); rep = t; }, playVideo: () => { set(now()); playing = true; }, pauseVideo: () => { set(now()); playing = false; }, destroy() {} };
    window.__fp = self; setTimeout(() => o.events && o.events.onReady && o.events.onReady({ target: self }), 50); return self; } };
};
// Answers in the format the real AI coach gives (the local copy runs the AI in test mode).
const CHAT = 'الجملة الصح: **Ich bin gestern ins Kino gegangen.**\n\nليه؟ الفعل gehen فيه حركة من مكان لمكان، فبيعمل الـ Perfekt مع **sein** مش haben.\n\nقاعدة سهلة: أفعال الحركة (gehen, fahren, fliegen, kommen) ← sein.\n\nجرّب إنت: إزاي تقول «سافرت ألمانيا السنة اللي فاتت»؟ 😉';
const HW = { cefr: 'A2', score: 72, task_fulfilment: 85, grammar: 60, vocabulary: 78, coherence: 74, summary: 'نص لطيف ومفهوم ومعبّر عن يومك. الغلطين الأساسيين في مكان الفعل في الجملة.', strengths: ['استخدمت weil عشان تشرح السبب', 'كلمات مناسبة لمستواك'], improve: ['بعد weil الفعل بيروح لآخر الجملة', 'لما الجملة تبدأ بـ Gestern، الفعل ييجي بعدها على طول'],
  corrections: [{ original: 'weil ich habe frei', corrected: 'weil ich frei habe', explanation: 'بعد weil الفعل المصرّف بيروح لآخر الجملة.' }, { original: 'Gestern ich bin ins Kino gegangen', corrected: 'Gestern bin ich ins Kino gegangen', explanation: 'الفعل لازم يبقى في المكان التاني في الجملة.' }],
  improved_text: 'Ich habe heute gute Laune, weil ich frei habe. Gestern bin ich ins Kino gegangen.' };

const INTRO = (h, p) => `<img class="l" src="/__mk/logo-dark.svg"><h1>${h}</h1><p>${p}</p>`;
const OUTRO = (h, btn) => `<img class="l" src="/__mk/logo-dark.svg" style="width:520px;margin-bottom:50px"><h1>${h}</h1><div class="btn">${btn} ←</div><div class="u">dabeideutsch.com</div><div class="wa">واتساب: ${WA}</div>`;

async function setup(b, name) {
  const dir = path.join(OUT, '_raw_' + name); fs.rmSync(dir, { recursive: true, force: true });
  const c = await b.newContext({ viewport: { width: 1080, height: 1920 }, recordVideo: { dir, size: { width: 1080, height: 1920 } }, locale: 'ar-EG' });
  await c.route('https://www.youtube.com/**', (r) => r.fulfill({ body: '', contentType: 'text/javascript' }));
  await c.route(/\/__stage\.html$/, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(path.join(HERE, 'video_stage.html'), 'utf8') }));
  await c.route(/\/__mk\//, (r) => { const f = path.join(HERE, 'img', decodeURIComponent(r.request().url().split('/__mk/')[1])); r.fulfill({ path: f }); });
  await c.route(/\/api\/ai\/chat/, (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, reply: CHAT }) }));
  await c.route(/\/api\/ai\/homework/, (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, ai: { writing: HW } }) }));
  await c.addInitScript(FAKE_YT);
  await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_test_skip', '1'); sessionStorage.setItem('dd_wl', '1'); } catch {}
    document.addEventListener('DOMContentLoaded', () => document.head.insertAdjacentHTML('beforeend', '<style>.fab{display:none!important}::-webkit-scrollbar{display:none}html{scrollbar-width:none}</style>')); });
  const p = await c.newPage();
  await p.goto(L + '/__stage.html'); await p.evaluate(() => document.fonts.ready);
  const fr = () => p.frames().find((f) => f.parentFrame() === p.mainFrame());
  const S = {
    p, c,
    wait: (ms) => p.waitForTimeout(ms),
    cap: (k, h, s) => p.evaluate(([k, h, s]) => window.cap(k, h, s), [k, h, s]),
    card: (html) => p.evaluate((h) => window.card(h), html || ''),
    full: (src, z) => p.evaluate(([s, z]) => window.full(s, z), [src || '', z || 1.25]),
    go: async (u) => { await fr().goto(L + u); await fr().waitForLoadState('load'); await p.waitForTimeout(900); },
    f: () => fr(),
    scroll: async (dy, ms = 1400) => { await fr().evaluate((dy) => window.scrollBy({ top: dy, behavior: 'smooth' }), dy); await p.waitForTimeout(ms); },
    tap: async (sel, opt = {}) => {
      const el = await fr().waitForSelector(sel, { state: 'visible', timeout: 15000 });
      await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(250);
      const r = await el.evaluate((e) => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; });
      await p.evaluate(([x, y]) => window.tap(x, y), [r.x, r.y]); await p.waitForTimeout(350);
      await el.evaluate((e) => e.click());  // CSS-scaled iframe: click the element itself await p.waitForTimeout(opt.after || 900);
    },
    nav: async (v) => { await S.tap(`#nav button[data-v="${v}"]`, { after: 300 }); await fr().evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(900); },
    type: async (sel, text, perChar = 45) => { const el = await fr().waitForSelector(sel); await el.scrollIntoViewIfNeeded(); await el.focus(); await el.type(text, { delay: perChar }); },
  };
  // the demo student
  await fr().goto(L + '/account/'); await fr().evaluate((u) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(u) }), USER);
  return S;
}

async function finish(S, name) {
  const v = S.p.video(); await S.c.close(); const src = await v.path();
  fs.renameSync(src, path.join(OUT, name + '.webm')); fs.rmSync(path.dirname(src), { recursive: true, force: true });
  console.log('recorded', name);
}

const VIDEOS = {
  async 1(b) { // overview
    const S = await setup(b, 'video_1_overview');
    await S.card(INTRO('اتعلّم ألماني بجد…<br><em>وكمّل لحد ما توصل</em>', 'منصة كاملة من A1 لـ B2 للعرب')); await S.wait(3200);
    await S.go('/'); await S.cap('01', 'منصة ألماني <em>كاملة</em>', 'كتب تفاعلية · ترينرز · سيشنز كلام'); await S.card(); await S.wait(2600);
    await S.scroll(700, 1800); await S.scroll(800, 1800); await S.scroll(900, 1800);
    await S.go('/test/'); await S.cap('02', 'اختبار مستوى <em>مجاني</em>', 'بنظام جوته وtelc · تقرير من ترينر معتمد'); await S.wait(1800);
    await S.f().selectOption('#goal', { index: 1 }); await S.wait(500); await S.tap('#go', { after: 1500 }); await S.tap('.opt >> nth=1', { after: 1500 }).catch(() => {});
    await S.go('/trial/#k1/video'); await S.cap('03', 'فصل كامل <em>مجانًا 24 ساعة</em>', 'فيديو حقيقي + تفريغ بيمشي مع الكلام'); await S.tap('#playBtn', { after: 600 });
    await S.f().waitForFunction(() => window.__fp, null, { timeout: 15000 }); await S.f().evaluate(() => window.__fp.seekTo(18)); await S.wait(1500);
    await S.f().evaluate(() => { const t = document.querySelector('.transcript'); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); await S.wait(7000);
    await S.cap('04', 'إجابات <em>فورية</em> لأسئلتك', 'وترينرز بيتابعوك 24 ساعة'); await S.tap('#coachBtn', { js: true, after: 900 }); await S.tap('#coachChips button >> nth=0', { after: 3800 });
    await S.go('/#packages'); await S.f().evaluate(() => document.querySelector('#packages').scrollIntoView()); await S.cap('05', 'باقات لكل هدف', 'خصم <span class="de">33%</span> لأول 100 مشترك'); await S.wait(1500);
    await S.scroll(600, 1800); await S.scroll(700, 1800);
    await S.card(OUTRO('ابدأ النهارده <em>مجانًا</em>', 'اعمل اختبار المستوى')); await S.wait(3800);
    await finish(S, 'video_1_overview');
  },
  async 2(b) { // the free chapter, everything inside
    const S = await setup(b, 'video_2_free_chapter');
    await S.card(INTRO('جرّب معانا<br><em>الفصل المجاني</em>', '24 ساعة · من غير دفع · كل حاجة جوه')); await S.wait(3200);
    await S.go('/trial/#k1/start'); await S.card(); await S.cap('01', 'فصل <span class="de">A1.2</span> كامل', 'فيديو حقيقي من شوارع برلين'); await S.wait(2200); await S.scroll(500, 1600);
    await S.go('/trial/#k1/video'); await S.cap('02', 'التفريغ <em>بيمشي مع الكلام</em>', 'كل جملة بتنوّر وهي بتتقال'); await S.tap('#playBtn', { after: 600 });
    await S.f().waitForFunction(() => window.__fp, null, { timeout: 15000 }); await S.f().evaluate(() => window.__fp.seekTo(40)); await S.wait(800);
    await S.f().evaluate(() => document.querySelector('.transcript').scrollIntoView({ behavior: 'smooth', block: 'start' })); await S.wait(9000);
    await S.cap('03', 'دوس على أي سطر', 'والفيديو يروح للحتة دي على طول'); await S.tap('.seg[data-i="30"]', { after: 3500 });
    await S.go('/trial/#k1/words'); await S.cap('04', 'الكلمات <em>بالصوت والمعنى</em>', 'واحفظها في الفلاش كاردز'); await S.wait(1600); await S.scroll(600, 1800);
    await S.go('/trial/#k1/grammar'); await S.cap('05', 'قواعد <em>مشروحة ببساطة</em>', 'بأمثلة من نفس الفيديو'); await S.wait(1600); await S.scroll(600, 1800);
    await S.go('/trial/#k1/practice'); await S.cap('06', 'تمارين <em>بتتصحح لوحدها</em>', 'وتعرف غلطك فورًا'); await S.wait(1500); await S.scroll(300, 1200);
    await S.go('/trial/shadowing'); await S.f().evaluate(() => window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady()); await S.cap('07', 'استوديو <em>الشادوينج</em>', 'اسمع · سجّل · قارن نطقك'); await S.wait(2200); await S.scroll(450, 1800);
    await S.go('/trial/homework'); await S.cap('08', 'واجب <em>بيتصحح في ثواني</em>', 'والترينر بيراجع وراه'); await S.wait(800);
    await S.type('#txt', 'Ich habe heute gute Laune, weil ich habe frei. Gestern ich bin ins Kino gegangen.', 28);
    await S.tap('#send', { after: 1500 }); await S.f().evaluate(() => document.querySelector('#aiOut').scrollIntoView({ behavior: 'smooth' })); await S.wait(2500); await S.scroll(450, 2200);
    await S.go('/trial/'); await S.cap('09', 'واسأل <em>أي سؤال</em>', 'إجابات فورية · وترينر بيتابعك'); await S.tap('#coachBtn', { js: true, after: 900 }); await S.tap('#coachChips button >> nth=0', { after: 4200 });
    await S.card(OUTRO('جرّب الفصل كامل<br><em>مجانًا 24 ساعة</em>', 'اعمل حساب مجاني')); await S.wait(3800);
    await finish(S, 'video_2_free_chapter');
  },
  async 3(b) { // the student journey to the certificate
    const S = await setup(b, 'video_3_journey');
    await S.card(INTRO('رحلتك<br><em>لحد الشهادة</em>', 'خطوة بخطوة · ومعاك ترينر طول الطريق')); await S.wait(3200);
    await S.go('/test/'); await S.card(); await S.cap('1', 'ابدأ <em>باختبار المستوى</em>', '5 مهارات · بنظام جوته وtelc'); await S.wait(2600);
    await S.go('/app/'); await S.nav('placement'); await S.cap('2', 'ترينر معتمد <em>بيراجع</em>', 'ويبعتلك تقريرك ومنين تبدأ'); await S.wait(2000); await S.scroll(600, 2000);
    await S.nav('home'); await S.cap('3', 'لوحة متابعة <em>ليك</em>', 'مستواك · نقطك · ترتيبك'); await S.wait(2600); await S.scroll(500, 1800);
    await S.nav('hw'); await S.cap('4', 'واجب بعد كل درس', 'بتذكير ومواعيد وتصحيح فوري'); await S.wait(2200); await S.scroll(500, 1800);
    await S.nav('sess'); await S.cap('5', 'سيشن كلام <em>كل أسبوع</em>', 'احجز ميعادك بضغطة'); await S.wait(2600);
    await S.nav('msgs'); await S.cap('6', 'كلّم الترينر <em>مباشرة</em>', 'ورد على أسئلتك وتسجيلاتك'); await S.wait(2600);
    await S.nav('exam'); await S.cap('7', 'امتحان المستوى', 'بنفس أجزاء جوته وtelc'); await S.wait(2400); await S.scroll(400, 1600);
    await S.cap('8', 'شهادة <em>برقم تحقق</em>', 'تحطها في الـ CV وتبعتها لأي حد'); await S.full('/__mk/cert_full.png', 1.28); await S.wait(5200); await S.full('');
    await S.go('/verify/?id=' + CERT); await S.cap('9', 'وأي حد يقدر <em>يتأكد منها</em>', 'أونلاين برقمها'); await S.wait(3200);
    await S.card(OUTRO('ابدأ رحلتك<br><em>النهارده</em>', 'اختبار المستوى مجانًا')); await S.wait(3800);
    await finish(S, 'video_3_journey');
  },
};

module.exports = { setup, L };
if (require.main === module) (async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  for (const k of Object.keys(VIDEOS)) if (!ONLY || ONLY === k) { try { await VIDEOS[k](b); } catch (e) { console.log('FAIL video', k, e.message.slice(0, 200)); } }
  await b.close();
})();
