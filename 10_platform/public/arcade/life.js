/* BUILD YOUR GERMAN LIFE – episode list + episode player (cinematic scenes, hotspots, dialogue, decisions, recap).
   The life itself (money, time, energy, relationships, journal …) lives on the server (/api/me/arcade/life): every
   action is sent with an idempotency key and the server answers with the new state. Nothing is decided in the browser.
   Media: /arcade/media/germanlife/<episode>/ (episode.json, pictures, voices) – only for accounts that may open it. */
(() => {
  const lang = (window.I18N && I18N.lang) || "ar", TL = lang === "de" ? "en" : lang;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const RMQ = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = {
    ar: { credL: "حقوق الصور والأصوات", title: "ابنِ حياتك في ألمانيا", sub: "وصلتَ للتو إلى راينشتات. كل قرار يغيّر وقتك ومالك وطاقتك وعلاقاتك، وكل جملة ألمانية تفتح لك بابًا جديدًا.", back: "الألعاب", season: "الموسم", ep: "حلقة", play: "ابدأ", cont: "أكمل", done: "انتهت", locked: "مغلقة – أنهِ ما قبلها", soon: "قريبًا", theEnd: "هذه آخر حلقة في القصة حاليًا، وحياتك في راينشتات محفوظة.",
      day: "اليوم", blocks: ["الصباح", "الظهر", "بعد الظهر", "المساء"], days: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], money: "مال اللعبة", energy: "الطاقة", stress: "التوتر", conf: "الثقة", fict: "كل المبالغ خيالية – مال لعبة فقط",
      next: "التالي", skip: "تخطّي", replay: "اسمع مرة أخرى", speed: "السرعة", showText: "اعرض النص", tr: "الترجمة", model: "اسمع الجملة", list: "قائمة الأشياء", found: (a, b) => `اكتشفت ${a} من ${b}`, need: (n) => `اكتشف ${n} أشياء على الأقل للمتابعة`,
      confirm: "تأكيد القرار", cancel: "رجوع", notEnough: "المال لا يكفي", journal: "اليوميات", people: "الناس", map: "الخريطة", list2: "المهام", wallet: "المحفظة", settings: "الإعدادات", exit: "حفظ وخروج",
      saved: "تم الحفظ", saving: "جارٍ الحفظ…", offline: "لا يوجد اتصال – سنحاول مرة أخرى", clues: "خيوط", learned: "عبارات تعلّمتها", deadlines: "مواعيد", rel: "العلاقة", notMet: "لم تلتقيا بعد", here: "أنت هنا",
      level: "مستواك في الألمانية", textSize: "حجم النص", motion: "حركة الصورة", sound: "الأصوات", on: "مفعّل", off: "متوقف", recapT: "انتهت الحلقة", choices: "قراراتك", changes: "ما الذي تغيّر", finish: "احفظ وعد إلى الحلقات", nextEp: "الحلقة التالية",
      rent: "مصاريف ثابتة", every: { month: "كل شهر" }, mission: "أنهِ مهمة التعلّم اليومية أولًا", limit: "انتهت جلسات اليوم – عد غدًا", uses: (l, d) => `ستستخدم جلسة واحدة (بقي ${l} من ${d} اليوم). هل نبدأ؟`, yes: "ابدأ", no: "لا",
      err: "حدثت مشكلة، حاول مرة أخرى", net: "لا يوجد اتصال", staff: "وضع الفريق", reset: "ابدأ الحياة من البداية (حساب المعاينة فقط)", items: "أغراضك", housing: { temporary: "مؤقت", shared_room: "غرفة في شقة مشتركة", stable: "سكن ثابت", alternative: "حل بديل" }, home: "السكن",
      tradeoff: "قبل أن تختار: هذا ما سيتغيّر", time1: "وقت", choose: "اختر", note: "هذه لعبة تعليمية. الأوراق والمال والقرارات هنا خيالية وليست نصيحة لحياتك الحقيقية.", start: "لنبدأ", tap: "اضغط على أي شيء في الصورة" },
    en: { credL: "Image and voice credits", title: "Build Your German Life", sub: "You've just arrived in Rheinstadt. Every decision changes your time, money, energy and relationships – and every German sentence opens a new door.", back: "Games", season: "Season", ep: "Episode", play: "Start", cont: "Continue", done: "Done", locked: "Locked – finish the one before", soon: "Coming soon", theEnd: "This is the last episode of the story for now – your life in Rheinstadt is saved.",
      day: "Day", blocks: ["Morning", "Midday", "Afternoon", "Evening"], days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], money: "Game money", energy: "Energy", stress: "Stress", conf: "Confidence", fict: "All amounts are fictional – game money only",
      next: "Continue", skip: "Skip", replay: "Replay", speed: "Speed", showText: "Show text", tr: "Translation", model: "Hear the sentence", list: "List of things", found: (a, b) => `${a} of ${b} found`, need: (n) => `Find at least ${n} things to continue`,
      confirm: "Confirm decision", cancel: "Back", notEnough: "Not enough money", journal: "Journal", people: "People", map: "Map", list2: "Tasks", wallet: "Wallet", settings: "Settings", exit: "Save & exit",
      saved: "Saved", saving: "Saving…", offline: "Offline – will retry", clues: "Clues", learned: "Phrases learned", deadlines: "Deadlines", rel: "Relationship", notMet: "Not met yet", here: "You are here",
      level: "Your German level", textSize: "Text size", motion: "Picture motion", sound: "Sound", on: "On", off: "Off", recapT: "Episode complete", choices: "Your decisions", changes: "What changed", finish: "Save and back to episodes", nextEp: "Next episode",
      rent: "Fixed costs", every: { month: "every month" }, mission: "Finish today's learning mission first", limit: "No sessions left today – come back tomorrow", uses: (l, d) => `This uses one of your sessions (${l} of ${d} left today). Start?`, yes: "Start", no: "No",
      err: "Something went wrong, try again", net: "No connection", staff: "Team mode", reset: "Start the life again (preview account only)", items: "Your things", housing: { temporary: "Temporary", shared_room: "Room in a flat share", stable: "Stable home", alternative: "Alternative" }, home: "Housing",
      tradeoff: "Before you choose: this will change", time1: "time", choose: "Choose", note: "This is a learning game. Documents, money and decisions here are fictional and not advice for your real life.", start: "Let's begin", tap: "Tap anything in the picture" },
    de: { credL: "Bild- und Stimmnachweise", title: "Dein Leben in Deutschland", sub: "Du bist gerade in Rheinstadt angekommen. Jede Entscheidung verändert Zeit, Geld, Energie und Beziehungen – und jeder deutsche Satz öffnet eine neue Tür.", back: "Spiele", season: "Staffel", ep: "Folge", play: "Starten", cont: "Weiter", done: "Fertig", locked: "Gesperrt – erst die Folge davor", soon: "Bald", theEnd: "Das ist vorerst die letzte Folge der Geschichte – dein Leben in Rheinstadt ist gespeichert.",
      day: "Tag", blocks: ["Morgen", "Mittag", "Nachmittag", "Abend"], days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"], money: "Spielgeld", energy: "Energie", stress: "Stress", conf: "Selbstvertrauen", fict: "Alle Beträge sind fiktiv – nur Spielgeld",
      next: "Weiter", skip: "Überspringen", replay: "Nochmal hören", speed: "Tempo", showText: "Text zeigen", tr: "Übersetzung", model: "Satz anhören", list: "Liste der Dinge", found: (a, b) => `${a} von ${b} entdeckt`, need: (n) => `Entdecke mindestens ${n} Dinge, um weiterzugehen`,
      confirm: "Entscheidung bestätigen", cancel: "Zurück", notEnough: "Nicht genug Geld", journal: "Tagebuch", people: "Menschen", map: "Karte", list2: "Aufgaben", wallet: "Geldbörse", settings: "Einstellungen", exit: "Speichern & raus",
      saved: "Gespeichert", saving: "Speichert…", offline: "Offline – neuer Versuch", clues: "Hinweise", learned: "Gelernte Sätze", deadlines: "Fristen", rel: "Beziehung", notMet: "Noch nicht getroffen", here: "Du bist hier",
      level: "Dein Deutschniveau", textSize: "Textgröße", motion: "Bildbewegung", sound: "Ton", on: "An", off: "Aus", recapT: "Folge geschafft", choices: "Deine Entscheidungen", changes: "Was sich verändert hat", finish: "Speichern und zurück", nextEp: "Nächste Folge",
      rent: "Feste Kosten", every: { month: "monatlich" }, mission: "Erst die heutige Lernmission erledigen", limit: "Heute keine Sitzungen mehr – morgen wieder", uses: (l, d) => `Das nutzt eine deiner Sitzungen (${l} von ${d} heute übrig). Starten?`, yes: "Los", no: "Nein",
      err: "Etwas ist schiefgelaufen, bitte nochmal", net: "Keine Verbindung", staff: "Team-Modus", reset: "Leben neu starten (nur Vorschau-Konto)", items: "Deine Sachen", housing: { temporary: "Übergangsweise", shared_room: "Zimmer in einer WG", stable: "Feste Wohnung", alternative: "Alternative" }, home: "Wohnen",
      tradeoff: "Bevor du wählst: Das ändert sich", time1: "Zeit", choose: "Wählen", note: "Ein Lernspiel. Dokumente, Geld und Entscheidungen hier sind fiktiv und keine Beratung für dein echtes Leben.", start: "Los geht’s", tap: "Tippe auf etwas im Bild" },
  }[lang];
  // THE LAST 60 SECONDS (chapters 2–35) runs on this engine too: its own title, case file instead of a life, and the
  // language tasks (choose / put in order / type, checked by the server) and the 60-second decision
  const T6 = {
    ar: { title: "آخر 60 ثانية", sub: "ليندنهافن، محطة في الليل، وقضية تكبر من فصل إلى فصل. اسمع واقرأ واختر قبل أن ينتهي الوقت.", ep: "الفصل", note: "لعبة تعليمية. المدينة والمحطة والأشخاص من الخيال، ولا توجد هنا تعليمات أمان حقيقية.", pts: "النقاط", nerves: "التوتر", sure: "الثقة", check: "تحقّق", hint: "تلميح", right: "صحيح!", wrong: "ليست هذه", reveal: "أظهر الإجابة", answerIs: "الإجابة", orderX: "اضغط على الأجزاء بالترتيب الصحيح", reset2: "ابدأ من جديد", typeX: "اكتب الكلمة الناقصة", left: (n) => `بقي ${n} ثانية`, timer: "عداد الوقت في القرار", relax: "بلا وقت محدد", score: "نتيجتك", review: "راجع هذه الجمل", caseF: "ملف القضية", reset: "ابدأ القضية من البداية (حساب المعاينة فقط)", theEnd: "هذا آخر فصل في القصة حاليًا، وملف القضية محفوظ.", city: "ليندنهافن (مدينة خيالية)" },
    en: { title: "The Last 60 Seconds", sub: "Lindenhafen, a station at night, and a case that grows from chapter to chapter. Listen, read, choose – before time runs out.", ep: "Chapter", note: "A learning game. The city, the station and all people are fictional; nothing here is real safety advice.", pts: "Points", nerves: "Nerves", sure: "Confidence", check: "Check", hint: "Hint", right: "Correct!", wrong: "Not that one", reveal: "Show the answer", answerIs: "Answer", orderX: "Tap the parts in the right order", reset2: "Start again", typeX: "Type the missing word", left: (n) => `${n} seconds left`, timer: "Timer for the decision", relax: "No time limit", score: "Your score", review: "Review these", caseF: "Case file", reset: "Start the case again (preview account only)", theEnd: "This is the last episode of the story for now – your case file is saved.", city: "Lindenhafen (fictional city)" },
    de: { title: "Die letzten 60 Sekunden", sub: "Lindenhafen, ein Bahnhof bei Nacht und ein Fall, der von Kapitel zu Kapitel wächst. Hören, lesen, wählen – bevor die Zeit abläuft.", ep: "Kapitel", note: "Ein Lernspiel. Stadt, Bahnhof und alle Personen sind erfunden; hier gibt es keine echten Sicherheitsanweisungen.", pts: "Punkte", nerves: "Nerven", sure: "Sicherheit", check: "Prüfen", hint: "Tipp", right: "Richtig!", wrong: "Das nicht", reveal: "Lösung zeigen", answerIs: "Lösung", orderX: "Tippe die Teile in der richtigen Reihenfolge an", reset2: "Neu anfangen", typeX: "Schreib das fehlende Wort", left: (n) => `noch ${n} Sekunden`, timer: "Zeitlimit bei der Entscheidung", relax: "Ohne Zeitlimit", score: "Dein Ergebnis", review: "Wiederhole das", caseF: "Fallakte", reset: "Fall neu starten (nur Vorschau-Konto)", theEnd: "Das ist vorerst die letzte Folge der Geschichte – deine Fallakte ist gespeichert.", city: "Lindenhafen (erfundene Stadt)" },
  }[lang];
  const TG = { ...T };   // German Life texts, kept to switch back
  let G = "germanlife";
  const LEVELS = ["A1.1", "A1.2", "A2.1", "A2.2", "B1.1", "B1.2", "B2.1", "B2.2"];
  const COLORS = { N: "#A9B4CF", LINA: "#E8B64A", LINA_SLOW: "#E8B64A", NEUMANN: "#D98C9A", NEUMANN_TEL: "#D98C9A", JONAS: "#8FD18A", VERK: "#9EC5F0", DU: "#F2E6C9", SOFIA: "#E59A6B", AMIRA: "#C98BD9", BECKER: "#7FB3C9", HARTMANN: "#B8C98A", DANIEL: "#D9C27A", MIRA: "#5CC8C0", NIKA: "#F0B44A", PA: "#C9D3E6", EVA: "#B9C4E8", EVAL: "#B9C4E8", EVAT: "#B9C4E8", ELIAS: "#A8C07A", LENA: "#D98C9A", ARMIN: "#E0C9A0", TEL: "#9EC5F0", ADRIAN: "#8FA8C9", WACHE: "#C9B48F", VORS: "#D9A0C0", GUT: "#A0C9B8", BRENNER: "#C9A88F" };
  const L = (o) => (o && (o[lang] ?? o.en ?? o.de)) || "";
  const TR = (o) => (o && (o[TL] || o.en)) || "";
  const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/[^\w-]/g, "");
  const money = (c) => (c / 100).toLocaleString(lang === "ar" ? "ar-EG-u-nu-latn" : lang === "de" ? "de-DE" : "en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " T";
  const toast = (m, err) => { const t = document.createElement("div"); t.className = "toast" + (err ? " err" : ""); t.setAttribute("role", "status"); t.textContent = m; document.body.append(t); const put = () => { if (window.DDToastPlace) window.DDToastPlace(t); }; put(); const again = setInterval(() => (t.isConnected ? put() : clearInterval(again)), 200); setTimeout(() => t.remove(), 2600); };
  async function api(p, b) {
    let r; try { r = await fetch(p, b ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) } : { cache: "no-store" }); } catch { const e = new Error(T.net); e.net = true; throw e; }
    if (r.status === 401) { location.replace("/account/?next=/arcade/"); throw new Error("401"); }
    const j = await r.json().catch(() => ({})); j._status = r.status; return j;
  }
  // local display preferences (the German level, translation and speed are kept on the server with the life)
  const P = { size: 1, motion: !RMQ, vol: 0.8, caps: "auto", timer: true }; try { Object.assign(P, JSON.parse(localStorage.getItem("gl_prefs") || "{}")); } catch {}
  const saveP = () => { try { localStorage.setItem("gl_prefs", JSON.stringify(P)); } catch {} };
  // game feel (fx.js): bursts, pops, shake and glow on the moments that matter; off with "picture motion"
  const FX = (t, el, o) => { if (window.AFX) AFX.feedback(t, el, o); }; if (window.AFX) AFX.setMotion(P.motion);
  let STREAK = 0;   // right answers in a row at the first try (shown as 🔥 ×n); a wrong answer or a new episode starts again

  // ================= sound: quiet ambience + small effects (WebAudio, made in the browser; no loud autoplay) =================
  const SND = {
    ctx: null, g: null, amb: null, ambName: "",
    init() { if (this.ctx) return; try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.g = this.ctx.createGain(); this.g.gain.value = P.vol * 0.5; this.g.connect(this.ctx.destination); this.watch(); } catch { this.ctx = null; } },
    vol() { if (this.g) this.g.gain.value = P.vol * 0.5; },
    // no ambience while the tab or the app is in the background
    watch() { document.addEventListener("visibilitychange", () => { if (!this.ctx) return; if (document.hidden) this.ctx.suspend().catch(() => {}); else this.ctx.resume().catch(() => {}); }); },
    noise(sec) { const c = this.ctx, b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < d.length; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; } return b; },
    ambience(name) {
      if (!this.ctx || name === this.ambName) return; this.ambName = name;
      const c = this.ctx, old = this.amb; if (old) { old.g.gain.setTargetAtTime(0, c.currentTime, 0.6); setTimeout(() => { try { old.src.stop(); clearInterval(old.t); } catch {} }, 2500); }
      if (!name) { this.amb = null; return; }
      const src = c.createBufferSource(); src.buffer = this.noise(4); src.loop = true;
      const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = { street: 900, hall: 380, stairs: 320, yard: 1400, room: 260, night: 200 }[name] || 400;
      const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime({ street: 0.22, hall: 0.12, stairs: 0.12, yard: 0.14, room: 0.07, night: 0.08 }[name] || 0.1, c.currentTime, 1.2);
      src.connect(f).connect(g).connect(this.g); src.start();
      // small life in the background: a distant tram bell on the street, birds in the courtyard
      const t = setInterval(() => { if (document.hidden || !this.ctx) return; if (name === "street" && Math.random() < 0.25) this.bell(); if (name === "yard" && Math.random() < 0.5) this.bird(); }, 2600);
      this.amb = { src, g, t };
    },
    tone(freq, dur, type = "sine", vol = 0.08, when = 0) { const c = this.ctx; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + when; o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(this.g); o.start(t); o.stop(t + dur + 0.05); },
    bell() { this.tone(1318, 1.4, "sine", 0.03); this.tone(1975, 1.1, "sine", 0.015, 0.02); },
    bird() { const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.frequency.setValueAtTime(3200, t); o.frequency.exponentialRampToValueAtTime(4800, t + 0.08); o.frequency.exponentialRampToValueAtTime(3000, t + 0.16); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.02, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g).connect(this.g); o.start(t); o.stop(t + 0.2); },
    fx(n) {
      if (!this.ctx) return;
      if (n === "click") this.tone(660, 0.08, "triangle", 0.05);
      if (n === "find") { this.tone(784, 0.18, "sine", 0.06); this.tone(1175, 0.25, "sine", 0.05, 0.08); }
      if (n === "decide") { this.tone(392, 0.5, "triangle", 0.06); this.tone(587, 0.6, "sine", 0.04, 0.1); }
      if (n === "knock") [0, 0.28, 0.56].forEach((w) => this.tone(110, 0.12, "sine", 0.22, w));
      if (n === "rattle") for (let i = 0; i < 6; i++) this.tone(900 + Math.random() * 500, 0.04, "square", 0.02, i * 0.07);
      if (n === "end") [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.9, "sine", 0.05, i * 0.16));
      if (n === "ok") [659, 880, 1318].forEach((f, i) => this.tone(f, 0.22, "triangle", 0.06, i * 0.07));
      if (n === "streak") [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.18, "triangle", 0.055, i * 0.055));
      if (n === "bad") { this.tone(196, 0.18, "square", 0.035); this.tone(147, 0.28, "square", 0.03, 0.09); }
    },
  };

  let M = null, onExit = () => {}, HOME = null;
  // ================= episode list =================
  async function home(main, exitCb, game) {
    M = main; onExit = exitCb || onExit; if (exitCb) scrollTo(0, 0); if (game) G = game === "last60" ? "last60" : "germanlife";
    Object.assign(T, TG, G === "last60" ? T6 : {});
    M.innerHTML = `<div class="loading" role="status">…</div>`;
    const j = await api(`/api/me/arcade/life?game=${G}&day=` + day()).catch((e) => ({ error: e.message }));
    if (!j.ok || !j.open) { M.innerHTML = `<div class="note"><p>${esc(j.error || T.err)}</p><button class="abtn" id="gback">← ${T.back}</button></div>`; $("#gback").onclick = () => onExit(); return; }
    HOME = j; const st = j.state;
    const lvl = (st && st.level) || "A1.1";
    const l60 = G === "last60";
    const lifeCard = st && l60 ? `<div class="glife"><div><span>🎯 ${T.pts}</span><b>${st.pts || 0}</b></div><div><span>✓ ${T.done}</span><b dir="ltr">${Object.values(st.ep).filter((x) => x.done).length} / ${j.episodes.length}</b></div><div><span>🔎 ${T.clues}</span><b>${st.clues.length}</b></div></div>`
      : st ? `<div class="glife">
        <div><span>${T.day} ${st.day} · ${T.days[(st.day - 1) % 7]}</span><b>${T.blocks[st.block]}</b></div>
        <div><span>${T.money}</span><b>${money(st.money)}</b></div>
        <div><span>${T.home}</span><b>${esc(T.housing[st.housing] || st.housing)}</b></div>
        <div><span>${T.energy}</span><b>${st.energy}</b></div></div>` : "";
    const ep = (e) => {
      const open = j.unlocked.includes(e.id), s = st && st.ep[e.id], r = (j.runs || []).find((x) => x.chapter === e.id), fin = s && s.done;
      return `<button class="gep${open ? "" : " lock"}${fin ? " won" : ""}" data-e="${e.id}" ${open && j.may ? "" : "disabled"}>
        <span class="geth" style="background-image:url('/arcade/media/${G}/${e.id}/${e.cover}_s.webp')"></span>
        <span class="gen">${T.ep} ${e.episode}</span>
        <span class="get"><b lang="de">${esc(e.title.de)}</b><small>${esc(L(e.title))} · ${esc(e.cefr)} · ~${e.minutes} min</small><small class="gp">${esc(L(e.premise))}</small></span>
        <span class="ges">${open ? (fin ? `✓ ${T.done}` : `<em>${r || (s && !s.done) ? T.cont : T.play} ▸</em>`) : "🔒"}</span></button>`;
    };
    const seasons = {}; j.episodes.forEach((e) => (seasons[e.season] = seasons[e.season] || { t: e.season_title, eps: [] }).eps.push(e));
    const sHtml = Object.entries(seasons).map(([n, s]) => `<section class="gseason"><header><small>${T.season} ${n}</small><h2><span lang="de">${esc(s.t.de)}</span> <small>${esc(L(s.t))}</small></h2></header>${s.eps.map(ep).join("")}</section>`).join("") || `<p class="muted">${T.soon}</p>`;
    M.innerHTML = `<div class="ghome">
      <div class="ghero"><div class="ghbg" style="background-image:url('${l60 ? (j.episodes[0] ? `/arcade/media/last60/${j.episodes[0].id}/${j.episodes[0].cover}_s.webp` : "") : "/arcade/media/germanlife/s01e01/BYGL_S01_E01_ENV_01_s.webp"}')"></div><div class="ghtx">
        <button class="abtn ghost sm" id="gback">← ${T.back}</button><h1>${esc(T.title)}</h1><p>${esc(T.sub)}</p>${j.staff ? `<p class="gstaff">🛠 ${T.staff}</p>` : ""}</div></div>
      ${lifeCard}
      <div class="gset"><label>${T.level} <select id="glvl">${LEVELS.map((l) => `<option ${l === lvl ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>
      ${sHtml}
      <p class="gnote">ⓘ ${esc(T.note)}</p>
      ${j.staff ? `<button class="abtn ghost sm" id="greset">↺ ${T.reset}</button>` : ""}</div>`;
    $("#gback").onclick = () => onExit();
    $("#glvl").onchange = async (e) => { const r = await api("/api/me/arcade/life/prefs", { game: G, level: e.target.value, tr: e.target.value < "B1" }).catch(() => ({})); if (!r.ok) toast(T.err, true); else home(M); };
    const rb = $("#greset"); if (rb) rb.onclick = async () => { const r = await api("/api/me/arcade/life/reset", { game: G }).catch(() => ({})); toast(r.ok ? "✓" : r.error || T.err, !r.ok); home(M); };
    $$(".gep[data-e]").forEach((b) => (b.onclick = () => begin(b.dataset.e, b)));
  }
  function confirmBox(msg) {
    return new Promise((res) => {
      const o = document.createElement("div"); o.className = "ov"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", msg);
      o.innerHTML = `<div class="gbox" style="max-width:440px"><p style="margin:0 0 14px;font-size:18px">${esc(msg)}</p><div class="gactions"><button class="abtn ghost" data-v="0">${T.no}</button><button class="abtn" data-v="1">${T.yes}</button></div></div>`;
      document.body.append(o); $("[data-v='1']", o).focus();
      o.onclick = (e) => { const b = e.target.closest("[data-v]"); if (b) { o.remove(); res(b.dataset.v === "1"); } };
      o.onkeydown = (e) => { if (e.key === "Escape") { o.remove(); res(false); } };
    });
  }
  window.__lifeSound = () => (SND.ctx ? SND.ctx.state : "none");   // for the tests: is the ambience playing
  async function begin(eid, btn) {
    SND.init(); SND.fx("click");
    const j = HOME, r = (j.runs || []).find((x) => x.chapter === eid);
    if (!r && !j.staff) { if (j.mission && !j.mission.done) return toast(T.mission, true); if (j.left <= 0) return toast(T.limit, true); if (j.daily < 50 && !(await confirmBox(T.uses(j.left, j.daily)))) return; }
    btn.disabled = true;
    const s = await api("/api/me/arcade/start", { game: G, chapter: eid, idem: uid(), day: day() }).catch((e) => ({ error: e.message }));
    btn.disabled = false;
    if (!s.ok) { toast({ mission: T.mission, limit: T.limit }[s.error] || T.err, true); return home(M); }
    player(eid);
  }

  // ================= episode player =================
  async function player(eid) {
    const base = `/arcade/media/${G}/${eid}/`, small = matchMedia("(max-width: 760px)").matches || (navigator.connection && navigator.connection.saveData);
    const img = (id) => base + id + (small ? "_s" : "") + ".webp";
    const host = document.createElement("div"); host.className = "gstage"; host.setAttribute("role", "region"); host.setAttribute("aria-label", T.title);
    host.style.setProperty("--ts", P.size);
    host.innerHTML = `<div class="ghud" id="ghud"></div>
      <div class="gview" id="gview"><div class="gpic" id="gpic"></div><div class="gspots" id="gspots"></div><div class="gdelta" id="gdelta" aria-live="polite"></div></div>
      <div class="gpanel" id="gpanel"></div><div class="gload" id="gload" role="status"><div class="lspin"></div></div>`;
    document.body.append(host); document.body.style.overflow = "hidden"; M.inert = true; M.setAttribute("aria-hidden", "true");
    let E = null, S = null, busy = false, gapN = 0;
    try {
      const [e, h] = await Promise.all([fetch(base + "episode.json", { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), api(`/api/me/arcade/life?game=${G}&day=` + day())]);
      E = e; S = h.state;
    } catch { host.remove(); document.body.style.overflow = ""; M.inert = false; M.removeAttribute("aria-hidden"); toast(T.err, true); return home(M); }
    $("#gload", host).remove();
    const voice = new Audio(); voice.preload = "auto";
    const close = () => { voice.pause(); SND.ambience(""); host.remove(); document.body.style.overflow = ""; M.inert = false; M.removeAttribute("aria-hidden"); document.removeEventListener("keydown", keys); home(M); };
    const lvl = () => (S && S.level) || "A1.1", hi = () => lvl() >= "B1";
    const short = (k) => { const p = E.people.find((x) => x.id === k); return !p ? k : /^(Frau|Herr) /.test(p.name) ? p.name : p.name.split(" ")[0]; };
    const showTr = () => (S && S.prefs && typeof S.prefs.tr === "boolean" ? S.prefs.tr : !hi());
    const speed = () => (S && S.prefs && S.prefs.speed) || (lvl() < "A2" ? 0.9 : 1);
    const capsHidden = () => P.caps === "hide" || (P.caps === "auto" && lvl() >= "B2");
    const when = (w) => { if (!w || !S) return !w; const ev = (S.ev && S.ev[eid]) || {}; return Object.entries(w).every(([k, v]) => k === "nflag" ? !S.flags[v] : k === "ev" ? !!ev[v] : k === "nev" ? !ev[v] : S.flags[k] === v); };

    // ---- server actions (same key on retry: the server applies it once) ----
    let pending = null;
    async function act(a, id, extra) {
      if (busy) return null; busy = true; hud("saving");
      const cur = S && S.ep[eid] ? E.beats[S.ep[eid].i].id : E.beats[0].id;
      const body = { game: G, ep: eid, act: a, id: id || "", idem: uid(), level: lvl(), at: cur, ...(extra || {}) }; pending = body;
      for (let n = 0; ; n++) {
        try {
          const r = await api("/api/me/arcade/life/act", body);
          if (r.ok) { const old = S; S = r.state; pending = null; busy = false; hud("saved"); if (r.delta) showDelta(r.delta, old); return r; }
          if (r._status === 409 && r.state) { S = r.state; pending = null; busy = false; hud("saved"); render(); return null; }
          if (r.error === "session") { busy = false; toast(T.err, true); close(); return null; }
          if (r._status >= 500 && n < 5) { await sleep(800 * (n + 1)); continue; }
          busy = false; hud("saved"); toast(T.err, true); return null;
        } catch (e) { hud("offline"); await sleep(Math.min(8000, 1000 * (n + 1))); }
      }
    }
    function showDelta(d, old) {
      const out = [];
      if (d.money) out.push(`💶 ${d.money > 0 ? "+" : "−"}${money(Math.abs(d.money))}`);
      if (d.energy) out.push(`⚡ ${T.energy} ${d.energy > 0 ? "+" : ""}${d.energy}`);
      if (d.stress) out.push(`☁ ${T.stress} ${d.stress > 0 ? "+" : ""}${d.stress}`);
      if (d.confidence) out.push(`★ ${T.conf} ${d.confidence > 0 ? "+" : ""}${d.confidence}`);
      for (const [k, v] of Object.entries(d.rel || {})) { out.push(`♥ ${short(k)} ${v > 0 ? "+" : ""}${v}`); }
      if (d.block || d.day) out.push(`⏱ ${T.blocks[S.block]}`);
      if (d.clues) out.push(`🔎 ${T.clues} +${d.clues.length}`);
      if (d.learned) out.push(`📘 +${d.learned}`);
      if (d.pts) out.push(`🎯 ${T.pts} +${d.pts}`);
      const box = $("#gdelta", host); box.innerHTML = out.map((x) => `<span>${esc(x)}</span>`).join("");
      box.classList.remove("on"); void box.offsetWidth; box.classList.add("on");
    }
    function hud(save) {
      if (!S) return;
      const bar = (v, c) => `<i class="ghud-meter" style="--v:${v}%;--c:${c}" aria-hidden="true"></i>`;
      const el = $("#ghud", host);
      const cur = save || el.dataset.save || "saved"; el.dataset.save = cur;
      el.innerHTML = (G === "last60" ? `<span class="gtime"><b>${esc(E.clock || "")}</b> ${esc(E.title.de)}</span>
        <span class="gstat"><small>🎯 ${T.pts}</small><b>${S.pts || 0}</b></span>
        <span class="gstat"><small>☁ ${T.nerves}</small><b>${S.stress}</b>${bar(S.stress, "#E8897B")}</span>
        <span class="gstat"><small>★ ${T.sure}</small><b>${S.confidence}</b>${bar(S.confidence, "#E8C14A")}</span>` : `<span class="gtime"><b>${T.day} ${S.day}</b> ${T.days[(S.day - 1) % 7]} · ${T.blocks[S.block]}</span>
        <span class="gstat" title="${esc(T.fict)}"><small>${T.money}</small><b>${money(S.money)}</b></span>
        <span class="gstat"><small>⚡ ${T.energy}</small><b>${S.energy}</b>${bar(S.energy, "#7BD389")}</span>
        <span class="gstat"><small>☁ ${T.stress}</small><b>${S.stress}</b>${bar(S.stress, "#E8897B")}</span>
        <span class="gstat"><small>★ ${T.conf}</small><b>${S.confidence}</b>${bar(S.confidence, "#E8C14A")}</span>`) + `
        <span class="gsave ${cur}" role="status">${cur === "saving" ? T.saving : cur === "offline" ? "⚠ " + T.offline : "✓ " + T.saved}</span><span class="sp"></span>
        <button class="ib" data-p="journal" aria-label="${T.journal}">📓</button><button class="ib" data-p="people" aria-label="${T.people}">👥</button><button class="ib" data-p="map" aria-label="${T.map}">🗺</button>
        <button class="ib" data-p="tasks" aria-label="${T.list2}">☑</button>${G === "last60" ? "" : `<button class="ib" data-p="wallet" aria-label="${T.wallet}">💶</button>`}<button class="ib" data-p="settings" aria-label="${T.settings}">⚙</button><button class="ib" id="gexit" aria-label="${T.exit}">⏸</button>`;
      $$("[data-p]", el).forEach((b) => (b.onclick = () => panel(b.dataset.p)));
      $("#gexit", el).onclick = () => close();
    }
    // ---- the picture: 16:9, cropped on phones around the focal point; slow, restrained camera moves ----
    function picture(id, cam, keep16) {
      const a = E.assets[id] || { focal: [50, 50] }, box = $("#gpic", host), v = $("#gview", host);
      v.classList.toggle("full", !!keep16);
      const n = document.createElement("img"); n.src = img(id); n.alt = ""; n.decoding = "async";
      n.style.objectPosition = `${a.focal[0]}% ${a.focal[1]}%`; n.style.transformOrigin = `${a.focal[0]}% ${a.focal[1]}%`;
      if (P.motion && cam && cam !== "still") n.classList.add("cam-" + cam);
      const old = $$("img", box); box.append(n); n.onload = () => { n.classList.add("in"); setTimeout(() => old.forEach((o) => o.remove()), 700); };
      $("#gspots", host).innerHTML = "";
    }
    // ---- a voiced line: caption (German), translation, replay, speed ----
    function play(file) { if (!file) return Promise.resolve(); voice.src = base + file; voice.playbackRate = speed(); voice.volume = Math.min(1, P.vol + 0.2); return voice.play().then(() => new Promise((r) => { voice.onended = r; voice.onpause = r; })).catch(() => {}); }
    function lineHtml(l, i) {
      const c = COLORS[l.who] || "#ddd", name = (E.cast[l.who] || { name: "" }).name, nar = l.who === "N";
      return `<div class="gline${nar ? " nar" : ""}" style="--c:${c}">${nar ? "" : `<b class="gwho">${esc(name)}</b>`}
        <p class="gde${capsHidden() ? " hid" : ""}" lang="de" dir="ltr">${esc(l.de)}</p>${capsHidden() ? `<button class="glink" data-show>${T.showText}</button>` : ""}
        ${showTr() ? `<p class="gtr">${esc(TR(l))}</p>` : `<button class="glink" data-tr>${T.tr}</button><p class="gtr" hidden>${esc(TR(l))}</p>`}</div>`;
    }
    // shows the lines one by one; resolves when the player moves on after the last one
    async function lines(arr, extra) {
      const P2 = $("#gpanel", host), list = (arr || []).filter((l) => when(l.when)), A2 = window.ACT;
      // every second film scene asks for one missing word of a spoken line (the last-60 chapters have their own tasks: every fourth)
      const pool = (E._pool = E._pool || E.beats.flatMap((b) => (b.lines || []).map((l) => l.de))), film = host.dataset.kind === "shot" && !extra;
      const hot = film && (gapN = (gapN + 1) % (G === "last60" ? 4 : 2)) === 0 ? list.filter((l) => l.who !== "DU" && A2.canGap(l, pool)).sort((a, b) => b.de.length - a.de.length)[0] : null;
      for (let i = 0; i < list.length; i++) {
        const l = list[i], last = i === list.length - 1;
        if (l === hot) { P2.innerHTML = ""; play(l.audio); await A2.gap(P2, l, { pool, play: () => play(l.audio), fx: (g) => SND.fx(g ? "ok" : "bad") }); voice.pause(); continue; }
        P2.innerHTML = `${lineHtml(l, i)}<div class="gctl"><button class="ib" data-rep aria-label="${T.replay}">🔊</button><span class="sp"></span>${last && extra ? "" : `<button class="abtn" data-go>${T.next} ▸</button>`}</div>`;
        $$("[data-show]", P2).forEach((b) => (b.onclick = () => { $(".gde", P2).classList.remove("hid"); b.remove(); }));
        $$("[data-tr]", P2).forEach((b) => (b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); }));
        $("[data-rep]", P2).onclick = () => play(l.audio);
        const go = $("[data-go]", P2);
        play(l.audio);
        if (last && extra) return extra(P2);
        go.focus({ preventScroll: true });
        await new Promise((r) => (go.onclick = () => { SND.fx("click"); voice.pause(); r(); }));
      }
      if (extra) return extra(P2);
    }
    const nextBtn = (P2, label) => new Promise((r) => { const c = document.createElement("div"); c.className = "gctl"; c.innerHTML = `<span class="sp"></span><button class="abtn" data-go>${label || T.next} ▸</button>`; P2.append(c); const b = $("[data-go]", c); b.focus({ preventScroll: true }); b.onclick = () => { SND.fx("click"); voice.pause(); r(); }; });

    // ---- hotspots (with a list alternative for keyboard and screen readers) ----
    function spots(list, done, onPick) {
      const box = $("#gspots", host);
      box.innerHTML = list.map((s) => `<button class="gspot${done(s) ? " seen" : ""}" data-s="${s.id}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%" aria-label="${esc(s.de)} – ${esc(TR(s))}"><span aria-hidden="true"></span><em lang="de">${esc(s.de)}</em></button>`).join("");
      $$(".gspot", box).forEach((b) => (b.onclick = () => onPick(list.find((s) => s.id === b.dataset.s))));
    }
    function insert(sp) {
      return new Promise((res) => {
        const o = document.createElement("div"); o.className = "ov gins"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", sp.de);
        const lab = (sp.labels || []).map((x) => `<span class="glab" style="left:${x.x}%;top:${x.y}%" lang="de">${esc(x.t)}</span>`).join("");
        o.innerHTML = `<div class="gbox wide">${sp.insert ? `<div class="ginsimg"><img src="${img(sp.insert)}" alt="">${lab}</div>` : ""}<div class="gpanel in" id="gip"></div></div>`;
        document.body.append(o);
        const ip = $("#gip", o);
        const keyEsc = (e) => { if (e.key === "Escape") fin(); };
        const fin = () => { voice.pause(); o.remove(); document.removeEventListener("keydown", keyEsc); res(); };
        document.addEventListener("keydown", keyEsc);
        (async () => {
          for (let i = 0; i < sp.lines.length; i++) {
            const l = sp.lines[i]; ip.innerHTML = `${lineHtml(l, i)}<div class="gctl"><button class="ib" data-rep aria-label="${T.replay}">🔊</button><span class="sp"></span><button class="abtn" data-go>${T.next} ▸</button></div>`;
            $$("[data-show]", ip).forEach((b) => (b.onclick = () => { $(".gde", ip).classList.remove("hid"); b.remove(); }));
            $$("[data-tr]", ip).forEach((b) => (b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); }));
            $("[data-rep]", ip).onclick = () => play(l.audio); play(l.audio); $("[data-go]", ip).focus();
            await new Promise((r) => ($("[data-go]", ip).onclick = r));
          }
          fin();
        })();
      });
    }

    // ---- one beat at a time, always the one the server says ----
    let rendering = 0, introDone = false;
    const warm = new Set();
    async function render() {
      const my = ++rendering; hud();
      const e0 = S && S.ep[eid];
      if (!e0 && !introDone) return beatIntro();
      const e = e0 || { i: 0, seen: [], said: {}, choice: {}, done: false }, b = E.beats[e.i];
      if (e.done) return recap(true);
      SND.ambience(b.amb || "");
      // warm the cache for the next pictures (next two beats, choice cards, hotspot close-ups) while this beat plays
      for (const n of E.beats.slice(e.i, e.i + 3)) for (const id of [n.img, ...(n.opts || []).map((o) => o.img), ...(n.spots || []).map((x) => x.insert)]) if (id && !warm.has(id)) { warm.add(id); new Image().src = img(id); }
      const sc = E.scenes[b.scene];
      host.dataset.scene = sc.id; host.dataset.kind = b.kind; $("#gpanel", host).classList.remove("wide");
      if (b.kind === "shot") {
        picture(b.img, b.cam, false); if (b.sfx) setTimeout(() => SND.fx(b.sfx), 400);
        if (b.overlay) { const o = document.createElement("span"); o.className = "gover"; o.style.cssText = `left:${b.overlay.x}%;top:${b.overlay.y}%;transform:rotate(${b.overlay.rot || 0}deg)`; o.textContent = b.overlay.t; $("#gspots", host).append(o); }
        if (b.hot) {
          const seen = () => !!(S && S.ep[eid] && S.ep[eid].seen.includes(b.id + ":" + b.hot.id));
          spots([b.hot], seen, async (sp) => { if (!seen()) { const r = await act("inspect", sp.id); if (!r) return; } SND.fx("find"); FX("find", document.activeElement); await insert(sp); if (my === rendering) spots([b.hot], () => true, (x) => insert(x)); });
        }
        await lines(b.lines);
        if (my !== rendering) return;
        if (await act("next")) render();
      } else if (b.kind === "explore") {
        picture(b.img, "", true);
        const seenN = () => S.ep[eid].seen.filter((x) => x.startsWith(b.id + ":")).length;
        const draw = () => spots(b.spots, (s) => S.ep[eid].seen.includes(b.id + ":" + s.id), pick);
        const pick = async (sp) => {
          if (!S.ep[eid].seen.includes(b.id + ":" + sp.id)) { const r = await act("inspect", sp.id); if (!r) return; }
          SND.fx("find"); FX("find", document.activeElement); await insert(sp); if (my === rendering) { draw(); foot(); }
        };
        const foot = () => {
          const P2 = $("#gpanel", host), n = seenN(), ok = n >= (b.need || 0);
          P2.innerHTML = `<div class="gline nar"><p class="gde" lang="de" dir="ltr">${esc(b.lines[0].de)}</p>${showTr() ? `<p class="gtr">${esc(TR(b.lines[0]))}</p>` : ""}</div>
            <p class="gcount" role="status">🔎 ${T.found(n, b.spots.length)}${ok ? "" : " · " + T.need(b.need)}</p>
            <details class="glist"><summary>${T.list}</summary>${b.spots.map((s) => `<button class="gopt sm" data-l="${s.id}"><span lang="de">${esc(s.de)}</span> <small>${esc(TR(s))}</small>${S.ep[eid].seen.includes(b.id + ":" + s.id) ? " ✓" : ""}</button>`).join("")}</details>
            <div class="gctl"><span class="sp"></span><button class="abtn" data-go ${ok ? "" : "disabled"}>${T.next} ▸</button></div>`;
          $$("[data-l]", P2).forEach((x) => (x.onclick = () => pick(b.spots.find((s) => s.id === x.dataset.l))));
          $("[data-go]", P2).onclick = async () => { SND.fx("click"); if (await act("next")) render(); };
        };
        draw(); play(b.lines[0].audio); foot();
      } else if (b.kind === "talk") {
        picture(b.img, "still", false);
        await lines(b.lines, (P2) => choices(P2));
        async function choices(P2) {
          const said = S.ep[eid].said[b.id] || [], opts = b.opts.filter((o) => when(o.when));
          const c = document.createElement("div"); c.className = "gopts"; c.setAttribute("role", "group");
          c.innerHTML = opts.map((o) => { const de = hi() ? o.de_b : o.de, au = hi() && o.audio_b ? o.audio_b : o.audio;
            return `<div class="goptw"><button class="gopt${said.includes(o.id) ? " used" : ""}" data-o="${o.id}"><span lang="de" dir="ltr">${esc(de)}</span>${showTr() ? `<small>${esc(TR(o))}</small>` : ""}</button>${au ? `<button class="ib sm" data-m="${au}" aria-label="${T.model}: ${esc(de)}">🔊</button>` : ""}</div>`; }).join("");
          P2.append(c);
          $$("[data-m]", c).forEach((x) => (x.onclick = () => play(x.dataset.m)));
          $$("[data-o]", c).forEach((x) => (x.onclick = async () => {
            const o = b.opts.find((y) => y.id === x.dataset.o); SND.fx("click");
            const r = await act("say", o.id); if (!r) return;
            const P3 = $("#gpanel", host); P3.innerHTML = "";
            await lines(o.reply);
            if (my !== rendering) return;
            if (o.keep) { P3.innerHTML = ""; await choices(P3); } else render();
          }));
          const f = $("[data-o]", c); if (f) f.focus({ preventScroll: true });
        }
      } else if (b.kind === "decide") {
        picture(b.img, "push", false);
        await lines(b.lines, (P2) => cards(P2));
        function chips(o) {
          const f = { ...o.fx }, s = o.show || {}, out = [];
          const pl = o.plus && when(o.plus.when) ? o.plus.fx : {};
          const rel = { ...(f.rel || {}) }; for (const [k, v] of Object.entries(pl.rel || {})) rel[k] = (rel[k] || 0) + v;
          if (f.time) out.push(`⏱ +${f.time} ${T.time1}`); else out.push(`⏱ 0`);
          if (s.money) out.push(`💶 −${s.money} T`); else if (f.money) out.push(`💶 ${f.money > 0 ? "+" : "−"}${money(Math.abs(f.money))}`);
          if (s.energy) out.push(`⚡ ${s.energy}`); else if (f.energy) out.push(`⚡ ${f.energy > 0 ? "+" : ""}${f.energy}`);
          if (f.stress) out.push(`☁ ${f.stress > 0 ? "+" : ""}${f.stress}`);
          if (s.confidence) out.push(`★ ${s.confidence}`); else if (f.confidence) out.push(`★ ${f.confidence > 0 ? "+" : ""}${f.confidence}`);
          for (const [k, v] of Object.entries(rel)) { out.push(`♥ ${short(k)} ${v > 0 ? "+" : ""}${v}`); }
          return out;
        }
        function cards(P2) {
          const note = document.createElement("p"); note.className = "gsmall gtrade"; note.textContent = T.tradeoff; P2.append(note);
          const c = document.createElement("div"); c.className = "gdec";
          c.innerHTML = b.opts.map((o) => {
            const no = o.need && o.need.money && S.money < o.need.money;
            return `<button class="gcard" data-d="${o.id}" ${no ? "disabled" : ""}><span class="gcimg" style="background-image:url('${img(o.img)}')"></span><span class="gcbd"><b lang="de">${esc(o.de)}</b><small>${esc(L(o))}</small>
              <span class="gcx" lang="de">${esc(o.x.de)}</span>${showTr() ? `<span class="gcx t">${esc(TR(o.x))}</span>` : ""}${o.plus && when(o.plus.when) ? `<span class="gcx p">+ ${esc(L(o.plus))}</span>` : ""}
              <span class="gchips">${chips(o).map((x) => `<i>${esc(x)}</i>`).join("")}</span>${no ? `<span class="gcx no">${T.notEnough}</span>` : ""}</span></button>`; }).join("");
          P2.append(c); P2.classList.add("wide");
          $$("[data-d]", c).forEach((x) => (x.onclick = () => {
            const o = b.opts.find((y) => y.id === x.dataset.d); SND.fx("click");
            $$(".gcard", c).forEach((y) => y.classList.toggle("pick", y === x));
            let bar = $(".gconf", P2); if (!bar) { bar = document.createElement("div"); bar.className = "gctl gconf"; P2.append(bar); }
            bar.innerHTML = `<span class="gsmall" lang="de">${esc(o.de)}</span><span class="sp"></span><button class="abtn ghost" data-c="0">${T.cancel}</button><button class="abtn" data-c="1">${T.confirm} ✓</button>`;
            $("[data-c='1']", bar).focus();
            $("[data-c='0']", bar).onclick = () => { bar.remove(); $$(".gcard", c).forEach((y) => y.classList.remove("pick")); };
            $("[data-c='1']", bar).onclick = async () => { SND.fx("decide"); P2.classList.remove("wide"); if (await act("decide", o.id)) render(); };
          }));
        }
      } else if (b.kind === "quiz" || b.kind === "order" || b.kind === "type") {
        picture(b.img, b.cam || "still", false);
        await lines(b.lines, (P2) => task(P2));
        // a language task: the server checks the answer; wrong answers explain why, a hint costs a point, after three tries the answer is shown
        function task(P2) {
          const q = () => ((S.ep[eid] && S.ep[eid].q) || {})[b.id] || { tries: 0, hint: false };
          const box = document.createElement("div"); box.className = "gask"; P2.append(box);
          const fb = document.createElement("div"); fb.className = "gfb"; fb.setAttribute("aria-live", "polite"); P2.append(fb);
          const ctl = document.createElement("div"); ctl.className = "gctl"; P2.append(ctl);
          const msg = (ok, o) => `<p class="${ok ? "gok" : "gno"}"><b>${ok ? "✓ " + T.right : "✗ " + T.wrong}</b>${o ? ` <span lang="de">${esc(o.de)}</span>${showTr() ? ` <small>${esc(TR(o))}</small>` : ""}` : ""}</p>`;
          const hintHtml = () => (q().hint && b.hint ? `<p class="ghint">💡 <span lang="de">${esc(b.hint.de)}</span>${showTr() ? ` <small>${esc(TR(b.hint))}</small>` : ""}</p>` : "");
          let missed = false;   // a wrong try or the shown answer in this task: no streak for it
          const done = async (why, el, dp) => {
            fb.innerHTML = msg(true, why) + hintHtml(); ctl.innerHTML = "";
            STREAK = missed ? 0 : STREAK + 1; SND.fx(STREAK >= 2 ? "streak" : "ok"); if (el) el.classList.add("yes");
            FX("good", el || box, { pts: dp > 0 ? "+" + dp : "✓" });
            if (STREAK >= 2) { setTimeout(() => FX("streak", el || box, { text: "🔥 ×" + STREAK }), 260); const h = $("b", fb); if (h) h.insertAdjacentHTML("beforeend", `<span class="afx-streak">🔥 ×${STREAK}</span>`); }
            await nextBtn(P2); if (my === rendering) render();
          };
          const solution = () => b.kind === "quiz" ? b.opts.find((o) => o.ok).de : b.kind === "order" ? b.answer.map((k) => b.items.find((x) => x.id === k).de).join(" ") : b.accept[0];
          const controls = () => {
            const t = q().tries;
            ctl.innerHTML = `${b.hint && !q().hint ? `<button class="abtn ghost sm" data-h>💡 ${T.hint}</button>` : ""}${t >= 3 ? `<button class="abtn ghost sm" data-rv>${T.reveal}</button>` : ""}<span class="sp"></span>${b.kind !== "quiz" ? `<button class="abtn" data-ck>${T.check}</button>` : ""}`;
            const h = $("[data-h]", ctl); if (h) h.onclick = async () => { if (await act("hint")) { fb.innerHTML = hintHtml(); controls(); } };
            const rv = $("[data-rv]", ctl); if (rv) rv.onclick = async () => { const r = await act("answer", "_reveal"); missed = true; if (r) done({ de: `${T.answerIs}: ${solution()}`, ar: b.why ? b.why.ar : "", en: b.why ? b.why.en : "" }); };
            const ck = $("[data-ck]", ctl); if (ck) ck.onclick = () => check(b.kind === "order" ? picked.join(",") : ($("input", box).value || "").trim());
          };
          async function check(ans) {
            if (!ans) return;
            const p0 = (S && S.pts) || 0, r = await act("answer", ans); if (!r) return;
            const o = b.kind === "quiz" ? b.opts.find((x) => x.id === ans) : null, el = o ? $(`[data-a="${o.id}"]`, box) : $("[data-ck]", ctl);
            if (r.right) return done(o ? o.why : b.why, el, ((S && S.pts) || 0) - p0);
            missed = true; STREAK = 0; SND.fx("bad"); FX("bad", el, { shake: box });
            if (o && el) { el.disabled = true; el.classList.add("no"); }
            fb.innerHTML = msg(false, o ? o.why : b.wrong_why) + hintHtml();
            if (b.kind === "order") { picked = []; drawOrder(); }
            controls();
          }
          const qhtml = `<p class="gq" lang="de" dir="ltr">${esc(b.q.de)}</p>${showTr() ? `<p class="gtr">${esc(TR(b.q))}</p>` : ""}`;
          let picked = [];
          const drawOrder = () => {
            const rest = b.items.filter((x) => !picked.includes(x.id));
            box.innerHTML = `${qhtml}<p class="gsmall">${T.orderX}</p><ol class="gord">${picked.map((k) => `<li lang="de">${esc(b.items.find((x) => x.id === k).de)}</li>`).join("")}</ol>
              <div class="gopts">${rest.map((x) => `<button class="gopt sm" data-i="${x.id}"><span lang="de" dir="ltr">${esc(x.de)}</span></button>`).join("")}</div>${picked.length ? `<button class="glink" data-rs>↺ ${T.reset2}</button>` : ""}`;
            $$("[data-i]", box).forEach((x) => (x.onclick = () => { SND.fx("click"); picked.push(x.dataset.i); drawOrder(); }));
            const rs = $("[data-rs]", box); if (rs) rs.onclick = () => { picked = []; drawOrder(); };
          };
          if (b.kind === "quiz") {
            const tried = []; box.innerHTML = `${qhtml}<div class="gopts" role="group">${b.opts.map((o) => `<button class="gopt" data-a="${o.id}"><span lang="de" dir="ltr">${esc(o.de)}</span>${showTr() && o.ar ? `<small>${esc(TR(o))}</small>` : ""}</button>`).join("")}</div>`;
            $$("[data-a]", box).forEach((x) => (x.onclick = () => { SND.fx("click"); tried.push(x.dataset.a); check(x.dataset.a); }));
          } else if (b.kind === "order") drawOrder();
          else {
            box.innerHTML = `${qhtml}<label class="gtype"><span class="gsmall">${T.typeX}</span><input type="text" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" dir="ltr"></label>`;
            $("input", box).onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); check(ev.target.value.trim()); } };
          }
          fb.innerHTML = hintHtml(); controls();
          const f = $("button,input", box); if (f) f.focus({ preventScroll: true });
        }
      } else if (b.kind === "timed") {
        picture(b.img, "push", false);
        await lines(b.lines, (P2) => clock(P2));
        // the 60-second decision: every option can be chosen; when time runs out, the default option happens (relaxed mode: no timer)
        function clock(P2) {
          let left = b.seconds || 60, iv = null, gone = false;
          const bar = document.createElement("div"); bar.className = "gclock"; bar.setAttribute("role", "timer");
          const draw = () => (bar.innerHTML = P.timer ? `<i style="--v:${(left / (b.seconds || 60)) * 100}%"></i><span>⏱ ${T.left(left)}</span>` : `<span>⏱ ${T.relax}</span>`);
          draw(); P2.append(bar);
          const c = document.createElement("div"); c.className = "gdec";
          c.innerHTML = b.opts.map((o) => `<button class="gcard" data-d="${o.id}">${o.img ? `<span class="gcimg" style="background-image:url('${img(o.img)}')"></span>` : ""}<span class="gcbd"><b lang="de">${esc(o.de)}</b><small>${esc(L(o))}</small></span></button>`).join("");
          P2.append(c); P2.classList.add("wide");
          const go = async (id, late) => { if (gone) return; gone = true; clearInterval(iv); SND.fx("decide"); P2.classList.remove("wide"); if (await act("decide", id, late ? { late: true } : null)) render(); else gone = false; };
          $$("[data-d]", c).forEach((x) => (x.onclick = () => { FX("tap", x); go(x.dataset.d, false); }));
          if (P.timer) iv = setInterval(() => { if (!document.body.contains(bar)) return clearInterval(iv); if (document.hidden || document.querySelector(".ov")) return; left -= 1; draw(); if (left <= 10) { SND.tone(left <= 3 ? 1320 : 880, 0.06, "square", 0.03); bar.classList.add("low"); } if (left <= 0) go(b.timeout, true); }, 1000);
          const f = $("[data-d]", c); if (f) f.focus({ preventScroll: true });
        }
      } else if (b.kind === "recap") recap(false);
    }
    // the first screen of an episode (before the first action): title, premise, start
    function beatIntro() {
      STREAK = 0; const b = E.beats[0]; host.dataset.kind = "intro"; picture(b.img, "push", false); SND.ambience(b.amb || "");
      const P2 = $("#gpanel", host);
      P2.innerHTML = `<div class="gtitle"><small>${T.season} ${E.season} · ${T.ep} ${E.episode} · ${esc(E.cefr)}</small><h2 lang="de">${esc(E.title.de)}</h2><p>${esc(L(E.title))} – ${esc(L(E.premise))}</p><p class="gsmall">ⓘ ${esc(T.note)}</p></div><div class="gctl"><span class="sp"></span><button class="abtn" data-go>${T.start} ▸</button></div>`;
      $("[data-go]", P2).focus();
      $("[data-go]", P2).onclick = () => { SND.init(); SND.fx("click"); introDone = true; render(); };
    }
    function recap(already) {
      host.dataset.kind = "recap"; const e = S.ep[eid], P2 = $("#gpanel", host); picture(E.beats[E.beats.length - 1].img, "push", false); SND.ambience("night"); SND.fx("end"); setTimeout(() => FX("win", $(".gtitle,h2", P2) || P2), 350);
      const dec = Object.entries(e.choice || {}).map(([bid, oid]) => { const bt = E.beats.find((x) => x.id === bid), o = bt && bt.opts.find((x) => x.id === oid); return o ? `<li><span lang="de">${esc(hi() && o.de_b ? o.de_b : o.de)}</span> <small>${esc(TR(o))}</small></li>` : ""; }).join("");
      const learned = S.learned.filter((x) => x.ep === eid).map((x) => `<li><b lang="de">${esc(x.de)}</b> <small>${esc(TR(x))}</small></li>`).join("");
      const jr = S.journal.filter((x) => x.ep === eid).map((x) => `<li><span lang="de">${esc(x.de)}</span>${showTr() ? `<small>${esc(TR(x))}</small>` : ""}</li>`).join("");
      // the closing line of the episode: the beat called "hook", else the last beat that sets a hook_ flag (most episodes)
      const hb = E.beats.find((x) => x.id === "hook" && x.lines && x.lines.length) || [...E.beats].reverse().find((x) => x.lines && x.lines.length && x.fx && x.fx.flags && Object.keys(x.fx.flags).some((k) => k.startsWith("hook_")));
      const hookLine = hb ? hb.lines[hb.id === "hook" ? 0 : hb.lines.length - 1] : null;
      P2.classList.add("wide");
      P2.innerHTML = `<div class="grecap"><h2>✦ ${T.recapT}</h2><p lang="de" class="gde">${esc(E.title.de)}</p>
        <div class="grgrid"><section><h3>${T.choices}</h3><ul>${dec}</ul></section><section><h3>${T.learned}</h3><ul>${learned}</ul></section><section><h3>${T.journal}</h3><ul>${jr}</ul></section>
        ${G === "last60" ? (() => { const asks = E.beats.filter((x) => ["quiz", "order", "type"].includes(x.kind)), Q = e.q || {};
          const rev = asks.filter((x) => Q[x.id] && (Q[x.id].tries || Q[x.id].revealed) && x.review).map((x) => `<li><b lang="de">${esc(x.review.de)}</b> <small>${esc(TR(x.review))}</small></li>`).join("");
          return `<section><h3>🎯 ${T.score}</h3><p class="gbig" dir="ltr">${e.pts || 0} / ${asks.length * 3}</p><ul><li>☁ ${S.stress} · ★ ${S.confidence}</li><li>🎯 ${T.pts}: ${S.pts || 0}</li></ul>${rev ? `<h3>${T.review}</h3><ul>${rev}</ul>` : ""}</section>`; })() : `
        <section><h3>${T.changes}</h3><ul><li>💶 ${money(S.money)}</li><li>⚡ ${S.energy} · ☁ ${S.stress} · ★ ${S.confidence}</li><li>🏠 ${esc(T.housing[S.housing] || S.housing)}</li>${E.people.filter((p) => !p.locked).map((p) => `<li>♥ ${esc(p.name)}: ${S.rel[p.id] > 0 ? "+" : ""}${S.rel[p.id]}</li>`).join("")}</ul></section>`}</div>
        ${hookLine ? `<p class="ghook" lang="de">„${esc(hookLine.de)}“</p>` : ""}
        <p class="gsmall">${E.next ? `${T.nextEp}: <span lang="de">${esc(E.next.de)}</span> (${esc(L(E.next))}) – ${T.soon}` : T.theEnd}</p>
        <div class="gctl"><button class="abtn ghost" data-p2="tasks">☑ ${T.list2}</button><button class="abtn ghost" data-p2="map">🗺 ${T.map}</button><span class="sp"></span><button class="abtn" data-fin>${T.finish} ▸</button></div>
        ${E.credits ? `<details class="gcred"><summary>${T.credL}</summary><p lang="de">${esc(E.credits)}</p></details>` : ""}</div>`;
      $$("[data-p2]", P2).forEach((x) => (x.onclick = () => panel(x.dataset.p2)));
      window.arcadeRecall($(".grecap", P2), S.learned.filter(x => x.ep === eid));
      $("[data-fin]", P2).focus();
      $("[data-fin]", P2).onclick = async () => { if (!already) { const r = await act("finish"); if (!r) return; } close(); };
    }

    // ---- side panels: journal, people, map, tasks, wallet, settings ----
    function panel(kind) {
      const o = document.createElement("div"); o.className = "ov"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
      let h = "";
      const nm = (k) => { const it = E.items[k]; return it ? `<span lang="de">${esc(it.de)}</span> <small>${esc(TR(it))}</small>` : esc(k); };
      if (kind === "journal") {
        h = `<h2>📓 ${T.journal}</h2><ul class="gj">${S.journal.map((x) => `<li><small>${T.day} ${x.day} · ${T.blocks[x.block]}</small><span lang="de">${esc(x.de)}</span>${showTr() ? `<small>${esc(TR(x))}</small>` : ""}</li>`).join("") || "<li>–</li>"}</ul>
          <h3>🔎 ${T.clues}</h3><p>${S.clues.length}</p><h3>📘 ${T.learned}</h3><ul class="gj">${S.learned.map((x) => `<li><b lang="de">${esc(x.de)}</b> <small>${esc(TR(x))}</small></li>`).join("") || "<li>–</li>"}</ul>`;
      } else if (kind === "people") {
        h = `<h2>👥 ${T.people}</h2><div class="gppl">${E.people.map((p) => { const met = !p.locked && (S.rel[p.id] || S.flags["met_" + p.id] || (p.id === "lina" && S.flags.told_lina) || (p.id === "lina" && S.flags.silent_lina)); const v = S.rel[p.id] || 0;
          return `<div class="gpp${met ? "" : " lock"}"><img src="${img(p.img)}" alt="${esc(p.name)}"><b>${esc(met ? p.name : "?")}</b><small>${esc(met ? L(p) : T.notMet)}</small>${met ? `<span class="grel" aria-hidden="true"><i style="--v:${(v + 10) * 5}%"></i></span><small>${T.rel}: ${v > 0 ? "+" : ""}${v}</small>` : ""}</div>`; }).join("")}</div>`;
      } else if (kind === "map") {
        h = `<h2>🗺 ${T.map}</h2><div class="gmap"><img src="${img(E.map.img)}" alt="">${E.map.places.map((p) => `<span class="gmp${p.id === "house" ? " here" : ""}" style="left:${p.x}%;top:${p.y}%"><b lang="de">${esc(p.de)}</b><small>${esc(TR(p))}</small>${p.id === "house" ? `<em>● ${T.here}</em>` : ""}</span>`).join("")}</div><p class="gsmall">${G === "last60" ? T.city : "Rheinstadt (fiktiv)"}</p>`;
      } else if (kind === "tasks") {
        h = `<h2>☑ ${T.list2}</h2><div class="gtasks" style="background-image:url('${img(E.checkimg)}')"><ul>${E.checklist.map((c) => { const s = S.check[c.id]; return `<li class="${s || "none"}"><span aria-hidden="true">${s === "done" ? "✔" : s === "open" ? "☐" : "·"}</span><b lang="de">${esc(c.de)}</b><small>${esc(TR(c))}</small></li>`; }).join("")}</ul></div>
          <h3>⏳ ${T.deadlines}</h3><ul class="gj">${S.deadlines.map((d) => `<li><b>${T.day} ${d.day} · ${T.blocks[d.block]}</b> <span lang="de">${esc(d.de)}</span> <small>${esc(TR(d))}</small></li>`).join("") || "<li>–</li>"}</ul>`;
      } else if (kind === "wallet") {
        h = `<h2>💶 ${T.wallet}</h2><p class="gbig">${money(S.money)}</p><p class="gsmall">${T.fict}</p><h3>${T.rent}</h3><ul class="gj">${S.expenses.map((x) => `<li><b>${money(x.amount)}</b> ${T.every[x.every] || x.every} · <span lang="de">${esc(x.de)}</span></li>`).join("") || "<li>–</li>"}</ul>
          <h3>${T.items}</h3><ul class="gj">${S.inv.map((k) => `<li>${nm(k)}</li>`).join("")}</ul>`;
      } else if (kind === "settings") {
        h = `<h2>⚙ ${T.settings}</h2><div class="gform">
          <label>${T.level}<select data-k="level">${LEVELS.map((l) => `<option ${l === lvl() ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <label>${T.tr}<select data-k="tr"><option value="1" ${showTr() ? "selected" : ""}>${T.on}</option><option value="0" ${showTr() ? "" : "selected"}>${T.off}</option></select></label>
          <label>${T.speed}<select data-k="speed">${[0.8, 0.9, 1].map((v) => `<option ${v === speed() ? "selected" : ""}>${v}</option>`).join("")}</select></label>
          <label>${T.showText}<select data-k="caps"><option value="auto" ${P.caps === "auto" ? "selected" : ""}>auto</option><option value="show" ${P.caps === "show" ? "selected" : ""}>${T.on}</option><option value="hide" ${P.caps === "hide" ? "selected" : ""}>${T.off}</option></select></label>
          <label>${T.textSize}<select data-k="size">${[1, 1.15, 1.3].map((v) => `<option ${v === P.size ? "selected" : ""}>${v}</option>`).join("")}</select></label>
          ${G === "last60" ? `<label>${T.timer}<select data-k="timer"><option value="1" ${P.timer ? "selected" : ""}>${T.on}</option><option value="0" ${P.timer ? "" : "selected"}>${T.relax}</option></select></label>` : ""}
          <label>${T.motion}<select data-k="motion"><option value="1" ${P.motion ? "selected" : ""}>${T.on}</option><option value="0" ${P.motion ? "" : "selected"}>${T.off}</option></select></label>
          <label>${T.sound}<input type="range" min="0" max="1" step="0.1" value="${P.vol}" data-k="vol"></label></div>`;
      }
      o.innerHTML = `<div class="gbox wide gpanelbox">${h}<div class="gactions"><button class="abtn" data-x>OK</button></div></div>`;
      document.body.append(o); $("[data-x]", o).focus();
      const fin = () => { o.remove(); document.removeEventListener("keydown", esc2); };
      const esc2 = (e) => { if (e.key === "Escape") fin(); };
      document.addEventListener("keydown", esc2);
      o.onclick = (e) => { if (e.target === o || e.target.closest("[data-x]")) fin(); };
      $$("[data-k]", o).forEach((x) => (x.onchange = async () => {
        const k = x.dataset.k, v = x.value;
        if (["size", "motion", "vol", "caps", "timer"].includes(k)) { P[k] = k === "motion" || k === "timer" ? v === "1" : k === "caps" ? v : +v; saveP(); if (window.AFX) AFX.setMotion(P.motion); host.style.setProperty("--ts", P.size); SND.vol(); return; }
        const r = await api("/api/me/arcade/life/prefs", { game: G, ...(k === "level" ? { level: v } : k === "tr" ? { tr: v === "1" } : { speed: +v }) }).catch(() => ({}));
        if (r.ok) { S = r.state; hud(); } else toast(T.err, true);
      }));
    }
    const keys = (e) => {
      if (document.querySelector(".ov")) return;
      if ((e.key === " " || e.key === "Enter") && e.target === document.body) { const g = $("[data-go]", host); if (g && !g.disabled) { e.preventDefault(); g.click(); } }
    };
    document.addEventListener("keydown", keys);
    hud(); render();
  }
  window.LIFE = { home };
})();
