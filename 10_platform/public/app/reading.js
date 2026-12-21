// Daily German reading (docs/social_reading): the list of active articles (7 days) and the student's history, the reader
// (every German word is a button: lemma, article, plural, infinitive, meaning in this text, save, report), the quiz graded
// on the server, XP and streak, and «My words» (saved words with review). The server decides everything: what is active,
// the word records, the answers and the points (/api/me/reading, /api/me/vocab, /api/me/xp).
window.DDReading = (ctx) => {
  const { V, lang, esc, icon, api, post, top } = ctx;
  const T = {
    ar: { mag: "القراءة اليومية", sub: "مقالات ألماني جديدة، كل مقال متاح 7 أيام. اضغط على أي كلمة لترى معناها.", now: "المتاح الآن", hist: "قرأته", empty: "لا يوجد مقالات جديدة الآن. ارجع غدًا.", emptyH: "ما زال ما فتحتش أي مقال.", min: (n) => `${n} دقائق`, st: { new: "جديد", open: "بدأته", done: "أنهيته ✓" }, xp: (n) => `+${n} XP`, streak: (n) => `🔥 ${n} يوم خلف بعض`, words: "مفرداتي", back: "كل المقالات", src: "نص من dabei deutsch، مبني على", lic: "الترخيص", exp: "هذا المقال في الأرشيف: يمكنك أن تقرأه، لكن لا توجد نقاط جديدة.", tapHint: "اضغط على أي كلمة.", quiz: "أسئلة الفهم", check: "صحّح", need: (n) => `تحتاج ${n}% على الأقل. راجع الأسئلة التي عليها ✗ وجرّب مرة أخرى.`, passed: (s) => `برافو! ${s}%`, got: (n) => `كسبت ${n} XP`, tries: "جرّبت كثير. ارجع بعد قليل.", done: "أنهيت هذا المقال ✓", lemma: "الأصل", plural: "الجمع", inf: "المصدر", sep: "فعل منفصل", mean: "المعنى هنا", lex: "✓ متراجع", ai: "معنى آلي – ممكن يكون فيه خطأ", none: "لا يوجد بعد معنى لهذه الكلمة.", save: "احفظ في مفرداتي", saved: "حُفظت ✓", report: "المعنى خطأ؟", reported: "شكراً، سنراجعه.", close: "إقفل", say: "استمع", search: "ابحث في كلماتك", all: "كل المستويات", stAll: "الكل", stDue: "للمراجعة", stLearned: "تعلّمتها", total: (t, d, l) => `${t} كلمة · ${d} للمراجعة · ${l} تعلّمتها`, review: "راجع الآن", show: "وريني المعنى", know: "تعرفها", dont: "ليس تعرفها", del: "احذف", noWords: "لم تحفظ كلمات بعد. وأنت تقرأ، اضغط على كلمة واختر «احفظ».", fin: "أنهيت المراجعة ✓", from: "من مقال:", off: "القراءة اليومية غير متاحة لحسابك الآن." },
    en: { mag: "Daily reading", sub: "New German articles; each one stays for 7 days. Tap any word to see its meaning.", now: "Available now", hist: "Read", empty: "No new articles right now. Come back tomorrow.", emptyH: "You have not opened an article yet.", min: (n) => `${n} min`, st: { new: "New", open: "Started", done: "Done ✓" }, xp: (n) => `+${n} XP`, streak: (n) => `🔥 ${n}-day streak`, words: "My words", back: "All articles", src: "Text by dabei deutsch, based on", lic: "Licence", exp: "This article is archived: you can read it, but it gives no new points.", tapHint: "Tap any word.", quiz: "Comprehension questions", check: "Check", need: (n) => `You need at least ${n}%. Look at the questions marked ✗ and try again.`, passed: (s) => `Well done! ${s}%`, got: (n) => `You earned ${n} XP`, tries: "Too many tries. Come back a little later.", done: "You finished this article ✓", lemma: "Base form", plural: "Plural", inf: "Infinitive", sep: "Separable verb", mean: "Meaning here", lex: "✓ checked", ai: "Automatic meaning – may contain mistakes", none: "No meaning for this word yet.", save: "Save to my words", saved: "Saved ✓", report: "Wrong meaning?", reported: "Thanks, we will check it.", close: "Close", say: "Listen", search: "Search your words", all: "All levels", stAll: "All", stDue: "To review", stLearned: "Learned", total: (t, d, l) => `${t} words · ${d} to review · ${l} learned`, review: "Review now", show: "Show meaning", know: "I knew it", dont: "I didn't", del: "Delete", noWords: "No saved words yet. While reading, tap a word and choose «Save».", fin: "Review finished ✓", from: "From:", off: "Daily reading is not available for your account right now." },
    de: { mag: "Tägliches Lesen", sub: "Neue deutsche Artikel, jeder 7 Tage lang. Tippe auf ein Wort, um es zu verstehen.", now: "Jetzt verfügbar", hist: "Gelesen", empty: "Gerade keine neuen Artikel. Schau morgen wieder vorbei.", emptyH: "Du hast noch keinen Artikel geöffnet.", min: (n) => `${n} Min.`, st: { new: "Neu", open: "Angefangen", done: "Fertig ✓" }, xp: (n) => `+${n} XP`, streak: (n) => `🔥 ${n} Tage in Folge`, words: "Meine Wörter", back: "Alle Artikel", src: "Text von dabei deutsch, nach", lic: "Lizenz", exp: "Dieser Artikel ist im Archiv: Du kannst ihn lesen, aber er bringt keine neuen Punkte.", tapHint: "Tippe auf ein Wort.", quiz: "Fragen zum Text", check: "Prüfen", need: (n) => `Du brauchst mindestens ${n} %. Sieh dir die Fragen mit ✗ an und versuch es noch einmal.`, passed: (s) => `Super! ${s} %`, got: (n) => `Du hast ${n} XP bekommen`, tries: "Zu viele Versuche. Versuch es etwas später.", done: "Artikel geschafft ✓", lemma: "Grundform", plural: "Plural", inf: "Infinitiv", sep: "trennbares Verb", mean: "Bedeutung hier", lex: "✓ geprüft", ai: "Automatische Bedeutung – kann Fehler enthalten", none: "Für dieses Wort gibt es noch keine Bedeutung.", save: "In «Meine Wörter»", saved: "Gespeichert ✓", report: "Bedeutung falsch?", reported: "Danke, wir prüfen das.", close: "Schließen", say: "Anhören", search: "Wörter suchen", all: "Alle Niveaus", stAll: "Alle", stDue: "Zu wiederholen", stLearned: "Gelernt", total: (t, d, l) => `${t} Wörter · ${d} zu wiederholen · ${l} gelernt`, review: "Jetzt wiederholen", show: "Bedeutung zeigen", know: "Gewusst", dont: "Nicht gewusst", del: "Löschen", noWords: "Noch keine Wörter gespeichert. Tippe beim Lesen auf ein Wort und wähle «Speichern».", fin: "Wiederholung fertig ✓", from: "Aus:", off: "Das tägliche Lesen ist für dein Konto gerade nicht verfügbar." },
  }[lang] || {};
  const ART = { der: "#2563EB", die: "#DC2626", das: "#16A34A" };
  const css = () => { if (document.getElementById("rdcss")) return; const s = document.createElement("style"); s.id = "rdcss"; s.textContent = `
.rdg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}.rdc{display:flex;flex-direction:column;padding:0;overflow:hidden;text-align:start;cursor:pointer;border:1px solid var(--line,#E5E7EB);background:#fff;border-radius:16px;font:inherit;color:inherit}
.rdc:focus-visible{outline:3px solid var(--gold,#F2B705);outline-offset:2px}.rdi{aspect-ratio:16/9;width:100%;object-fit:cover;background:linear-gradient(135deg,#0B1222,#1E3A8A);display:block}
.rdb{padding:12px 14px 14px;display:flex;flex-direction:column;gap:6px}.rdb h3{margin:0;font-size:1.05rem;line-height:1.35}.rdm{display:flex;flex-wrap:wrap;gap:6px;font-size:.8rem;color:#475569}.rdm span{background:#F1F5F9;border-radius:999px;padding:2px 9px}
.rdm .ok{background:#DCFCE7;color:#166534}.rdtabs{display:flex;gap:8px;margin:0 0 12px}.rdtabs button[aria-pressed=true]{background:var(--navy,#0B1222);color:#fff}
.rdbar{position:sticky;top:0;height:4px;background:#E5E7EB;z-index:5;margin:-4px 0 10px}.rdbar i{display:block;height:100%;width:0;background:var(--gold,#F2B705)}
.rdt{font-size:1.18rem;line-height:1.85;max-width:68ch}.rdt p{margin:0 0 1em}.rdt .w{font:inherit;color:inherit;background:none;border:0;padding:0 1px;margin:0;border-radius:4px;cursor:pointer;line-height:inherit}
.rdt .w:hover{background:#FEF3C7}.rdt .w.sel{background:#FDE68A;box-shadow:0 0 0 2px #FDE68A}.rdt .w:focus-visible{outline:2px solid var(--navy,#0B1222)}
#rdPop{position:fixed;z-index:60;background:#fff;border:1px solid #E5E7EB;border-radius:16px;box-shadow:0 12px 40px rgba(2,6,23,.22);padding:14px 16px;width:min(360px,calc(100vw - 24px))}
@media (max-width:700px){#rdPop{left:0!important;right:0!important;bottom:0!important;top:auto!important;width:auto;border-radius:18px 18px 0 0;padding-bottom:calc(14px + env(safe-area-inset-bottom))}}
#rdPop h4{margin:0 0 4px;font-size:1.25rem}#rdPop dl{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:8px 0;font-size:.92rem}#rdPop dt{color:#64748B}#rdPop dd{margin:0}
.rdsrc{font-size:.85rem;color:#475569;border-inline-start:3px solid var(--gold,#F2B705);padding:4px 10px;margin:8px 0 14px}.rdq .o{display:block;width:100%;text-align:start;margin:6px 0}.rdq .o[aria-pressed=true]{outline:2px solid var(--navy,#0B1222)}
.rdq .o.ok{background:#DCFCE7}.rdq .o.no{background:#FEE2E2}.vcl{display:grid;gap:10px}.vci{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}.vcs{font-size:.88rem;color:#475569;margin:4px 0 0}`;
    document.head.appendChild(s); };
  const lemmaHtml = (w) => `${w.g ? `<span style="color:${ART[w.g] || "inherit"}">${esc(w.g)}</span> ` : ""}${esc(w.l)}`;
  const meaning = (w) => (lang === "ar" ? w.ar || w.en : lang === "de" ? w.en || w.ar : w.en || w.ar) || "";
  const say = (t) => { try { const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
  const fmtD = (s) => { try { return new Date(s).toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short" }); } catch (e) { return ""; } };
  const card = (a) => `<button type="button" class="rdc card" data-lgo='${JSON.stringify(["maga", null, a.id])}' data-rid="${a.id}">
    ${a.img ? `<img class="rdi" src="${esc(a.img)}" alt="${esc(a.alt || "")}" loading="lazy" width="640" height="360">` : `<div class="rdi" role="presentation"></div>`}
    <div class="rdb"><div class="rdm"><span>${esc(a.cat || "")}</span><span>${esc(a.lv)}</span><span>${esc(T.min(a.minutes || 1))}</span>${a.published_at ? `<span>${esc(fmtD(a.published_at))}</span>` : ""}<span class="${a.st === "done" ? "ok" : ""}">${esc(T.st[a.st] || "")}</span>${a.best!=null?`<b dir="ltr">${a.best}%</b>`:""}</div>
    <h3 class="de" lang="de" dir="ltr">${esc(a.title)}</h3>${a.summary ? `<p class="small muted de" lang="de" dir="ltr" style="margin:0">${esc(a.summary)}</p>` : ""}
    ${a.src && a.src.name ? `<p class="small muted" style="margin:0">${esc(T.src)} <bdi>${esc(a.src.name)}</bdi></p>` : ""}</div></button>`;
  const off = () => { V.innerHTML = top(T.mag) + `<div class="card">${esc(T.off)}</div>`; };

  const views = {};
  views.mag = async () => {
    css(); const R = await api("/api/me/reading"); if (!R.ok) return off();
    let tab = "now";
    const draw = () => { const list = tab === "now" ? R.items : R.history;
      V.innerHTML = top(T.mag, `<button class="btn soft sm" type="button" data-lgo='["vocab"]'>${icon("star")} ${esc(T.words)}</button>`)
        + `<div id="rdRewards" style="background:linear-gradient(115deg,#112946,#095953);color:white;padding:18px;border-radius:18px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:0 0 16px"><strong style="font-size:24px;color:#ffdb72" dir="ltr">★ ${R.earned || 0} XP</strong><span>${esc(({ar:"حد النجاح",en:"Pass mark",de:"Bestehensgrenze"})[lang])} ${R.need}%</span><span>${esc(({ar:"أول نجاح اليوم",en:"First pass today",de:"Heute erstmals bestanden"})[lang])} <bdi>+${R.xp.day} XP</bdi></span><span>100% <bdi>+${R.xp.perfect} XP</bdi></span></div>`
        + `<p class="muted">${esc(({ar:"افتح المقال واضغط على الكلمات المميزة لمعرفة معناها. التمرين المسمى Übung للتدريب فقط.",en:"Tap highlighted words for meanings. Übung is practice material.",de:"Tippe auf markierte Wörter. Übung ist ein Lerntext."})[lang])}${R.streak ? ` · <b>${esc(T.streak(R.streak))}</b>` : ""}</p>`
        + `<div class="rdtabs" role="group"><button type="button" class="btn soft sm" data-tab="now" aria-pressed="${tab === "now"}">${esc(T.now)} (${R.items.length})</button><button type="button" class="btn soft sm" data-tab="hist" aria-pressed="${tab === "hist"}">${esc(T.hist)} (${R.history.length})</button></div>`
        + (list.length ? `<div class="rdg" id="rdList">${list.map(card).join("")}</div>` : `<div class="card muted" id="rdEmpty">${esc(tab === "now" ? T.empty : T.emptyH)}</div>`);
      V.onclick = (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; draw(); } }; };
    draw();
  };

  views.maga = async (lv, id) => {
    css(); const R = await api("/api/me/reading/a?id=" + encodeURIComponent(id)); if (!R.ok) { V.innerHTML = top(T.mag) + `<div class="card">${esc(T.empty)}</div><p><button class="btn soft" data-lgo='["mag"]'>${esc(T.back)}</button></p>`; return; }
    const a = R.a, W = a.words || [], src = a.src || {};
    const body = a.paras.map((row, pi) => `<p>${row.map((x, ti) => (Array.isArray(x) ? `<button type="button" class="w" data-pi="${pi}" data-ti="${ti}">${esc(x[0])}</button>` : esc(x))).join("")}</p>`).join("");
    const quiz = (a.quiz || []).map((q, i) => `<div class="card rdq" data-qi="${i}"><p class="de" lang="de" dir="ltr"><b>${i + 1}. ${esc(q.q)}</b></p>${q.o.map((o) => `<button type="button" class="btn soft o de" lang="de" dir="ltr" data-o="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("")}<p class="small rdx" hidden></p></div>`).join("");
    V.innerHTML = `<div class="rdbar" aria-hidden="true"><i></i></div>` + top(`<span class="de" lang="de" dir="ltr">${esc(a.title)}</span>`, `<button class="btn soft sm" type="button" data-lgo='["mag"]'>${esc(T.back)}</button>`)
      + (a.img ? `<img class="rdi" style="border-radius:16px;margin-bottom:10px" src="${esc(a.img)}" alt="${esc(a.alt || "")}" width="1024" height="576">` : "")
      + `<div class="rdm"><span>${esc(a.cat || "")}</span><span>${esc(a.lv)}</span><span>${esc(T.min(a.minutes || 1))}</span>${a.published_at ? `<span>${esc(fmtD(a.published_at))}</span>` : ""}<span>${esc(T.xp((a.xp.read || 0) + (a.quiz.length ? (a.xp.quiz || 0) : 0)))}</span></div>`
      + (src.name ? `<p class="rdsrc" id="rdSrc">${esc(T.src)} ${src.url ? `<a href="${esc(src.url)}" target="_blank" rel="noopener nofollow">${esc(src.name)}</a>` : esc(src.name)}${src.lic ? ` · ${esc(T.lic)}: ${src.lic_url ? `<a href="${esc(src.lic_url)}" target="_blank" rel="noopener nofollow">${esc(src.lic)}</a>` : esc(src.lic)}` : ""}${src.pic ? `<br>${{ ar: "الصورة", en: "Photo", de: "Foto" }[lang]}: <a href="${esc(src.pic.page)}" target="_blank" rel="noopener nofollow"><bdi>${esc(src.pic.by || "Wikimedia Commons")}</bdi></a> · ${esc(src.pic.lic)}` : ""}</p>` : "")
      + (a.expired ? `<p class="card small" id="rdExp" style="background:#FFF7ED">${esc(T.exp)}</p>` : "")
      + `<p class="small muted">${esc(T.tapHint)}</p><div class="rdt de" lang="de" dir="ltr" id="rdText">${body}</div>`
      + (a.quiz.length ? `<h3>${esc(T.quiz)}</h3><div id="rdQuiz">${quiz}</div><p><button class="btn navy" type="button" id="rdCheck">${esc(T.check)}</button> <span id="rdRes" role="status" class="msg"></span></p>` : `<p><button class="btn navy" type="button" id="rdCheck">${esc(T.done)}</button> <span id="rdRes" role="status" class="msg"></span></p>`);
    // reading progress (how far down the text)
    const bar = V.querySelector(".rdbar i"), txt = V.querySelector("#rdText");
    const onScroll = () => { if (!document.body.contains(txt)) return window.removeEventListener("scroll", onScroll); const r = txt.getBoundingClientRect(), h = r.height - innerHeight * 0.6; bar.style.width = Math.max(0, Math.min(100, h > 0 ? (-r.top / h) * 100 : 100)) + "%"; };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    // the word popup: bottom sheet on phones, next to the word on wider screens; Esc / outside tap closes, focus goes back
    let sel = null;
    const closePop = (back = true) => { const d = document.getElementById("rdPop"); if (d) d.remove(); if (sel) { sel.classList.remove("sel"); if (back) sel.focus({ preventScroll: true }); } sel = null; document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") closePop(); };
    const openPop = (btn) => {
      closePop(false); sel = btn; btn.classList.add("sel");
      const pi = +btn.dataset.pi, ti = +btn.dataset.ti, tok = a.paras[pi][ti], w = W[tok[1]] || {}, m = meaning(w);
      const d = document.createElement("div"); d.id = "rdPop"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", tok[0]);
      d.innerHTML = `<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><h4 class="de" lang="de" dir="ltr">${esc(tok[0])}</h4><button type="button" class="btn soft sm" data-x aria-label="${esc(T.close)}">✕</button></div>
        <dl>${w.l && w.l !== tok[0] || w.g ? `<dt>${esc(T.lemma)}</dt><dd class="de" lang="de" dir="ltr">${lemmaHtml(w)}${w.p ? ` <span class="muted">· ${esc(w.p)}</span>` : ""}</dd>` : w.p ? `<dt></dt><dd class="muted">${esc(w.p)}</dd>` : ""}
        ${w.pl ? `<dt>${esc(T.plural)}</dt><dd class="de" lang="de" dir="ltr">${w.g ? "die " : ""}${esc(w.pl)}</dd>` : ""}${w.inf && w.inf !== w.l ? `<dt>${esc(T.inf)}</dt><dd class="de" lang="de" dir="ltr">${esc(w.inf)}</dd>` : ""}
        ${w.sep ? `<dt>${esc(T.sep)}</dt><dd class="de" lang="de" dir="ltr">${esc(w.sep)} | ${esc(String(w.inf || w.l).slice(w.sep.length))}</dd>` : ""}
        <dt>${esc(T.mean)}</dt><dd><b>${m ? esc(m) : `<span class="muted">${esc(T.none)}</span>`}</b>${lang === "ar" && w.en && w.ar ? ` <span class="muted" dir="ltr">(${esc(w.en)})</span>` : ""}</dd></dl>
        <p class="small" style="margin:0 0 8px;color:${w.src === "lex" ? "#166534" : "#92400E"}">${esc(w.src === "lex" ? T.lex : w.src === "ai" ? T.ai : "")}</p>
        <p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><button type="button" class="btn soft sm" data-say>${icon("volume")} ${esc(T.say)}</button>${w.src ? `<button type="button" class="btn navy sm" data-save>${esc(T.save)}</button>` : ""}<button type="button" class="btn soft sm" data-rep>${esc(T.report)}</button></p><p class="small msg" data-m role="status"></p>`;
      document.body.appendChild(d);
      if (innerWidth > 700) { const r = btn.getBoundingClientRect(), pw = d.offsetWidth, ph = d.offsetHeight; let x = Math.min(innerWidth - pw - 12, Math.max(12, r.left + r.width / 2 - pw / 2)), y = r.bottom + 8; if (y + ph > innerHeight - 8) y = Math.max(8, r.top - ph - 8); d.style.left = x + "px"; d.style.top = y + "px"; }
      d.onclick = async (e) => { const t = e.target.closest("button"); if (!t) return; const M = d.querySelector("[data-m]");
        if (t.hasAttribute("data-x")) return closePop();
        if (t.hasAttribute("data-say")) return say(tok[0] === w.l ? w.l : tok[0] + ". " + (w.g ? w.g + " " : "") + w.l);
        if (t.hasAttribute("data-save")) { const r = await post("/api/me/vocab", { a: a.id, pi, ti }); M.textContent = r.ok ? T.saved : r.error || "✗"; if (r.ok) t.disabled = true; return; }
        if (t.hasAttribute("data-rep")) { const r = await post("/api/me/reading/report", { a: a.id, pi, ti, note: tok[0] }); M.textContent = r.ok ? T.reported : "✗"; t.disabled = true; } };
      document.addEventListener("keydown", onKey); const f = d.querySelector("[data-x]"); if (f) f.focus({ preventScroll: true });
    };
    // quiz: one choice per question; the server grades and returns the keys only on a pass
    const ans = [];
    V.onclick = async (e) => {
      const wb = e.target.closest(".rdt .w"); if (wb) return openPop(wb);
      if (document.getElementById("rdPop") && !e.target.closest("#rdPop")) closePop(false);
      const ob = e.target.closest(".rdq .o"); if (ob && !ob.disabled) { const box = ob.closest(".rdq"), qi = +box.dataset.qi; box.querySelectorAll(".o").forEach((o) => o.setAttribute("aria-pressed", String(o === ob))); ans[qi] = ob.dataset.o; return; }
      if (e.target.closest("#rdCheck")) {
        const res = V.querySelector("#rdRes"), r = await post("/api/me/reading/done", { id: a.id, ans: a.quiz.map((q, i) => ans[i] || "") });
        if (!r.ok) { res.className = "msg err"; res.textContent = r.error === "tries" ? T.tries : r.error || "✗"; return; }
        V.querySelectorAll(".rdq").forEach((box, i) => { box.querySelectorAll(".o").forEach((o) => { o.classList.remove("ok", "no"); if (o.getAttribute("aria-pressed") === "true") o.classList.add(r.right[i] ? "ok" : "no"); });
          if (r.keys) { box.querySelectorAll(".o").forEach((o) => { if (o.dataset.o === r.keys[i].a) o.classList.add("ok"); o.disabled = true; }); const x = box.querySelector(".rdx"); if (r.keys[i].x) { x.hidden = false; x.textContent = r.keys[i].x; } } });
        res.className = "msg " + (r.pass ? "ok" : "err");
        res.textContent = r.pass ? T.passed(r.score) + (r.xp ? " · " + T.got(r.xp) : "") + (r.streak ? " · " + T.streak(r.streak) : "") : T.need(r.need);
        if (r.pass) { const c = V.querySelector("#rdCheck"); c.disabled = true; c.textContent = T.done; }
      }
    };
    if (a.st === "done") { const c = V.querySelector("#rdCheck"), res = V.querySelector("#rdRes"); if (c) { c.disabled = true; c.textContent = T.done; }
      (a.quiz || []).forEach((q, i) => { const box = V.querySelector(`.rdq[data-qi="${i}"]`); if (!box || !q.a) return; box.querySelectorAll(".o").forEach((o) => { if (o.dataset.o === q.a) o.classList.add("ok"); o.disabled = true; }); const x = box.querySelector(".rdx"); if (q.x) { x.hidden = false; x.textContent = q.x; } });
      if (res) res.textContent = ""; }
  };

  views.vocab = async () => {
    css(); let q = "", lv = "", st = "";
    const draw = async () => {
      const R = await api(`/api/me/vocab?q=${encodeURIComponent(q)}&lv=${lv}&st=${st}`); if (!R.ok) return off();
      V.innerHTML = top(T.words, `<button class="btn soft sm" type="button" data-lgo='["mag"]'>${esc(T.mag)}</button>`)
        + `<p class="muted" id="vcTot">${esc(T.total(R.total, R.due, R.learned))}</p>`
        + `<div class="card" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input class="f" id="vcQ" type="search" placeholder="${esc(T.search)}" aria-label="${esc(T.search)}" value="${esc(q)}" style="flex:1;min-width:160px">
          <select class="f" id="vcLv" aria-label="${esc(T.all)}" style="max-width:150px"><option value="">${esc(T.all)}</option>${["A1", "A2", "B1", "B2", "C1"].map((l) => `<option ${l === lv ? "selected" : ""}>${l}</option>`).join("")}</select>
          <select class="f" id="vcSt" aria-label="${esc(T.stAll)}" style="max-width:170px"><option value="">${esc(T.stAll)}</option><option value="due" ${st === "due" ? "selected" : ""}>${esc(T.stDue)}</option><option value="learned" ${st === "learned" ? "selected" : ""}>${esc(T.stLearned)}</option></select>
          ${R.due ? `<button class="btn navy sm" type="button" id="vcRev">${esc(T.review)} (${R.due})</button>` : ""}</div>`
        + (R.items.length ? `<div class="vcl" id="vcList">${R.items.map((v) => `<div class="card vci" data-vid="${v.id}"><div><b class="de" lang="de" dir="ltr">${lemmaHtml({ g: v.info.g, l: v.lemma })}</b>${v.info.pl ? ` <span class="muted de" lang="de" dir="ltr">(${esc(v.info.pl)})</span>` : ""} – ${esc(meaning(v.info))}
            ${v.sentence ? `<p class="vcs de" lang="de" dir="ltr">${esc(v.sentence)}</p>` : ""}${v.title ? `<p class="small muted" style="margin:2px 0 0">${esc(T.from)} <bdi lang="de">${esc(v.title)}</bdi></p>` : ""}</div>
            <div style="display:flex;gap:6px"><button type="button" class="btn soft sm" data-vsay="${esc(v.lemma)}" aria-label="${esc(T.say)}">${icon("volume")}</button><button type="button" class="btn soft sm" data-vdel="${v.id}">${esc(T.del)}</button></div></div>`).join("")}</div>`
          : `<div class="card muted" id="vcEmpty">${esc(T.noWords)}</div>`);
      const qi = V.querySelector("#vcQ"); let tmo = 0; qi.oninput = () => { clearTimeout(tmo); tmo = setTimeout(() => { q = qi.value.trim(); draw().then(() => { const n = V.querySelector("#vcQ"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }); }, 350); };
      V.querySelector("#vcLv").onchange = (e) => { lv = e.target.value; draw(); };
      V.querySelector("#vcSt").onchange = (e) => { st = e.target.value; draw(); };
      V.onclick = async (e) => {
        const s = e.target.closest("[data-vsay]"); if (s) return say(s.dataset.vsay);
        const d = e.target.closest("[data-vdel]"); if (d) { await post("/api/me/vocab/del", { id: +d.dataset.vdel }); return draw(); }
        if (e.target.closest("#vcRev")) return review();
      };
    };
    // review: the due words one by one, meaning hidden until asked; «knew it» moves the word up a box (1, 2, 4, 8 … days)
    const review = async () => {
      const R = await api("/api/me/vocab?st=due"); let i = 0; const list = R.items || [];
      const show = () => { if (i >= list.length) { V.innerHTML = top(T.words) + `<div class="card" id="vcFin">${esc(T.fin)}</div><p><button class="btn soft" type="button" id="vcBack">${esc(T.words)}</button></p>`; V.onclick = (e) => { if (e.target.closest("#vcBack")) draw(); }; return; }
        const v = list[i]; V.innerHTML = top(T.words) + `<div class="card" id="vcCard" style="text-align:center"><p class="small muted">${i + 1} / ${list.length}</p><h3 class="de" lang="de" dir="ltr" style="font-size:1.6rem">${lemmaHtml({ g: v.info.g, l: v.lemma })}</h3>${v.sentence ? `<p class="vcs de" lang="de" dir="ltr">${esc(v.sentence)}</p>` : ""}
          <p id="vcM" hidden><b>${esc(meaning(v.info))}</b></p><p><button class="btn soft" type="button" id="vcShow">${esc(T.show)}</button></p><p style="display:flex;gap:8px;justify-content:center"><button class="btn navy" type="button" data-k="1">${esc(T.know)}</button><button class="btn soft" type="button" data-k="0">${esc(T.dont)}</button></p></div>`;
        V.onclick = async (e) => { if (e.target.closest("#vcShow")) { V.querySelector("#vcM").hidden = false; return; } const k = e.target.closest("[data-k]"); if (!k) return;
          await post("/api/me/vocab/review", { id: v.id, ok: k.dataset.k === "1" }); i++; show(); }; };
      show();
    };
    await draw();
  };
  return { views, labels: T };
};
