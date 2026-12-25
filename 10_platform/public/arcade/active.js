/* Small tasks inside the story games (Lie or Die, Build Your German Life, The Last 60 Seconds), so that the player acts
   instead of only watching: the missing word of a spoken line, "what did you hear?", the torch search for evidence and the
   card that is swiped to a verdict. Everything is made from the lines the stage already has: no extra text, no requests,
   no points on the server. A player can switch the quick questions off (setting «asks»). */
(() => {
  const lang = (window.I18N && I18N.lang) || "ar", TL = lang === "de" ? "en" : lang;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const T = {
    ar: { gap: "اسمع الجملة واختر الكلمة الناقصة", heard: "ماذا سمعت؟", ok: "صحيح!", no: "الكلمة الصحيحة", noH: "المعنى الصحيح", again: "اسمع مرة أخرى", next: "التالي", asks: "أسئلة سريعة أثناء القصة", seek: "ابحث عن الأدلة: حرّك الضوء، واضغط على ما تجده", found: (a, b) => `${a} من ${b}`, all: "أظهر كل الأدلة", go: "افحص الأدلة", torch: "ضوء البحث" },
    en: { gap: "Listen and choose the missing word", heard: "What did you hear?", ok: "Correct!", no: "The right word", noH: "The right meaning", again: "Listen again", next: "Next", asks: "Quick questions during the story", seek: "Search for evidence: move the light and tap what you find", found: (a, b) => `${a} of ${b}`, all: "Show all evidence", go: "Examine the evidence", torch: "Torch" },
    de: { gap: "Hör zu und wähle das fehlende Wort", heard: "Was hast du gehört?", ok: "Richtig!", no: "Das richtige Wort", noH: "Die richtige Bedeutung", again: "Noch einmal hören", next: "Weiter", asks: "Kurze Fragen in der Geschichte", seek: "Such die Beweise: Bewege das Licht und tippe an, was du findest", found: (a, b) => `${a} von ${b}`, all: "Alle Beweise zeigen", go: "Beweise prüfen", torch: "Taschenlampe" },
  }[lang];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const asks = () => { try { return localStorage.getItem("arc_asks") !== "0"; } catch { return true; } };
  const setAsks = (v) => { try { localStorage.setItem("arc_asks", v ? "1" : "0"); } catch {} };
  const words = (de) => (String(de).match(/[A-Za-zÄÖÜäöüß]{4,}/g) || []);
  // the word to leave out: not the first word of the line, once in the line, the most useful one (glossary word, then the longest)
  function pickWord(de, gloss) {
    const all = String(de).match(/[A-Za-zÄÖÜäöüß]+/g) || [], w = words(de).filter((x) => all.indexOf(x) > 0 && all.filter((y) => y === x).length === 1);
    return w.find((x) => gloss && gloss.has(x.toLowerCase())) || w.sort((a, b) => b.length - a.length)[0] || null;
  }
  // two other words from the same stage: same kind (capital letter or not), close in length, never one of this line
  function others(w, de, pool) {
    const cap = /^[A-ZÄÖÜ]/.test(w), here = new Set(words(de).map((x) => x.toLowerCase())), seen = new Set(), out = [];
    const c = shuffle(pool.flatMap((x) => (x === de ? [] : (String(x).match(/[A-Za-zÄÖÜäöüß]+/g) || []).slice(1).filter((y) => y.length > 3))));
    for (const near of [2, 4, 99]) for (const x of c) { const k = x.toLowerCase(); if (out.length < 2 && !seen.has(k) && !here.has(k) && /^[A-ZÄÖÜ]/.test(x) === cap && Math.abs(x.length - w.length) <= near) { seen.add(k); out.push(x); } }
    return out;
  }
  const canGap = (ln, pool, gloss) => { const w = asks() && ln && ln.audio && pickWord(ln.de, gloss); return !!w && others(w, ln.de, pool).length === 2; };
  // one question with three buttons; resolves true / false. play() repeats the voice, reveal is shown afterwards
  function ask(host, o) {
    return new Promise((res) => {
      const el = document.createElement("div"); el.className = "act-ask"; el.setAttribute("role", "group"); el.setAttribute("aria-label", o.title);
      el.innerHTML = `<div class="act-h"><b>${esc(o.title)}</b><button type="button" class="act-re" aria-label="${T.again}">🔊</button></div>${o.html || ""}<div class="act-o">${o.opts.map((x, i) => `<button type="button" class="act-b" data-ax="${i}" ${o.optLang ? `lang="${o.optLang}" dir="ltr"` : `dir="auto"`}>${esc(x.t)}</button>`).join("")}</div><p class="act-r" role="status"></p>`;
      host.append(el); el.querySelector(".act-re").onclick = (e) => { e.stopPropagation(); o.play(); };
      const bs = [...el.querySelectorAll("[data-ax]")]; bs[0].focus({ preventScroll: true }); const t0 = performance.now();
      bs.forEach((b) => (b.onclick = async (e) => {
        e.stopPropagation(); if (!e.detail && performance.now() - t0 < 400) return;   // the key press that went on to the next step must not answer the new question
        const x = o.opts[+b.dataset.ax], good = o.opts.findIndex((y) => y.ok); bs.forEach((y) => (y.disabled = true));
        b.classList.add(x.ok ? "good" : "bad"); bs[good].classList.add("good"); const g = el.querySelector(".act-g"); if (g) { g.textContent = o.opts[good].t; g.classList.add("in"); }
        el.querySelector(".act-r").innerHTML = x.ok ? T.ok : `${esc(o.wrong)}: <bdi${o.optLang ? ` lang="${o.optLang}"` : ""}>${esc(o.opts[good].t)}</bdi>`;
        if (o.fx) o.fx(!!x.ok); if (window.AFX && x.ok) AFX.burst(b, 10, "ok");
        if (o.reveal) { const d = document.createElement("div"); d.className = "act-v"; d.innerHTML = o.reveal; el.append(d); }
        const n = document.createElement("button"); n.type = "button"; n.className = "abtn act-n"; n.dataset.an = ""; n.textContent = T.next + " ▸"; el.append(n); n.focus({ preventScroll: true });
        n.onclick = (ev) => { ev.stopPropagation(); el.remove(); res(!!x.ok); };
      }));
    });
  }
  // «listen and choose the missing word»: ln = { de, ar, en, audio }, pool = German lines of the stage
  function gap(host, ln, o) {
    const w = pickWord(ln.de, o.gloss), i = String(ln.de).search(new RegExp(`(?<![A-Za-zÄÖÜäöüß])${w}(?![A-Za-zÄÖÜäöüß])`));
    return ask(host, { title: T.gap, wrong: T.no, play: o.play, fx: o.fx, optLang: "de", reveal: `<p class="act-tr" dir="auto">${esc(ln[TL] || ln.en || "")}</p>`,
      html: `<p class="act-l" lang="de" dir="ltr">${esc(ln.de.slice(0, i))}<span class="act-g" aria-label="…">${"&nbsp;".repeat(Math.min(14, w.length + 3))}</span>${esc(ln.de.slice(i + w.length))}</p>`, opts: shuffle([{ t: w, ok: 1 }, ...others(w, ln.de, o.pool).map((t) => ({ t }))]) });
  }
  // «what did you hear?»: the text is hidden, three meanings; the wrong ones are the meanings of other lines
  const canHear = (ln, pool) => asks() && lang !== "de" && ln && ln.audio && ln[TL] && ln.de.length > 14 && meanings(ln, pool).length >= 2;
  function meanings(ln, pool) { const seen = new Set([ln[TL]]), len = (ln[TL] || "").length; return pool.filter((x) => x[TL] && x.de !== ln.de && !seen.has(x[TL]) && seen.add(x[TL])).sort((a, b) => Math.abs(a[TL].length - len) - Math.abs(b[TL].length - len)).slice(0, 6); }
  const two = (ln, pool) => shuffle(meanings(ln, pool)).slice(0, 2);
  function hear(host, ln, o) {
    return ask(host, { title: T.heard, wrong: T.noH, play: o.play, fx: o.fx, reveal: `<p class="act-l" lang="de" dir="ltr">${esc(ln.de)}</p>`, html: `<div class="act-w" aria-hidden="true">${"<i></i>".repeat(18)}</div>`,
      opts: shuffle([{ t: ln[TL], ok: 1 }, ...two(ln, o.pool).map((x) => ({ t: x[TL] }))]) });
  }
  // torch search: the scene is dark, a light follows the finger; every piece of evidence must be found. Keyboard: Tab moves the light
  function search(host, o) {
    return new Promise((res) => {
      const el = document.createElement("div"); el.className = "act-s"; el.setAttribute("role", "group"); el.setAttribute("aria-label", T.seek);
      const n = o.items.length, cell = shuffle([...Array(n).keys()]), pos = o.items.map((_, i) => [(cell[i] + 0.5) * (100 / n) + (Math.random() - 0.5) * (40 / n), 30 + Math.random() * 38]);
      el.innerHTML = `<div class="act-dark" aria-hidden="true"></div>${o.items.map((x, i) => `<button type="button" class="act-i" data-ai="${i}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--rot:${Math.round(Math.random() * 24 - 12)}deg" aria-label="${esc(x.label)}"><span style="background-image:url('${esc(x.img)}')"></span></button>`).join("")}
        <div class="act-top"><b>🔦 ${esc(T.seek)}</b><span class="act-c" role="status">${T.found(0, n)}</span></div><div class="act-tray"></div><button type="button" class="abtn ghost sm act-all" data-all>${T.all}</button>`;
      host.append(el); const dark = el.querySelector(".act-dark"), items = [...el.querySelectorAll(".act-i")], got = new Set();
      const light = (x, y) => { dark.style.setProperty("--x", x + "px"); dark.style.setProperty("--y", y + "px"); const r = el.getBoundingClientRect(); items.forEach((b) => { const q = b.getBoundingClientRect(), d = Math.hypot(q.left - r.left + q.width / 2 - x, q.top - r.top + q.height / 2 - y); b.style.setProperty("--l", Math.max(0.05, 1 - d / 190).toFixed(2)); }); };
      const move = (e) => { const r = el.getBoundingClientRect(); light(e.clientX - r.left, e.clientY - r.top); }; el.addEventListener("pointermove", move); el.addEventListener("pointerdown", move);
      requestAnimationFrame(() => { const r = el.getBoundingClientRect(); light(r.width / 2, r.height * 0.2); });
      const end = () => { if (!el.isConnected) return; el.remove(); res(); };
      const take = (i) => { if (got.has(i)) return; got.add(i); items[i].classList.add("got"); items[i].disabled = true; const t = document.createElement("span"); t.style.backgroundImage = `url('${o.items[i].img}')`; t.title = o.items[i].label; el.querySelector(".act-tray").append(t); el.querySelector(".act-c").textContent = T.found(got.size, n); if (o.fx) o.fx(true); if (window.AFX) AFX.burst(t, 8, "gold");
        if (got.size === n) { el.classList.add("lit"); const g = document.createElement("button"); g.type = "button"; g.className = "abtn act-go"; g.dataset.sgo = ""; g.textContent = "🔎 " + T.go + " ▸"; el.querySelector(".act-all").remove(); el.append(g); g.focus({ preventScroll: true }); g.onclick = end; } };
      items.forEach((b, i) => { b.onfocus = () => { const r = el.getBoundingClientRect(), q = b.getBoundingClientRect(); light(q.left - r.left + q.width / 2, q.top - r.top + q.height / 2); }; b.onclick = () => take(i); });
      el.querySelector("[data-all]").onclick = () => o.items.forEach((_, i) => take(i));
    });
  }
  // the statement card can be pulled to a verdict: the button nearest to where it is let go decides
  function swipe(card, buttons, pick) {
    let s = null; const over = (dx, dy) => { if (Math.hypot(dx, dy) < 70) return null; const c = card.getBoundingClientRect(), x = c.left + c.width / 2, r = buttons.map((b) => b.getBoundingClientRect()), row = r.every((q) => Math.abs(q.top - r[0].top) < 8);
      if (row) { if (Math.abs(dx) < 70) return dy > 70 ? buttons[[...r.keys()].sort((a, b) => Math.abs(r[a].left + r[a].width / 2 - x) - Math.abs(r[b].left + r[b].width / 2 - x))[0]] : null; const o = [...r.keys()].sort((a, b) => r[a].left - r[b].left); return buttons[dx < 0 ? o[0] : o[o.length - 1]]; } return null; };
    card.classList.add("act-card"); card.style.touchAction = "none";
    card.onpointerdown = (e) => { if (e.target.closest("button")) return; s = [e.clientX, e.clientY]; card.setPointerCapture(e.pointerId); card.classList.add("held"); };
    card.onpointermove = (e) => { if (!s) return; const dx = e.clientX - s[0], dy = e.clientY - s[1]; card.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)`; const b = over(dx, dy); buttons.forEach((x) => x.classList.toggle("aim", x === b)); };
    const up = (e) => { if (!s) return; const b = e.type === "pointerup" ? over(e.clientX - s[0], e.clientY - s[1]) : null; s = null; card.classList.remove("held"); buttons.forEach((x) => x.classList.remove("aim")); card.style.transform = ""; if (b && !b.disabled) pick(b); };
    card.onpointerup = up; card.onpointercancel = up;
  }
  window.ACT = { T, asks, setAsks, canGap, gap, canHear, hear, search, swipe };
})();
