"""Patches applied to every band's app.js (A1, A2, B1, B2) when building dist/.
Each patch must match exactly once, otherwise the build stops."""
import re

# Transcript follows the video.
# - Line times come from /band<N>/timing.json (aligned to the caption words, start + end with
#   10 ms precision); the rounded whole-second times in book-data.js are only the fallback.
# - The active line is the last one whose start has been reached (binary search, 100 ms tick).
#   YouTube reports the play position in steps, so between two reports the position is
#   extrapolated from the clock while the video plays (never more than 1 s past a report).
# - Scroll only when the active line changes and leaves the visible band; pause following
#   for 8 s whenever the reader scrolls or touches the transcript.
NEW_POLL = r'''function startPoll(ch) {
    clearInterval(pollTimer);
    const T = ch.transcript, LEAD = 0.1;
    let last = -1, rep = -1, repAt = 0;
    pollTimer = setInterval(() => {
      const box = $(".transcript");
      if (box && !box._egUser) {
        box._egUser = true;
        const pause = () => { box._egUntil = Date.now() + 8000; };
        ["wheel", "touchstart", "touchmove", "pointerdown", "keydown"].forEach(ev => box.addEventListener(ev, pause, { passive: true }));
      }
      if (!player || !player.getCurrentTime) return;
      let t = +player.getCurrentTime() || 0; const now = performance.now();
      const playing = player.getPlayerState && player.getPlayerState() === 1;
      if (t !== rep) { rep = t; repAt = now; }
      else if (playing) t = rep + Math.min(1, (now - repAt) / 1000) * ((player.getPlaybackRate && player.getPlaybackRate()) || 1);
      let lo = 0, hi = T.length - 1, idx = -1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (+T[m].t <= t + LEAD) { idx = m; lo = m + 1; } else hi = m - 1; }
      const segs = $$(".seg");
      if (idx === last && (idx < 0 || (segs[idx] && segs[idx].classList.contains("on")))) return;
      if (segs[last]) segs[last].classList.remove("on");
      last = idx;
      if (idx < 0 || !segs[idx]) return;
      const el = segs[idx]; el.classList.add("on");
      if (!follow || !box || Date.now() < (box._egUntil || 0) || box.scrollHeight <= box.clientHeight) return;
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
      const h = Math.min(el.offsetHeight, box.clientHeight - 60);
      if (top < box.scrollTop + 30 || top + h > box.scrollTop + box.clientHeight - 30) {
        const target = Math.max(0, top - Math.max(30, Math.min(box.clientHeight / 3, box.clientHeight - h - 30)));
        box.scrollTo({ top: target, behavior: Math.abs(target - box.scrollTop) > box.clientHeight ? "auto" : "smooth" });
      }
    }, 100);
  }
  '''

PATTERN = re.compile(r"function startPoll\(ch\) \{.*?\n  (?=function stopPlayer\(\))", re.S)

# Load the precise timings once (static file of the band; ignored when missing or not matching).
TIMING_ANCHOR = "const B = window.BOOK, CH = B.chapters, KEY = "
TIMING_LOADER = r'''
  if (!CH.some(ch => (ch.transcript || []).some(s => s.e != null)))
    fetch("/band" + B.book.no + "/timing.json").then(r => r.ok ? r.json() : null).then(j => {
      if (!j || !j.chapters) return;
      CH.forEach(ch => { const x = j.chapters[ch.kap]; if (x && ch.transcript && x.n === ch.transcript.length && x.video === ch.video_id) ch.transcript.forEach((s, i) => { s.t = x.t[i]; s.e = x.e[i]; }); });
      document.querySelectorAll(".seg[data-i] .ts").forEach(b => { const m = location.hash.match(/^#k(\d+)/), ch = m && CH.find(c => c.kap == m[1]), s = ch && ch.transcript[b.closest(".seg").dataset.i]; if (s) { b.dataset.t = s.t; b.textContent = Math.floor(s.t / 60) + ":" + String(Math.floor(s.t % 60)).padStart(2, "0"); } });
    }).catch(() => {});'''

# Progress sync with the account (server copy per licence key and book), merged on the device.
SAVE_OLD = 'const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: keep in memory */ } };'
SAVE_NEW = r"""const save = () => { S._t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: keep in memory */ } if (window.__egSync) window.__egSync(); };
  // ---------- progress sync: every device of this licence sees the same progress ----------
  (function () {
    if (location.protocol === "file:") return;
    const URL_ = "/api/progress?band=" + B.book.no, MAPS = ["ex", "cards", "notes", "opened", "cando", "done"];
    let timer = null, dirty = false, ready = false;
    const merge = (older, newer) => { const o = Object.assign({}, older, newer); MAPS.forEach(k => { o[k] = Object.assign({}, older[k] || {}, newer[k] || {}); }); o._t = Math.max(older._t || 0, newer._t || 0); return o; };
    const push = (beacon) => {
      if (!dirty || !ready) return; dirty = false;
      const body = JSON.stringify({ data: S, updated: S._t || Date.now() });
      if (beacon && navigator.sendBeacon && navigator.sendBeacon(URL_, new Blob([body], { type: "application/json" }))) return;
      return fetch(URL_, { method: "PUT", headers: { "Content-Type": "application/json" }, body, keepalive: body.length < 60000 }).then(r => { if (!r.ok && r.status !== 401 && r.status !== 403) dirty = true; }).catch(() => { dirty = true; });
    };
    window.__egSync = () => { dirty = true; clearTimeout(timer); timer = setTimeout(() => push(false), 4000); };
    window.__egPush = () => { clearTimeout(timer); return push(false) || Promise.resolve(); };   // before the reader goes on to the next step of the day
    addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") push(true); });
    addEventListener("pagehide", () => push(true));
    addEventListener("online", () => { if (dirty) push(false); });
    fetch(URL_, { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => {
      ready = true; if (!j || !j.ok) return;
      // another licence signed in on this browser: park the earlier student's copy (nothing is lost) and never merge it
      let swapped = false;
      if (j.who) { if (S._who && S._who !== j.who) { try { localStorage.setItem(KEY + "@" + S._who, JSON.stringify(S)); } catch (e) {}
          let st = null; try { st = JSON.parse(localStorage.getItem(KEY + "@" + j.who)); localStorage.removeItem(KEY + "@" + j.who); } catch (e) {}
          Object.keys(S).forEach(k => delete S[k]); Object.assign(S, st || {}); MAPS.forEach(k => { S[k] = S[k] || {}; }); swapped = true; }
        S._who = j.who; }
      const local = S._t || 0, server = j.data;
      if (server && typeof server === "object") {
        const m = local >= (j.updated || 0) ? merge(server, S) : merge(S, server);
        const changedLocal = JSON.stringify(m) !== JSON.stringify(S), changedServer = JSON.stringify(m) !== JSON.stringify(server);
        Object.keys(S).forEach(k => delete S[k]); Object.assign(S, m);
        MAPS.forEach(k => { S[k] = S[k] || {}; });
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
        if (changedServer) { dirty = true; push(false); }
        if ((changedLocal || swapped) && typeof route === "function") try { route(); } catch (e) {}
      } else { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (local) { dirty = true; push(false); } if (swapped && typeof route === "function") try { route(); } catch (e) {} }
    }).catch(() => { ready = true; });
  })();"""
NOTICE_OLD = "All progress is saved in this browser only (localStorage). Clearing your browser data deletes it. You can export a backup file and import it on another device."
NOTICE_NEW = "Your progress is saved in this browser and synced to your licence, so it appears on every device where you open your books. You can also export a backup file."


ORDER_OLD = 'ok = [it.answer, ...(it.alt || [])].some(a => norm(a) === norm(s)); why = ok ? "" : "Lösung: " + it.answer;'
ORDER_NEW = ('const nums = $$(".built .chip", item).map(c => (c.textContent.match(/^\\s*\\((\\d+)\\)/) || [])[1] || "?").join("-"); '
             'ok = [it.answer, ...(it.alt || [])].some(a => norm(a) === norm(s) || (/^\\d+(\\s*[–-]\\s*\\d+)+$/.test(String(a).trim()) && String(a).trim().replace(/\\s*[–-]\\s*/g, "-") === nums)); '
             'why = ok ? "" : "Lösung: " + it.answer;')


# Start tab: chapters whose editorial intro has no "format" / "before_watch" (books 11-16) made tStart throw, so the
# chapter opened on an empty tab. Code fix only: no list instead of a crash, no "Format:" line without a format.
START_FIX = [
    ('<p class="notice"><b>Format:</b> ${esc(m.format)}', '<p class="notice">${m.format ? `<b>Format:</b> ${esc(m.format)}` : ""}'),
    ('<ol>${m.before_watch.map(p => `<li>${esc(p)}</li>`).join("")}</ol>', '<ol>${(m.before_watch || []).map(p => `<li>${esc(p)}</li>`).join("")}</ol>'),
    # books 11-16 list the speakers as {name, role}: the Start tab said «[object Object], [object Object]»
    ('esc(m.speakers.join(", "))', 'esc(m.speakers.map(x => (x && x.name) || x).join(", "))'),
]

# marking (24 Dec): a question mark that is a chip of its own left a space at the end, so «hast du Geschwister ?» was marked wrong;
# a dash between the parts of an answer is no word either. More than one order can be right (reader.js DabeiOrd: numbers of the chips).
MARK_FIX = [
    ('.replace(/[.!?,;:„“"\'’]/g, "").replace(/\\s+/g, " ");', '.replace(/[.!?,;:„“"\'’]/g, "").replace(/(^|\\s)[–-]+(?=\\s|$)/g, " ").replace(/\\s+/g, " ").trim();'),
    ('=== nums)); why = ok ? "" : "Lösung: "', '=== nums)) || !!(window.DabeiOrd && window.DabeiOrd(id, i, $$(".built .chip", item).map(c => c.dataset.src).join("-"))); why = ok ? "" : "Lösung: "'),
    # gaps (reader.js DabeiGap): «rufe … an» belongs to two gaps, «gern / gerne» are two answers, «tuer» is «Tür», open questions get a model answer
    ('answers: [String(q.a)] })) }; }', 'answers: [String(q.a)], quick: q.q })) }; }'),
    ('if (!good) ok = false; });\n            why = (ok ? "" : "Lösung: " + ins.map((_, k) => accepted(it, k, ins.length)[0]).join(" … ") + ". ")',
     'if (!good) ok = false; });\n            const dg = !ok && window.DabeiGap ? window.DabeiGap(it, ins.map(x => x.value)) : null;\n'
     '            if (dg) { ok = dg.ok; ins.forEach((inp, k) => { const g = ok || !!dg.good[k]; inp.classList.toggle("right", g); inp.classList.toggle("wrong", !g && !dg.open); }); }\n'
     '            if (dg && dg.open) { fb.className = "fb"; fb.innerHTML = `Mögliche Antwort: <b>${esc(dg.sol)}</b>${it.explain ? `<span class="why">${esc(it.explain)}</span>` : ""}`; return; }\n'
     '            why = (ok ? "" : "Lösung: " + (dg ? dg.sol : ins.map((_, k) => accepted(it, k, ins.length)[0]).join(" … ")) + ". ")'),
    # the right choice was nearly always a): the choices are mixed, the same way at every visit
    ('${it.options.map((o, j) => `<button class="opt" data-j="${j}" aria-pressed="false">${"abcdef"[j]}) ', '${mixOpts(it.options, id + i).map(({ o, j }, k) => `<button class="opt" data-j="${j}" aria-pressed="false">${"abcdef"[k]}) '),
    # «Prüfen» with nothing filled in saved 0/n and counted the exercise as done (a «no article» gap may stay empty)
    ('      chk.onclick = () => {\n        let got = 0, max = 0;\n',
     '      chk.onclick = () => {\n        if (!$$(\'.opt[aria-pressed="true"]\', sec).length && !$$("input.gap", sec).some(x => x.value.trim()) && !$$(".built .chip", sec).length && !$$("select", sec).some(x => x.value)\n'
     '          && !(ex.type === "gap" && ex.items.some(it => (it.answers || []).flat().some(a => /^\\s*[–-]?\\s*$|nothing|kein Artikel/i.test(String(a)))))) { $(".score", sec).textContent = "Bitte zuerst antworten."; say("Bitte zuerst antworten."); return; }\n'
     '        let got = 0, max = 0;\n'),
    ('  const EXDATA = new Map();\n', '  function mixOpts(opts, key) { let h = 2166136261; for (const c of String(key) + opts[0]) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;\n'
     '    const r = opts.map((o, j) => ({ o, j })), n = /^(alle|beide.*|both.*|all of.*|none.*|kein[es]* (von|davon).*)$/i.test(String(opts[opts.length - 1]).trim()) ? r.length - 1 : r.length;\n'
     '    for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = (h ^ (h >>> 13)) >>> 0; const k = h % (i + 1); [r[i], r[k]] = [r[k], r[i]]; } return r; }\n'
     '  const EXDATA = new Map(); // choices mixed\n'),
]

def patch_marks(js: str) -> str:
    for a, b in MARK_FIX:
        if b in js: continue
        if js.count(a) != 1: raise SystemExit(f"app.js marking patch: expected 1 match, got {js.count(a)}: {a[:60]}")
        js = js.replace(a, b)
    return js

def patch(js: str) -> str:
    n = len(PATTERN.findall(js))
    if n != 1:
        raise SystemExit(f"app.js transcript patch: expected 1 match, got {n}")
    js = PATTERN.sub(lambda m: NEW_POLL, js)
    if "/timing.json" not in js:
        if js.count(TIMING_ANCHOR) != 1:
            raise SystemExit("app.js timing patch: anchor not found exactly once")
        i = js.index(TIMING_ANCHOR)
        j = js.index("\n", i)
        js = js[:j] + TIMING_LOADER + js[j:]
    if js.count("player.seekTo(t, true)") == 1:
        js = js.replace("player.seekTo(t, true)", "player.seekTo(Math.max(0, t - 0.15), true)")
    if "window.__egSync" not in js:
        if js.count(SAVE_OLD) != 1:
            raise SystemExit("app.js sync patch: save() not found exactly once")
        js = js.replace(SAVE_OLD, SAVE_NEW)
    js = js.replace(NOTICE_OLD, NOTICE_NEW)
    # German tab names in links (#k1/grammatik) open the right tab
    js = js.replace('if (ch) return renderChapter(ch, m[2] || "start"); }', 'if (ch) return renderChapter(ch, ({ grammatik: "grammar", wortschatz: "words", uebungen: "practice", "übungen": "practice", sprechen: "speak", transkript: "video" })[(m[2] || "").toLowerCase()] || m[2] || "start"); }')
    # unique names for the gap fields (every sentence has its own "Lücke 1")
    js = js.replace('aria-label="Lücke ${k}"', 'aria-label="Satz ${i + 1}, Lücke ${k}"')
    # a real space after the article chip, so copied words and screen readers get "die Laune", not "dieLaune"
    js = js.replace('`<span class="art ${a}">${a}</span>` : ""', '`<span class="art ${a}">${a}</span> ` : ""')
    # the reader layer (/_dabei/reader.js) draws the page again after switching the explanation language
    if "window.__eg = " not in js:
        if js.count("updateDue(); route();") != 1:
            raise SystemExit("app.js hook patch: 'updateDue(); route();' not found exactly once")
        js = js.replace("updateDue(); route();", "window.__eg = { B, CH, get S() { return S; }, save, route, nav }; updateDue(); route();")
    # every book of every level said "der A1-Playlist"
    js = js.replace("der A1-Playlist", "der ${String(B.book.code).slice(0, 2)}-Playlist")
    # natural recorded voices instead of the browser voice (book_voice.py + reader.js DabeiSay); the platform voice when a text has no recording
    js = js.replace('const canTTS = "speechSynthesis" in window;', 'const canTTS = true;')
    js = js.replace("function speak(t) {\n    if (!canTTS) return; speechSynthesis.cancel();",
                    "function speak(t) {\n    if (window.DabeiSay && window.DabeiSay(t)) return; if (window.DSpeak) return DSpeak.speak([[\"N\", t.replace(/\\(.*?\\)/g, \"\")]], 0.9); if (!(\"speechSynthesis\" in window)) return; speechSynthesis.cancel();")
    js = js.replace('aria-label="Aussprache (Computerstimme)"', 'aria-label="Aussprache anhören"')
    # «order» exercises whose answer is a numbered order ("2 – 4 – 1 – 5 – 3", the chips start with "(2) …"): compare the
    # numbers of the chips the student placed; before, even the right order was marked wrong (band 1, Kapitel 2, Übung 7)
    js = js.replace(ORDER_OLD, ORDER_NEW)
    for a, b in START_FIX: js = js.replace(a, b)
    # a card taken off is kept as 0, so that the other devices and the server take it off too (they join entry by entry)
    for a, b in CARDS_OFF: js = js.replace(a, b)
    js = patch_marks(js)
    js = patch_tries(js)
    return js.replace("setInterval(chk, 5 * 60e3); chk();", "setInterval(chk, 30 * 60e3);")


# The trainer sees which answers were wrong and how often an exercise was tried; the student sees which exercises of the chapter are still open.
# S.ex[id] = {got, max, at, n: tries, f: points of the first try}; S.er[id] = {w: [[question, given, right]], at, ok: 1 = right in the last try}
TRIES = [
    ('MAPS = ["ex", "cards",', 'MAPS = ["ex", "er", "cards",'),
    ('        let got = 0, max = 0;\n        $$(".item", sec)', '        let got = 0, max = 0; const WR = [];\n        $$(".item", sec)'),
    ('max++; if (ok) got++;', 'max++; if (ok) got++; else WR.push(wrongOf(ex, i, item));'),
    ('S.ex[id] = { got, max, at: Date.now() }; save();', """const was = S.ex[id], er = S.er = S.er || {}; S.ex[id] = { got, max, at: Date.now(), n: (was ? was.n || 1 : 0) + 1, f: was ? (was.f == null ? was.got : was.f) : got };
        if (WR.length) er[id] = { w: WR.slice(0, 8), at: Date.now() }; else if (er[id]) er[id] = { w: er[id].w, at: Date.now(), ok: 1 }; save();"""),
    ('  function checkDone(ch) {', r"""  /** a wrong answer for the trainer: question, what the student answered, the right answer */
  function wrongOf(ex, i, item) {
    const it = (ex.items || [])[i] || {}, cut = x => String(x == null ? "" : x).replace(/\s+/g, " ").trim().slice(0, 140), sel = $('.opt[aria-pressed="true"]', item); let q = it.q, a = "", r = "";
    if (ex.type === "mc") { a = sel ? it.options[+sel.dataset.j] : ""; r = it.options[it.answer]; }
    else if (ex.type === "tf") { a = sel ? (sel.dataset.j === "1" ? "richtig" : "falsch") : ""; r = it.answer ? "richtig" : "falsch"; }
    else if (ex.type === "gap") { const ins = $$("input.gap", item), v = ins.map(x => x.value.trim()); a = v.some(Boolean) ? v.map(x => x || "–").join(" … ") : ""; r = ins.map((_, k) => accepted(it, k, ins.length)[0]).join(" … "); }
    else if (ex.type === "order") { q = (it.words || []).join(" / "); a = $$(".built .chip", item).map(c => c.textContent).join(" "); r = it.answer; }
    else if (ex.type === "match") { q = ex.pairs[i][0]; a = $("select", item).value; r = ex.pairs[i][1]; }
    return [cut(q), cut(a), cut(r)];
  }
  function checkDone(ch) {"""),
]


def patch_tries(js: str) -> str:
    if "function wrongOf(" in js: return js
    for a, b in TRIES:
        assert js.count(a) == 1, (a, js.count(a)); js = js.replace(a, b)
    return js


CARDS_OFF = [("if (S.cards[id]) delete S.cards[id]; else", "if (S.cards[id]) S.cards[id] = 0; else"), ("() => { delete S.cards[b.dataset.id]; save();", "() => { S.cards[b.dataset.id] = 0; save();"),
             ("if (!Object.keys(S.cards).length) {", "if (!Object.values(S.cards).some(Boolean)) {"), ("Object.values(S.cards).forEach(c => c.due = 0);", "Object.values(S.cards).forEach(c => { if (c) c.due = 0; });"),
             ("Object.keys(S.cards).filter(id => findVocab(id)", "Object.keys(S.cards).filter(id => S.cards[id] && findVocab(id)")]

# Reserve space for scene images inside the transcript so lazy loading does not shift the lines.
CSS_ADD = "\n.tframe img{aspect-ratio:16/9;object-fit:cover;background:rgba(127,127,127,.15)}\n.transcript{overscroll-behavior:contain}\n"


def patch_css(css: str) -> str:
    # the platform and the reader layer are light: a phone in dark mode gave white text on the white buttons
    css = css.replace("@media (prefers-color-scheme: dark)", "@media not all")
    # one small copy of the fonts for all books (it was 500 KB again in every book)
    css = re.sub(r'url\("fonts/([\w-]+)\.ttf"\)', r'url("/_dabei/fonts/\1.woff2") format("woff2")', css)
    if "color-scheme:" not in css: css = ":root{color-scheme:only light}\n" + css
    return css if ".tframe img{aspect-ratio" in css else css + CSS_ADD
