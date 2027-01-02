/* dabei Deutsch reader layer – loaded by every book page (index.html is served by the books Worker, which adds this file).
   Works on top of app.js (no change to the book data in KV):
   - explanation language: English (always the default), Arabic or German – switch EN / ع / DE in the header.
     Texts come from /bandN/dabei.json (licence only). A grammar point without its own translation shows the
     Grammar Compass text of its topic in that language, so every book works in all three languages.
   - native-speaker videos at every grammar rule, played inside the page with German subtitles, speed,
     A–B loop and record & compare (shadowing). The admin can change the videos in the platform.
   - Weiter / Zurück bar under every chapter tab: next tab, next chapter, next book
   - Grammatik-Kompass link on every grammar box (the level's grammar in exam order, with every chapter that uses it)
   - my word bank: ☆ on every word, review with spaced repetition (listen, speak), export for Anki;
     synced per licence across all books and devices (/api/words)
   Everything is optional: if the extra file is missing the book works exactly as before. */
(function () {
  "use strict";
  var B = window.BOOK; if (!B || !B.chapters) return;
  // the platform: from the books Worker (data-main on the script tag), else derived from the host
  var MAINO = (function () { var sc = document.currentScript, m = sc && sc.getAttribute("data-main"); if (m && /^https?:\/\/[^/]+$/.test(m)) return m; var h = location.hostname; return /^books\./.test(h) ? "https://" + h.slice(6) : "https://dabeideutsch.com"; })();
  var NO = B.book.no, LEVEL = String(B.book.code || "").slice(0, 2).toUpperCase();
  // reading order of the whole course (A1 → A2 → B1 → B2)
  var ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 21, 22, 23, 24, 25, 26, 27, 12, 13, 14, 15, 16];
  var LANGS = ["en", "ar", "de"], LKEY = "dabei-explain", X = null, lang = "en";
  try { var st = localStorage.getItem(LKEY); if (LANGS.indexOf(st) >= 0) lang = st; else { var bl = (document.cookie.match(/(?:^|; )bl=(\w\w)/) || [])[1]; if (LANGS.indexOf(bl) >= 0) lang = bl; } } catch (e) {}   // nothing chosen here yet: the language of the library
  var qs = new URLSearchParams(location.search); if (LANGS.indexOf(qs.get("lang")) >= 0) { lang = qs.get("lang"); try { localStorage.setItem(LKEY, lang); } catch (e) {} }
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  // a way out of every book page: back to the library and back to the learning platform (always visible)
  (function homeBar() {
    var h = location.hostname, main = /^books\./.test(h) ? "https://" + h.slice(6) + "/app/#back" : "https://dabeideutsch.com/app/#back";   // back to the lesson and the place the reader came from
    var L = { en: ["Library", "My course"], ar: ["المكتبة", "العودة إلى المنصة"], de: ["Bibliothek", "Mein Kurs"] }[lang] || ["Library", "My course"];
    var n = document.createElement("nav"); n.className = "dabei-home"; n.setAttribute("aria-label", "dabei Deutsch");
    n.innerHTML = '<a href="/" class="dabei-lib" aria-label="' + L[0] + '">📚 <span>' + L[0] + '</span></a><a href="' + main + '">← ' + L[1] + "</a>";
    var css = document.createElement("style");
    css.textContent = ".dabei-home{position:fixed;z-index:9990;bottom:14px;inset-inline-start:14px;display:flex;gap:6px;font:600 14px/1 system-ui,sans-serif}" +
      ".dabei-home a{background:#14213D;color:#fff;text-decoration:none;padding:10px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25);min-height:44px;display:flex;align-items:center}" +
      ".dabei-lib{gap:6px}@media(max-width:560px){.dabei-dock .dabei-lib span{display:none}.dabei-dock .dabei-lib{flex:none}.dabei-dock .dabei-nx{flex:1 1 44%;max-width:none}}.dabei-home a:focus-visible{outline:3px solid #F5B700;outline-offset:2px}@media print{.dabei-home{display:none}}";
    document.head.appendChild(css);
    (document.body ? Promise.resolve() : new Promise(function (r) { document.addEventListener("DOMContentLoaded", r); })).then(function () { document.body.appendChild(n); });
  })();
  // back to exactly where you were: every page of the book keeps its scroll position in its own history entry; the ↩ button,
  // the phone's Back key and the browser's Back button return to the same page at the same place
  (function backSpot() {
    var hold = 0, t = 0, W = { en: "Back to where you were", ar: "رجوع إلى المكان السابق", de: "Zurück zur letzten Stelle" }[lang] || "Back";
    try { history.scrollRestoration = "manual"; } catch (e) {}
    var st = function () { return (history.state && history.state.dd) || null; };
    var put = function (o) { try { var s = {}; for (var k in history.state || {}) s[k] = history.state[k]; s.dd = o; history.replaceState(s, ""); } catch (e) {} };
    var save = function () { if (hold) return; var s = st() || { n: 0 }; put({ n: s.n, y: Math.round(window.scrollY) }); };
    var last = (st() || {}).n || 0;
    var btn = function () { var h = $(".dabei-home"); if (!h) return; var b = $(".dabei-back", h), n = (st() || {}).n || 0; if (!n) { if (b) b.remove(); return; } if (b) return;
      b = document.createElement("button"); b.type = "button"; b.className = "dabei-back"; b.title = W; b.setAttribute("aria-label", W); b.textContent = document.documentElement.dir === "rtl" || lang === "ar" ? "↪" : "↩";
      b.style.cssText = "background:#F5B700;color:#14213D;border:0;border-radius:999px;min-width:48px;min-height:44px;font:700 20px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);flex:none"; b.onclick = function () { history.back(); }; h.insertBefore(b, h.firstChild); };
    var go = function (y) { var me = ++hold, t0 = Date.now(), ok = 0, ev = ["wheel", "touchstart", "pointerdown", "keydown"], end = function () { ev.forEach(function (k) { window.removeEventListener(k, end, true); }); if (hold === me) hold = 0; me = -1; save(); };
      ev.forEach(function (k) { window.addEventListener(k, end, true); });
      (function step() { if (me < 0 || hold !== me) return; if (Date.now() - t0 > 4000) return end(); var m = document.documentElement.scrollHeight - innerHeight, to = Math.min(y, Math.max(0, m)); if (Math.abs(window.scrollY - to) > 2) { window.scrollTo({ top: to, behavior: "instant" }); ok = 0; } else if (m >= y - 2 && ++ok > 15) return end(); setTimeout(step, 60); })(); };
    window.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(save, 200); }, { passive: true }); window.addEventListener("pagehide", save);
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a[href]")) { clearTimeout(t); save(); } }, true);
    window.addEventListener("popstate", function () { clearTimeout(t); hold = 0; var s = st(); if (s) { last = s.n; if (s.y != null) go(s.y); } else { last++; put({ n: last }); } setTimeout(btn, 0); });
    window.addEventListener("load", function () { btn(); var s = st(); if (s && s.y) go(s.y); });
  })();
  // free trial: the server sends only the open chapters (BOOK.trial = {open, total, locked}); a reminder bar on every visit
  var SUB = (/^books\./.test(location.hostname) ? "https://" + location.hostname.slice(6) : "https://dabeideutsch.com") + "/app/#shop";
  var TT = { ar: ["تجربة مجانية: أول %o فصول من %t مفتوحة", "اشترك لتكمل", "باقي الفصول مغلقة في التجربة المجانية. اشترك وأكمل الكتاب كله وكل المستويات."],
    en: ["Free trial: first %o of %t chapters open", "Subscribe to continue", "The other chapters are locked in the free trial. Subscribe to read the whole book and every level."],
    de: ["Kostenloser Test: die ersten %o von %t Kapiteln", "Abonnieren und weiterlernen", "Die anderen Kapitel sind im Test gesperrt. Mit einem Abo liest du das ganze Buch und alle Niveaus."] }[lang] || [];
  (function trialBar() {
    var B0 = window.BOOK; if (!B0 || !B0.trial) return;
    var n = document.createElement("div"); n.className = "dabei-trial"; n.setAttribute("role", "note");
    n.innerHTML = "<span>🎁 " + TT[0].replace("%o", B0.trial.open).replace("%t", B0.trial.total) + '</span><a href="' + SUB + '">' + TT[1] + " →</a>";
    var css = document.createElement("style");
    css.textContent = ".dabei-trial{position:sticky;top:0;z-index:9991;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;background:#FFF4CC;border-bottom:2px solid #F5B700;padding:8px 12px;font:600 14px/1.3 system-ui,sans-serif;color:#14213D}" +
      ".dabei-trial a{background:#F5B700;color:#14213D;border-radius:999px;padding:8px 14px;text-decoration:none;font-weight:800;min-height:40px;display:inline-flex;align-items:center}" +
      ".dabei-locked{margin:18px auto;max-width:760px;border:2px dashed #F5B700;border-radius:14px;padding:16px;background:#FFFBEA;font:15px/1.5 system-ui,sans-serif;color:#14213D}.dabei-locked li{opacity:.7}" +
      ".dabei-locked a{display:inline-block;margin-top:8px;background:#14213D;color:#fff;border-radius:999px;padding:10px 16px;text-decoration:none;font-weight:700}";
    document.head.appendChild(css);
    (document.body ? Promise.resolve() : new Promise(function (r) { document.addEventListener("DOMContentLoaded", r); })).then(function () {
      document.body.insertBefore(n, document.body.firstChild);
      // the locked chapters under the chapter cards of the book home, with the subscribe step
      var lockBox = function () {
        var cards = document.querySelector(".chapter-cards"); if (!cards || document.querySelector(".dabei-locked")) return;
        var box = document.createElement("div"); box.className = "dabei-locked";
        box.innerHTML = "<b>🔒 " + TT[2] + "</b><ul>" + B0.trial.locked.map(function (c) { return '<li lang="de">Kapitel ' + esc(c.kap) + ": " + esc(c.title_de) + "</li>"; }).join("") + '</ul><a href="' + SUB + '">' + TT[1] + " →</a>";
        cards.parentNode.insertBefore(box, cards.nextSibling);
      };
      lockBox(); new MutationObserver(lockBox).observe(document.body, { childList: true, subtree: true });
    });
  })();
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var T = {
    en: { next: "Next", back: "Back", nextCh: "Next chapter", prevCh: "Previous chapter", nextBook: "Next book", lib: "Library", done: "Book finished – well done!", yg: "Hear it in real videos (YouGlish)", kompass: "Grammar Compass: this topic step by step", expl: "Explanations",
      fb: "Short explanation of the topic (Grammar Compass)", vids: "Native speakers explain it", vidSame: "Video for this topic: see above", speed: "Speed", back5: "5 s back", a: "Set start of the sentence (A)", b: "Set end of the sentence (B)", loop: "Repeat A–B", rec: "Record yourself", stop: "Stop", me: "My voice", cmp: "Compare", noMic: "Microphone not available", recNote: "Mark a sentence with A and B, then record: the sentence plays and you speak along. Compare plays the original and then you.", cc: "German subtitles are switched on.", recOn: "Recording …", send: "Send to my trainer", sending: "Sending …", sent: "Sent ✓ Your trainer listens to it and answers in your messages on the platform.", sendLogin: "Please sign in on the platform in this browser first, then tap «Send» again.", sendPlan: "Sending recordings to your trainer is part of a subscription.", sendFail: "Not sent. Check your connection and tap «Send» again.", sendDup: "This recording was already sent.", sendMany: "You sent many recordings today. Please try again tomorrow.", sendBig: "This recording is too long to send. Record a shorter part (up to 2½ minutes).", recMax: "Stopped after 2½ minutes, the longest a recording can be." },
    ar: { next: "التالي", back: "السابق", nextCh: "الفصل التالي", prevCh: "الفصل السابق", nextBook: "الكتاب التالي", lib: "المكتبة", done: "أنهيت الكتاب – أحسنت!", yg: "اسمعها في فيديوهات حقيقية (YouGlish)", kompass: "بوصلة القواعد: هذا الموضوع خطوة بخطوة", expl: "لغة الشرح",
      fb: "شرح مختصر للموضوع (من بوصلة القواعد)", vids: "مدرّسون ألمان يشرحونها", vidSame: "فيديو هذا الموضوع موجود في الأعلى", speed: "السرعة", back5: "ارجع 5 ثوانٍ", a: "بداية الجملة (A)", b: "نهاية الجملة (B)", loop: "كرّر من A إلى B", rec: "سجّل صوتك", stop: "إيقاف", me: "صوتي", cmp: "قارن", noMic: "الميكروفون غير متاح", recNote: "حدّد جملة بـ A و B ثم سجّل: تعمل الجملة وأنت تتكلم معها. «قارن» يشغّل الأصل ثم صوتك.", cc: "الترجمة الألمانية تعمل.", recOn: "جارٍ التسجيل …", send: "أرسل للمدرّب", sending: "جارٍ الإرسال …", sent: "تم الإرسال ✓ سيسمعه المدرّب ويرد عليك في رسائلك على المنصة.", sendLogin: "سجّل الدخول على المنصة في نفس المتصفح أولًا، ثم اضغط «أرسل» مرة أخرى.", sendPlan: "إرسال التسجيلات للمدرّب جزء من الاشتراك.", sendFail: "لم يتم الإرسال. تحقق من الإنترنت واضغط «أرسل» مرة أخرى.", sendDup: "أُرسل هذا التسجيل من قبل.", sendMany: "أرسلت تسجيلات كثيرة اليوم. حاول غدًا.", sendBig: "هذا التسجيل طويل. سجّل جزءًا أقصر (حتى دقيقتين ونصف).", recMax: "توقّف التسجيل بعد دقيقتين ونصف، وهذا أقصى طول." },
    de: { next: "Weiter", back: "Zurück", nextCh: "Nächstes Kapitel", prevCh: "Voriges Kapitel", nextBook: "Nächstes Buch", lib: "Bibliothek", done: "Buch geschafft – super!", yg: "In echten Videos hören (YouGlish)", kompass: "Grammatik-Kompass: dieses Thema Schritt für Schritt", expl: "Erklärungen",
      fb: "Kurze Erklärung des Themas (Grammatik-Kompass)", vids: "Muttersprachler erklären es", vidSame: "Video zu diesem Thema: siehe oben", speed: "Tempo", back5: "5 s zurück", a: "Satzanfang setzen (A)", b: "Satzende setzen (B)", loop: "A–B wiederholen", rec: "Dich aufnehmen", stop: "Stopp", me: "Meine Stimme", cmp: "Vergleichen", noMic: "Mikrofon nicht verfügbar", recNote: "Markiere einen Satz mit A und B und nimm dich auf: Der Satz läuft und du sprichst mit. „Vergleichen“ spielt erst das Original, dann dich.", cc: "Deutsche Untertitel sind an.", recOn: "Aufnahme läuft …", send: "An meinen Trainer senden", sending: "Wird gesendet …", sent: "Gesendet ✓ Dein Trainer hört es an und antwortet dir in deinen Nachrichten auf der Plattform.", sendLogin: "Bitte melde dich zuerst in diesem Browser auf der Plattform an und tippe dann noch einmal auf «Senden».", sendPlan: "Aufnahmen an den Trainer senden ist Teil eines Abos.", sendFail: "Nicht gesendet. Prüfe deine Verbindung und tippe noch einmal auf «Senden».", sendDup: "Diese Aufnahme wurde schon gesendet.", sendMany: "Du hast heute schon viele Aufnahmen gesendet. Bitte morgen wieder.", sendBig: "Diese Aufnahme ist zu lang zum Senden. Nimm einen kürzeren Teil auf (bis 2½ Minuten).", recMax: "Nach 2½ Minuten gestoppt – länger kann eine Aufnahme nicht sein." }
  };
  var t = function (k) { return (T[lang] || T.en)[k]; };
  // the grammar lesson of the platform for a compass topic (public/learn/grammar.json); these topics have no lesson of their own
  var NOLES = "a1-praepositionen a1-praeteritum a1-es-gibt-man a1-vergleich a1-reflexiv a2-basis a2-modalverben a2-indirekte-fragen a2-relativsaetze a2-passiv a2-trennbar-lassen a2-wortbildung b1-kausal-konzessiv b1-als-ob b1-indirekte-rede b1-futur b1-wortbildung b1-satzstellung b1-redemittel b1-praep b2-konjunktiv2 b2-relativsaetze b2-verben-praep b2-temporal b2-wortbildung b2-reflexiv-lassen".split(" ");
  var LES = { en: ["Practise this rule on the platform", "After this chapter", "Do the same grammar as a lesson with a check, then go on with your course."], ar: ["تمرّن على هذه القاعدة في المنصة", "بعد هذا الفصل", "حلّ درس نفس القاعدة مع التصحيح، ثم أكمل مسار التعلّم."], de: ["Diese Regel auf der Plattform üben", "Nach diesem Kapitel", "Mach dieselbe Grammatik als Lektion mit Korrektur und geh dann im Kurs weiter."] };
  function lessonHref(topic) { return NOLES.indexOf(topic) < 0 ? MAINO + "/app/#gram/" + LEVEL + "/" + topic : ""; }
  var TABS = ["start", "video", "words", "grammar", "practice", "speak"], TABN = { start: "Start", video: "Video & Transkript", words: "Wortschatz", grammar: "Grammatik", practice: "Übungen", speak: "Sprechen" };

  // ---------- explanation language (data swap, then the page is drawn again) ----------
  function topicOf(ch, g) { return X && X.k && X.k[ch.kap + ":" + g.id]; }
  function apply() {
    var A = X && lang !== "en" ? X[lang] || {} : null, KX = (X && X.kx) || {};
    document.documentElement.classList.toggle("dabei-ar", lang === "ar");
    document.documentElement.classList.toggle("dabei-de", lang === "de");
    B.chapters.forEach(function (ch) {
      var k = ch.kap;
      if (ch._en === undefined) ch._en = ch.title_en;
      ch.title_en = !A ? ch._en : (A.t && A.t[k]) || (lang === "de" ? "" : ch._en);
      (ch.outcomes || []).forEach(function (o, i) { if (o._en === undefined) o._en = o.en; o.en = !A ? o._en : (A.o && A.o[k + ":" + i]) || (lang === "de" ? "" : o._en); });
      (ch.grammar || []).forEach(function (g) {
        if (!g._en) g._en = { title_en: g.title_en, explanation: g.explanation, pitfall: g.pitfall };
        var a = A && A.g && A.g[k + ":" + g.id], tp = A && !a && KX[topicOf(ch, g)];
        g._fb = !!(tp && tp["x_" + lang]);
        if (a) { g.title_en = lang === "de" ? (a.t && a.t !== g.title_de ? a.t : "") : a.t || g._en.title_en; g.explanation = a.x || g._en.explanation; g.pitfall = a.p || g._en.pitfall; }
        else if (g._fb) { g.title_en = lang === "de" ? "" : tp[lang] || g._en.title_en; g.explanation = tp["x_" + lang]; g.pitfall = tp["tip_" + lang] || ""; }
        else { g.title_en = g._en.title_en; g.explanation = g._en.explanation; g.pitfall = g._en.pitfall; }
      });
      (ch.vocabulary || []).forEach(function (v) {
        if (v._en === undefined) v._en = v.en;
        var a = A && A.v && (A.v[k + ":" + v.id] || A.v[v.de + "|" + v._en]);
        v.en = a || v._en;
      });
    });
  }
  function redraw() { stopVideo(); apply(); if (window.__eg && window.__eg.route) try { window.__eg.route(); } catch (e) {} }
  function setLang(l) { lang = l; try { localStorage.setItem(LKEY, l); } catch (e) {} redraw(); wBadge(); var k = $("#dabeiKb"); if (k) { k.remove(); kbButton(); } }
  fetch("/band" + NO + "/dabei.json", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    X = j || {}; apply(); switcher(); kbButton(); if (lang !== "en") redraw(); else decorate();
  }).catch(function () { X = {}; switcher(); });

  function switcher() {
    var nav = $(".topnav"); if (!nav || $("#dabeiLang")) return;
    var d = document.createElement("div"); d.id = "dabeiLang"; d.className = "dabei-lang"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Explanations · لغة الشرح · Erklärungen");
    d.innerHTML = '<button type="button" data-l="en" title="English">EN</button><button type="button" data-l="ar" title="العربي">ع</button><button type="button" data-l="de" title="Alles auf Deutsch">DE</button>';
    nav.appendChild(d);
    var mark = function () { $$("button", d).forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.l === lang)); }); };
    $$("button", d).forEach(function (b) { b.onclick = function () { setLang(b.dataset.l); mark(); }; });
    mark();
  }

  // ---------- native-speaker videos with shadowing tools ----------
  var YTP = null, cur = null;
  function ytReady() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    return YTP || (YTP = new Promise(function (res) {
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { try { if (prev) prev(); } catch (e) {} res(); };
      if (!document.getElementById("ytapi")) { var s = document.createElement("script"); s.id = "ytapi"; s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s); }
      var iv = setInterval(function () { if (window.YT && window.YT.Player) { clearInterval(iv); res(); } }, 300);
    }));
  }
  function mmss(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function stopVideo() {
    if (!cur) return;
    clearInterval(cur.iv); try { if (cur.rec && cur.rec.state === "recording") cur.rec.stop(); } catch (e) {}
    try { if (cur.stream) cur.stream.getTracks().forEach(function (x) { x.stop(); }); } catch (e) {}
    try { cur.p.destroy(); } catch (e) {}
    if (cur.box && document.body.contains(cur.box)) { var tl = $(".dv-tools", cur.box); if (tl) tl.hidden = true; poster(cur.box, cur.v); }
    cur = null;
  }
  function poster(box, v) {
    var stg = $(".dv-stage", box);
    stg.innerHTML = '<button type="button" class="dv-poster" style="background-image:url(https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg)" aria-label="▶ ' + esc(v.t) + '"><span aria-hidden="true">▶</span><em lang="de">' + esc(v.t) + "</em></button>";
    $(".dv-poster", stg).onclick = function () { play(box, v); };
  }
  function play(box, v) {
    stopVideo();
    var stg = $(".dv-stage", box), id = "dv" + Math.random().toString(36).slice(2, 9);
    stg.innerHTML = '<div class="dv-frame"><div id="' + id + '"></div></div>';
    var c = cur = { box: box, v: v, a: null, b: null, loop: false, blob: null, url: null };
    ytReady().then(function () {
      if (cur !== c) return;
      c.p = new window.YT.Player(id, { videoId: v.id,
        playerVars: { autoplay: 1, rel: 0, playsinline: 1, cc_load_policy: 1, cc_lang_pref: "de", hl: "de", modestbranding: 1, origin: location.origin },
        events: { onReady: function () { try { c.p.loadModule && c.p.loadModule("captions"); c.p.setOption && c.p.setOption("captions", "track", { languageCode: "de" }); } catch (e) {} } } });
      c.iv = setInterval(function () {
        if (!c.p || !c.p.getCurrentTime) return;
        var tm = c.p.getCurrentTime();
        if (c.loop && c.a != null && c.b != null && tm >= c.b) c.p.seekTo(c.a, true);
        if (c.until != null && tm >= c.until) { c.until = null; c.p.pauseVideo(); if (c.after) { var f = c.after; c.after = null; f(); } }
      }, 150);
      var tl = $(".dv-tools", box); tl.hidden = false; status(c);
    });
  }
  function status(c, msg) {
    var s = $(".dv-st", c.box); if (!s) return;
    s.textContent = msg || ((c.a != null ? "A " + mmss(c.a) : "") + (c.b != null ? " – B " + mmss(c.b) : "") + (c.loop ? " 🔁" : ""));
    $$(".dv-sp button", c.box).forEach(function (b) { b.setAttribute("aria-pressed", String(c.p && c.p.getPlaybackRate && +b.dataset.r === c.p.getPlaybackRate())); });
    var lb = $("[data-act=loop]", c.box); if (lb) lb.setAttribute("aria-pressed", String(!!c.loop));
    $$("[data-act=me],[data-act=cmp]", c.box).forEach(function (b) { b.disabled = !c.blob; });
    var sb = $("[data-act=send]", c.box); if (sb) sb.disabled = !c.blob || !!c.sending || c.sent === c.blob;
  }
  function tool(c, act, btn) {
    var p = c.p; if (!p || !p.getCurrentTime) return;
    var tm = p.getCurrentTime();
    if (act === "rate") { p.setPlaybackRate(+btn.dataset.r); setTimeout(function () { status(c); }, 200); return; }
    if (act === "back") { p.seekTo(Math.max(0, tm - 5), true); return; }
    if (act === "a") { c.a = tm; if (c.b != null && c.b <= c.a) c.b = null; }
    if (act === "b") { if (c.a == null || tm > c.a + 0.3) { c.b = tm; c.loop = c.a != null; } }
    if (act === "loop") { c.loop = !c.loop && c.a != null && c.b != null; if (c.loop) { p.seekTo(c.a, true); p.playVideo(); } }
    if (act === "rec") return record(c, btn);
    if (act === "send") return send(c);
    if (act === "me" && c.url) { new Audio(c.url).play(); return; }
    if (act === "cmp" && c.url) {
      var mine = function () { new Audio(c.url).play(); };
      if (c.a != null && c.b != null) { c.loop = false; p.seekTo(c.a, true); p.playVideo(); c.until = c.b; c.after = mine; } else mine();
    }
    status(c);
  }
  var MAXREC = +(window.DABEI_MAXREC || 150000);   // longest recording in ms (tests may shorten it)
  function record(c, btn) {
    if (c.rec && c.rec.state === "recording") { c.rec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { status(c, t("noMic")); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      if (cur !== c) { stream.getTracks().forEach(function (x) { x.stop(); }); return; }
      c.stream = stream; var parts = [], r, capped = false;
      try { r = new MediaRecorder(stream, { audioBitsPerSecond: 64000 }); } catch (e) { r = new MediaRecorder(stream); }
      c.rec = r; var cap = setTimeout(function () { if (r.state === "recording") { capped = true; r.stop(); } }, MAXREC);
      r.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      r.onstop = function () {
        clearTimeout(cap); stream.getTracks().forEach(function (x) { x.stop(); }); c.stream = null;
        if (c.url) URL.revokeObjectURL(c.url);
        c.blob = new Blob(parts, { type: r.mimeType || "audio/webm" }); c.url = URL.createObjectURL(c.blob); c.sent = null;
        btn.textContent = "" + t("rec"); btn.classList.remove("on"); status(c, capped ? t("recMax") : undefined);
      };
      r.start(); btn.textContent = "■ " + t("stop"); btn.classList.add("on"); status(c, t("recOn"));
      if (c.a != null && c.b != null) { c.loop = false; c.p.seekTo(c.a, true); c.p.playVideo(); c.until = c.b + 0.6; c.after = function () { if (r.state === "recording") r.stop(); }; }
      else c.p.pauseVideo();
    }).catch(function () { status(c, t("noMic")); });
  }
  // send the recording to the trainer: upload to the platform (private storage, tied to the signed-in student), then hand
  // it in as book shadowing; it appears in the trainer's review queue. The recording stays here, so «Send» can be retried.
  function send(c) {
    if (!c.blob || c.sending) return;
    var blob = c.blob, type = (blob.type || "audio/webm").split(";")[0];
    c.sending = true; status(c, t("sending"));
    var done = function (msg) { c.sending = false; status(c, msg); };
    var errOf = function (r, j) { var e = j && j.error; return r.status === 401 || (r.status === 403 && e !== "inactive" && e !== "audio" && e !== "preview") ? t("sendLogin") : r.status === 403 ? t("sendPlan") : r.status === 409 ? t("sendDup") : r.status === 429 ? t("sendMany") : r.status === 413 ? t("sendBig") : t("sendFail"); };
    var jx = function (r) { return r.json().catch(function () { return null; }).then(function (j) { return { r: r, j: j }; }); };
    fetch(MAINO + "/api/upload?kind=hw", { method: "POST", credentials: "include", headers: { "Content-Type": type }, body: blob }).then(jx).then(function (x) {
      if (!x.r.ok || !x.j || !x.j.key) return done(errOf(x.r, x.j));
      return fetch(MAINO + "/api/me/shadow", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audio_key: x.j.key, band: NO, book: B.book.code || "", chapter: c.box.dataset.ch || "", video: (c.v && c.v.t) || "", range: c.a != null && c.b != null ? mmss(c.a) + "–" + mmss(c.b) : "" }) }).then(jx).then(function (y) {
        if (!y.r.ok || !y.j || !y.j.ok) return done(errOf(y.r, y.j));
        c.sent = blob; done(t("sent"));
      });
    }).catch(function () { done(t("sendFail")); });
  }
  function videoBox(list, topic, ch) {
    var d = document.createElement("div"); d.className = "dabei-vid"; d.dataset.topic = topic; if (ch) d.dataset.ch = "Kapitel " + ch.kap + (ch.title_de ? " (" + ch.title_de + ")" : "");
    d.innerHTML = '<div class="dv-h"><b>' + esc(t("vids")) + "</b>" + (list.length > 1 ? '<span class="dv-tabs" role="tablist">' + list.map(function (v, i) { return '<button type="button" role="tab" data-i="' + i + '" aria-selected="' + (i ? "false" : "true") + '">' + (i + 1) + " · " + esc(v.c) + (v.d ? " · " + esc(v.d) : "") + "</button>"; }).join("") + "</span>" : "") + "</div>" +
      '<div class="dv-stage"></div>' +
      '<div class="dv-tools" hidden><span class="dv-sp" role="group" aria-label="' + esc(t("speed")) + '">' + [0.5, 0.75, 1, 1.25].map(function (r) { return '<button type="button" data-act="rate" data-r="' + r + '">' + r + "×</button>"; }).join("") + "</span>" +
      '<button type="button" data-act="back" title="' + esc(t("back5")) + '">⟲ 5s</button><button type="button" data-act="a" title="' + esc(t("a")) + '">A</button><button type="button" data-act="b" title="' + esc(t("b")) + '">B</button><button type="button" data-act="loop" title="' + esc(t("loop")) + '">🔁</button>' +
      '<button type="button" data-act="rec" class="dv-rec">' + esc(t("rec")) + '</button><button type="button" data-act="me" disabled>▶ ' + esc(t("me")) + '</button><button type="button" data-act="cmp" disabled>⇄ ' + esc(t("cmp")) + '</button><button type="button" data-act="send" class="dv-send" disabled>📤 ' + esc(t("send")) + '</button><span class="dv-st" role="status" aria-live="polite"></span>' +
      '<p class="dv-help">' + esc(t("recNote")) + "</p></div>" +
      '<p class="dv-cc">CC · ' + esc(t("cc")) + '</p>';
    var sel = 0;
    poster(d, list[0]);
    $$(".dv-tabs button", d).forEach(function (b) { b.onclick = function () { sel = +b.dataset.i; $$(".dv-tabs button", d).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); }); if (cur && cur.box === d) stopVideo(); poster(d, list[sel]); }; });
    $$(".dv-tools button", d).forEach(function (b) { b.onclick = function () { if (cur && cur.box === d) tool(cur, b.dataset.act, b); }; });
    return d;
  }

  // ---------- decorations after every drawing of the page ----------
  function here() { var m = (location.hash || "").match(/^#k(\d+)\/?(\w+)?/); if (!m) return null; var ch = B.chapters.filter(function (c) { return String(c.kap) === m[1]; })[0]; if (!ch) return null;
    var tab = ({ grammatik: "grammar", wortschatz: "words", uebungen: "practice", sprechen: "speak", transkript: "video" })[(m[2] || "").toLowerCase()] || m[2] || "start"; if (TABS.indexOf(tab) < 0) tab = "start"; return { ch: ch, tab: tab }; }
  function bookHref(no) { return "/band" + no + "/"; }
  // audit #37 / #66: the fixed headings of the book pages follow the chosen language (German stays next to it,
  // because it is the language being learned); the English-only "Editorial introduction" / "Format" labels too
  var UIL = {
    "Editorial introduction": { en: "About this video", ar: "عن هذا الفيديو", de: "Über dieses Video" },
    "Format:": { en: "Format:", ar: "الشكل:", de: "Format:" },
    "Original video dialogue": { en: "Original video dialogue", ar: "حوار الفيديو الأصلي", de: "Originaldialog aus dem Video" },
    "Sprech-Mission": { en: "Sprech-Mission · Speaking mission", ar: "Sprech-Mission · مهمة الكلام", de: "Sprech-Mission" },
    "Vorbereitung": { en: "Vorbereitung · Preparation", ar: "Vorbereitung · التحضير", de: "Vorbereitung" },
    "Satzanfänge": { en: "Satzanfänge · Sentence starters", ar: "Satzanfänge · بدايات جمل", de: "Satzanfänge" },
    "Checkliste": { en: "Checkliste · Checklist", ar: "Checkliste · قائمة المراجعة", de: "Checkliste" },
    "Aus dem Video": { en: "Aus dem Video · From the video", ar: "Aus dem Video · من الفيديو", de: "Aus dem Video" },
    "Neu geschrieben": { en: "Neu geschrieben · New examples", ar: "Neu geschrieben · أمثلة جديدة", de: "Neu geschrieben" },
    "Weitere Beispiele": { en: "Weitere Beispiele · More examples", ar: "Weitere Beispiele · أمثلة إضافية", de: "Weitere Beispiele" },
    "Im Video:": { en: "Im Video · In the video:", ar: "Im Video · في الفيديو:", de: "Im Video:" },
    "Hören & nachsprechen:": { en: "Hören & nachsprechen · Listen and repeat:", ar: "Hören & nachsprechen · اسمع وكرّر:", de: "Hören & nachsprechen:" }
  };
  // the notes under the tabs were English only: [how the English note starts, Arabic, German]
  var NOTES = [
    ["Transcript edited for reading", "النص منقّح ليسهل قراءته. اضغط على أي سطر لتنتقل إلى هذه اللحظة في الفيديو.", "Transkript zum Lesen bearbeitet. Klick auf eine Zeile, um im Video dorthin zu springen."],
    ["Closed exercises are checked", "التمارين المغلقة تُصحَّح تلقائيًا مع الشرح. في المهام المفتوحة اكتب إجابتك أولًا، ثم قارنها بالإجابة النموذجية.", "Geschlossene Übungen werden automatisch geprüft und erklärt. Bei offenen Aufgaben: erst schreiben, dann mit der Musterlösung vergleichen."],
    ["Neu geschrieben New dialogues", "حوارات جديدة كُتبت لهذا الكتاب، وليست من الفيديو.", "Neue Dialoge, für dieses Buch geschrieben – nicht aus dem Video."],
    ["Your recording stays on this device", "تسجيلك يبقى على هذا الجهاز. اضغط «Download» لتحفظه أو لترسله إلى مدرّبك. سيطلب المتصفح إذن استخدام الميكروفون.", "Deine Aufnahme bleibt auf diesem Gerät. Mit „Download“ kannst du sie speichern oder deinem Trainer schicken. Der Browser fragt nach dem Mikrofon."],
    ["Simple Leitner system", "البطاقات التي تعرفها تعود إليك بعد 1 أو 3 أو 7 أو 14 يومًا، والبطاقات التي لا تعرفها تعود إلى المربع الأول.", "Bekannte Karten kommen nach 1, 3, 7 oder 14 Tagen wieder; unbekannte gehen zurück in Fach 1."],
    ["Your progress is saved", "تقدّمك محفوظ في حسابك ويظهر على كل جهاز تفتح منه كتبك.", "Dein Fortschritt ist gespeichert und erscheint auf jedem Gerät, auf dem du deine Bücher öffnest."]
  ];
  var ARTN = { ar: ["مذكّر", "مؤنّث", "محايد", " · ☆ = احفظ الكلمة في «Meine Wörter» وفي البطاقات · 🔊 = اسمع الكلمة"], de: ["maskulin", "feminin", "neutral", " · ☆ = in „Meine Wörter“ und in den Karteikarten speichern · 🔊 = anhören"] };
  function uiNotes() {
    if (lang === "en") return;
    $$("p.notice").forEach(function (e) {
      if (e.dataset.dn) return; e.dataset.dn = "1";
      var k = e.textContent.replace(/\s+/g, " ").trim(), A = $$(".art", e);
      if (A.length === 3 && ARTN[lang]) {
        e.textContent = ""; A.forEach(function (x, i) { e.appendChild(x); e.appendChild(document.createTextNode(" " + ARTN[lang][i] + (i < 2 ? " · " : ARTN[lang][3]))); }); e.dir = lang === "ar" ? "rtl" : "ltr"; return;
      }
      var m = NOTES.filter(function (n) { return k.indexOf(n[0]) === 0; })[0]; if (!m) return;
      e.textContent = lang === "ar" ? m[1] : m[2]; e.dir = lang === "ar" ? "rtl" : "ltr"; e.lang = lang;
    });
  }
  // the line under the German instruction of an exercise: Arabic when we have it, nothing for a German reader
  var INS = { "Which word fits which sentence? Put it in the right form.": "أي كلمة تناسب كل جملة؟ اكتبها بالصيغة الصحيحة.",
    "Which word is missing? All sentences are from the film.": "أي كلمة ناقصة؟ كل الجمل من الفيلم." };   // instructions written by the Worker (wordBanks, filmGaps)
  function uiIns() {
    if (lang === "en") return; var I = (X && X.ar && X.ar.i) || {};
    $$(".ins-en").forEach(function (e) {
      if (e.dataset.di) return; e.dataset.di = "1";
      if (lang === "de") { if (e.previousElementSibling && e.previousElementSibling.classList.contains("ins")) e.hidden = true; return; }
      var a = I[e.textContent.trim()] || INS[e.textContent.trim()]; if (a) { e.textContent = a; e.dir = "rtl"; e.lang = "ar"; e.style.fontStyle = "normal"; }
    });
  }
  // The right option stands first in most books, so the options of a question are shown in another order: always the same one for the
  // same question. data-j, by which the answer is checked, stays with its button. "Both" and "none of them" stay last.
  function uiMix() {
    $$(".opts").forEach(function (g) {
      if (g.dataset.mx) return; g.dataset.mx = "1";
      var L = $$(".opt", g); if (L.length < 2 || !L.every(function (b) { return /^[a-f]\) /.test(b.textContent); })) return;
      var h = 2166136261, q = g.parentNode.textContent;
      for (var i = 0; i < q.length; i++) h = Math.imul(h ^ q.charCodeAt(i), 16777619) >>> 0;
      var n = L.length - (/^.\) (beide|both|none of)\b/i.test(L[L.length - 1].textContent) ? 1 : 0);
      for (i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; var j = h % (i + 1), x = L[i]; L[i] = L[j]; L[j] = x; }
      L.forEach(function (b, i) { b.textContent = "abcdef"[i] + b.textContent.slice(1); g.appendChild(b); });
    });
  }
  // «match» and «choose the meaning»: the meanings in Arabic. The value that is checked stays the original one; an exercise is only
  // changed when every choice has its own Arabic meaning
  function uiAnswers() {
    if (lang !== "ar") return; var A = (X && X.ar && X.ar.a) || {};
    $$(".ex[data-ex]").forEach(function (ex) {
      var m = A[ex.dataset.ex]; if (!m) return;
      $$("select option", ex).forEach(function (o) { if (!o.dataset.da && m[o.textContent]) { o.dataset.da = "1"; o.value = o.textContent; o.textContent = m[o.value]; o.dir = "rtl"; } });
      $$(".opts", ex).forEach(function (g) {
        if (g.dataset.da) return; g.dataset.da = "1";
        var L = $$(".opt", g), T = L.map(function (b) { return m[b.textContent.slice(3)]; });
        if (T.every(Boolean)) L.forEach(function (b, i) { b.textContent = b.textContent.slice(0, 3); var x = document.createElement("bdi"); x.dir = "rtl"; x.lang = "ar"; x.textContent = T[i]; b.appendChild(x); });
      });
      $$(".fb .why", ex).forEach(function (w) { var t = w.textContent.replace(/^\u2192 /, ""); if (m[t]) { w.textContent = "\u2190 " + m[t]; w.dir = "rtl"; w.lang = "ar"; } });
    });
  }
  function uiLabels() {
    $$(".tag, .mission h3, .mission h4, .notice > b, .card > b, p > b").forEach(function (e) {
      if (e.dataset.dl) return; var k = e.textContent.trim(), m = UIL[k]; if (!m) return;
      e.dataset.dl = "1"; e.textContent = m[lang] || m.en;
    });
  }
  // Arabic text with German examples: every German run gets its own left-to-right box, so «mach → machen-», «Es regnet.»
  // and «-st» keep their order and their signs at the right place
  var MIXRE = /-\([a-z]+\)[a-z]+|(?:(?<![\w\u0600-\u06FF])[-\u2013])?[A-Za-z\u00C0-\u024F\u1E9E](?:(?:[A-Za-z\u00C0-\u024F\u1E9E0-9 .,:;!?'\u2019"\u201C\u201D\u201E/+=&\u2026\u2190\u2192\u2013\u00AB\u00BB-]|\([^()\u0600-\u06FF]*\))*(?:[A-Za-z\u00C0-\u024F\u1E9E0-9]|(?<= )\([^()\u0600-\u06FF]+\)))?(?:[!?]| ?\u2026|\.(?=[)'"\u201D\u00BB])|-(?![\w\u00C0-\u024F]))*/g;
  function mixDir(root) {
    if (lang !== "ar") return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L = [], n;
    while ((n = w.nextNode())) { var p = n.parentElement; if (/[\u0600-\u06FF]/.test(n.data) && /[A-Za-z\u00C0-\u024F]/.test(n.data) && p && !p.closest("bdi,button,a,select,textarea,script,style,.dabei-vid")) L.push(n); }
    L.forEach(function (n) {
      var s = n.data, f = document.createDocumentFragment(), i = 0;
      s.replace(MIXRE, function (m, o) { f.appendChild(document.createTextNode(s.slice(i, o))); var b = document.createElement("bdi"); b.dir = "ltr"; b.textContent = m.replace(/\u2190/g, "\u2192"); f.appendChild(b); i = o + m.length; return m; });
      if (!i) return; f.appendChild(document.createTextNode(s.slice(i))); n.parentNode.replaceChild(f, n);
    });
  }
  function decorate() {
    try { uiMix(); uiLabels(); uiNotes(); uiIns(); uiAnswers(); var tb = $("#tabBody"); if (tb) mixDir(tb); } catch (e) {}
    var h = here(), body = $("#tabBody");
    if (!h || !body) return;
    var ch = h.ch, i = B.chapters.indexOf(ch), ti = TABS.indexOf(h.tab);
    if (cur && !document.body.contains(cur.box)) stopVideo();
    // words: save to my word bank, YouGlish
    if (h.tab === "words") wDecorate(ch, body);
    // (no links to outside sites: the 🔊 on every word plays our own recording)
    // grammar: short-explanation note, compass link, native-speaker videos (once per topic and chapter)
    if (h.tab === "grammar" && X) {
      var seen = {};
      $$(".gbox", body).forEach(function (box, j) {
        var g = ch.grammar[j]; if (!g) return;
        var topic = topicOf(ch, g), inner = $(".b", box) || box;
        if (g._fb && !$(".dabei-fb", box)) { var f = document.createElement("p"); f.className = "dabei-fb"; f.textContent = "ⓘ " + t("fb"); inner.insertBefore(f, inner.firstChild); }
        if (!topic) return;
        if (!$(".dabei-kp", box)) {
          var a = document.createElement("a"); a.className = "dabei-kp"; a.href = "/kompass/" + LEVEL.toLowerCase() + "?lang=" + lang + "#" + topic; a.target = "_blank"; a.rel = "noopener";
          a.textContent = "" + t("kompass"); inner.appendChild(a);
          if (lessonHref(topic)) { var le = document.createElement("a"); le.className = "dabei-kp dabei-les"; le.href = lessonHref(topic); le.textContent = "✍️ " + (LES[lang] || LES.en)[0]; inner.appendChild(document.createTextNode(" ")); inner.appendChild(le); }
        }
        var list = X.vids && X.vids[topic];
        if (!list || !list.length) return;
        if (seen[topic]) { if (!$(".dabei-vid,.dabei-vsame", box)) { var s = document.createElement("p"); s.className = "dabei-vsame"; s.textContent = "" + t("vidSame"); inner.appendChild(s); } return; }
        seen[topic] = 1;
        if (!$(".dabei-vid", box)) inner.appendChild(videoBox(list, topic, ch));
      });
    }
    // Weiter / Zurück
    if (!$(".dabei-next", body)) {
      var prev = ti > 0 ? { href: "#k" + ch.kap + "/" + TABS[ti - 1], txt: "← " + TABN[TABS[ti - 1]] } : i > 0 ? { href: "#k" + B.chapters[i - 1].kap + "/start", txt: "← " + t("prevCh") + " " + B.chapters[i - 1].kap } : null;
      var nxt, oi = ORDER.indexOf(NO);
      if (ti < TABS.length - 1) nxt = { href: "#k" + ch.kap + "/" + TABS[ti + 1], txt: t("next") + ": " + TABN[TABS[ti + 1]] + " →" };
      else if (i < B.chapters.length - 1) nxt = { href: "#k" + B.chapters[i + 1].kap + "/start", txt: t("nextCh") + " " + B.chapters[i + 1].kap + ": " + B.chapters[i + 1].title_de + " →" };
      else if (B.trial && B.trial.locked && B.trial.locked.length) nxt = { href: SUB, txt: "🔒 " + t("nextCh") + " " + B.trial.locked[0].kap + " – " + TT[1], ext: true };
      else if (oi >= 0 && oi < ORDER.length - 1) nxt = { href: bookHref(ORDER[oi + 1]), txt: "" + t("done") + " " + t("nextBook") + " →", ext: true };
      else nxt = { href: "/", txt: "" + t("done") + " ⌂ " + t("lib"), ext: true };
      var bar = document.createElement("nav"); bar.className = "dabei-next"; bar.setAttribute("aria-label", "Kapitel-Navigation");
      bar.innerHTML = (prev ? '<a class="btn sec" href="' + prev.href + '">' + esc(prev.txt) + "</a>" : "<span></span>") +
        '<span class="dabei-dots" aria-hidden="true">' + TABS.map(function (x, k) { return '<i class="' + (k === ti ? "on" : k < ti ? "past" : "") + '"></i>'; }).join("") + "</span>" +
        '<a class="btn" href="' + nxt.href + '">' + esc(nxt.txt) + "</a>";
      // the chapter is finished: its grammar as lessons of the platform, and the way back into the course
      if (X && ti === TABS.length - 1 && !$(".dabei-after", body)) {
        var LA = LES[lang] || LES.en, tps = []; (ch.grammar || []).forEach(function (g) { var tp = topicOf(ch, g); if (tp && lessonHref(tp) && !tps.some(function (y) { return y[0] === tp; })) tps.push([tp, g.title_de]); });
        var af = document.createElement("aside"); af.className = "dabei-after"; af.style.cssText = "margin:22px 0 8px;padding:14px 16px;border:2px solid #F5B700;border-radius:12px;background:#FFF9E6;color:#14213D";
        af.innerHTML = "<b>" + esc(LA[1]) + "</b><br><small>" + esc(LA[2]) + '</small><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' + tps.slice(0, 4).map(function (y) { return '<a class="btn sec" style="white-space:normal" href="' + lessonHref(y[0]) + '">✍️ <bdi lang="de">' + esc(y[1]) + "</bdi></a>"; }).join("") + '<a class="btn" href="' + MAINO + '/app/#learn">' + esc({ en: "Back to my course", ar: "العودة إلى مسار التعلّم", de: "Zurück zu meinem Kurs" }[lang] || "Back to my course") + (lang === "ar" ? " ←" : " →") + "</a></div>";
        body.appendChild(af);
      }
      // audit #16: a question about this chapter goes straight to the trainer chat on the platform, chapter already named
      if (!$(".dabei-ask", body)) {
        var AQ = { en: ["Stuck on something in this chapter?", "Ask your trainer", "Your trainer answers in the chat on the platform."], ar: ["هل هناك شيء غير واضح في هذا الفصل؟", "اسأل الترينر", "الترينر يرد عليك في رسائل المنصة."], de: ["Etwas in diesem Kapitel unklar?", "Frag deinen Trainer", "Dein Trainer antwortet im Chat auf der Plattform."] }[lang] || [];
        var hs = location.hostname, mainA = /^books\./.test(hs) ? "https://" + hs.slice(6) + "/app/" : "https://dabeideutsch.com/app/";
        var ref = (B.book.code || ("Band " + NO)) + " · Kapitel " + ch.kap + " (" + (ch.title_de || "") + ") · " + (TABN[TABS[ti]] || "") + ": ";
        var ask = document.createElement("aside"); ask.className = "dabei-ask";
        ask.style.cssText = "margin:22px 0 8px;padding:14px 16px;border:1.5px dashed #9bb59b;border-radius:12px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:#f7faf7";
        ask.innerHTML = '<span style="font-size:24px" aria-hidden="true">💬</span><span style="flex:1;min-width:180px"><b>' + esc(AQ[0]) + "</b><br><small>" + esc(AQ[2]) + '</small></span><a class="btn" href="' + mainA + "?ask=" + encodeURIComponent(ref) + '#msgs">' + esc(AQ[1]) + " →</a>";
        body.appendChild(ask);
      }
      body.appendChild(bar);
      $$("a", bar).forEach(function (a) { if (a.getAttribute("href").charAt(0) === "#") a.addEventListener("click", function () { setTimeout(function () { window.scrollTo(0, 0); }, 0); }); });
    }
  }
  // ---------- my word bank: save words from every book, review them with spaced repetition ----------
  // Saved per licence (all books together, /api/words) and in this browser. Each word: German, English and Arabic
  // meaning, example, book and chapter, Leitner box and next review date. Export for Anki as a tab-separated file.
  var WT = {
    en: { save: "Save word", saved: "Saved", saveAll: "Save all words of this chapter", review: "Review", due: "due", none: "No words due. Save words in the Words tab (☆) – they come back here at the right time.", show: "Show meaning", again: "Again", good: "Good", easy: "Easy", say: "Say it", heard: "Heard", ok: "Correct!", notQuite: "Not quite – listen and try again.", total: "words", learned: "learned", anki: "Export for Anki", remove: "Remove", close: "Close", title: "My words", allDone: "All done for now – great!", keys: "Keys: Space = show, 1 = again, 2 = good, 3 = easy", dict: "Dictionary (DWDS)", from: "from" },
    ar: { save: "احفظ الكلمة", saved: "محفوظة", saveAll: "احفظ كل كلمات هذا الفصل", review: "راجع", due: "عليك", none: "لا توجد كلمات للمراجعة الآن. احفظ كلمات من تبويب الكلمات (☆) وستعود إليك هنا في الوقت المناسب.", show: "أظهر المعنى", again: "مرة أخرى", good: "جيد", easy: "سهل", say: "انطقها", heard: "سمعت", ok: "صح!", notQuite: "ليس بعد – استمع وحاول مرة أخرى.", total: "كلمة", learned: "تم الحفظ", anki: "صدّر لـ Anki", remove: "احذفها", close: "إغلاق", title: "كلماتي", allDone: "أنهيت المراجعة – أحسنت!", keys: "الكيبورد: مسافة = المعنى، 1 = مرة أخرى، 2 = جيد، 3 = سهل", dict: "القاموس (DWDS)", from: "من" },
    de: { save: "Wort merken", saved: "Gemerkt", saveAll: "Alle Wörter dieses Kapitels merken", review: "Wiederholen", due: "fällig", none: "Keine Wörter fällig. Merke dir Wörter im Tab Wortschatz (☆) – sie kommen hier zur richtigen Zeit wieder.", show: "Bedeutung zeigen", again: "Nochmal", good: "Gut", easy: "Leicht", say: "Sprich es", heard: "Gehört", ok: "Richtig!", notQuite: "Noch nicht – hör zu und versuch es nochmal.", total: "Wörter", learned: "gelernt", anki: "Für Anki exportieren", remove: "Entfernen", close: "Schließen", title: "Meine Wörter", allDone: "Alles wiederholt – super!", keys: "Tasten: Leertaste = zeigen, 1 = nochmal, 2 = gut, 3 = leicht", dict: "Wörterbuch (DWDS)", from: "aus" }
  };
  var wt = function (k) { return (WT[lang] || WT.en)[k]; };
  var LBL = { 1: "A1.1", 2: "A1.2", 3: "A1.3", 4: "A1.4", 5: "A1.5", 6: "A2.1", 7: "A2.2", 8: "A2.3", 9: "A2.4", 10: "A2.5", 11: "A2.6", 21: "B1.1", 22: "B1.2", 23: "B1.3", 24: "B1.4", 25: "B1.5", 26: "B1.6", 27: "B1.7", 12: "B2.1", 13: "B2.2", 14: "B2.3", 15: "B2.4", 16: "B2.5" };
  var WK = "dabei-words", W = {}, IV = [0, 1, 2, 4, 8, 16, 32, 64], DAY = 864e5, wPush = 0;
  try { W = JSON.parse(localStorage.getItem(WK) || "{}") || {}; } catch (e) { W = {}; }
  var live = function () { return Object.keys(W).filter(function (id) { return !W[id].x; }); };
  var dueList = function () { var n = Date.now(); return live().filter(function (id) { return (W[id].due || 0) <= n; }).sort(function (a, b) { return (W[a].due || 0) - (W[b].due || 0); }); };
  function wStore(push) {
    try { localStorage.setItem(WK, JSON.stringify(W)); } catch (e) {}
    wBadge();
    if (push) { clearTimeout(wPush); wPush = setTimeout(wSync, 1500); }
  }
  function wMerge(remote) { var ch = false; Object.keys(remote || {}).forEach(function (id) { var r = remote[id]; if (r && (!W[id] || (r.u || 0) > (W[id].u || 0))) { W[id] = r; ch = true; } }); return ch; }
  function wSync() {
    return fetch("/api/words", { credentials: "same-origin", cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.ok) return;
      // another licence signed in on this browser (SYNC-01): park the earlier student's words, never merge them
      if (j.who) {
        var ow = null; try { ow = localStorage.getItem(WK + ":who"); } catch (e) {}
        if (ow && ow !== j.who) {
          try { localStorage.setItem(WK + "@" + ow, JSON.stringify(W)); } catch (e) {}
          var st = null; try { st = JSON.parse(localStorage.getItem(WK + "@" + j.who) || "null"); localStorage.removeItem(WK + "@" + j.who); } catch (e) {}
          W = st || {}; wStore(false);
        }
        try { localStorage.setItem(WK + ":who", j.who); } catch (e) {}
      }
      var rw = (j.data && j.data.w) || {}, mine = Object.keys(W).some(function (id) { return !rw[id] || (W[id].u || 0) > (rw[id].u || 0); });
      if (wMerge(rw)) wStore(false);
      if (mine) return fetch("/api/words", { method: "PUT", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data: { w: W }, updated: Date.now() }) });
    }).catch(function () {});
  }
  function wid(ch, v) { return NO + ":" + ch.kap + ":" + v.id; }
  function arOf(ch, v) { var A = X && X.ar && X.ar.v; return (A && (A[ch.kap + ":" + v.id] || A[v.de + "|" + (v._en || v.en)])) || ""; }
  function wAdd(ch, v) {
    var id = wid(ch, v), o = W[id];
    if (o && !o.x) return;
    W[id] = { de: v.de, art: v.article || "", pl: v.plural || "", en: v._en || v.en || "", ar: arOf(ch, v), ex: v.example_new || (v.example_video && v.example_video.text) || "", b: NO, k: ch.kap, box: 0, due: Date.now(), u: Date.now() };
  }
  function wDel(id) { if (W[id]) { W[id] = { x: 1, u: Date.now() }; } }
  function wShown(o) { return (o.art ? o.art + " " : "") + o.de; }
  function wBadge() {
    var b = $("#dabeiRev"); if (!b) return;
    var n = dueList().length; b.innerHTML = "<span>" + esc(wt("review")) + "</span>" + (n ? " <b>" + n + "</b>" : "");
    b.title = wt("title") + " · " + live().length + " " + wt("total") + (n ? " · " + n + " " + wt("due") : "");
  }
  // Kursbuch: the licensed course book pages of this band (shown when the band has some)
  function kbButton() {
    var nav = $(".topnav"); if (!nav || !X || !X.kb || $("#dabeiKb")) return;
    var a = document.createElement("a"); a.id = "dabeiKb"; a.className = "dabei-rev dabei-kb"; a.href = "/band" + NO + "/kursbuch";
    // a separate book of its own publisher (Schubert-Verlag), not part of the Easy German book: say which one
    var kbT = NO <= 5 ? "Begegnungen A1+" : NO <= 11 ? "Begegnungen A2+" : NO <= 16 ? "Erkundungen B2" : "Begegnungen B1+";
    a.textContent = "" + kbT;
    a.dir = "ltr";
    a.title = kbT + " (Schubert-Verlag) · " + X.kb + " " + ({ en: "units", ar: "وحدة", de: "Einheiten" }[lang] || "units");
    nav.insertBefore(a, $("#dabeiRev") || $("#dabeiLang") || null);
  }
  // one delegated handler: the review opens from whatever #dabeiRev is in the page now (a nav re-drawn after load included)
  document.addEventListener("click", function (e) { var b = e.target && e.target.closest && e.target.closest("#dabeiRev"); if (b && !b.onclick) review(); });
  function wButton() {
    var nav = $(".topnav"), ex = $("#dabeiRev");
    if (ex) { if (!ex.onclick) { ex.onclick = review; wBadge(); } return; }   // a button already in the page (saved page, re-drawn nav) gets its handler too
    if (!nav) return;
    var b = document.createElement("button"); b.type = "button"; b.id = "dabeiRev"; b.className = "dabei-rev"; b.onclick = review;
    nav.insertBefore(b, $("#dabeiLang") || null); wBadge();
  }
  // natural German recordings from dabeideutsch.com (the same voices as the student app); browser voice when a word has none
  if (!window.DSpeak && /(^|\.)dabeideutsch\.com$/.test(location.hostname) && !document.getElementById("dabeiVoice")) { var vsc = document.createElement("script"); vsc.id = "dabeiVoice"; vsc.async = true; vsc.src = "https://dabeideutsch.com/test/speak.js"; document.head.appendChild(vsc); }
  // the book's own recordings (book_voice.py): one MP3 per chapter + a map sentence -> [file, start, length]
  (function () {
    var bm = location.pathname.match(/^\/band(\d+)\//); if (!bm || window.DabeiSay) return;
    var MAP = null, ctx = null, bufs = {}, run = 0, src = null;
    fetch("/_dabei/v/band" + bm[1] + ".json", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { MAP = j; }).catch(function () {});
    var AB = /^(?:[A-Za-zÄÖÜäöü]|\d+|usw|bzw|ca|Dr|Nr|Str|Hr|Fr|Prof|etc|ggf|evtl|inkl|vgl|Tel|Mio|Mrd|St|Std|Min|Jh|Abs|bspw|zzgl|Mo|Di|Mi|Do|Sa)$/;
    var clean = function (t) { return String(t || "").replace(/\s+/g, " ").trim(); };
    var split = function (t) { t = clean(t); var out = [], re = /[.!?…]+["“”»«)']*(?= |$)/g, s = 0, m;
      while ((m = re.exec(t))) { var end = m.index + m[0].length; if (m[0] === "." && AB.test(t.slice(s, m.index).split(" ").pop())) continue; out.push(t.slice(s, end).trim()); s = end; }
      if (t.slice(s).trim()) out.push(t.slice(s).trim()); return out.filter(function (x) { return /[A-Za-zÄÖÜäöüß0-9]/.test(x); }); };
    var key = function (t) { var h = 0x811c9dc5; for (var c of clean(t)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16).padStart(8, "0"); };
    var buf = function (f) { return bufs[f] || (bufs[f] = fetch("/_dabei/v/band" + bm[1] + "/" + f).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (a) { return new Promise(function (ok, no) { ctx.decodeAudioData(a, ok, no); }); }).catch(function (e) { delete bufs[f]; throw e; })); };
    var stop = function () { run++; try { src && src.stop(); } catch (e) {} src = null; };
    window.DabeiSayStop = stop;
    window.DabeiSay = function (t) {
      if (!MAP || !window.AudioContext && !window.webkitAudioContext) return false;
      var segs = split(t).map(function (p) { return MAP.k[key(p)]; }); if (!segs.length || segs.some(function (x) { return !x; })) return false;
      try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); } catch (e) { return false; }
      stop(); try { window.speechSynthesis && speechSynthesis.cancel(); window.DSpeak && DSpeak.stop(); } catch (e) {}
      var my = run, i = 0;
      var next = function () { if (my !== run || i >= segs.length) return; var g = segs[i++];
        buf(MAP.f[g[0]]).then(function (b) { if (my !== run) return; src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination);
          src.onended = function () { setTimeout(next, 160); }; src.start(0, Math.max(0, g[1] - 0.04), g[2] + 0.1); }).catch(function () {}); };
      next(); return true;
    };
  })();
  function speak(txt) {
    if (window.DabeiSay && window.DabeiSay(txt)) return;
    if (window.DSpeak) return window.DSpeak.speak([["N", txt]], 0.9);
    try { var s = window.speechSynthesis; if (!s) return; s.cancel(); var u = new SpeechSynthesisUtterance(txt); u.lang = "de-DE"; u.rate = 0.9;
      var de = (s.getVoices() || []).filter(function (x) { return /^de(-|_|$)/i.test(x.lang); })[0]; if (de) u.voice = de; s.speak(u); } catch (e) {}
  }
  var norm = function (s) { return String(s || "").toLowerCase().replace(/^(sich|der|die|das)\s+/, "").replace(/[^a-zäöüß ]/g, " ").replace(/\s+/g, " ").trim(); };
  function listen(o, out) {
    var R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return;
    var r = new R(); r.lang = "de-DE"; r.maxAlternatives = 5; r.interimResults = false;
    out.textContent = "…";
    r.onresult = function (e) {
      var alts = Array.prototype.slice.call(e.results[0]).map(function (a) { return a.transcript; }), want = norm(o.de).split(/[ ,/(]/)[0];
      var hit = alts.some(function (a) { return norm(a).split(" ").indexOf(want) >= 0 || norm(a) === norm(o.de); });
      out.textContent = (hit ? "✓ " + wt("ok") : "🔁 " + wt("notQuite")) + " · " + wt("heard") + ": „" + alts[0] + "“";
      if (!hit) speak(o.de);
    };
    r.onerror = function () { out.textContent = ""; };
    try { r.start(); } catch (e) {}
  }
  function grade(id, g) {
    var o = W[id]; if (!o) return;
    if (g === 0) { o.box = 0; o.due = Date.now() + 10 * 6e4; }
    else { o.box = Math.min(IV.length - 1, (o.box || 0) + g); o.due = Date.now() + IV[o.box] * DAY; }
    o.u = Date.now(); wStore(true);
  }
  function anki() {
    var rows = live().map(function (id) { var o = W[id], m = lang === "ar" && o.ar ? o.ar + " — " + o.en : o.en;
      return [wShown(o) + (o.pl ? " (Pl. " + o.pl + ")" : ""), m, o.ex, "dabei-deutsch Band" + o.b + " Kap" + o.k].map(function (x) { return String(x || "").replace(/[\t\r\n]+/g, " "); }).join("\t"); });
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["#separator:tab\n#html:false\n#tags column:4\n" + rows.join("\n") + "\n"], { type: "text/tab-separated-values;charset=utf-8" }));
    a.download = "dabei-woerter.txt"; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function review() {
    if ($("#dabeiReview")) return;
    var d = document.createElement("div"); d.id = "dabeiReview"; d.className = "dabei-rv"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", wt("title"));
    d.innerHTML = '<div class="rv-box"><div class="rv-h"><b>' + esc(wt("title")) + '</b><span class="rv-stat"></span><button type="button" class="rv-x" aria-label="' + esc(wt("close")) + '">✕</button></div><div class="rv-body"></div>' +
      '<div class="rv-f"><button type="button" class="rv-anki">⬇ ' + esc(wt("anki")) + '</button><small>' + esc(wt("keys")) + "</small></div></div>";
    document.body.appendChild(d);
    var body = $(".rv-body", d), q = dueList(), cur2 = null, shown = false, prevFocus = document.activeElement;
    var close = function () { document.removeEventListener("keydown", key); d.remove(); try { if (window.DSpeak) window.DSpeak.stop(); window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} if (prevFocus && prevFocus.focus) prevFocus.focus(); };
    var stat = function () { var l = live(); $(".rv-stat", d).textContent = l.length + " " + wt("total") + " · " + l.filter(function (id) { return (W[id].box || 0) >= 5; }).length + " " + wt("learned") + " · " + q.length + " " + wt("due"); };
    function next() {
      shown = false; stat();
      if (!q.length) { body.innerHTML = '<p class="rv-empty">' + esc(live().length ? wt("allDone") : wt("none")) + "</p>"; cur2 = null; return; }
      cur2 = q[0]; var o = W[cur2], word = o.de.replace(/^(sich|der|die|das)\s+/i, "").split(/[ ,/(]/)[0];
      var mean = lang === "ar" ? (o.ar || o.en) : o.en;
      body.innerHTML = '<div class="rv-card"><p class="rv-src">' + esc(wt("from")) + " " + esc(LBL[o.b] || "Band " + o.b) + " · Kap. " + esc(o.k) + "</p>" +
        '<p class="rv-de" lang="de">' + esc(wShown(o)) + (o.pl ? ' <small>(Pl. ' + esc(o.pl) + ")</small>" : "") + "</p>" +
        '<div class="rv-tools"><button type="button" data-a="hear">🔊</button>' + ((window.SpeechRecognition || window.webkitSpeechRecognition) ? '<button type="button" data-a="say">' + esc(wt("say")) + "</button>" : "") +
        "</div>" +
        '<p class="rv-said" role="status" aria-live="polite"></p>' +
        '<div class="rv-back" hidden><p class="rv-m"' + (lang === "ar" && o.ar ? ' dir="rtl" lang="ar"' : "") + ">" + esc(mean) + "</p>" + (o.ex ? '<p class="rv-ex" lang="de">„' + esc(o.ex) + "“</p>" : "") + "</div>" +
        '<div class="rv-act"><button type="button" class="btn rv-show">' + esc(wt("show")) + "</button></div>" +
        '<div class="rv-act rv-grade" hidden><button type="button" class="btn sec" data-g="0">1 · ' + esc(wt("again")) + '</button><button type="button" class="btn" data-g="1">2 · ' + esc(wt("good")) + '</button><button type="button" class="btn sec" data-g="2">3 · ' + esc(wt("easy")) + "</button></div>" +
        '<button type="button" class="rv-del">🗑 ' + esc(wt("remove")) + "</button></div>";
      $("[data-a=hear]", body).onclick = function () { speak(o.de); };
      var sb = $("[data-a=say]", body); if (sb) sb.onclick = function () { listen(o, $(".rv-said", body)); };
      $(".rv-show", body).onclick = reveal;
      $$(".rv-grade button", body).forEach(function (b) { b.onclick = function () { rate(+b.dataset.g); }; });
      $(".rv-del", body).onclick = function () { wDel(cur2); wStore(true); q.shift(); decorate(); next(); };
      $(".rv-show", body).focus();
    }
    function reveal() { if (!cur2 || shown) return; shown = true; $(".rv-back", body).hidden = false; $(".rv-show", body).parentNode.hidden = true; $(".rv-grade", body).hidden = false; speak(W[cur2].de); $(".rv-grade [data-g='1']", body).focus(); }
    function rate(g) { if (!cur2) return; grade(cur2, g); q.shift(); if (g === 0) q.push(cur2); next(); }
    function key(e) {
      if (e.key === "Escape") return close();
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if ((e.key === " " || e.key === "Enter") && !shown && cur2) { e.preventDefault(); reveal(); }
      else if (shown && /^[123]$/.test(e.key)) rate(+e.key - 1);
    }
    document.addEventListener("keydown", key);
    $(".rv-x", d).onclick = close; d.onclick = function (e) { if (e.target === d) close(); };
    $(".rv-anki", d).onclick = anki;
    next();
    wSync().then(function () { if (!cur2 && $("#dabeiReview")) { q = dueList(); next(); } });
  }
  // picture dictionary (10_platform/tools/art_import.py): words without a photo from the video; WA tells the meaning when a word has several
  var WP = "abfahrt absender abstellkammer adventskalender altbau ampel ananas ankunft anzeigetafel aprikose arbeitsplatte ast aubergine aufstrich aussicht ausweis autobahn automat backenzahn bauch baumarkt baumwolle beamer becher benzin bildschirm birne blinker boden bordrestaurant bratkartoffeln brieftasche bruch buegeleisen buehne butterbrot computer dach dachterrasse decke denkmal dusche ehepaar ei eichhoernchen eimer einbahnstrasse einkaufsliste einschreiben einschulung eiswuerfel eiszapfen erde etikett fahrplan farbe feder feld fernglas fernseher festplatte fieber finger foto frischkaese futter gangschaltung garderobe gardine gartenmoebel gebirge geburtstagskarte gefrierfach gegensprechanlage geldautomat gemaelde gepaeck gepaeckablage gepaecktraeger geruest geschirr gesicht getraenk giesskanne guertel haar haarschnitt haarspange hafermilch hals halsband halsschmerzen handschuhfach harke hauptbahnhof hauseingang heizkoerper hemd herbst himbeere himmel hochbeet hochhaus holz honig hosentasche hubschrauber hundeleine husten innenhof innenstadt kamm kaninchen karteikarte kassenbon kehrblech keller kinderwagen kiosk klappfahrrad kleber kleid kleidung kleingeld knospe kochloeffel koerper kofferraum konferenzraum konzert kopfschmerzen kraehe krankenhaus krawatte kreuzung kuechenuhr kugelschreiber kunde kuscheltier kuvert ladegeraet laden lappen lastenrad laub lautsprecher leinwand leiter lenkrad lieferbote lippe loch loewe magen mahlzeit markt mehrkornbroetchen mensa messer mietvertrag mikrowelle milchkaffee moebel moewe mohnschnecke motorhaube muecke muelltrennung nachmittag nachttisch nagel nase notruf oeffnungszeiten ohr orange orangensaft paeckchen papier parkluecke pfandflasche pfanne pfeil pfirsich pflaster pfote pollenflug preis rasen rasierer rechnung rechtsanwaeltin regenjacke regionalzug reifen reisepass rock roentgenbild rosenkohl rosine ruecken sattel schatten schatz schaufel scheibe scheibenwischer scheinwerfer schlagzeug schlauch schliessfach schluesselbund schmetterling schneeballschlacht schneeflocke schneekugel schneidebrett schreibwaren schrippe schueler schuerze schuessel schwester seife serviette skulptur sofa sonnenaufgang sonnenbrand sonnenbrille sonnenhut spachtel spaeti sperrmuell spielfigur spielzeug sporthalle spuele spuelmittel stadt steckdose stift stirn stoff stromausfall tacker tal taschentuch tastatur telefonzelle ticket tier tisch tomate traene tresen trichter tuerknauf turm ufer verband vitrine vorspeise waage walnuss waschbecken waschmittel wasserkocher weg weihnachten werbeplakat weste windschutzscheibe wohnmobil wohnzimmer wolke wuerfel zahnreinigung zange zeigefinger zeugnis ziege zimmerschluessel zugbegleiter zutat", WA = { decke: /^(?!.*ceiling).*blanket/i, abfahrt: /^(?!.*exit)/i, geschirr: /^(?!.*harness)/i, schatz: /^(?!darling)/i, leiter: /ladder/i, verband: /bandag|dressing/i, preis: /price|cost/i, scheibe: /slice/i, bruch: /fractur|break|broken/i, erde: /earth/i, weg: /way|path/i, feder: /feather/i, boden: /floor/i, becher: /cup|tub|pot/i, stoff: /fabric|cloth/i, turm: /tower/i, ticket: /ticket/i };
  function wPic(v) { var m = String(v.de).match(/^(?:(?:der|die|das) )?([A-ZÄÖÜ][a-zäöüß]+)(?=$|[,/(]| [/(])/); if (!m) return "";
    var k = m[1].toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss"); return (" " + WP + " ").indexOf(" " + k + " ") > -1 && (!WA[k] || WA[k].test(v.en || "")) ? "/_dabei/words/" + k + ".webp" : ""; }
  function wDecorate(ch, body) {
    $$(".vcard", body).forEach(function (c, j) {
      var v = ch.vocabulary[j]; if (!v) return;
      if (!$(".vphoto", c)) { var wp = wPic(v), im; if (wp) { im = document.createElement("img"); im.className = "vphoto dabei-wp"; im.alt = ""; im.loading = "lazy"; im.onerror = function () { this.remove(); }; im.src = wp; c.insertBefore(im, c.firstChild); } }
      var id = wid(ch, v), on = W[id] && !W[id].x, b = $(".dabei-save", c);
      if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "btn sm sec dabei-save";
        b.onclick = function () { if (W[id] && !W[id].x) wDel(id); else wAdd(ch, v); wStore(true); wDecorate(ch, body); };
        var acts = $(".acts", c); (acts || c).appendChild(b); }
      var lbl = (on ? "★ " + wt("saved") : "☆ " + wt("save"));
      if (b.textContent !== lbl) { b.textContent = lbl; b.setAttribute("aria-pressed", String(!!on)); }
    });
    if (!$(".dabei-wbar", body) && ch.vocabulary && ch.vocabulary.length) {
      var bar = document.createElement("div"); bar.className = "dabei-wbar";
      bar.innerHTML = '<button type="button" class="btn sm sec" data-a="all">★ ' + esc(wt("saveAll")) + '</button><button type="button" class="btn sm" data-a="rev">' + esc(wt("review")) + "</button>";
      $("[data-a=all]", bar).onclick = function () { ch.vocabulary.forEach(function (v) { wAdd(ch, v); }); wStore(true); wDecorate(ch, body); };
      $("[data-a=rev]", bar).onclick = review;
      var first = $(".vcard", body); if (first && first.parentNode) first.parentNode.insertBefore(bar, first); else body.insertBefore(bar, body.firstChild);
    }
  }
  wSync().then(wBadge);
  if (qs.get("review") === "1") setTimeout(function () { wButton(); review(); }, 600);

  // ---------- phones and tablets (audit #63, #64, #72) ----------
  // 1) up to 1100 px the chapter list becomes the ☰ drawer, so the video and the transcript keep a readable width;
  // 2) up to 900 px the transcript moves directly under the video (its own scroll box, can be folded) instead of
  //    below all the exercises; 3) a fixed bottom bar keeps "Next" in reach on every screen.
  var MT = { en: ["Transcript", "Show", "Hide", "Next"], ar: ["الترانسكريبت", "عرض", "إخفاء", "التالي"], de: ["Transkript", "zeigen", "ausblenden", "Weiter"] }[lang] || ["Transcript", "Show", "Hide", "Next"];
  (function () {
    var css = document.createElement("style");
    css.textContent = "@media (max-width:1100px) and (min-width:901px){.layout{grid-template-columns:1fr!important}.sidebar{position:fixed!important;left:0;top:52px;width:86vw;max-width:330px;z-index:30;transform:translateX(-105%);transition:transform .2s;box-shadow:0 0 30px rgba(0,0,0,.3);max-height:calc(100vh - 60px);overflow:auto}.sidebar.open{transform:none}.menu-btn{display:inline-block!important}}" +
      ".dabei-txm{margin:12px 0;border:1.5px solid #cfd8cf;border-radius:12px;background:#fff;overflow:hidden}.dabei-txm>.dabei-txh{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;font-weight:700;background:#f4f7f4}" +
      ".dabei-txm>.dabei-txh button{font:600 14px system-ui,sans-serif;border:1px solid #1E5631;background:#fff;color:#1E5631;border-radius:999px;padding:6px 14px;min-height:36px}" +
      ".dabei-txm .transcript{max-height:46vh!important;overflow:auto!important;padding:0 10px}.dabei-txm.fold .transcript,.dabei-txm.fold .toggles,.dabei-txm.fold .notice{display:none}" +
      ".dabei-txm .seg{opacity:1!important}.dabei-dock{display:flex}.dabei-dock .dabei-nx{background:#F5B700!important;color:#0B1222!important;margin-inline-start:auto;max-width:56vw;min-width:0}@media(max-width:560px){.dabei-dock .dabei-nx{max-width:none}}.dabei-dock .dabei-nx{flex-direction:column;align-items:stretch;justify-content:center;line-height:1.3}.dabei-nx span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}" +
      "@media (min-width:901px){.dabei-home{left:0;right:0;bottom:0;inset-inline-start:0;padding:8px 18px;background:rgba(255,255,255,.97);box-shadow:0 -2px 12px rgba(0,0,0,.12)}body{padding-bottom:64px}.sidebar{max-height:calc(100vh - 128px)!important}}" +
      "@media (max-width:900px){.dabei-home{left:0;right:0;bottom:0;inset-inline-start:0;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);box-shadow:0 -2px 12px rgba(0,0,0,.12);border-radius:0}.dabei-home a{padding:10px 12px;font-size:13px}body{padding-bottom:76px}}";
    document.head.appendChild(css);
  })();
  function mobileLayout() {
    var wrap = $(".player-wrap"), pl = wrap && $(".player", wrap), col = wrap && wrap.children[1];
    if (wrap && pl && col && !col.classList.contains("dabei-txm") && $(".transcript", col) && matchMedia("(max-width:900px)").matches) {
      var anchor = $(".pctl", pl) || $(".ratio", pl);
      col.classList.add("dabei-txm");
      var h = document.createElement("div"); h.className = "dabei-txh"; h.innerHTML = "<span>📜 " + esc(MT[0]) + '</span><button type="button" aria-expanded="true">' + esc(MT[2]) + "</button>";
      col.insertBefore(h, col.firstChild);
      $("button", h).onclick = function () { var f = col.classList.toggle("fold"); this.textContent = f ? MT[1] : MT[2]; this.setAttribute("aria-expanded", String(!f)); };
      if (anchor && anchor.nextSibling) pl.insertBefore(col, anchor.nextSibling); else pl.appendChild(col);
    }
    // the sticky "Next": a copy of the chapter navigation's next link in the bottom bar
    var home = $(".dabei-home"), nx = $(".dabei-next a.btn:last-child");
    if (home) {
      var f = $(".dabei-nx", home);
      if (!nx) { if (f) f.remove(); return; }
      if (!f) { f = document.createElement("a"); f.className = "dabei-nx"; home.appendChild(f); home.classList.add("dabei-dock");
        f.addEventListener("click", function () { if ((f.getAttribute("href") || "").charAt(0) === "#") setTimeout(function () { window.scrollTo(0, 0); }, 0); }); }
      if (f.getAttribute("href") !== nx.getAttribute("href")) { f.setAttribute("href", nx.getAttribute("href")); var tx = nx.textContent.replace(/^(Next|Weiter|التالي)\s*:\s*/, MT[3] + ": ").replace(/\s*→\s*$/, ""), cu = tx.indexOf(":"), ra = /^[\u0600-\u06FF]/.test(tx);
        f.textContent = ""; [[cu < 0 ? tx : tx.slice(0, cu) + (ra ? " ←" : " →"), ra ? "rtl" : "ltr"], [cu < 0 ? "" : tx.slice(cu + 1).trim(), "ltr"]].forEach(function (q) { if (!q[0]) return; var sp = document.createElement("span"); sp.dir = q[1]; sp.textContent = q[0]; f.appendChild(sp); }); f.title = nx.textContent; }
    }
  }
  // ---------- «Sätze bauen»: other orders that are correct German too ("Pizza ist …" / "… ist Pizza"), read by hand for every sentence
  // without a hint at its first word; "book:chapter:exercise:item" -> numbers of the chips ----------
  var ORD = {"1:2:e7:3":["0-4-1-2-3"],"1:6:e7:0":["2-0-1"],"1:7:e7:1":["2-3-1-0","0-3-1-2"],"1:8:e7:0":["1-3-0-2"],"1:8:e7:1":["2-0-3-1-4"],"1:8:e7:2":["2-3-4-0-1"],"1:8:e7:3":["0-3-1-2","2-3-1-0"],"1:9:e6:1":["3-0-2-1"],"1:9:e6:3":["3-0-2-1","1-0-3-2"],"1:10:e7:1":["0-2-3-1","2-3-1-0"],"1:10:e7:2":["0-1-2-3","3-1-2-0"],"1:11:e7:0":["1-3-0-2"],"1:11:e7:2":["0-1-2"],"1:11:e7:3":["1-3-0-2"],"2:1:e8:1":["3-2-4-1-0","0-4-1-3-2"],"2:1:e8:2":["0-2-3-1"],"2:2:e7:1":["3-0-4-1-2","3-0-1-2-4"],"2:3:e7:1":["0-3-1-2"],"2:3:e7:2":["0-1-3-2","2-1-3-0"],"2:4:e7:0":["0-3-1-2"],"2:4:e7:1":["0-3-2-1"],"2:4:e7:2":["1-0-2"],"2:5:e6:0":["2-3-1-0","0-3-1-2"],"2:5:e6:2":["2-1-0"],"2:7:e8:3":["2-1-4-0-3"],"2:8:e6:0":["3-4-2-1-0","0-2-1-3-4"],"2:11:e7:1":["0-4-2-3-1","3-1-4-2-0","0-3-1-4-2","2-4-3-1-0"],"2:12:e7:0":["1-0-2-3","3-0-2-1"],"2:12:e7:2":["0-3-1-2"],"3:1:e8:2":["4-2-3-1-0-5"],"3:3:e7:3":["0-3-1-2","2-3-1-0"],"3:5:e7:2":["0-2-1"],"3:6:e7:1":["0-3-1-2"],"3:6:e7:2":["2-0-1"],"3:7:e7:3":["3-1-0-2"],"3:8:e7:1":["0-1-3-2","2-1-0-3"],"3:9:e7:1":["2-1-0-3"],"3:9:e7:2":["0-2-1-3"],"3:9:e7:3":["1-0-2"],"4:1:e7:0":["1-3-0-2"],"4:1:e7:1":["2-1-0-3"],"4:2:e7:0":["4-3-0-1-2"],"4:2:e7:3":["4-0-1-3-2"],"4:4:e7:1":["0-2-1"],"4:8:e7:0":["3-0-1-2"],"4:8:e7:1":["0-1-2-3"],"4:8:e7:2":["3-2-0-1"],"4:10:e7:0":["2-4-0-1-3","3-0-1-2-4"],"4:10:e7:1":["2-1-0"],"4:10:e7:2":["1-0-2-3","3-0-2-1"],"5:1:e6:0":["1-3-0-2"],"5:2:e7:2":["0-2-3-1"],"5:2:e7:3":["0-2-3-1"],"5:3:e7:0":["0-3-2-1"],"5:3:e7:1":["2-0-1"],"5:3:e7:3":["0-2-1"],"5:4:e7:2":["0-1-2"],"5:4:e7:3":["1-2-3-0","0-2-3-1"],"5:4:e7:4":["1-0-3-2","0-3-2-1","2-3-0-1"],"5:5:e7:0":["1-3-0-2"],"5:5:e7:1":["1-3-4-2-0"],"5:5:e7:2":["0-1-2"],"5:5:e7:3":["1-3-0-2"],"5:7:e7:3":["0-3-1-2"],"5:9:e6:1":["4-0-3-1-2-5","5-1-2-4-0-3","2-1-5-4-0-3"],"5:10:e7:0":["1-3-0-2"],"5:10:e7:3":["0-3-1-2"],"6:1:e6:2":["1-0-2-4-3","4-0-2-1-3","2-0-4-1-3"],"6:7:e6:0":["4-1-3-0-2","2-0-1-4-3"],"6:7:e6:1":["0-4-1-5-2-3"],"6:9:e6:1":["1-0-2-3"],"6:10:e7:0":["3-2-0-1"],"6:10:e7:1":["2-4-0-3-1"],"6:13:e7:0":["3-0-1-2","2-0-1-3"],"6:13:e7:1":["4-0-1-3-2","3-0-1-4-2","1-0-3-4-2"],"6:15:e6:0":["2-3-1-0","0-3-1-2"],"6:15:e6:3":["4-1-2-0-3","3-2-0-4-1"],"6:22:e6:0":["4-3-0-1-2","2-0-1-4-3"],"6:22:e6:2":["0-3-1-2"],"6:23:e6:0":["4-3-0-1-2","2-0-1-4-3"],"6:23:e6:2":["3-2-0-1","2-0-1-3"],"7:2:e7:0":["4-0-2-1-3","1-0-2-4-3"],"7:4:e6:0":["2-4-3-0-1"],"7:10:e6:0":["4-2-1-0-3"],"7:10:e6:2":["4-3-0-1-2"],"7:10:e6:3":["5-0-1-2-3-4","3-0-1-2-5-4","1-2-0-3-5-4"],"7:17:e6:1":["0-7-6-5-8-3-1-4-2","4-3-1-2-0-7-6-5-8"],"7:17:e6:3":["3-0-2-5-1-4"],"7:18:e6:3":["0-1-5-4-7-2-6-3","3-2-1-0-6-5-4-7"],"7:20:e6:2":["5-3-4-1-0-2","2-4-1-0-5-3","1-4-0-5-3-2"],"8:3:e6:3":["3-4-0-2-1-5"],"8:12:e7:0":["2-3-1-0","0-3-1-2"],"8:12:e7:1":["4-3-1-0-2"],"8:12:e7:2":["3-4-5-1-0-2"],"8:19:e6:3":["3-2-1-0","0-2-1-3","1-2-0-3"],"9:4:e6:0":["2-5-4-3-1-0"],"9:4:e6:2":["3-2-4-0-1"],"10:16:e6:3":["0-3-2-1","0-3-1-2","1-3-0-2"]};
  window.DabeiOrd = function (id, i, chips) { try { return (ORD[window.BOOK.book.no + ":" + id + ":" + i] || []).indexOf(chips) >= 0; } catch (e) { return false; } };
  // ---------- gaps: what a right answer may look like. The key of a book writes «rufe … an» for two gaps, «gern / gerne» for two answers,
  // «kurz (Doppelkonsonant)» with a remark, «-en (langen)» for an ending. Returns { ok, good[], open, sol } ----------
  var gN = function (s) { return String(s == null ? "" : s).normalize("NFC").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[.!?,;:„“”"'’‘‚«»…\[\]()+]/g, " ").replace(/(^|\s)[–—-]+/g, " ").replace(/\s+/g, " ").trim(); };
  var gVar = function (raw) { var L = [raw], add = function (x) { if (x != null && L.indexOf(x) < 0) L.push(x); }, i, x, m;
    for (i = 0; i < L.length && L.length < 40; i++) { x = String(L[i]);
      if ((m = x.match(/^(.*?)\s*\(([^()]*)\)\s*([.!?]?)$/))) { add(m[1] + m[3]); add(m[2]); }
      if (/\s\/\s/.test(x)) { var p = x.split(/\s+\/\s+/), w0 = p[0].split(" "); p.forEach(function (y, k) { add(y); if (k) { var n = y.split(" ").length; if (w0.length > n) add(w0.slice(0, w0.length - n).concat(y).join(" ")); } }); }
      if ((m = x.match(/^(.+?)\s+[–—]\s+.+$/))) add(m[1]);
      if ((m = x.match(/^(nein|ja|no|yes|falsch|richtig)\b[,:]?\s+(.+)$/i))) { add(m[1]); add(m[2]); }
      if ((m = x.match(/^(der|die|das|ein|eine|einen)\s+([^\s(]+)$/i))) add(m[2]);
      if ((m = x.match(/^\(([a-d])\)\s+(.+)$/i))) { add(m[1]); add(m[2]); } // «(b) ich werde machen»: the letter alone is an answer too
      if ((m = x.match(/^in (position (\d))\.?$/i))) { add(m[1]); add(m[2]); add("an Position " + m[2]); add("auf Position " + m[2]); }
      if (/Akk\./.test(x)) { add(x.replace("Akk.", "Akkusativ")); add(x.replace(/\s*\+.*$/, "")); } if (/Dat\./.test(x)) { add(x.replace("Dat.", "Dativ")); add(x.replace(/\s*\+.*$/, "")); } }
    if (/nothing|kein Artikel/i.test(raw)) ["", "nichts", "nothing", "kein Artikel", "0", "x"].forEach(add);
    if (/^no\b/i.test(raw)) add("nein"); if (/^nein\b/i.test(raw)) add("no");
    return L; };
  var STRICT = /^\s*(Order|Ordne|Ordnen|Put in|Bring|Correct|Make a yes|Rewrite|Connect|Verbinden|Make indirect|Futur|Perfekt|Mehr Neugier|Frage:)/i;
  window.DabeiGap = function (it, vals) { try {
    var q = String(it.quick || it.q || ""), A = it.answers || [], n = vals.length, v = vals.map(gN), good = [], k;
    var stems = (String(it.q || "").split("___").slice(0, n)).map(function (s) { var m = s.match(/[A-Za-zÄÖÜäöüß]+$/); return m ? gN(m[0]) : ""; });
    var fits = function (val, list, st) { return list.some(function (a) { var g = gN(a); return g === val || (st && (st + g === val || st + val === g)); }); };
    if (n > 1) {
      var whole = A.length === 1 && !Array.isArray(A[0]) ? String(A[0]) : null;
      if (whole == null) { for (k = 0; k < n; k++) good[k] = fits(v[k], (Array.isArray(A[k]) ? A[k] : [A[k]]), stems[k]); return { ok: good.every(Boolean), good: good, sol: A.map(function (x) { return Array.isArray(x) ? x[0] : x; }).join(" … ") }; }
      var P = /…/.test(whole) ? whole.split(/\s*…\s*/) : whole.split(/\s+/), join = v.join("").replace(/\s/g, ""), all = join === gN(whole).replace(/\s/g, "");
      if (P.length === n) for (k = 0; k < n; k++) good[k] = fits(v[k], [P[k]], stems[k]); else for (k = 0; k < n; k++) good[k] = all;
      return { ok: all || good.every(Boolean), good: good, sol: whole }; }
    var raw = Array.isArray(A[0]) ? A[0] : A, V = []; raw.forEach(function (x) { V = V.concat(it.quick ? gVar(x) : [x]); });
    var ok = fits(v[0], V, stems[0]) && (v[0] !== "" || V.some(function (x) { return gN(x) === ""; })), Q = " " + gN(q) + " ", free = it.quick && !/___/.test(q);
    // a question that already gives the beginning or the end of the sentence: writing it again, or leaving it out, is both right
    if (!ok && free && v[0]) ok = V.some(function (x) { var g = gN(x), a, b; if (v[0].length > g.length) { a = v[0]; b = g; } else { a = g; b = v[0]; }
      if (!b) return false; var pre = a.slice(-b.length - 1) === " " + b ? a.slice(0, -b.length - 1) : "", post = a.slice(0, b.length + 1) === b + " " ? a.slice(b.length + 1) : "";
      return (pre && (pre.split(" ").length > 1 ? Q.indexOf(" " + pre + " ") >= 0 : gN(q.split("…")[0]).split(" ").pop() === pre && /…/.test(q))) || (post && /…/.test(q) && Q.indexOf(" " + post + " ") >= 0 && b.split(" ").length > 1); });
    var sol = String(raw[0]);
    return { ok: ok, good: [ok], sol: sol, open: !ok && !!free && !!v[0] && gN(sol).split(" ").length > 2 && !STRICT.test(q) };
  } catch (e) { return null; } };
  // ---------- a moment of the film plays here, not on YouTube ----------
  // Every time button of a book (questions, words, grammar examples) opens the film in a small window on the page and goes
  // to that second. The page behind it stays as it is: the question can be read, and answers that are not checked yet are kept.
  var YTH = "https://www.youtube-nocookie.com", PT = {
    en: ["Video", "Close the video", "Again from ", "This video cannot be played here. The text of the scene is on the “Video & Transkript” page.", "Try again", "5 seconds back"],
    ar: ["الفيديو", "اقفل الفيديو", "تاني من ", "لا يعمل هذا الفيديو هنا الآن. نص المشهد موجود في صفحة «Video & Transkript».", "حاول مرة أخرى", "ارجع 5 ثواني"],
    de: ["Video", "Video schließen", "Noch einmal ab ", "Dieses Video lässt sich hier nicht abspielen. Den Text der Szene finden Sie auf der Seite „Video & Transkript“.", "Noch einmal versuchen", "5 Sekunden zurück"] };
  var scene = null;
  function sceneClose() { if (!scene) return; scene.box.remove(); window.removeEventListener("message", scene.hear); document.removeEventListener("keydown", scene.key); clearInterval(scene.ask); var f = scene.from; scene = null; if (f && document.body.contains(f)) try { f.focus({ preventScroll: true }); } catch (e) {} }
  function sceneTell(m) { try { scene.frame.contentWindow.postMessage(JSON.stringify(m), YTH); } catch (e) {} }
  function sceneGo(t) { scene.t = t; $(".dabei-yt-again", scene.box).textContent = "↺ " + (PT[lang] || PT.en)[2] + mm(t); if (!scene.alive) return; sceneTell({ event: "command", func: "seekTo", args: [t, true] }); sceneTell({ event: "command", func: "playVideo", args: [] }); }
  var mm = function (t) { t = Math.floor(t); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  function playHere(id, t, from) {
    t = Math.max(0, +t || 0); var L = PT[lang] || PT.en;
    try { stopVideo(); window.DabeiSayStop && window.DabeiSayStop(); } catch (e) {}
    if (scene && scene.id === id && !scene.dead) { scene.from = from || scene.from; if (scene.alive) sceneGo(t); else { scene.frame.src = sceneUrl(id, t); sceneGo(t); } return sceneShow(from); }
    sceneClose();
    var m = document.createElement("section"); m.className = "dabei-yt"; m.setAttribute("aria-label", L[0]); if (lang === "ar") m.dir = "rtl";
    m.innerHTML = '<div class="dabei-yt-film"><iframe allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><p class="dabei-yt-no" role="alert" hidden></p>' +
      '<div class="dabei-yt-bar"><button type="button" class="dabei-yt-again"></button><button type="button" class="dabei-yt-back" aria-label="' + esc(L[5]) + '">⟲ 5 s</button><button type="button" class="dabei-yt-x" aria-label="' + esc(L[1]) + '">✕</button></div>';
    var f = $("iframe", m); f.title = L[0]; f.src = sceneUrl(id, t);
    scene = { id: id, t: t, box: m, frame: f, from: from, now: t, alive: false, dead: false };
    scene.hear = function (e) {
      if (!scene || e.source !== scene.frame.contentWindow || e.origin !== YTH) return;
      var d; try { d = JSON.parse(e.data); } catch (x) { return; }
      if (d.event === "onError" || (d.info && d.info.videoData && d.info.videoData.errorCode)) return sceneNo();
      if (d.event) scene.alive = true;
      if (d.info && typeof d.info.currentTime === "number") scene.now = d.info.currentTime;
    };
    scene.key = function (e) { if (e.key === "Escape") sceneClose(); };
    window.addEventListener("message", scene.hear); document.addEventListener("keydown", scene.key);
    scene.ask = setInterval(function () { sceneTell({ event: "listening", id: 1, channel: "widget" }); if (!scene.told && scene.alive) { scene.told = true; sceneTell({ event: "command", func: "addEventListener", args: ["onError"] }); } }, 500);
    $(".dabei-yt-x", m).onclick = sceneClose;
    $(".dabei-yt-again", m).onclick = function () { sceneGo(scene.t); };
    $(".dabei-yt-back", m).onclick = function () { var t0 = scene.t; sceneGo(Math.max(0, scene.now - 5)); scene.t = t0; $(".dabei-yt-again", m).textContent = "↺ " + L[2] + mm(t0); };
    document.body.appendChild(m); sceneGo(t); sceneShow(from);
  }
  function sceneUrl(id, t) { return YTH + "/embed/" + encodeURIComponent(id) + "?start=" + Math.floor(t) + "&autoplay=1&rel=0&playsinline=1&cc_lang_pref=de&hl=de&enablejsapi=1&origin=" + encodeURIComponent(location.origin); }
  // a film that was taken down or does not load: say so here; nobody is sent to another site
  function sceneNo() { scene.dead = true; var L = PT[lang] || PT.en, p = $(".dabei-yt-no", scene.box); $(".dabei-yt-film", scene.box).hidden = true; $(".dabei-yt-again", scene.box).hidden = $(".dabei-yt-back", scene.box).hidden = true; p.hidden = false;
    p.textContent = L[3] + " "; var b = document.createElement("button"), id = scene.id, at = scene.t, from = scene.from; b.type = "button"; b.textContent = L[4]; b.onclick = function () { sceneClose(); playHere(id, at, from); }; p.appendChild(b); }
  // on a phone the window lies over the top of the page: the pressed button and its question move below it
  function sceneShow(from) { if (!from || !from.getBoundingClientRect) return; var it = from.closest(".item") || from, r = it.getBoundingClientRect(), w = scene.box.getBoundingClientRect();
    if (r.right > w.left && r.left < w.right && r.top < w.bottom && r.bottom > w.top) window.scrollBy({ top: w.top <= 0 ? r.top - w.bottom - 12 : r.bottom - w.top + 12, behavior: "smooth" }); }
  window.DabeiPlay = playHere;
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("a[href*='youtube.com/watch?v=']"); if (!el) return;
    var u; try { u = new URL(el.href); } catch (x) { return; }
    var id = u.searchParams.get("v"); if (!id) return;
    e.preventDefault(); e.stopPropagation(); playHere(id, parseInt(u.searchParams.get("t") || "0", 10) || 0, el);
  }, true);

  var pend = 0;
  new MutationObserver(function () { if (pend) return; pend = requestAnimationFrame(function () { pend = 0; try { wButton(); kbButton(); decorate(); mobileLayout(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true });
  // a new page or tab stops what is still speaking (the recorded sentences play on through a whole dialogue otherwise; QA BA-02)
  window.addEventListener("hashchange", function () { stopVideo(); sceneClose(); try { window.DabeiSayStop && window.DabeiSayStop(); window.speechSynthesis && speechSynthesis.cancel(); window.DSpeak && DSpeak.stop(); } catch (e) {} });
})();
