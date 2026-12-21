// Kids course (5–15 years) in the student app: a map of 24 units with stars, and per unit eight short steps – picture
// words, listening game, memory, sentence builder, story, quiz, speaking and a mission with the family. Children from
// 9 years on also get a spelling step. Content: /learn/lv/paid/kids.json (tools/kids_build.py); without the package
// the first unit is open as a taster (/learn/lv/teaser/kids.json).
// Progress: P.kids[unit] = { st: { step: best score 1–100 }, done } (synced by learn.js through /api/me/learn).
window.DDKids = (ctx) => {
  const { V, lang, esc, icon, top, post, kit } = ctx, ENT = ctx.ent || {};
  const { quiz, wireQuiz, speak, hush, P, save, tick, shuffle, hash, ready, cmpWords } = kit;
  const L = {
    ar: { name: "كورس الأطفال", x: "ألماني للأطفال من 5 إلى 15 سنة: كلمات مصوّرة وألعاب وقصص بصوت ألماني، ونجوم مع كل خطوة.", hi: (n) => `أهلًا ${n}! هيا نتعلّم الألمانية 🦊`, stars: "نجمة", units: "وحدات مكتملة", days: "أيام متتالية", lvl: { A1: "المرحلة الأولى · A1", A2: "المرحلة الثانية · A2" }, go: "ابدأ", cont: "تابع", unit: "الوحدة", map: "خريطة الوحدات", next: "الخطوة التالية", nextU: "الوحدة التالية", lock: "هذه الوحدة ضمن باقة الأطفال", lockX: "الوحدة الأولى مفتوحة للتجربة. باقي الوحدات ضمن باقة الأطفال والباقة الكاملة.", see: "اعرض الباقات", age: "عمر الطفل", a1: "5–8 سنوات", a2: "9–15 سنة",
      st: { words: "الكلمات", listen: "اسمع واختر", memory: "لعبة الذاكرة", build: "كوّن الجملة", spell: "اكتب الكلمة", story: "القصة", quiz: "الأسئلة", speak: "تكلّم", mission: "مهمة البيت" },
      wordsX: "اضغط على كل صورة واسمع الكلمة وكرّرها بصوت عالٍ.", listenX: "اضغط 🔊 ثم اختر الصورة الصحيحة.", memX: "ابحث عن كل صورة وكلمتها.", buildX: "اضغط على الكلمات بالترتيب الصحيح.", spellX: "انظر إلى الصورة واكتب الكلمة بالألمانية (مع der أو die أو das إن وُجدت).", speakX: "اسمع الجملة ثم اضغط 🎤 وقلها. الكلمات الصحيحة تظهر بالأخضر.", play: "شغّل القصة", slow: "ببطء", stop: "إيقاف", tr: "الترجمة", rule: "القاعدة السهلة", good: "ممتاز!", again: "حاول مرة أخرى", done: "أنهيت الخطوة", redo: "أعد", heard: "سمعتُ", noSR: "كرّر الجملة بصوت عالٍ ثم اضغط «قلتها».", said: "قلتها ✓", did: "أنجزنا المهمة مع العائلة ✓", fin: "أحسنت! أنهيت الوحدة 🎉", check: "تحقّق", hear: "استمع", wait: "أسمعك…",
      par: "متابعة ولي الأمر", parX: "رابط خاص يفتح تقرير تقدّم الطالب من أي هاتف بدون كلمة مرور: الأيام التي ذاكر فيها، والوحدات، والنجوم، والجلسات القادمة.", parB: "أنشئ الرابط", parC: "انسخ الرابط", parW: "أرسله على واتساب", parOff: "ألغِ الرابط", parOk: "تم النسخ ✓", parDel: "تم إلغاء الرابط. لم يعد يعمل.", pdf: "كتاب التلوين والتمارين (PDF)", book: "كتاب" },
    en: { name: "Kids' course", x: "German for children from 5 to 15: picture words, games and stories with German voices, and stars for every step.", hi: (n) => `Hi ${n}! Let's learn German 🦊`, stars: "stars", units: "units finished", days: "days in a row", lvl: { A1: "Stage one · A1", A2: "Stage two · A2" }, go: "Start", cont: "Continue", unit: "Unit", map: "Unit map", next: "Next step", nextU: "Next unit", lock: "This unit is part of the kids' package", lockX: "Unit one is open to try. The other units are in the kids' package and the complete package.", see: "See packages", age: "Child's age", a1: "5–8 years", a2: "9–15 years",
      st: { words: "Words", listen: "Listen & choose", memory: "Memory", build: "Build the sentence", spell: "Write the word", story: "Story", quiz: "Questions", speak: "Speak", mission: "Family mission" },
      wordsX: "Tap every picture, listen and say the word out loud.", listenX: "Tap 🔊 and choose the right picture.", memX: "Find each picture and its word.", buildX: "Tap the words in the right order.", spellX: "Look at the picture and write the German word (with der, die or das if it has one).", speakX: "Listen, then tap 🎤 and say it. Correct words turn green.", play: "Play the story", slow: "Slowly", stop: "Stop", tr: "Translation", rule: "The easy rule", good: "Great!", again: "Try again", done: "Step finished", redo: "Again", heard: "I heard", noSR: "Say the sentence out loud, then tap «I said it».", said: "I said it ✓", did: "We did the mission ✓", fin: "Well done! Unit finished 🎉", check: "Check", hear: "Listen", wait: "Listening…",
      par: "For parents", parX: "A private link opens the progress report on any phone, no password needed: study days, units, stars and the next sessions.", parB: "Create the link", parC: "Copy the link", parW: "Send on WhatsApp", parOff: "Switch the link off", parOk: "Copied ✓", parDel: "The link is off and no longer works.", pdf: "Activity book (PDF)", book: "Book" },
    de: { name: "Kinderkurs", x: "Deutsch für Kinder von 5 bis 15: Bildwörter, Spiele und Geschichten mit deutschen Stimmen und Sterne für jeden Schritt.", hi: (n) => `Hallo ${n}! Wir lernen Deutsch 🦊`, stars: "Sterne", units: "Einheiten fertig", days: "Tage in Folge", lvl: { A1: "Stufe eins · A1", A2: "Stufe zwei · A2" }, go: "Start", cont: "Weiter", unit: "Einheit", map: "Alle Einheiten", next: "Nächster Schritt", nextU: "Nächste Einheit", lock: "Diese Einheit gehört zum Kinderpaket", lockX: "Einheit eins ist zum Ausprobieren offen. Die anderen sind im Kinderpaket und im Komplettpaket.", see: "Pakete ansehen", age: "Alter", a1: "5–8 Jahre", a2: "9–15 Jahre",
      st: { words: "Wörter", listen: "Hören & wählen", memory: "Memory", build: "Satz bauen", spell: "Wort schreiben", story: "Geschichte", quiz: "Fragen", speak: "Sprechen", mission: "Familienaufgabe" },
      wordsX: "Tippe auf jedes Bild, hör zu und sprich laut nach.", listenX: "Tippe auf 🔊 und wähle das richtige Bild.", memX: "Finde Bild und Wort.", buildX: "Tippe die Wörter in der richtigen Reihenfolge an.", spellX: "Sieh das Bild an und schreib das Wort (mit der, die oder das).", speakX: "Hör zu, tippe auf 🎤 und sprich. Richtige Wörter werden grün.", play: "Geschichte hören", slow: "Langsam", stop: "Stopp", tr: "Übersetzung", rule: "Die leichte Regel", good: "Super!", again: "Noch einmal", done: "Schritt fertig", redo: "Noch einmal", heard: "Gehört", noSR: "Sprich den Satz laut und tippe auf «Gesagt».", said: "Gesagt ✓", did: "Aufgabe geschafft ✓", fin: "Toll! Einheit fertig 🎉", check: "Prüfen", hear: "Hören", wait: "Ich höre zu…",
      par: "Für Eltern", parX: "Ein privater Link öffnet den Lernbericht auf jedem Handy, ohne Passwort: Lerntage, Einheiten, Sterne und nächste Termine.", parB: "Link erstellen", parC: "Link kopieren", parW: "Per WhatsApp senden", parOff: "Link abschalten", parOk: "Kopiert ✓", parDel: "Der Link ist abgeschaltet.", pdf: "Übungsheft (PDF)", book: "Buch" },
  }[lang];
  const OPEN = ENT.all || (ENT.sec || []).includes("kids");
  let D = null, busy = 0;
  const load = async () => D || (D = await fetch(`/learn/lv/${OPEN ? "paid" : "teaser"}/kids.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error("kids " + r.status)))));
  const U = (id) => { const K = (P.kids = P.kids && typeof P.kids === "object" ? P.kids : {}); return (K[id] = K[id] || { st: {} }); };
  const big = () => { try { return localStorage.getItem("ddKidsAge") !== "s"; } catch { return true; } };
  const steps = () => ["words", "listen", "memory", "build", ...(big() ? ["spell"] : []), "story", "quiz", "speak", "mission"];
  const IC = { words: "🖼️", listen: "👂", memory: "🧠", build: "🧱", spell: "✍️", story: "📖", quiz: "❓", speak: "🎤", mission: "🏠" };
  const seen = (id) => (P.kids && P.kids[id] && P.kids[id].st) || {};
  const stars = (id) => { const s = seen(id), S = steps(), d = S.filter((k) => s[k] > 0); if (!d.length) return 0; const avg = d.reduce((a, k) => a + s[k], 0) / d.length; return d.length < S.length ? (d.length >= S.length / 2 ? 1 : 0) : avg >= 85 ? 3 : 2; };
  const T3 = (t) => t[lang] || t.en, mean = (r) => (lang === "ar" ? r[r.length - 2] : lang === "en" ? r[r.length - 1] : "");
  const pic = (w, c = "") => (w[4] ? `<img class="kd-p ${c}" src="${esc(w[4])}" alt="" loading="lazy">` : `<span class="kd-e ${c}" aria-hidden="true">${esc(w[3])}</span>`);
  const wm = (w) => (lang === "ar" ? w[1] : lang === "en" ? w[2] : "");
  const say = (de, r = 0.9) => speak(de, r);
  const lgo = (...a) => `data-lgo='${esc(JSON.stringify(["kids", ...a]))}'`;
  const party = () => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const d = document.createElement("div"); d.className = "kd-cf"; d.setAttribute("aria-hidden", "true"); d.innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 9) * 60}ms">${["⭐", "🎉", "🟡", "🔵", "🟢"][i % 5]}</i>`).join(""); document.body.append(d); setTimeout(() => d.remove(), 2600); };

  const style = () => { kit.css(); if (document.getElementById("kidsCss")) return; const s = document.createElement("style"); s.id = "kidsCss"; s.textContent = `
    .kd-hero{background:linear-gradient(135deg,#0B5FA5,#2C9ED8 60%,#5CC8B6);color:#fff;border-radius:24px;padding:20px;margin-bottom:16px;display:flex;gap:16px;align-items:center;flex-wrap:wrap}
    .kd-hero h2{color:#fff;margin:0 0 6px;font-size:clamp(20px,4.6vw,30px)}.kd-hero p{margin:0 0 10px;color:#fff}.kd-fox{font-size:74px;line-height:1;animation:kdB 2.6s ease-in-out infinite}@keyframes kdB{50%{transform:translateY(-8px)}}
    .kd-st{display:flex;gap:8px;flex-wrap:wrap}.kd-st span{background:#083b68;border-radius:999px;padding:6px 14px;font-weight:700}
    .kd-map{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin:8px 0 22px}
    .kd-u{border:0;border-radius:22px;background:#fff;box-shadow:0 3px 0 #d5dce8,0 8px 20px #0b1f3a14;padding:14px 10px;font:inherit;color:inherit;cursor:pointer;text-align:center;min-height:170px;display:flex;flex-direction:column;align-items:center;gap:4px;transition:transform .15s}
    .kd-u:hover,.kd-u:focus-visible{transform:translateY(-3px)}.kd-u .e{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font-size:40px;background:#EAF4FF;overflow:hidden}.kd-u .e img{width:100%;height:100%;object-fit:cover}
    .kd-u.cur{outline:4px solid #F2B705}.kd-u.off{opacity:.72}.kd-u small{color:#4b5568;line-height:1.35}.kd-star{letter-spacing:2px;font-size:18px}.kd-star i{font-style:normal;filter:grayscale(1);opacity:.35}
    .kd-steps{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:thin}.kd-steps button{flex:none;border:2px solid #D8E0EC;background:#fff;border-radius:999px;padding:8px 14px;min-height:46px;font:600 15px var(--fl);cursor:pointer;color:inherit}.kd-steps button.on{background:#0B5FA5;border-color:#0B5FA5;color:#fff}.kd-steps button.ok::after{content:" ⭐"}
    .kd-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:12px}.kd-c{border:3px solid #E3EAF4;border-radius:20px;background:#fff;padding:12px 8px;font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:132px;justify-content:center}
    .kd-c b{font-size:18px;overflow-wrap:anywhere}.kd-c.hit{border-color:#1f7a4d;background:#EAF7EF}.kd-c.bad{border-color:#C0392B;background:#FDECEC;animation:kdS .3s}@keyframes kdS{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
    .kd-e{font-size:56px;line-height:1.1}.kd-p{width:104px;height:104px;object-fit:cover;border-radius:14px}.kd-m{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:640px}.kd-m .kd-c{min-height:96px;padding:6px}.kd-m .kd-e{font-size:38px}.kd-m .kd-p{width:64px;height:64px}.kd-m .kd-c b{font-size:clamp(12px,3.2vw,16px)}.kd-m .kd-c.dn{background:#0B5FA5;border-color:#0B5FA5;color:#fff;font-size:28px}
    .kd-big{font-size:34px;border:0;border-radius:50%;width:92px;height:92px;background:#F2B705;cursor:pointer;box-shadow:0 5px 0 #b98a00}.kd-big:active{transform:translateY(3px)}
    .kd-bar{height:12px;border-radius:9px;background:#E3EAF4;overflow:hidden;margin:10px 0}.kd-bar i{display:block;height:100%;background:#1f7a4d;transition:width .3s}
    .kd-slot{min-height:58px;border:3px dashed #B9C7DB;border-radius:16px;padding:8px;display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;direction:ltr}.kd-w{border:0;border-radius:14px;background:#0B5FA5;color:#fff;font:700 18px var(--fl);padding:10px 16px;min-height:46px;cursor:pointer}.kd-pool{display:flex;flex-wrap:wrap;gap:8px;direction:ltr}
    .kd-l{display:flex;gap:10px;align-items:flex-start;margin:10px 0;direction:ltr}.kd-l .a{font-size:36px;flex:none}.kd-l .b{background:#fff;border:2px solid #E3EAF4;border-radius:18px;padding:10px 14px;font-size:18px;text-align:left}.kd-l.r{flex-direction:row-reverse}.kd-l.r .b{background:#EAF4FF}.kd-l.on .b{border-color:#F2B705;background:#FFF6D6}.kd-l small{display:block;color:#4b5568;margin-top:3px}.kd-l small[lang=ar]{direction:rtl;text-align:right}.kd-not small{display:none}
    .kd-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:18px}.kd-msg{font-weight:700;min-height:28px;margin:10px 0}.kd-msg .ok{color:#1f7a4d}.kd-msg .miss,.kd-msg .no{color:#B42318}
    .kd-cf{position:fixed;inset:0;pointer-events:none;z-index:400;overflow:hidden}.kd-cf i{position:absolute;top:-40px;font-style:normal;font-size:26px;animation:kdF 2.2s ease-in forwards}@keyframes kdF{to{transform:translateY(110vh) rotate(360deg)}}
    @media(prefers-reduced-motion:reduce){.kd-fox,.kd-c.bad{animation:none}}`; document.head.append(s); };

  const home = async () => {
    const d = await load(); await ready; const all = d.units, S = all.map((u) => stars(u.id)), cur = all.find((u) => !(P.kids && P.kids[u.id] && P.kids[u.id].done)) || all[0];
    const days = P.days || {}; let run = 0; for (let t = new Date(); run < 999; t = new Date(t - 864e5)) { const k = t.toISOString().slice(0, 10); if (days[k]) run++; else if (run || t.toDateString() !== new Date().toDateString()) break; }
    const card = (u) => { const n = stars(u.id), off = !OPEN && u.n > 1; return `<button type="button" class="kd-u${u === cur ? " cur" : ""}${off ? " off" : ""}" ${lgo(u.id)}><span class="e">${u.img ? `<img src="${esc(u.img)}" alt="" loading="lazy">` : esc(u.e)}</span><b class="de" lang="de" dir="ltr">${esc(u.t.de)}</b><small>${off ? "🔒 " : ""}${esc(lang === "de" ? L.unit + " " + u.n : T3(u.t))}</small><span class="kd-star" role="img" aria-label="${n} / 3 ${L.stars}">${[1, 2, 3].map((k) => (k <= n ? "⭐" : "<i>⭐</i>")).join("")}</span></button>`; };
    V.innerHTML = `<div class="kd-hero"><span class="kd-fox" aria-hidden="true">🦊</span><div style="flex:1;min-width:220px"><h2>${esc(L.hi(String(ctx.name || "").split(" ")[0]))}</h2><p>${esc(L.x)}</p><div class="kd-st"><span>⭐ ${S.reduce((a, b) => a + b, 0)} / ${all.length * 3} ${L.stars}</span><span>🏁 ${all.filter((u) => P.kids && P.kids[u.id] && P.kids[u.id].done).length} / ${all.length} ${L.units}</span><span>🔥 ${run} ${L.days}</span></div></div>
      <button type="button" class="btn gold" ${lgo(cur.id)}>${Object.keys(seen(cur.id)).length ? L.cont : L.go}: <span class="de" lang="de" dir="ltr">${esc(cur.t.de)}</span></button></div>
      <p><label>${L.age}: <select class="f" id="kdAge" style="width:auto;display:inline-block"><option value="s"${big() ? "" : " selected"}>${L.a1}</option><option value="b"${big() ? " selected" : ""}>${L.a2}</option></select></label></p>
      ${["A1", "A2"].map((l) => `<h3>${L.lvl[l]}</h3><div class="kd-map">${all.filter((u) => u.lv === l).map(card).join("")}</div>`).join("")}
      ${OPEN ? `<div class="card"><h3 class="mt0">📚 ${L.pdf}</h3><p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><a class="btn soft" href="/learn/lv/paid/kids-a1.pdf" target="_blank" rel="noopener">${L.book} A1</a><a class="btn soft" href="/learn/lv/paid/kids-a2.pdf" target="_blank" rel="noopener">${L.book} A2</a></p></div>` : `<div class="card" style="border:2px solid var(--gold);background:#FFFBEA"><p class="mt0">${L.lockX}</p><button type="button" class="btn gold" data-go="shop">${L.see}</button></div>`}
      ${ctx.parentCard ? ctx.parentCard() : ""}`;
    V.querySelector("#kdAge").onchange = (e) => { try { localStorage.setItem("ddKidsAge", e.target.value); } catch {} home(); };
  };

  const setSc = (u, step, p) => { const o = U(u.id), S = steps(); o.st = o.st || {}; if (!(o.st[step] >= p)) o.st[step] = Math.max(1, Math.round(p)); tick(); const was = o.done; if (S.every((k) => o.st[k] > 0)) o.done = o.done || Date.now(); save();
    const b = V.querySelector(`[data-kst="${step}"]`); if (b) b.classList.add("ok"); const f = V.querySelector("#kdNext"); if (f) { f.classList.remove("soft"); f.classList.add("gold"); }
    const m = V.querySelector("#kdMsg"); if (m) m.innerHTML = `<span class="ok">${!was && o.done ? L.fin : `${L.good} ${L.done} ⭐`}</span>`; if (p >= 80) party(); };
  const msg = (h) => { const m = V.querySelector("#kdMsg"); if (m) m.innerHTML = h; };

  const STEP = {
    words(u, S) {
      const got = new Set(); S.innerHTML = `<div class="kd-g">${u.w.map((w, i) => `<button type="button" class="kd-c" data-i="${i}">${pic(w)}<b class="de" lang="de" dir="ltr">${esc(w[0])}</b><span class="muted">${esc(wm(w))}</span></button>`).join("")}</div>`;
      S.onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; say(u.w[b.dataset.i][0], 0.85); b.classList.add("hit"); got.add(b.dataset.i); if (got.size === u.w.length) setSc(u, "words", 100); };
    },
    listen(u, S) {
      const Q = shuffle(u.w, hash(u.id + Date.now())).map((x) => x[0]).slice(0, 8); let i = 0, ok = 0, miss = false;
      const draw = () => { const w = Q[i], O = shuffle([w, ...shuffle(u.w.filter((x) => x !== w && x[3] !== w[3]), hash(w[0] + i)).slice(0, 3).map((x) => x[0])], hash(i + w[0])).map((x) => x[0]); miss = false; busy = 0;
        S.innerHTML = `<div style="text-align:center"><button type="button" class="kd-big" id="kdP" aria-label="${L.hear}">🔊</button><div class="kd-bar"><i style="width:${(i / Q.length) * 100}%"></i></div></div><div class="kd-g">${O.map((x) => `<button type="button" class="kd-c" data-k="${x === w ? 1 : 0}" aria-label="${esc(wm(x) || x[0])}">${pic(x)}</button>`).join("")}</div>`;
        S.querySelector("#kdP").onclick = () => say(w[0], 0.8); say(w[0], 0.85); };
      S.onclick = (e) => { const b = e.target.closest("[data-k]"); if (!b || busy) return; if (b.dataset.k === "0") { miss = true; b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 450); msg(L.again); say(Q[i][0], 0.8); return; }
        busy = 1; if (!miss) ok++; b.classList.add("hit"); msg(`<span class="ok">${L.good} ${esc(Q[i][0])}</span>`); setTimeout(() => { if (!S.isConnected) return; i++; if (i < Q.length) draw(); else { S.innerHTML = `<div class="card" style="text-align:center"><p style="font-size:48px;margin:0">🎧</p><h3>${ok} / ${Q.length}</h3><button type="button" class="btn soft" data-redo>${L.redo}</button></div>`; S.querySelector("[data-redo]").onclick = () => { S.onclick = null; STEP.listen(u, S); }; setSc(u, "listen", (ok / Q.length) * 100); } }, 750); };
      draw();
    },
    memory(u, S) {
      const W = shuffle(u.w, hash(u.id + Date.now())).map((x) => x[0]).slice(0, 6), C = shuffle(W.flatMap((w, i) => [[i, 0, w], [i, 1, w]]), hash(u.id + "m" + Date.now())).map((x) => x[0]); let a = null, left = W.length, tries = 0; busy = 0;
      S.innerHTML = `<div class="kd-m">${C.map((c, k) => `<button type="button" class="kd-c dn" data-k="${k}" aria-label="?">?</button>`).join("")}</div>`;
      const face = (k, up) => { const b = S.querySelector(`[data-k="${k}"]`), [, t, w] = C[k]; b.classList.toggle("dn", !up); b.innerHTML = up ? (t ? `<b class="de" lang="de" dir="ltr">${esc(w[0])}</b>` : pic(w)) : "?"; b.setAttribute("aria-label", up ? w[0] : "?"); return b; };
      S.onclick = (e) => { const b = e.target.closest("[data-k]"); if (!b || busy || !b.classList.contains("dn")) return; const k = +b.dataset.k; face(k, true); if (C[k][1]) say(C[k][2][0]); if (a == null) { a = k; return; } tries++;
        if (C[a][0] === C[k][0]) { [a, k].forEach((x) => S.querySelector(`[data-k="${x}"]`).classList.add("hit")); if (!C[k][1]) say(C[k][2][0]); a = null; if (!--left) setSc(u, "memory", Math.max(60, 100 - Math.max(0, tries - 10) * 5)); }
        else { busy = 1; const x = a; a = null; setTimeout(() => { busy = 0; if (S.isConnected) { face(x, false); face(k, false); } }, 1000); } };
    },
    build(u, S) {
      let i = 0, ok = 0, miss = false;
      const draw = () => { const [de] = u.s[i], T = de.split(" "); miss = false; S.innerHTML = `<div class="kd-bar"><i style="width:${(i / u.s.length) * 100}%"></i></div><p style="font-size:20px"><button type="button" class="btn navy sm" id="kdP">🔊 ${L.hear}</button> ${esc(mean(u.s[i]))}</p><div class="kd-slot" id="kdS"></div><div class="kd-pool" id="kdQ">${shuffle(T, hash(de + i)).map(([w]) => `<button type="button" class="kd-w" lang="de">${esc(w)}</button>`).join("")}</div>`;
        S.querySelector("#kdP").onclick = () => say(de, 0.8); if (lang === "de") say(de); };
      S.onclick = (e) => { const b = e.target.closest(".kd-w"); if (!b || busy) return; const slot = S.querySelector("#kdS"), pool = S.querySelector("#kdQ"), de = u.s[i][0]; (b.parentElement === slot ? pool : slot).append(b); if (pool.children.length) return;
        if ([...slot.children].map((x) => x.textContent).join(" ") === de) { if (!miss) ok++; busy = 1; say(de); msg(`<span class="ok">${L.good}</span>`); setTimeout(() => { busy = 0; if (!S.isConnected) return; if (++i < u.s.length) draw(); else { S.innerHTML = `<div class="card">${u.s.map((s) => `<p class="de" lang="de" dir="ltr" style="font-size:19px;margin:6px 0">✓ ${esc(s[0])}</p>`).join("")}</div>`; setSc(u, "build", (ok / u.s.length) * 100); } }, 1300); }
        else { miss = true; msg(L.again); say(de, 0.8); setTimeout(() => { if (slot.isConnected) pool.append(...slot.children); }, 900); } };
      busy = 0; draw();
    },
    spell(u, S) {
      const W = shuffle(u.w, hash(u.id + "sp")).map((x) => x[0]).slice(0, 6), norm = (t) => t.toLowerCase().replace(/[!?.…]/g, "").replace(/ae/g, "ä").replace(/oe/g, "ö").replace(/ue/g, "ü").replace(/ss/g, "ß").replace(/\s+/g, " ").trim(); let i = 0, ok = 0, miss = 0;
      const draw = () => { const w = W[i]; miss = 0; S.innerHTML = `<div class="kd-bar"><i style="width:${(i / W.length) * 100}%"></i></div><form class="card" style="text-align:center">${pic(w)}<p>${esc(wm(w))}</p><button type="button" class="btn soft sm" id="kdP">🔊 ${L.hear}</button><p><input class="f ltr" id="kdI" lang="de" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${L.st.spell}" style="max-width:320px;font-size:20px;text-align:center"></p><button class="btn gold">${L.check}</button></form>`;
        S.querySelector("#kdP").onclick = () => say(w[0], 0.8); const I = S.querySelector("#kdI"); if (matchMedia("(hover:hover)").matches) I.focus();
        S.querySelector("form").onsubmit = (e) => { e.preventDefault(); if (busy) return; const hit = norm(I.value) === norm(w[0]); if (!hit && !I.value.trim()) return; if (!hit && ++miss < 2) { msg(L.again); say(w[0], 0.7); return; }
          if (hit && !miss) ok++; busy = 1; say(w[0]); msg(hit ? `<span class="ok">${L.good}</span>` : `<span class="de" lang="de" dir="ltr">${esc(w[0])}</span>`); setTimeout(() => { busy = 0; if (!S.isConnected) return; if (++i < W.length) draw(); else { S.innerHTML = `<div class="card" style="text-align:center"><h3>${ok} / ${W.length} ✍️</h3></div>`; setSc(u, "spell", Math.max(30, (ok / W.length) * 100)); } }, 1300); }; };
      busy = 0; draw();
    },
    story(u, S) {
      const F = { A: "👧", B: "👦", C: "👩", D: "👨" }, g = u.g[lang] || u.g.en;
      S.innerHTML = `<p style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn gold" id="kdP">▶ ${L.play}</button><button type="button" class="btn soft" id="kdSl">🐢 ${L.slow}</button><button type="button" class="btn soft" id="kdX">⏹ ${L.stop}</button>${lang === "de" ? "" : `<button type="button" class="btn soft" id="kdT" aria-pressed="true">${L.tr}</button>`}</p>
        <div id="kdD">${u.d.map(([w, de, ar, en]) => `<div class="kd-l${w === "B" || w === "D" ? " r" : ""}"><span class="a" aria-hidden="true">${F[w]}</span><div class="b"><span class="de" lang="de">${esc(de)}</span>${lang === "de" ? "" : `<small lang="${lang}">${esc(lang === "ar" ? ar : en)}</small>`}</div></div>`).join("")}</div>
        <div class="card" style="background:#FFFBEA;border-color:#F2D98A"><b>💡 ${L.rule}</b><p style="margin:6px 0 0">${esc(g)}</p></div>`;
      const DL = [...S.querySelectorAll(".kd-l")], of = u.d.flatMap(([, de], i) => kit.split(de).map(() => i));
      const play = (r) => speak(u.d.map(([w, de]) => [w, de]), r, { onPart: (i) => { DL.forEach((d, k) => d.classList.toggle("on", k === of[i])); }, onEnd: () => { DL.forEach((d) => d.classList.remove("on")); if (S.isConnected) setSc(u, "story", 100); } });
      S.querySelector("#kdP").onclick = () => play(0.95); S.querySelector("#kdSl").onclick = () => play(0.75); S.querySelector("#kdX").onclick = () => { hush(); DL.forEach((d) => d.classList.remove("on")); };
      const t = S.querySelector("#kdT"); if (t) t.onclick = () => t.setAttribute("aria-pressed", String(!S.querySelector("#kdD").classList.toggle("kd-not")));
    },
    quiz(u, S) { S.innerHTML = quiz("kd-" + u.id, u.q.map((q) => ({ q: q[0], o: q.slice(1).map((o, k) => [o, k]).map(([o]) => o), a: 0 }))); wireQuiz("kd-" + u.id, (p) => setSc(u, "quiz", Math.max(1, p))); },
    speak(u, S) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition, got = {}; let rec = null;
      S.innerHTML = (SR ? "" : `<p class="card">${L.noSR}</p>`) + u.s.map((s, i) => `<div class="card" style="margin-bottom:10px"><p class="de" lang="de" dir="ltr" style="font-size:20px;margin:0 0 4px">${esc(s[0])}</p><p class="muted" style="margin:0 0 8px">${esc(mean(s))}</p><button type="button" class="btn soft sm" data-h="${i}">🔊 ${L.hear}</button> <button type="button" class="btn gold sm" data-m="${i}">${SR ? "🎤 " + L.st.speak : L.said}</button><p class="kd-msg" data-r="${i}" dir="ltr" lang="de"></p></div>`).join("");
      const mark = (i, p) => { got[i] = Math.max(got[i] || 0, p); if (Object.keys(got).length === u.s.length) setSc(u, "speak", Math.max(50, Object.values(got).reduce((a, b) => a + b, 0) / u.s.length)); };
      S.onclick = (e) => { const h = e.target.closest("[data-h]"), m = e.target.closest("[data-m]"); if (h) return say(u.s[h.dataset.h][0], 0.8); if (!m) return; const i = +m.dataset.m, R = S.querySelector(`[data-r="${i}"]`);
        if (!SR) { R.innerHTML = `<span class="ok">✓</span>`; return mark(i, 80); } hush(); if (rec) try { rec.abort(); } catch {}
        rec = new SR(); rec.lang = "de-DE"; rec.maxAlternatives = 3; R.textContent = L.wait;
        rec.onresult = (ev) => { const alts = [...ev.results[0]].map((a) => cmpWords(u.s[i][0], a.transcript, true)).sort((a, b) => b.p - a.p), r = alts[0]; R.innerHTML = `${r.html} ${r.p >= 60 ? "⭐" : ""}`; mark(i, Math.max(40, r.p)); };
        rec.onerror = () => { R.textContent = L.noSR; m.textContent = L.said; m.onclick = (x) => { x.stopPropagation(); R.innerHTML = `<span class="ok">✓</span>`; mark(i, 80); }; }; rec.onend = () => { if (R.textContent === L.wait) R.textContent = L.again; }; try { rec.start(); } catch {} };
    },
    mission(u, S) { S.innerHTML = `<div class="card" style="text-align:center"><p style="font-size:56px;margin:0">🏠</p><p style="font-size:20px">${esc(u.m[lang] || u.m.en)}</p><button type="button" class="btn gold" id="kdOk">${L.did}</button></div>`; S.querySelector("#kdOk").onclick = () => setSc(u, "mission", 100); },
  };
  const unit = async (id, step) => {
    const d = await load(); await ready; const u = d.units.find((x) => x.id === id); if (!u) return home();
    if (!u.w) { V.innerHTML = top(`${esc(u.e)} <span class="de" dir="ltr">${esc(u.t.de)}</span>`, `<button type="button" class="btn soft sm" ${lgo()}>${L.map}</button>`) + `<div class="card" style="border:2px solid var(--gold);background:#FFFBEA"><h3 class="mt0">🔒 ${L.lock}</h3><p>${L.lockX}</p><button type="button" class="btn gold" data-go="shop">${L.see}</button></div>`; return; }
    const S = steps(), st = seen(u.id); if (!S.includes(step)) step = S.find((k) => !(st[k] > 0)) || S[0]; const nx = S[S.indexOf(step) + 1], nu = d.units[u.n];
    hush(); V.innerHTML = top(`${esc(u.e)} <span class="de" lang="de" dir="ltr">${esc(u.t.de)}</span>`, `<button type="button" class="btn soft sm" ${lgo()}>${L.map}</button>`) + `<nav class="kd-steps" aria-label="${L.unit} ${u.n}">${S.map((k) => `<button type="button" data-kst="${k}" class="${k === step ? "on" : ""}${st[k] > 0 ? " ok" : ""}"${k === step ? ' aria-current="step"' : ""} ${lgo(u.id, k)}>${IC[k]} ${L.st[k]}</button>`).join("")}</nav>
      ${L[step + "X"] || L[{ memory: "memX" }[step]] ? `<p class="muted">${L[step + "X"] || L[{ memory: "memX" }[step]]}</p>` : ""}<div id="kdBody"></div><div class="kd-msg" id="kdMsg" role="status"></div><div class="kd-foot"><button type="button" class="btn soft" ${lgo()}>${L.map}</button>${nx ? `<button type="button" class="btn ${st[step] > 0 ? "gold" : "soft"}" id="kdNext" ${lgo(u.id, nx)}>${L.next}: ${L.st[nx]} ${lang === "ar" ? "←" : "→"}</button>` : nu ? `<button type="button" class="btn ${st[step] > 0 ? "gold" : "soft"}" id="kdNext" ${lgo(nu.id)}>${L.nextU} ${lang === "ar" ? "←" : "→"}</button>` : ""}</div>`;
    V.querySelector(".kd-steps .on")?.scrollIntoView({ inline: "center", block: "nearest" }); STEP[step](u, V.querySelector("#kdBody"));
  };
  // the parents' report link (server: /api/me/parent); also used on the account page of every student
  const parentCard = () => `<div class="card" data-parent style="margin-top:14px"><h3 class="mt0">👪 ${L.par}</h3><p class="muted">${L.parX}</p><p data-pout style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><button type="button" class="btn navy" data-pmake>${L.parB}</button></p></div>`;
  document.addEventListener("click", async (e) => { const c = e.target.closest && e.target.closest("[data-parent]"); if (!c) return; const o = c.querySelector("[data-pout]");
    if (e.target.closest("[data-pmake]")) { const r = await post("/api/me/parent", {}); if (!r.ok) { o.textContent = r.error || "✗"; return; } const u = location.origin + "/parent/#" + r.token;
      o.innerHTML = `<input class="f ltr" readonly value="${esc(u)}" aria-label="${L.par}" style="flex:1 1 100%"><button type="button" class="btn navy sm" data-pcopy>${L.parC}</button><a class="btn soft sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(L.par + ": " + u)}">${L.parW}</a><button type="button" class="btn soft sm" data-poff>${L.parOff}</button>`; }
    else if (e.target.closest("[data-pcopy]")) { const i = o.querySelector("input"); i.select(); try { await navigator.clipboard.writeText(i.value); } catch { document.execCommand("copy"); } e.target.closest("[data-pcopy]").textContent = L.parOk; }
    else if (e.target.closest("[data-poff]")) { const r = await post("/api/me/parent", { off: 1 }); if (r.ok) o.textContent = L.parDel; } });
  ctx.parentCard = parentCard;
  return { label: L.name, labelX: L.x, parentCard, view: async (id, step) => { style(); return id ? unit(id, step) : home(); } };
};
