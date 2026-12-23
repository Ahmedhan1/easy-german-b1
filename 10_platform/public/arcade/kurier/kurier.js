/* KIEZ-KURIER – an arcade game of der / die / das (open to every account with the arcade).
   You ride a cargo bike through six districts. Every parcel carries a noun; three doors come up the street, a blue one
   for «der», a red one for «die», a green one for «das»: ride to the right door before you reach them. Deposit bottles
   on the road are coins, traffic cones cost a heart. Twelve words per district, stars for clean deliveries, the next
   district opens when this one is delivered. Bottles buy colours for the bike in the garage.
   Everything is drawn here (canvas) and every sound is made here (Web Audio): no picture or sound files, no service.
   Progress is kept on this device (localStorage). The words are general A1 vocabulary (words.json), the voice of each
   word is recorded in speech/ (tools/arcade_voices.py). */
(() => {
  const lang = (window.I18N && I18N.lang) || "ar";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const T = {
    ar: { title: "كيتس كورير", sub: "أوصل الطرد إلى الباب الصحيح: der أزرق، die أحمر، das أخضر.", back: "الألعاب", play: "العب", locked: "مغلق: أنهِ الحي السابق أولًا", learn: "كلمات الحي", listen: "اسمع", start: "لنبدأ", how: "كيف تلعب؟", howX: ["اسحب أو اضغط يمينًا ويسارًا، أو اضغط der / die / das في الأسفل.", "اختر المسار ذا اللون الصحيح قبل أن تصل إلى الباب.", "اجمع زجاجات الاسترجاع (Pfand) وابتعد عن الأقماع."], score: "النقط", hearts: "القلوب", combo: "كومبو", pause: "إيقاف", resume: "أكمل", quit: "خروج للخريطة", sound: "الصوت", music: "الموسيقى", trans: "الترجمة", right: "صحيح!", wrong: "الصح:", done: "الحي اتوصّل!", fail: "تلفت الطرود", failX: "انتهت القلوب. حاول مرة أخرى، والكلمات تبقى معك.", retry: "حاول مرة أخرى", map: "الخريطة", next: "الحي التالي", acc: "الدقة", best: "أحسن كومبو", bottles: "زجاجات", review: "راجع هذه الكلمات", allOk: "بلا أي خطأ! أحسنت.", garage: "الجراج", garageX: "اشتري لون جديد للعجلة بالإزايز.", buy: "اشتري", use: "استخدم", inUse: "مستخدمة", total: "إزايزك", staffOnly: "الألعاب متاحة للمشتركين.", staffOnlyX: "اشترك في باقة فيها الألعاب وابدأ اللعب فورًا.", newBest: "رقم قياسي جديد!", left: "باقي", words: "كلمة", stars: "نجوم", ready: "استعد…" },
    en: { title: "Kiez Courier", sub: "Deliver each parcel to the right door: der blue, die red, das green.", back: "Games", play: "Play", locked: "Locked: deliver the district before", learn: "Words of the district", listen: "Listen", start: "Let's go", how: "How to play", howX: ["Swipe or tap left and right, or tap der / die / das below.", "Ride to the door with the right colour before you reach it.", "Collect deposit bottles (Pfand) and avoid the cones."], score: "Score", hearts: "Hearts", combo: "Combo", pause: "Pause", resume: "Resume", quit: "Back to the map", sound: "Sound", music: "Music", trans: "Translation", right: "Right!", wrong: "Correct:", done: "District delivered!", fail: "Parcels damaged", failX: "No hearts left. Try again – the words stay with you.", retry: "Try again", map: "Map", next: "Next district", acc: "Accuracy", best: "Best combo", bottles: "Bottles", review: "Review these words", allOk: "Not a single mistake. Well done!", garage: "Garage", garageX: "Buy a new colour for your bike with bottles.", buy: "Buy", use: "Use", inUse: "In use", total: "Your bottles", staffOnly: "The games are for subscribers.", staffOnlyX: "Choose a package with games and start playing at once.", newBest: "New best score!", left: "left", words: "words", stars: "stars", ready: "Get ready…" },
    de: { title: "Kiez-Kurier", sub: "Bring jedes Paket zur richtigen Tür: der blau, die rot, das grün.", back: "Spiele", play: "Spielen", locked: "Gesperrt: liefere erst den Kiez davor", learn: "Wörter im Kiez", listen: "Anhören", start: "Los geht's", how: "So geht's", howX: ["Wische oder tippe links und rechts, oder tippe unten auf der / die / das.", "Fahr zur Tür mit der richtigen Farbe, bevor du sie erreichst.", "Sammle Pfandflaschen und weiche den Hütchen aus."], score: "Punkte", hearts: "Herzen", combo: "Combo", pause: "Pause", resume: "Weiter", quit: "Zur Karte", sound: "Ton", music: "Musik", trans: "Übersetzung", right: "Richtig!", wrong: "Richtig wäre:", done: "Kiez beliefert!", fail: "Pakete kaputt", failX: "Keine Herzen mehr. Nochmal – die Wörter bleiben dir.", retry: "Nochmal", map: "Karte", next: "Nächster Kiez", acc: "Treffer", best: "Beste Combo", bottles: "Flaschen", review: "Diese Wörter wiederholen", allOk: "Kein einziger Fehler. Super!", garage: "Garage", garageX: "Kauf eine neue Farbe für dein Rad – mit Pfandflaschen.", buy: "Kaufen", use: "Nehmen", inUse: "Aktiv", total: "Deine Flaschen", staffOnly: "Die Spiele sind für alle mit Abo.", staffOnlyX: "Wähl ein Paket mit Spielen und spiel sofort los.", newBest: "Neuer Rekord!", left: "übrig", words: "Wörter", stars: "Sterne", ready: "Achtung…" },
  }[lang] || {};
  const tr = (d) => (lang === "ar" ? d[2] : d[3]);   // meaning of a word row [art, noun, ar, en]
  const L3 = (o) => (o && (o[lang] || o.en)) || "";
  const ART = ["der", "die", "das"], COL = { der: "#1D4ED8", die: "#C62828", das: "#15803D" }, COLD = { der: "#1E3A8A", die: "#7F1D1D", das: "#14532D" };   // white text on them ≥ 4.5:1 (WCAG AA)
  const BIKES = [{ id: "gelb", c: "#F5B700", p: 0 }, { id: "mint", c: "#34D399", p: 15 }, { id: "lila", c: "#A78BFA", p: 30 }, { id: "koralle", c: "#FB7185", p: 45 }, { id: "nacht", c: "#1E293B", p: 70 }];

  // ---------------------------------------------------------------- saved progress (this device)
  const SK = "dd_kurier_v1";
  const load = () => { try { return { stars: {}, best: {}, bottles: 0, bikes: ["gelb"], bike: "gelb", sound: true, music: true, trans: true, ...JSON.parse(localStorage.getItem(SK) || "{}") }; } catch { return { stars: {}, best: {}, bottles: 0, bikes: ["gelb"], bike: "gelb", sound: true, music: true, trans: true }; } };
  let P = load(); const save = () => { try { localStorage.setItem(SK, JSON.stringify(P)); } catch {} };

  // A separate practice queue cannot unlock a district or change the leaderboards.
  const practice = {
    ar: ["ورشة التصليح", "اختر أداة التعريف. تخرج الكلمة من المراجعة بعد إجابتين صحيحتين.", "أحسنت! انتهت المراجعة.", "التالي", "راجع الكلمات"],
    de: ["Werkstatt", "Wähle den Artikel. Zwei richtige Antworten pro Wort schließen die Wiederholung ab.", "Alle Wörter geschafft!", "Weiter", "Wörter üben"],
    en: ["Repair shop", "Pick the article. Get a word right twice to remove it from review.", "All words repaired!", "Next", "Review words"]
  }[lang];
  const cardKey = w => w[0] + " " + w[1];
  P.repair = P.repair || {};
  const pending = () => D.d.flatMap(d => d.w).filter(w => P.repair[cardKey(w)]);
  function workshop() {
    const queue = pending();
    const draw = () => {
      const w = queue.shift();
      if (!w) {
        show(`<section class="kcard"><h1>${practice[2]}</h1><button type="button" class="kbtn" id="leaveShop">${T.back}</button></section>`);
        M.onclick = e => { if (e.target.closest("#leaveShop")) map(); };
        return;
      }
      show(`<section class="kcard workshop"><h1>${practice[0]}</h1><p>${practice[1]}</p>
        <p class="kmut" dir="ltr">${2-P.repair[cardKey(w)]} / 2</p>
        <h2 lang="de" dir="ltr">___ ${esc(w[1])}</h2><p>${esc(tr(w))}</p>
        <div class="kact" dir="ltr">${ART.map(a=>`<button class="kbtn" data-article="${a}" style="background:${COLD[a]};color:white">${a}</button>`).join("")}</div>
        <p id="repairHint" role="status"></p>
        <div class="kact"><button class="kbtn ghost" id="leaveShop">${T.back}</button><button class="kbtn" id="repairNext" hidden>${practice[3]} →</button></div></section>`);
      let answered = false;
      M.onclick = e => {
        if (e.target.closest("#leaveShop")) return map();
        if (e.target.closest("#repairNext")) return draw();
        const b = e.target.closest("[data-article]");
        if (!b || answered) return;
        answered = true;
        const key = cardKey(w), good = b.dataset.article === w[0];
        if (good && --P.repair[key] === 0) delete P.repair[key];
        else { if (!good) P.repair[key] = 2; queue.push(w); }
        save();
        M.querySelectorAll("[data-article]").forEach(el => el.disabled = true);
        $("#repairHint").textContent = (good ? "✓ " : "✗ ") + key;
        AU.sfx(good ? "ok" : "bad"); say(w[0], w[1]);
        $("#repairNext").hidden = false; $("#repairNext").focus();
      };
    };
    draw();
  }

  // ---------------------------------------------------------------- sound: everything synthesised
  const AU = (() => {
    let ac = null, master = null, mus = null, seq = null, step = 0, tempo = 112;
    const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination); mus = ac.createGain(); mus.gain.value = 0.22; mus.connect(master); } if (ac.state === "suspended") ac.resume().catch(() => {}); return ac; };
    const tone = (f, t0, d, type = "sine", v = 0.3, dest, glide) => { const a = ctx(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0); if (glide) o.frequency.exponentialRampToValueAtTime(glide, t0 + d);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g); g.connect(dest || master); o.start(t0); o.stop(t0 + d + 0.02); };
    const noise = (t0, d, v = 0.2, hp = 6000, dest) => { const a = ctx(); if (!a) return; const b = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
      const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); f.type = "highpass"; f.frequency.value = hp; s.buffer = b; g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); s.connect(f); f.connect(g); g.connect(dest || master); s.start(t0); };
    const on = () => P.sound, now = () => (ctx() ? ac.currentTime : 0);
    // a short original loop: bass on the beat, a chord stab off the beat, hi-hats; brighter when the combo is high
    const BASS = [45, 45, 52, 45, 48, 48, 43, 47], CH = [[57, 60, 64], [57, 60, 64], [52, 55, 59], [55, 59, 62]];
    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
    let heat = 0;
    const tick = () => { if (!ac || !P.music || !P.sound) return; const t = ac.currentTime + 0.05, beat = 60 / tempo / 2, bar = Math.floor(step / 8) % 4;
      if (step % 2 === 0) tone(mtof(BASS[(step / 2) % 8] - 12), t, beat * 1.6, "triangle", 0.5, mus);
      if (step % 4 === 2) CH[bar].forEach((m) => tone(mtof(m), t, beat * 0.9, "square", 0.06, mus));
      noise(t, 0.04, step % 2 ? 0.05 : 0.09, 7000, mus); if (step % 8 === 4) noise(t, 0.12, 0.18, 1500, mus);
      if (heat > 2 && step % 2 === 1) tone(mtof(CH[bar][step % 3] + 12), t, beat * 0.5, "sawtooth", 0.035, mus);
      step++; };
    return {
      unlock: () => ctx(),
      music(play) { if (seq) { clearInterval(seq); seq = null; } if (play && P.music && P.sound && ctx()) { step = 0; seq = setInterval(tick, (60 / tempo / 2) * 1000); } },
      heat(h) { heat = h; },
      sfx(k) { if (!on() || !ctx()) return; const t = now();
        if (k === "move") noise(t, 0.07, 0.12, 2500);
        if (k === "ok") { tone(784, t, 0.12, "triangle", 0.3); tone(1175, t + 0.07, 0.22, "triangle", 0.3); }
        if (k === "combo") [880, 1109, 1319].forEach((f, i) => tone(f, t + i * 0.05, 0.18, "square", 0.08));
        if (k === "bad") { tone(150, t, 0.35, "sawtooth", 0.25, null, 60); noise(t, 0.25, 0.25, 300); }
        if (k === "cone") { noise(t, 0.18, 0.3, 800); tone(220, t, 0.2, "square", 0.12, null, 110); }
        if (k === "bottle") { tone(1568, t, 0.08, "sine", 0.2); tone(2093, t + 0.05, 0.12, "sine", 0.18); }
        if (k === "win") [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * 0.1, 0.35, "triangle", 0.25));
        if (k === "lose") [392, 330, 262, 196].forEach((f, i) => tone(f, t + i * 0.16, 0.3, "triangle", 0.22));
        if (k === "count") tone(660, t, 0.1, "square", 0.1);
        if (k === "go") tone(990, t, 0.25, "square", 0.12); },
    };
  })();
  // each word is recorded with its article (tools/arcade_voices.py)
  const vo = new Audio(), file = (s) => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9-]/g, "");
  const say = (art, noun) => { if (!P.sound) return; vo.src = `/arcade/kurier/speech/${file(art + "-" + noun)}.mp3`; vo.play().catch(() => {}); };

  // ---------------------------------------------------------------- screens
  const M = $("#kmain"); let D = null;   // words.json
  const show = (html) => { M.innerHTML = html; M.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "instant" }); };
  const starRow = (n, max = 3) => `<span class="kstars" aria-label="${n} / ${max} ${T.stars}">${[0, 1, 2].map((i) => `<i class="${i < n ? "on" : ""}">★</i>`).join("")}</span>`;
  const unlocked = (i) => i === 0 || (P.stars[D.d[i - 1].id] || 0) > 0;

  function map() {
    stop(); AU.music(false);
    const nodes = D.d.map((d, i) => { const open = unlocked(i), st = P.stars[d.id] || 0;
      return `<li class="knode${open ? "" : " lk"}${st ? " done" : ""}" style="--a:${d.sky[0]};--b:${d.sky[1]}"><span class="kn">${i + 1}</span><div class="kt"><b dir="ltr">${esc(d.de)}</b><small>${esc(lang === "ar" ? d.ar : d.en)} · ${esc(L3(d.theme))}</small>${st ? starRow(st) : ""}${P.best[d.id] ? `<small dir="ltr">${T.score}: ${P.best[d.id]}</small>` : ""}</div>${open ? `<button type="button" class="kbtn" data-go="${i}">${T.play}</button>` : `<span class="klock" title="${esc(T.locked)}" aria-label="${esc(T.locked)}">🔒</span>`}</li>`; }).join("");
    show(`<section class="khero"><h1>${T.title}</h1><p>${T.sub}</p><div class="kleg" dir="ltr">${ART.map((a) => `<span style="background:${COL[a]}" dir="ltr">${a}</span>`).join("")}</div></section>
${pending().length ? `<section class="kcard"><h2>${practice[0]}</h2><button type="button" class="kbtn" id="repair">${practice[4]} · ${pending().length}</button></section>` : ""}
<ol class="kmap">${nodes}</ol>
<section class="kcard"><h2>🍾 ${T.garage}</h2><p class="kmut">${T.garageX} · ${T.total}: <b id="kbt">${P.bottles}</b></p><div class="kgar">${BIKES.map((b) => { const own = P.bikes.includes(b.id);
      return `<div class="kbike${P.bike === b.id ? " on" : ""}"><canvas width="120" height="80" data-bike="${b.c}" aria-hidden="true"></canvas>${own ? (P.bike === b.id ? `<span class="kmut">✓ ${T.inUse}</span>` : `<button type="button" class="kbtn sm ghost" data-use="${b.id}">${T.use}</button>`) : `<button type="button" class="kbtn sm" data-buy="${b.id}"${P.bottles < b.p ? " disabled" : ""}>${T.buy} · ${b.p} 🍾</button>`}</div>`; }).join("")}</div></section>
<section class="kcard"><h2>${T.how}</h2><ol>${T.howX.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></section>`);
    M.querySelectorAll("canvas[data-bike]").forEach((c) => { const x = c.getContext("2d"); x.scale(1, 1); drawBike(x, 60, 50, 0.9, c.dataset.bike, 0); });
    M.onclick = (e) => { if (e.target.closest("#repair")) return workshop(); const g = e.target.closest("[data-go]"); if (g) return intro(+g.dataset.go);
      const b = e.target.closest("[data-buy]"); if (b) { const k = BIKES.find((x) => x.id === b.dataset.buy); if (P.bottles >= k.p) { P.bottles -= k.p; P.bikes.push(k.id); P.bike = k.id; save(); AU.sfx("bottle"); map(); } return; }
      const u = e.target.closest("[data-use]"); if (u) { P.bike = u.dataset.use; save(); map(); } };
  }

  function intro(i) {
    const d = D.d[i]; AU.unlock();
    show(`<section class="kcard kintro" style="--a:${d.sky[0]};--b:${d.sky[1]}"><p class="kmut"><bdi dir="ltr">${i + 1} / ${D.d.length}</bdi> · ${esc(L3(d.theme))}</p><h1 dir="ltr">${esc(d.de)}</h1><h2>${T.learn} (${d.w.length})</h2>
<ul class="kwords">${d.w.map((w, k) => `<li><button type="button" class="kw" data-say="${k}" title="${esc(T.listen)}"><span class="ka" style="background:${COL[w[0]]}" dir="ltr">${w[0]}</span><b dir="ltr">${esc(w[1])}</b><small>${esc(tr(w))}</small><span aria-hidden="true">🔊</span></button></li>`).join("")}</ul>
<div class="kact"><button type="button" class="kbtn big" id="kstart">${T.start} →</button><button type="button" class="kbtn ghost" id="kmap">← ${T.map}</button></div></section>`);
    M.onclick = (e) => { const s = e.target.closest("[data-say]"); if (s) { const w = d.w[+s.dataset.say]; say(w[0], w[1]); return; } if (e.target.closest("#kstart")) return run(i); if (e.target.closest("#kmap")) return map(); };
  }

  // ---------------------------------------------------------------- the ride
  let G = null;
  const stop = () => { if (G) { G.alive = false; cancelAnimationFrame(G.raf); window.removeEventListener("keydown", G.key); window.removeEventListener("resize", G.fit); G = null; } };
  // leaving the tab or the app (a call, another app) pauses the ride and the music; the pause menu waits for the player
  document.addEventListener("visibilitychange", () => { if (document.hidden && G && G.alive && !G.over && !G.paused && G.pause) G.pause(true); });
  function run(i) {
    stop(); const d = D.d[i];
    show(`<div class="kgame" id="kg" style="--a:${d.sky[0]};--b:${d.sky[1]}">
<div class="khud"><button type="button" class="kib" id="kpause" aria-label="${T.pause}">❚❚</button><div class="kh" aria-label="${T.hearts}" id="khearts"></div><div class="kh"><small>${T.score}</small><b id="kscore" dir="ltr">0</b></div><div class="kh"><small>🍾</small><b id="kbot" dir="ltr">0</b></div><div class="kh"><small id="kleft"></small></div></div>
<div class="kparcel" aria-live="polite"><span class="kpw" dir="ltr" id="kword"></span><small id="ktr"></small></div>
<canvas id="kc" aria-label="${esc(T.title)}"></canvas>
<div class="kmsg" id="kmsg" aria-live="assertive"></div>
<div class="kpad" role="group">${ART.map((a, k) => `<button type="button" class="klane" data-lane="${k}" style="--c:${COL[a]}" dir="ltr">${a}</button>`).join("")}</div>
<div class="kover" id="kover" hidden></div></div>`);
    const cv = $("#kc"), x = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    const words = d.w.slice();
    for (let k = words.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [words[j], words[k]] = [words[k], words[j]];
    }
    G = { alive: true, i, d, words, k: 0, lane: 1, px: 1, score: 0, combo: 0, best: 0, hearts: 3, bottles: 0, ok: 0, bad: [], objs: [], t: 0, last: 0, speed: 0.27 + i * 0.025, shake: 0, flash: null, paused: false, wait: 0, gateOut: false, W: 0, H: 0, seed: 1, cones: i >= 2, ready: 2.4 };
    const fit = () => { const r = cv.getBoundingClientRect(); G.W = r.width; G.H = r.height; cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    G.fit = () => { fit(); if (G.paused) draw(); }; fit(); window.addEventListener("resize", G.fit);
    const hud = () => { $("#khearts").innerHTML = [0, 1, 2].map((h) => `<i class="${h < G.hearts ? "on" : ""}">♥</i>`).join(""); $("#kscore").textContent = G.score; $("#kbot").textContent = G.bottles; $("#kleft").textContent = `${Math.max(0, G.words.length - G.k)} ${T.left}`;
      const w = G.words[G.k]; $("#kword").textContent = w ? w[1] : ""; $("#ktr").textContent = w && P.trans ? tr(w) : ""; };
    const move = (to) => { if (G.paused || G.over) return; to = Math.max(0, Math.min(2, to)); if (to !== G.lane) { G.lane = to; AU.sfx("move"); } };
    G.key = (e) => { if (!G || G.over) return; const k = e.key; if (k === "ArrowLeft" || k === "a") move(G.lane - 1); else if (k === "ArrowRight" || k === "d") move(G.lane + 1); else if (k === "1" || k === "2" || k === "3") move(+k - 1); else if (k === "Escape" || k === "p") pause(true); else return; e.preventDefault(); };
    window.addEventListener("keydown", G.key);
    // the lanes run left to right on the screen (der, die, das) in every language
    let sx = null; cv.addEventListener("pointerdown", (e) => { sx = e.clientX; });
    cv.addEventListener("pointerup", (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 28) move(G.lane + (dx > 0 ? 1 : -1)); else { const r = cv.getBoundingClientRect(); move(G.lane + (e.clientX - r.left < r.width / 2 ? -1 : 1)); } });
    $("#kg").querySelector(".kpad").onclick = (e) => { const b = e.target.closest("[data-lane]"); if (b) move(+b.dataset.lane); };
    $("#kpause").onclick = () => pause(true);
    const pause = (on) => { if (!G || G.over) return; G.paused = on; const o = $("#kover"); o.hidden = !on; AU.music(!on);
      if (on) { o.innerHTML = `<div class="kbox"><h2>${T.pause}</h2><label><input type="checkbox" id="ksnd"${P.sound ? " checked" : ""}> ${T.sound}</label><label><input type="checkbox" id="kmus"${P.music ? " checked" : ""}> ${T.music}</label><label><input type="checkbox" id="ktrn"${P.trans ? " checked" : ""}> ${T.trans}</label><div class="kact"><button type="button" class="kbtn big" id="kres">${T.resume}</button><button type="button" class="kbtn ghost" id="kquit">${T.quit}</button></div></div>`;
        o.onchange = () => { P.sound = $("#ksnd").checked; P.music = $("#kmus").checked; P.trans = $("#ktrn").checked; save(); hud(); };
        $("#kres").onclick = () => { G.last = 0; pause(false); }; $("#kquit").onclick = map; $("#kres").focus(); } };
    G.pause = pause; G.move = move;
    // objects travel from the horizon (z 0) to the rider (z 0.86); a gate is a row of three doors
    const spawnGate = () => G.objs.push({ t: "gate", z: 0, w: G.words[G.k] });
    const spawnExtra = () => { const lane = Math.floor(Math.random() * 3); if (G.cones && Math.random() < 0.55) G.objs.push({ t: "cone", z: 0, lane }); else G.objs.push({ t: "bottle", z: 0, lane }); };
    const msg = (h, cls) => { const m = $("#kmsg"); m.className = "kmsg show " + (cls || ""); m.innerHTML = h; clearTimeout(G.mt); G.mt = setTimeout(() => (m.className = "kmsg"), 1300); };
    const RZ = 0.86;
    const judge = (o) => { const w = o.w, good = ART.indexOf(w[0]) === G.lane;
      if (good) { G.ok++; G.combo++; G.best = Math.max(G.best, G.combo); const mult = Math.min(4, 1 + Math.floor(G.combo / 3)); G.score += 100 * mult; AU.sfx(G.combo % 3 === 0 ? "combo" : "ok"); AU.heat(mult);
        msg(`<b>${T.right}</b> <span dir="ltr"><span style="color:${COL[w[0]]}">${w[0]}</span> ${esc(w[1])}</span>${mult > 1 ? ` <em dir="ltr">×${mult}</em>` : ""}`, "ok"); G.flash = { c: COL[w[0]], a: 0.35 }; burst(ART.indexOf(w[0]), COL[w[0]]); }
      else { G.combo = 0; AU.heat(0); G.hearts--; G.bad.push(w); AU.sfx("bad"); G.shake = RM.matches ? 0 : 14; G.flash = { c: "#000", a: 0.35 };
        msg(`${T.wrong} <span dir="ltr"><b style="color:${COL[w[0]]}">${w[0]}</b> ${esc(w[1])}</span>`, "bad"); }
      say(w[0], w[1]); G.k++; G.wait = good ? 0.55 : 1.4; hud();
      if (G.hearts <= 0) return end(false); if (G.k >= G.words.length) return end(true); };
    const parts = []; const burst = (lane, c) => { if (RM.matches) return; const p = lanePos(lane, RZ); for (let n = 0; n < 18; n++) parts.push({ x: p.x, y: p.y - 30, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 260 - 60, l: 0.8, c }); };
    // perspective: the road narrows toward the horizon
    const HZ = () => G.H * 0.31, lanePos = (lane, z) => { const e = Math.pow(z, 1.7), y = HZ() + (G.H - HZ()) * (0.04 + e * 0.96), half = (G.W * 0.08) + (G.W * 0.46) * e; return { x: G.W / 2 + (lane - 1) * half * 0.66, y, s: 0.18 + 0.82 * e, half }; };
    const end = (won) => { if (G.over) return; G.over = true; AU.music(false); setTimeout(() => results(won), won ? 900 : 1200); AU.sfx(won ? "win" : "lose"); };
    hud(); AU.music(true);
    const frame = (ts) => { if (!G || !G.alive) return; G.raf = requestAnimationFrame(frame); const dt = G.last ? Math.min(0.05, (ts - G.last) / 1000) : 0; G.last = ts; if (G.paused) return;
      G.t += dt; G.px += (G.lane - G.px) * Math.min(1, dt * 14);
      if (G.ready > 0) { const b = Math.ceil(G.ready); G.ready -= dt; if (Math.ceil(G.ready) !== b && G.ready > 0) AU.sfx("count"); if (G.ready <= 0) { AU.sfx("go"); spawnGate(); } }
      else if (!G.over) {
        const v = G.speed * (1 + G.k * 0.035);
        G.objs.forEach((o) => (o.z += v * dt));
        if (G.wait > 0) { G.wait -= dt; if (G.wait <= 0 && G.k < G.words.length) { spawnGate(); G.extra = 0; } }
        const gate = G.objs.find((o) => o.t === "gate" && !o.done); if (gate && G.extra === 0 && gate.z > 0.42) { G.extra = 1; if (G.k > 0 || G.i > 0) spawnExtra(); }
        for (const o of G.objs) if (!G.over && !o.done && o.z >= RZ) { o.done = true;
          if (o.t === "gate") judge(o);
          else if (o.lane === G.lane) { if (o.t === "bottle") { G.bottles++; G.score += 25; AU.sfx("bottle"); burst(o.lane, "#A7F3D0"); } else { G.hearts--; G.combo = 0; AU.sfx("cone"); G.shake = RM.matches ? 0 : 10; G.flash = { c: "#F97316", a: 0.3 }; msg("⚠️", "bad"); if (G.hearts <= 0) end(false); } hud(); } }
        G.objs = G.objs.filter((o) => o.z < 1.15);
      }
      for (const p of parts) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; } for (let n = parts.length - 1; n >= 0; n--) if (parts[n].l <= 0) parts.splice(n, 1);
      if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 40); if (G.flash) { G.flash.a -= dt * 0.9; if (G.flash.a <= 0) G.flash = null; }
      draw(dt); };
    // Bake each layer once per viewport. Only two blits per layer on later frames.
    let backdrop;
    const draw = () => { const W = G.W, H = G.H, h0 = HZ(); x.save(); x.clearRect(0, 0, W, H); if (G.shake) x.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
      // sky, sun, skyline (two layers of Altbau facades with lit windows), road with lane lines moving toward the rider
      const sky = x.createLinearGradient(0, 0, 0, h0); sky.addColorStop(0, d.sky[1]); sky.addColorStop(1, d.sky[0]); x.fillStyle = sky; x.fillRect(0, 0, W, h0 + 2);
      x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.arc(W * 0.78, h0 * 0.42, h0 * 0.18, 0, 7); x.fill();
      const glow = x.createRadialGradient(W*.78,h0*.42,1,W*.78,h0*.42,h0*.45);
      glow.addColorStop(0,"#fff6b9d9"); glow.addColorStop(1,"#fff4be00");
      x.fillStyle = glow; x.fillRect(0,0,W,h0);
      if (!backdrop || backdrop.width !== W || backdrop.height !== h0) {
        backdrop = { width: W, height: h0, far: skyline(W,h0,dpr,i,false), near: skyline(W,h0,dpr,i,true) };
      }
      const layer = (img, speed) => {
        const offset = RM.matches ? 0 : (G.t * speed) % W;
        x.drawImage(img,-offset,0,W,h0);
        if (offset) x.drawImage(img,W-offset,0,W,h0);
      };
      layer(backdrop.far,4);
      // Fernsehturm, behind the roofs, at a different point on each route.
      x.save(); x.translate(W * (.24 + .085 * i), h0); x.scale(h0/200,h0/200);
      x.fillStyle = "#353153"; x.beginPath(); x.moveTo(-6,0); x.lineTo(0,-180); x.lineTo(6,0); x.fill();
      x.fillRect(-1,-188,2,44); x.beginPath(); x.arc(0,-148,13,0,7); x.fill();
      x.fillStyle = "#ffdb91"; x.fillRect(-13,-149,26,2); x.fillRect(-1,-188,2,3); x.restore();
      layer(backdrop.near,9);
      const g = x.createLinearGradient(0, h0, 0, H); g.addColorStop(0, "#3B3F58"); g.addColorStop(1, "#23263A"); x.fillStyle = g; x.fillRect(0, h0, W, H - h0);
      const L0 = lanePos(-0.5, 0), R0 = lanePos(2.5, 0), L1 = lanePos(-0.5, 1.12), R1 = lanePos(2.5, 1.12);
      const asphalt = x.createLinearGradient(0,h0,0,H);
      asphalt.addColorStop(0,"#9e7b88"); asphalt.addColorStop(.24,"#55526e"); asphalt.addColorStop(1,"#262d43");
      x.fillStyle = asphalt; x.beginPath(); x.moveTo(L0.x, L0.y); x.lineTo(R0.x, R0.y); x.lineTo(R1.x, R1.y); x.lineTo(L1.x, L1.y); x.fill();
      // Coloured edge marks show which article the bicycle will select.
      for (const edge of [G.px-.44, G.px+.44]) {
        const a=lanePos(edge,.12), b=lanePos(edge,1.1);
        x.strokeStyle="#ffe19d82"; x.lineWidth=3;
        x.beginPath(); x.moveTo(a.x,a.y); x.lineTo(b.x,b.y); x.stroke();
      }
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 2; for (const ln of [0.5, 1.5]) for (let s = 0; s < 14; s++) { const z0 = ((s / 14) + (G.t * G.speed * 0.9)) % 1, z1 = z0 + 0.03; const a = lanePos(ln, z0), b = lanePos(ln, Math.min(1.1, z1)); x.lineWidth = 1 + a.s * 4; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
      // Perspective kerbs and lampposts move at the road speed, behind the playable lanes.
      for (const side of [-.5, 2.5]) {
        for (let j=0; j<16; j++) {
          const z = (j/16 + G.t*G.speed*.9)%1, p = lanePos(side,z), b = lanePos(side,z+.0625);
          x.strokeStyle = j%2 ? "#d7cbbb" : "#303349";
          x.lineWidth = 9*p.s;
          x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(b.x,b.y); x.stroke();
          if (j%4 || z<.12) continue;
          x.save(); x.translate(p.x,p.y); x.scale((side<0 ? 1 : -1)*p.s,p.s);
          x.fillStyle="#24263f"; x.fillRect(-12,-125,5,125); x.fillRect(-12,-128,27,5);
          x.fillStyle="#ffe6a5"; x.fillRect(5,-123,14,5);
          x.fillStyle="#ffdc8420"; x.beginPath(); x.moveTo(5,-118); x.lineTo(-4,-4); x.lineTo(46,-4); x.lineTo(19,-118); x.fill(); x.restore();
        }
      }
      // objects, far first
      [...G.objs].sort((a, b) => a.z - b.z).forEach((o) => { if (o.done && o.t === "gate") return;
        if (o.t === "gate") for (let l = 0; l < 3; l++) door(x, lanePos(l, o.z), ART[l]);
        else if (o.t === "cone") cone(x, lanePos(o.lane, o.z)); else bottle(x, lanePos(o.lane, o.z), G.t); });
      const rp = lanePos(G.px, RZ); drawBack(x, rp.x, rp.y, Math.max(0.62, Math.min(1.05, G.W / 520)) * 1.15, (BIKES.find((b) => b.id === P.bike) || BIKES[0]).c, G.t, G.lane - G.px);
      for (const p of parts) { x.globalAlpha = Math.max(0, p.l); x.fillStyle = p.c; x.fillRect(p.x, p.y, 5, 5); } x.globalAlpha = 1;
      if (G.flash) { x.fillStyle = G.flash.c; x.globalAlpha = Math.max(0, G.flash.a) * 0.5; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
      if (G.ready > 0) { x.fillStyle = "rgba(11,18,34,.45)"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; x.font = `800 ${Math.round(Math.min(W, H) * 0.22)}px Inter,system-ui`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(Math.ceil(G.ready - 0.4) || "Los!"), W / 2, H * 0.45); x.font = `600 18px Inter,system-ui`; x.fillText(T.ready, W / 2, H * 0.45 + Math.min(W, H) * 0.16); }
      x.restore(); };
    requestAnimationFrame(frame);
    window.__kurier = { state: () => G && { screen: G.over ? "end" : G.paused ? "pause" : G.ready > 0 ? "ready" : "ride", k: G.k, n: G.words.length, word: G.words[G.k] && G.words[G.k].slice(0, 2), lane: G.lane, gate: (G.objs.find((o) => o.t === "gate" && !o.done) || {}).z ?? null, hearts: G.hearts, score: G.score, combo: G.combo, bottles: G.bottles, extras: G.objs.filter((o) => o.t !== "gate" && !o.done).map((o) => ({ t: o.t, lane: o.lane, z: o.z })) }, move: (l) => G && G.move(l) };
  }

  // ---------------------------------------------------------------- drawing (all original, vector, no files)
  function skyline(W,H,dpr,route,near) {
    const layer = document.createElement("canvas");
    layer.width = Math.max(1, Math.round(W*dpr)); layer.height = Math.max(1, Math.round(H*dpr));
    const x = layer.getContext("2d");
    x.scale(dpr,dpr);
    const n = Math.max(6,Math.round(W / Math.max(32,H*(near ? .51 : .29))));
    const w=W/n;
    const walls=["#364364","#464565","#544460","#35344f","#284360"];
    for (let k=0;k<n;k++) {
      const j=k+route*7, y=H*(near ? .52 : .34)+Math.sin(j*1.82)*H*.1;
      x.save(); x.translate(k*w,y);
      x.fillStyle=near ? walls[j%5] : "#a56279";
      x.fillRect(0,0,w+1,H-y+2);
      x.fillRect(w*.65,-w*.17,w*.09,w*.2);
      x.fillStyle=near ? "#292944" : "#925c74";
      x.beginPath(); x.moveTo(0,0); x.lineTo(w*.14,-w*.11); x.lineTo(w*.86,-w*.11); x.lineTo(w,0); x.fill();
      if (near) {
        x.fillStyle="#de9591"; x.fillRect(0,0,w,1.5);
        x.fillStyle="#100d2a52"; x.fillRect(0,1,w*.17,H-y);
        for (let r=0;r<3;r++) for(let c=0;c<4;c++) {
          const a=w*(.1+c*.22),b=5+(H-y)*(.235*r);
          x.fillStyle=(j+r*5+c*3)%7>2 ? ((j+c)%3 ? "#ffcf93" : "#ff9286") : "#252544";
          x.fillRect(a,b,w*.11,(H-y)*.13);
          x.fillStyle="#28254496"; x.fillRect(a+w*.05,b,1,(H-y)*.13);
        }
        x.fillStyle="#191f3b"; x.fillRect(0,(H-y)*.78,w,H-y);
        x.fillStyle=j%3 ? "#c78178" : "#78bcbb";
        x.fillRect(w*.14,(H-y)*.8,w*.72,3);
        x.fillStyle="#ffb779"; x.fillRect(w*.22,(H-y)*.88,w*.32,H-y);
      }
      x.restore();
    }
    return layer;
  }
  function door(x,p,art) {
    // Keep the three labels distinct in portrait and readable against the road.
    const w=Math.min(138*p.s, p.half*.54), h=w*1.28;
    x.save(); x.translate(p.x,p.y); x.scale(w/100,h/128);
    x.fillStyle="#18182e8c"; x.beginPath(); x.ellipse(0,1,60,9,0,0,7); x.fill();
    const path=(r)=>{ x.beginPath(); x.moveTo(-r,0); x.lineTo(-r,-73); x.arc(0,-73,r,Math.PI,0); x.lineTo(r,0); x.closePath(); };
    path(49); x.fillStyle="#fae0b6"; x.fill();
    path(43); x.fillStyle=COLD[art]; x.fill();
    path(36); x.fillStyle=COL[art]; x.fill();
    x.fillStyle="#ffffff32"; x.fillRect(-28,-51,56,41);
    x.fillStyle="#ffde8b"; x.beginPath(); x.arc(24,-35,4,0,7); x.fill();
    x.fillStyle=COLD[art]; x.fillRect(-48,-95,96,38);
    x.fillStyle="#fff"; x.font="800 30px Inter,system-ui";
    x.textAlign="center"; x.textBaseline="middle"; x.fillText(art,0,-76);
    x.restore();
  }
  function cone(x, p) { const s = 46 * p.s; x.fillStyle = "#F97316"; x.beginPath(); x.moveTo(p.x, p.y - s); x.lineTo(p.x + s * 0.36, p.y); x.lineTo(p.x - s * 0.36, p.y); x.fill(); x.fillStyle = "#fff"; x.fillRect(p.x - s * 0.2, p.y - s * 0.55, s * 0.4, s * 0.12); x.fillStyle = "#1F2937"; x.fillRect(p.x - s * 0.45, p.y - s * 0.06, s * 0.9, s * 0.1); }
  function bottle(x, p, t) { const s = 40 * p.s, b = Math.sin(t * 6) * 3 * p.s; x.save(); x.translate(p.x, p.y - s * 0.6 + b); x.fillStyle = "rgba(167,243,208,.9)"; x.fillRect(-s * 0.16, -s * 0.3, s * 0.32, s * 0.6); x.fillRect(-s * 0.07, -s * 0.5, s * 0.14, s * 0.22); x.fillStyle = "#065F46"; x.fillRect(-s * 0.08, -s * 0.56, s * 0.16, s * 0.07); x.fillStyle = "rgba(255,255,255,.7)"; x.fillRect(-s * 0.1, -s * 0.2, s * 0.05, s * 0.35); x.restore(); }
  // the ride: the courier from behind, riding away from the player into the street; leans into the curve when changing lanes
  function drawBack(x, cx, cy, sc, col, t, turn) {
    const a = t * 9, bob = Math.sin(a * 2) * 1.2, ln = Math.max(-1, Math.min(1, turn));
    const rr = (l, y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(l, y, w, h, r) : x.rect(l, y, w, h); };
    x.save(); x.translate(cx, cy); x.scale(sc, sc);
    x.fillStyle = "rgba(0,0,0,.3)"; x.beginPath(); x.ellipse(0, 2, 34, 7, 0, 0, 7); x.fill();
    x.rotate(ln * 0.22);
    // front wheel (further up the road), handlebar
    x.fillStyle = "#0B1020"; rr(-3 + ln * 7, -52, 6, 34, 3); x.fill();
    // back wheel: narrow from behind, the tread runs downward
    x.fillStyle = "#111827"; rr(-6, -46, 12, 47, 6); x.fill();
    x.strokeStyle = "#4B5563"; x.lineWidth = 1.6; for (let k = 0; k < 6; k++) { const y = -44 + ((k / 6 + t * 1.7) % 1) * 43; x.beginPath(); x.moveTo(-5, y - 2); x.lineTo(0, y + 1); x.lineTo(5, y - 2); x.stroke(); }
    x.fillStyle = col; rr(-8, -52, 16, 18, 6); x.fill();   // mudguard
    x.fillStyle = "#EF4444"; rr(-5, -42, 10, 6, 2); x.fill(); x.fillStyle = "rgba(239,68,68,.28)"; x.beginPath(); x.arc(0, -39, 11, 0, 7); x.fill();
    // legs: one foot up, the other down
    for (const s of [-1, 1]) { const f = -20 + Math.sin(a) * 9 * s, kx = s * 15, ky = -45 + Math.sin(a) * 5 * s;
      x.strokeStyle = "#1E3A8A"; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = 10; x.beginPath(); x.moveTo(s * 7, -62); x.lineTo(kx, ky); x.lineTo(s * 12, f); x.stroke();
      x.fillStyle = "#F9FAFB"; rr(s * 12 - 6, f - 1, 12, 7, 3); x.fill(); x.fillStyle = "#6B7280"; x.fillRect(s * 12 - 7, f + 6, 14, 3); }
    x.fillStyle = "#0F172A"; x.beginPath(); x.ellipse(0, -62, 13, 6, 0, 0, 7); x.fill();   // saddle
    x.translate(0, bob);
    // arms to the handlebar
    x.strokeStyle = "#1F2937"; x.lineWidth = 5; x.beginPath(); x.moveTo(-31, -80); x.lineTo(31, -80); x.stroke();
    x.strokeStyle = "#D97706"; x.lineWidth = 9; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 14, -104); x.lineTo(s * 26, -93); x.lineTo(s * 28, -82); x.stroke(); }
    x.fillStyle = "#F59E0B"; rr(-18, -112, 36, 52, 12); x.fill();   // jacket
    // head and helmet from behind
    x.fillStyle = "#E0AC7E"; x.fillRect(-5, -120, 10, 10); x.beginPath(); x.arc(0, -125, 11, 0, 7); x.fill();
    x.fillStyle = "#252139"; x.beginPath(); x.arc(0, -123, 10.5, 0, Math.PI); x.fill();
    x.fillStyle = col; x.beginPath(); x.ellipse(0, -130, 14, 13, 0, Math.PI, 0); x.fill(); x.fillRect(-14, -131, 28, 5);
    x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 2; for (const d of [-5, 0, 5]) { x.beginPath(); x.moveTo(d, -141); x.lineTo(d * 1.3, -129); x.stroke(); }
    // the delivery bag on the back; its sticker never gives the article away
    x.fillStyle = "rgba(0,0,0,.25)"; rr(-23, -109, 48, 46, 7); x.fill();
    x.fillStyle = col; rr(-24, -111, 48, 45, 7); x.fill(); x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 2; x.stroke();
    x.fillStyle = "rgba(255,255,255,.22)"; rr(-24, -111, 48, 10, 6); x.fill(); x.fillStyle = "rgba(255,255,255,.85)"; x.fillRect(-20, -72, 40, 2.5);
    x.fillStyle = "#fff"; x.beginPath(); x.arc(0, -87, 11, 0, 7); x.fill(); x.font = "800 15px Inter,system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#111827"; x.fillText("?", 0, -86);
    x.restore();
  }
  // the garage picture: cargo bike from the side with a parcel box (the current word on its side), rider with helmet, pedalling
  function drawBike(x, cx, cy, sc, col, t, w) {
    x.save(); x.translate(cx, cy); x.scale(sc, sc); const pd = Math.sin(t * 9);
    x.fillStyle = "rgba(0,0,0,.28)"; x.beginPath(); x.ellipse(0, 0, 58, 9, 0, 0, 7); x.fill();
    const wheel = (wx) => { x.strokeStyle = "#111827"; x.lineWidth = 6; x.beginPath(); x.arc(wx, -18, 16, 0, 7); x.stroke(); x.strokeStyle = "#9CA3AF"; x.lineWidth = 1.5; for (let k = 0; k < 3; k++) { const a = t * 10 + k * 2.1; x.beginPath(); x.moveTo(wx, -18); x.lineTo(wx + Math.cos(a) * 14, -18 + Math.sin(a) * 14); x.stroke(); } };
    wheel(-38); wheel(36);
    x.fillStyle = col; x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 2;
    x.beginPath(); x.roundRect ? x.roundRect(-58, -70, 56, 44, 6) : x.rect(-58, -70, 56, 44); x.fill(); x.stroke();   // cargo box
    x.fillStyle = "#C08A4B"; x.fillRect(-52, -88, 44, 22); x.fillStyle = "#8A5A2B"; x.fillRect(-32, -88, 4, 22);   // parcel
    if (w) { x.fillStyle = "#fff"; x.beginPath(); x.arc(-30, -48, 11, 0, 7); x.fill(); x.font = "800 15px Inter,system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#111827"; x.fillText("?", -30, -47); }   // the sticker never gives the article away
    x.strokeStyle = "#374151"; x.lineWidth = 5; x.beginPath(); x.moveTo(-2, -36); x.lineTo(36, -18); x.moveTo(8, -36); x.lineTo(14, -60); x.moveTo(30, -64); x.lineTo(36, -18); x.stroke();   // frame
    x.strokeStyle = "#111827"; x.lineWidth = 4; x.beginPath(); x.moveTo(24, -66); x.lineTo(38, -66); x.stroke();   // handlebar
    x.strokeStyle = "#1E3A8A"; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(12, -62); x.lineTo(6 + pd * 6, -36); x.lineTo(10 + pd * 8, -22); x.moveTo(12, -62); x.lineTo(14 - pd * 6, -38); x.lineTo(12 - pd * 8, -24); x.stroke();   // legs
    x.fillStyle = "#F59E0B"; x.beginPath(); x.roundRect ? x.roundRect(4, -98, 22, 38, 8) : x.rect(4, -98, 22, 38); x.fill();   // jacket
    x.strokeStyle = "#F59E0B"; x.lineWidth = 6; x.beginPath(); x.moveTo(20, -88); x.lineTo(32, -68); x.stroke();   // arm
    x.fillStyle = "#fff2be"; x.fillRect(4,-80,22,4);
    x.fillStyle = "#232641"; x.fillRect(2,-22,16,6); x.fillRect(8,-109,13,8);
    x.fillStyle = "#E0AC7E"; x.beginPath(); x.arc(16, -108, 10, 0, 7); x.fill();
    x.fillStyle = "#252139"; x.fillRect(7,-111,6,10); x.fillRect(21,-106,2,2);
    x.fillStyle = col; x.beginPath(); x.arc(16, -111, 11, Math.PI, 0); x.fill(); x.fillRect(5, -112, 22, 3);   // helmet
    x.restore();
  }

  // ---------------------------------------------------------------- results
  function results(won) {
    const g = G; if (!g) return; const d = g.d, n = g.words.length, acc = Math.round((100 * g.ok) / Math.max(1, g.ok + g.bad.length)), stars = !won ? 0 : g.bad.length === 0 ? 3 : g.bad.length <= 2 ? 2 : 1;
    const nb = won && g.score > (P.best[d.id] || 0), idx = g.i; stop();
    if (won) { P.stars[d.id] = Math.max(P.stars[d.id] || 0, stars); P.best[d.id] = Math.max(P.best[d.id] || 0, g.score); }
    g.bad.forEach(w => { P.repair[cardKey(w)] = 2; });
    P.bottles += g.bottles; save();
    const nextOpen = won && idx + 1 < D.d.length;
    show(`<section class="kcard kres ${won ? "win" : "lose"}" style="--a:${d.sky[0]};--b:${d.sky[1]}"><h1>${won ? T.done : T.fail}</h1>${won ? starRow(stars) : `<p>${T.failX}</p>`}${nb ? `<p class="kbest">🏆 ${T.newBest}</p>` : ""}
<div class="kstats"><div><small>${T.score}</small><b dir="ltr">${g.score}</b></div><div><small>${T.acc}</small><b dir="ltr">${acc}%</b></div><div><small>${T.best}</small><b dir="ltr">×${g.best}</b></div><div><small>🍾 ${T.bottles}</small><b dir="ltr">+${g.bottles}</b></div></div>
<h2>${g.bad.length ? T.review : T.allOk}</h2>${g.bad.length ? `<ul class="kwords">${g.bad.map((w, k) => `<li><button type="button" class="kw" data-say="${k}"><span class="ka" style="background:${COL[w[0]]}" dir="ltr">${w[0]}</span><b dir="ltr">${esc(w[1])}</b><small>${esc(tr(w))}</small><span aria-hidden="true">🔊</span></button></li>`).join("")}</ul>` : ""}
<div class="kact">${g.bad.length ? `<button class="kbtn" id="repair">${practice[4]}</button>` : ""}${nextOpen ? `<button type="button" class="kbtn big" id="knext">${T.next} →</button>` : ""}<button type="button" class="kbtn${nextOpen ? " ghost" : " big"}" id="kagain">${T.retry}</button><button type="button" class="kbtn ghost" id="kmap">${T.map}</button></div></section>`);
    M.onclick = (e) => { const s = e.target.closest("[data-say]"); if (s) { const w = g.bad[+s.dataset.say]; say(w[0], w[1]); return; }
      if (e.target.closest("#repair")) return workshop(); if (e.target.closest("#knext")) return intro(idx + 1); if (e.target.closest("#kagain")) return run(idx); if (e.target.closest("#kmap")) return map(); };
  }

  // ---------------------------------------------------------------- start: open to every account that may open the arcade
  (async () => {
    $("#kback").textContent = (lang === "ar" ? "→ " : "← ") + T.back;
    $("#klsw").innerHTML = ["ar", "en", "de"].map((l) => `<button type="button" data-l="${l}" class="${l === lang ? "on" : ""}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("");
    $("#klsw").addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (b && window.I18N) I18N.set(b.dataset.l); });
    const a = await fetch("/api/me/arcade", { cache: "no-store" }).then((r) => { if (r.status === 401) { location.replace("/account/?next=/arcade/kurier/"); throw new Error("401"); } return r.json(); }).catch(() => null);
    if (!a || !a.ok || !a.arcade || !a.arcade.open) { show(`<section class="kcard"><h1>${T.title}</h1><h2>${T.staffOnly}</h2><p>${T.staffOnlyX}</p><a class="kbtn" href="/arcade/">← ${T.back}</a></section>`); return; }
    D = await fetch("/arcade/kurier/words.json").then((r) => r.json());
    map();
  })();
})();
