// Interview simulator (section «interview»: the packages the admin opens it for, see «plan_access»).
// 1. choose an interview (call centre, Ausbildung, embassy, airport, university)
// 2. briefing: dress and room checklist, the student confirms formal dress, opens camera and microphone.
//    The camera picture only shows on this device (self view): it is never recorded, sent or stored.
// 3. the room: a virtual interviewer greets, asks every question aloud (our recorded voices, /voice/), the student
//    answers by voice (recorded per answer, max time per question), the interviewer reacts and closes the interview.
// 4. report: per answer what was understood (Whisper), the recruiter's scores and tips (/api/me/interview), the
//    student's answer improved, and our model answer to listen to. Without AI the model answers and tips remain.
// The interviewer is drawn here (SVG, moves, blinks, speaks). A paid live-avatar service can replace it later through
// the same three calls (mount, say, listen): see AVATARS below. Nothing paid is used now.
window.DDInterview = (ctx) => {
  const { V, lang, esc, icon, top, uid } = ctx;
  const T3 = (o) => (o && (o[lang] || o.en || o.ar)) || "";
  const L = {
    ar: { open: "افتح الدليل", noCamX: "الكاميرا مش شغّالة على الجهاز ده. ممكن تكمّل بالمايك بس.", name: "محاكي الإنترفيو", x: "إنترفيو حقيقي بالألماني قبل الإنترفيو الحقيقي: محاوِر بيسألك بصوته، إنت بتجاوب بصوتك والكاميرا مفتوحة، وفي الآخر تقرير بنقاط قوتك وأخطائك وإجابة أحسن.", sim: "دي محاكاة للتدريب: المحاوِر شخصية افتراضية، والأسئلة مكتوبة من خبرتنا بالإنترفيوهات الحقيقية.", q: "سؤال", min: "دقيقة", prep: "جهّز نفسك", best: "أحسن نتيجة", brief: "قبل ما تدخل", dressT: "اللبس والمكان", conf: "أنا لابس لبس رسمي وفي مكان هادي", cam: "افتح الكاميرا والمايك", camOn: "الكاميرا شغّالة", camX: "صورتك بتظهر على جهازك بس: مش بتتسجّل ولا بتتبعت ولا بتتحفظ. إجاباتك الصوتية بس هي اللي بتتبعت عشان التقييم.", noCam: "مفيش كاميرا؟ كمّل بالمايك بس", needMic: "محتاجين إذن المايك عشان تجاوب. افتح الإذن من إعدادات المتصفح وجرّب تاني.", noMic: "مفيش مايك على الجهاز ده. وصّل مايك أو سماعة بمايك، أو افتح الإنترفيو من موبايلك، وجرّب تاني.", enter: "ادخل غرفة الإنترفيو", hear: "Ja, ich höre Sie gut.", your: "دورك: جاوب دلوقتي", get: "جهّز نفسك…", rec: "بيسجّل", done: "خلّصت إجابتي", rep: "كرّر السؤال", end: "إنهاء الإنترفيو", endQ: "تنهي الإنترفيو دلوقتي؟", sub: "الترجمة", repT: "تقرير الإنترفيو", overall: "التقييم العام", wait: "بنحلّل إجاباتك…", noAI: "التقييم الآلي مش متاح دلوقتي. قارن إجابتك بالإجابة النموذجية والنصايح.", heard: "اللي فهمناه من كلامك", model: "إجابة نموذجية", better: "إجابتك بشكل أحسن", tips: "نصايح", corr: "تصحيحات", why: "بيختبروا إيه", again: "إنترفيو تاني بنفس الأسئلة", other: "إنترفيو تاني", content: "المحتوى", german: "الألماني", polite: "الأسلوب", v: { strong: "قوي: جاهز للإنترفيو", ok: "كويس: محتاج تدريب بسيط", weak: "محتاج تدريب أكتر" }, skip: "ماتسجّلش إجابة", listen: "اسمع", lock: "محاكي الإنترفيو متاح في باقات مختارة.", slow: "النت بطيء: بنكمّل رفع إجاباتك…" },
    en: { open: "Open the guide", noCamX: "The camera is not available on this device. You can continue with the microphone only.", name: "Interview simulator", x: "A real German interview before the real one: an interviewer asks you aloud, you answer by voice with your camera on, and at the end a report shows your strengths, your mistakes and a better answer.", sim: "This is a training simulation: the interviewer is a virtual character; the questions are written from our experience of real interviews.", q: "questions", min: "min", prep: "Prepare", best: "Best result", brief: "Before you go in", dressT: "Clothes and room", conf: "I am dressed formally and in a quiet place", cam: "Open camera and microphone", camOn: "Camera is on", camX: "Your picture only shows on your device: it is never recorded, sent or stored. Only your spoken answers are sent for feedback.", noCam: "No camera? Continue with the microphone only", needMic: "We need microphone access for your answers. Allow it in the browser settings and try again.", noMic: "No microphone was found on this device. Connect one (a headset works) or open the interview on your phone, then try again.", enter: "Enter the interview room", hear: "Ja, ich höre Sie gut.", your: "Your turn: answer now", get: "Get ready…", rec: "Recording", done: "I have finished my answer", rep: "Repeat the question", end: "End the interview", endQ: "End the interview now?", sub: "Translation", repT: "Interview report", overall: "Overall", wait: "Analysing your answers…", noAI: "Automatic feedback is not available right now. Compare your answer with the model answer and the tips.", heard: "What we understood", model: "Model answer", better: "Your answer, improved", tips: "Tips", corr: "Corrections", why: "What it tests", again: "Same interview again", other: "Another interview", content: "Content", german: "German", polite: "Manner", v: { strong: "Strong: ready for the interview", ok: "Good: needs a little practice", weak: "Needs more practice" }, skip: "No answer recorded", listen: "Listen", lock: "The interview simulator is part of selected packages.", slow: "Slow connection: still uploading your answers…" },
    de: { open: "Ratgeber öffnen", noCamX: "Die Kamera ist auf diesem Gerät nicht verfügbar. Du kannst nur mit dem Mikrofon weitermachen.", name: "Interview-Simulator", x: "Ein echtes Vorstellungsgespräch auf Deutsch vor dem echten: Ein Interviewer fragt laut, du antwortest mit Stimme und Kamera, am Ende zeigt ein Bericht Stärken, Fehler und eine bessere Antwort.", sim: "Das ist eine Trainings-Simulation: Der Interviewer ist eine virtuelle Figur; die Fragen beruhen auf unserer Erfahrung mit echten Gesprächen.", q: "Fragen", min: "Min.", prep: "Vorbereiten", best: "Bestes Ergebnis", brief: "Bevor es losgeht", dressT: "Kleidung und Raum", conf: "Ich bin formell gekleidet und an einem ruhigen Ort", cam: "Kamera und Mikrofon öffnen", camOn: "Kamera ist an", camX: "Dein Bild erscheint nur auf deinem Gerät: Es wird nie aufgenommen, gesendet oder gespeichert. Nur deine gesprochenen Antworten gehen zur Auswertung.", noCam: "Keine Kamera? Nur mit Mikrofon weiter", needMic: "Für die Antworten brauchen wir das Mikrofon. Bitte im Browser erlauben und erneut versuchen.", noMic: "Auf diesem Gerät wurde kein Mikrofon gefunden. Schließe eins an (ein Headset reicht) oder öffne das Interview auf dem Handy und versuche es erneut.", enter: "Den Gesprächsraum betreten", hear: "Ja, ich höre Sie gut.", your: "Du bist dran: jetzt antworten", get: "Gleich geht's los…", rec: "Aufnahme", done: "Antwort fertig", rep: "Frage wiederholen", end: "Gespräch beenden", endQ: "Das Gespräch jetzt beenden?", sub: "Übersetzung", repT: "Gesprächsbericht", overall: "Gesamt", wait: "Deine Antworten werden ausgewertet…", noAI: "Die automatische Auswertung ist gerade nicht verfügbar. Vergleiche mit der Musterantwort und den Tipps.", heard: "Das haben wir verstanden", model: "Musterantwort", better: "Deine Antwort, verbessert", tips: "Tipps", corr: "Korrekturen", why: "Was geprüft wird", again: "Dasselbe Gespräch noch einmal", other: "Anderes Gespräch", content: "Inhalt", german: "Deutsch", polite: "Auftreten", v: { strong: "Stark: bereit für das Gespräch", ok: "Gut: noch etwas üben", weak: "Mehr Übung nötig" }, skip: "Keine Antwort aufgenommen", listen: "Anhören", lock: "Der Interview-Simulator ist Teil ausgewählter Pakete.", slow: "Langsame Verbindung: Antworten werden noch hochgeladen…" },
  }[lang] || {};
  let BANK = null;
  const bank = () => BANK || fetch("/learn/lv/paid/interview.json", { credentials: "same-origin" }).then((r) => { if (!r.ok) throw new Error(L.lock); return r.json(); }).then((b) => (BANK = b));
  const PK = "dd_iv_u" + uid, prog = () => { try { return JSON.parse(localStorage.getItem(PK) || "{}"); } catch { return {}; } };
  const save = (id, sc) => { const p = prog(), o = p[id] || { n: 0, best: 0 }; o.n++; o.last = sc; o.best = Math.max(o.best || 0, sc || 0); p[id] = o; try { localStorage.setItem(PK, JSON.stringify(p)); } catch {} };
  const back = (to) => `<button type="button" class="btn soft sm" data-ivgo='${esc(JSON.stringify(to))}'>${icon("arrow-left")} ${lang === "ar" ? "رجوع" : lang === "de" ? "Zurück" : "Back"}</button>`;

  // ------------------------------------------------------------------ the interviewer (drawn here; replaceable)
  const CSS = `#ivRoom{position:fixed;inset:0;z-index:3000;background:#0B1222;color:#fff;display:flex;flex-direction:column;font-family:inherit}
#ivRoom .ivTop{display:flex;align-items:center;gap:10px;padding:10px 14px;font-size:14px;background:rgba(0,0,0,.35)}#ivRoom .ivTop b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ivRoom .ivDot{width:10px;height:10px;border-radius:50%;background:#EF4444;display:inline-block;animation:ivBl 1s infinite}@keyframes ivBl{50%{opacity:.25}}
#ivRoom .ivStage{position:relative;flex:1;min-height:0;overflow:hidden;background:linear-gradient(180deg,#DCE6F2 0%,#C9D6E6 62%,#8C6A4F 62%,#7A5B43 100%)}
#ivRoom .ivWin{position:absolute;top:7%;left:6%;width:30%;height:38%;background:linear-gradient(180deg,#BFE3FF,#E9F6FF);border:6px solid #F4F7FB;box-shadow:0 0 0 2px #B8C4D3}
#ivRoom .ivShelf{position:absolute;top:12%;right:5%;width:22%;height:34%;background:repeating-linear-gradient(180deg,#6B4F3A 0 6px,transparent 6px 33%),linear-gradient(90deg,#B45309 0 14%,#1D4ED8 14% 24%,#15803D 24% 36%,transparent 36% 44%,#9D174D 44% 56%,#CA8A04 56% 66%,transparent 66%);background-size:100% 100%,100% 27%;background-repeat:no-repeat,repeat-y}
#ivRoom .ivPlant{position:absolute;bottom:38%;left:3%;width:9%;aspect-ratio:1/2;background:radial-gradient(ellipse at 50% 30%,#16A34A 0 40%,transparent 41%),radial-gradient(ellipse at 30% 50%,#15803D 0 30%,transparent 31%),radial-gradient(ellipse at 70% 50%,#22C55E 0 30%,transparent 31%),linear-gradient(transparent 70%,#92400E 70%)}
#ivRoom .ivPhoto{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%}#ivRoom .ivStage.photo>.ivWin,#ivRoom .ivStage.photo>.ivShelf,#ivRoom .ivStage.photo>.ivPlant,#ivRoom .ivStage.photo>.ivDesk{display:none}
#ivRoom svg.ivAv{position:absolute;left:50%;bottom:0;transform:translateX(-50%);height:92%;max-width:96%}
#ivRoom .ivDesk{position:absolute;z-index:1;left:0;right:0;bottom:0;height:13%;background:linear-gradient(180deg,#5B4636,#3F3127);box-shadow:0 -4px 12px rgba(0,0,0,.25)}
#ivRoom .ivTag{position:absolute;z-index:2;left:12px;bottom:3%;background:rgba(11,18,34,.72);padding:6px 10px;border-radius:8px;font-size:13px;line-height:1.3}
#ivRoom .ivSelf{position:absolute;z-index:2;right:10px;top:10px;width:24%;max-width:150px;aspect-ratio:3/4;border-radius:10px;overflow:hidden;border:2px solid rgba(255,255,255,.8);background:#1F2937;box-shadow:0 6px 18px rgba(0,0,0,.4)}
#ivRoom .ivSelf video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
#ivRoom .ivCap{padding:10px 14px;min-height:64px;background:#111A2E;font-size:16px;line-height:1.5}#ivRoom .ivCap .tr{color:#9FB0CC;font-size:14px}
#ivRoom .ivBar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#0B1222}
#ivRoom .ivBar .btn{min-height:44px}#ivRoom .ivState{width:100%;text-align:center;font-size:14px;color:#FCD34D;min-height:20px}
#ivRoom .ivMeter{height:6px;border-radius:3px;background:#1F2937;overflow:hidden;width:100%;max-width:420px}#ivRoom .ivMeter i{display:block;height:100%;width:0;background:#F5B700;transition:width .25s linear}
.ivAv .ivHead{transform-origin:200px 250px;animation:ivSway 7s ease-in-out infinite}.ivAv .ivBody{animation:ivBreath 4.5s ease-in-out infinite}
@keyframes ivSway{0%,100%{transform:rotate(0)}30%{transform:rotate(1.6deg)}70%{transform:rotate(-1.2deg)}}@keyframes ivBreath{50%{transform:translateY(2px)}}
.ivAv .ivEyes{transform-origin:200px 178px;animation:ivBlink 4.2s infinite}@keyframes ivBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
.ivAv .ivMouth{transform-origin:200px 222px;transform:scaleY(.25)}.ivAv.talk .ivMouth{animation:ivTalk .26s ease-in-out infinite alternate}
@keyframes ivTalk{0%{transform:scaleY(.2)}45%{transform:scaleY(.95)}70%{transform:scaleY(.45)}100%{transform:scaleY(.8)}}
.ivAv.nod .ivHead{animation:ivNod 2.6s ease-in-out infinite}@keyframes ivNod{0%,60%,100%{transform:rotate(0) translateY(0)}70%{transform:translateY(5px)}80%{transform:translateY(0)}88%{transform:translateY(4px)}}
.ivAv.talk .ivBrows{animation:ivBrow 1.8s ease-in-out infinite}@keyframes ivBrow{50%{transform:translateY(-3px)}}
@media (prefers-reduced-motion:reduce){.ivAv *{animation:none!important}.ivAv.talk .ivMouth{transform:scaleY(.7)}}
.ivBars{display:grid;gap:6px}.ivBars div{display:grid;grid-template-columns:90px 1fr 34px;gap:8px;align-items:center;font-size:13px}.ivBars span.b{height:8px;border-radius:4px;background:#E5E7EB;overflow:hidden}.ivBars span.b i{display:block;height:100%;background:var(--gold,#F5B700)}
.ivScore{font-size:42px;font-weight:800;line-height:1}.ivCk label{display:flex;gap:10px;align-items:flex-start;padding:6px 0}.ivCk input{width:20px;height:20px;flex:none;margin-top:2px}
.ivPrev{width:160px;aspect-ratio:3/4;border-radius:10px;background:#1F2937;overflow:hidden}.ivPrev video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}`;
  const style = () => { if (!document.getElementById("ivCss")) { const s = document.createElement("style"); s.id = "ivCss"; s.textContent = CSS; document.head.appendChild(s); } };
  // two interviewers: A (woman, voice kerstin) and B (man, voice thorsten)
  const svg = (who) => { const f = who === "A";
    const skin = f ? "#E8B996" : "#D9A27C", hair = f ? "#3B2416" : "#2A211B", suit = f ? "#1E3A5F" : "#2B2F38", shirt = f ? "#F8FAFC" : "#EAF2FB";
    return `<svg class="ivAv" viewBox="0 0 400 420" role="img" aria-label="${esc(f ? "Interviewerin" : "Interviewer")}" xmlns="http://www.w3.org/2000/svg">
<g class="ivBody">${f ? `<path d="M136 150 C 104 220 100 300 124 352 Q 200 376 276 352 C 300 300 296 220 264 150 Z" fill="${hair}"/>` : ""}
<path d="M70 420 C 74 345 112 312 160 300 L 240 300 C 288 312 326 345 330 420 Z" fill="${suit}"/>
<path d="M168 300 L 200 360 L 232 300 Z" fill="${shirt}"/>${f ? `<circle cx="200" cy="318" r="5" fill="#FCD34D"/><path d="M178 300 Q 200 322 222 300" stroke="#FCD34D" stroke-width="2" fill="none"/>` : `<path d="M193 306 L 207 306 L 211 318 L 200 372 L 189 318 Z" fill="#9B1C1C"/><path d="M193 306 L 207 306 L 204 316 L 196 316 Z" fill="#7F1D1D"/>`}
<path d="M160 300 L 200 360 L 178 410 Z M240 300 L 200 360 L 222 410 Z" fill="rgba(0,0,0,.18)"/>
<rect x="182" y="262" width="36" height="44" rx="14" fill="${skin}"/></g>
<g class="ivHead"><ellipse cx="200" cy="190" rx="66" ry="80" fill="${skin}"/>
<ellipse cx="134" cy="196" rx="10" ry="16" fill="${skin}"/><ellipse cx="266" cy="196" rx="10" ry="16" fill="${skin}"/>
${f ? `<path d="M132 190 C 126 120 160 100 200 102 C 246 100 278 126 268 196 C 262 160 244 138 214 132 C 190 150 160 150 140 160 Z" fill="${hair}"/>` : `<path d="M136 176 C 132 122 166 104 202 104 C 240 104 270 124 264 178 C 258 150 246 136 226 132 C 200 140 170 138 146 146 Z" fill="${hair}"/>`}
<g class="ivBrows" fill="${hair}"><rect x="158" y="158" width="28" height="5" rx="2.5"/><rect x="214" y="158" width="28" height="5" rx="2.5"/></g>
<g class="ivEyes"><ellipse cx="172" cy="178" rx="9" ry="7" fill="#fff"/><ellipse cx="228" cy="178" rx="9" ry="7" fill="#fff"/><circle cx="173" cy="178" r="4.6" fill="#3B2A1F"/><circle cx="229" cy="178" r="4.6" fill="#3B2A1F"/><circle cx="175" cy="176" r="1.4" fill="#fff"/><circle cx="231" cy="176" r="1.4" fill="#fff"/></g>
<path d="M200 186 C 196 200 194 206 200 208" stroke="rgba(120,60,30,.45)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<g class="ivMouth"><ellipse cx="200" cy="224" rx="17" ry="9" fill="#7F1D1D"/><rect x="186" y="215" width="28" height="5" rx="2" fill="#fff"/></g>
<path d="M181 219 Q 200 214 219 219" stroke="${f ? "#BE5A5A" : "#9A5B48"}" stroke-width="3" fill="none" stroke-linecap="round"/>
${f ? "" : `<path d="M150 212 C 160 252 240 252 250 212 C 246 262 154 262 150 212 Z" fill="rgba(60,40,30,.12)"/>`}</g></svg>`; };
  // AVATARS: a provider shows the interviewer and speaks a line. "local" is the drawn interviewer with our recorded
  // voices. A live-avatar service (video stream of a real-looking person) would be another entry with the same calls;
  // it needs a paid account and the owner's approval first, so none is wired.
  let ENV = null;   // loudness of every interviewer recording, 40 ms steps ("0"-"9"): tools/avatar_build.py
  const AVATARS = {
    // our own photo interviewer, one per track: a portrait of a person who does not exist (tools/avatar_build.py). Only the
    // triangles around the mouth and eyes are warped: the jaw opens with the loudness of the recording being played,
    // the eyes blink, the head moves a little while talking and nods while listening.
    photo: async (stage, who, face) => {
      const [D, env] = await Promise.all([fetch(`/app/avatar/${face}.json`).then((r) => { if (!r.ok) throw new Error("avatar"); return r.json(); }),
        ENV || (ENV = fetch("/app/avatar/env.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({})))]);
      const img = new Image(); img.src = `/app/avatar/${face}.webp`; await img.decode();
      const cv = document.createElement("canvas"); cv.className = "ivPhoto"; cv.width = D.w; cv.height = D.h; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", who === "A" ? "Interviewerin" : "Interviewer");
      stage.classList.add("photo"); stage.prepend(cv);
      const x = cv.getContext("2d"), P = D.p, N = P.length, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cx = P.reduce((a, p) => a + p[0], 0) / N, cy = P.reduce((a, p) => a + p[1], 0) / N;
      const moves = (i) => D.jaw[i] !== 0 || D.eye[i] != null, dyn = D.t.filter((t) => t.some(moves));
      const Q = P.map((p) => [p[0], p[1]]);
      let talking = false, listening = false, key = "", o = 0, run = true, nextBlink = performance.now() + 1500, blinkAt = -1, last = 0;
      const tri = (s, d) => {   // draw the source triangle s of the picture onto the destination triangle d
        const [[x0, y0], [x1, y1], [x2, y2]] = s, [[u0, v0], [u1, v1], [u2, v2]] = d, den = x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1);
        if (!den) return;
        const a = (u0 * (y1 - y2) + u1 * (y2 - y0) + u2 * (y0 - y1)) / den, c = (u0 * (x2 - x1) + u1 * (x0 - x2) + u2 * (x1 - x0)) / den, e = (u0 * (x1 * y2 - x2 * y1) + u1 * (x2 * y0 - x0 * y2) + u2 * (x0 * y1 - x1 * y0)) / den;
        const b = (v0 * (y1 - y2) + v1 * (y2 - y0) + v2 * (y0 - y1)) / den, dd = (v0 * (x2 - x1) + v1 * (x0 - x2) + v2 * (x1 - x0)) / den, f = (v0 * (x1 * y2 - x2 * y1) + v1 * (x2 * y0 - x0 * y2) + v2 * (x0 * y1 - x1 * y0)) / den;
        const mx = (u0 + u1 + u2) / 3, my = (v0 + v1 + v2) / 3, g = (px, py) => [px + (px - mx) * 0.04 + Math.sign(px - mx) * 0.4, py + (py - my) * 0.04 + Math.sign(py - my) * 0.4];   // a hair larger: no seams
        x.save(); x.beginPath(); x.moveTo(...g(u0, v0)); x.lineTo(...g(u1, v1)); x.lineTo(...g(u2, v2)); x.closePath(); x.clip(); x.transform(a, b, c, dd, e, f); x.drawImage(img, 0, 0); x.restore();
      };
      // smooth value noise (no per-frame jitter): the head and the camera drift like a person sitting still, never a
      // rotation of the whole picture, which moved the background with the face and looked like a puppet
      const NZ = Array.from({ length: 64 }, () => Math.random() * 2 - 1), nz = (v) => { const i = Math.floor(v), f = v - i, s = f * f * (3 - 2 * f); return NZ[i & 63] * (1 - s) + NZ[(i + 1) & 63] * s; };
      let ov = 0;   // the jaw is a damped spring: it opens quickly, closes a little slower, never flaps faster than speech
      const frame = (now) => {
        if (!run) return; requestAnimationFrame(frame);
        if (now - last < 33) return; const dt = Math.min(0.1, (now - (last || now)) / 1000) || 0.033; last = now; const t = now / 1000;
        // mouth: the loudness of the recording at this moment, averaged over ~80 ms (a soft syllable rhythm for a line without recording)
        let target = 0; const el = window.DSpeak && DSpeak.el;
        if (talking) {
          const e = ENV_V && ENV_V[key];
          if (e && el && !el.paused) { const i = Math.floor(el.currentTime / 0.04); const at = (k) => (k >= 0 && k < e.length ? +e[k] / 9 : 0); target = i < e.length ? (at(i - 1) + 2 * at(i) + at(i + 1)) / 4 : 0; }
          else if (!e) target = 0.3 + 0.25 * Math.max(0, nz(t * 6) + 0.3);
        }
        target = Math.pow(Math.min(1, target), 0.8) * 0.78;   // speech rarely opens the jaw fully
        const k = target > o ? 70 : 45, c = 2 * Math.sqrt(k) * 0.9;   // spring stiffness, slightly under-damped: lively but no wobble
        ov += (k * (target - o) - c * ov) * dt; o = Math.max(0, Math.min(1, o + ov * dt));
        if (now > nextBlink) { blinkAt = now; nextBlink = now + (Math.random() < 0.15 ? 350 : 2600 + Math.random() * 3600); }   // now and then a double blink
        const bt = (now - blinkAt) / 1000, b = bt < 0 ? 0 : bt < 0.07 ? bt / 0.07 : bt < 0.2 ? 1 - (bt - 0.07) / 0.13 : 0;   // a blink closes fast and opens slower
        // the camera: a slow drift of one or two pixels and a breath; a small nod while listening
        const nod = listening && !still ? Math.pow(Math.max(0, Math.sin(t * 1.6)), 8) * 2.5 : 0;
        const tx = still ? 0 : nz(t * 0.25) * 1.6, ty = still ? 0 : nz(t * 0.21 + 17) * 1.2 + nod + Math.sin(t * 1.3) * 0.5 + (talking ? o * 0.8 : 0);
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, D.w, D.h);
        x.translate(cx + tx, cy + ty); x.scale(1.03, 1.03); x.translate(-cx, -cy);
        x.drawImage(img, 0, 0);
        if (o < 0.02 && b < 0.02) return;
        const drop = D.drop * Math.min(1, o);
        for (let i = 0; i < N; i++) { Q[i][0] = P[i][0]; Q[i][1] = P[i][1] + D.jaw[i] * drop + (D.eye[i] != null ? D.eye[i] * b : 0); }
        for (const [i, j, k2] of dyn) tri([P[i], P[j], P[k2]], [Q[i], Q[j], Q[k2]]);
        if (drop > 0.8) mouth(drop / D.drop);
      };
      // inside of the open mouth, drawn over the warped lips: dark depth, a tongue low down, upper teeth that read as
      // teeth (light, separated, shaded into the corners and under the lip) and, on wide vowels, the edge of the lower teeth
      const mouth = (open) => {
        const up = D.inUp.map((i) => Q[i]), lo = D.inLo.map((i) => Q[i]), poly = [...up, ...lo.slice(1, -1)], n = poly.length;
        const path = () => { x.beginPath(); const m0 = poly[n - 1], m1 = poly[0]; x.moveTo((m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2);
          for (let q = 0; q < n; q++) { const a = poly[q], d = poly[(q + 1) % n]; x.quadraticCurveTo(a[0], a[1], (a[0] + d[0]) / 2, (a[1] + d[1]) / 2); } x.closePath(); };
        const L = Math.min(up[0][0], up[up.length - 1][0]), R = Math.max(up[0][0], up[up.length - 1][0]), tc = (L + R) / 2, hw = (R - L) / 2;
        const top = Math.min(...up.map((q) => q[1])), bot = Math.max(...lo.map((q) => q[1])), gap = Math.max(1, bot - top);
        const upY = (px) => { let a = up[0], d = up[up.length - 1]; for (let q = 0; q < up.length - 1; q++) { const u = up[q], v = up[q + 1]; if ((px - u[0]) * (px - v[0]) <= 0) { a = u; d = v; break; } } const f = d[0] === a[0] ? 0 : (px - a[0]) / (d[0] - a[0]); return a[1] + (d[1] - a[1]) * f; };
        const loY = (px) => { let a = lo[0], d = lo[lo.length - 1]; for (let q = 0; q < lo.length - 1; q++) { const u = lo[q], v = lo[q + 1]; if ((px - u[0]) * (px - v[0]) <= 0) { a = u; d = v; break; } } const f = d[0] === a[0] ? 0 : (px - a[0]) / (d[0] - a[0]); return a[1] + (d[1] - a[1]) * f; };
        const soft = "filter" in x ? `blur(${(D.w / 1400).toFixed(2)}px)` : "none";
        x.save(); path();
        const gr = x.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, "#160707"); gr.addColorStop(0.55, "#2a0d0d"); gr.addColorStop(1, "#4a1c1c");
        x.fillStyle = gr; x.filter = soft; x.fill(); x.filter = "none"; x.clip();
        // tongue: a soft rounded shape resting low in the mouth
        if (open > 0.35) { const ty0 = bot - gap * 0.32, tg = x.createRadialGradient(tc, ty0 + gap * 0.25, 1, tc, ty0 + gap * 0.25, hw * 0.7);
          tg.addColorStop(0, "rgba(150,70,68,.9)"); tg.addColorStop(1, "rgba(90,34,34,0)"); x.fillStyle = tg; x.beginPath(); x.ellipse(tc, ty0 + gap * 0.3, hw * 0.62, gap * 0.38, 0, 0, Math.PI * 2); x.fill(); }
        // upper teeth, one by one from the middle out: the front teeth are the widest and longest, each has rounded
        // lower corners and its own shade, and a hair of darkness between them (a uniform white strip reads as dentures)
        const th = Math.min(gap * 0.5, D.mw * 0.1), span = hw * 0.8, gapW = 0, STEP = Math.max(1, span / 24);
        const hAt = (px) => { const r = Math.min(1, Math.abs(px - tc) / span); return th * (1 - 0.6 * r * r); };
        const tooth = (a, d, tone) => {
          const m = (a + d) / 2, h = hAt(m), rr = Math.min((d - a) * 0.32, h * 0.35), y0 = Math.max(upY(a), upY(d)) + h;
          x.beginPath(); x.moveTo(a, upY(a) - 2); x.lineTo(d, upY(d) - 2); x.lineTo(d, y0 - rr); x.quadraticCurveTo(d, y0, d - rr, y0 + rr * 0.15);
          x.lineTo(a + rr, y0 + rr * 0.15); x.quadraticCurveTo(a, y0, a, y0 - rr); x.closePath();
          const g = x.createLinearGradient(0, upY(m) - 2, 0, y0); g.addColorStop(0, `rgb(${196 + tone},${188 + tone},${176 + tone})`); g.addColorStop(0.45, `rgb(${226 + tone},${219 + tone},${207 + tone})`); g.addColorStop(1, `rgb(${206 + tone},${197 + tone},${184 + tone})`);
          x.fillStyle = g; x.fill();
        };
        x.filter = "filter" in x ? `blur(${(D.w / 950).toFixed(2)}px)` : "none";   // as soft as the photo around it
        for (const sgn of [-1, 1]) { let px = tc; [0.11, 0.088, 0.08, 0.072, 0.066, 0.062].forEach((w, q) => { const d = px + sgn * w * D.mw; if (Math.abs(d - tc) > span * 1.05) return; tooth(Math.min(px, d) + gapW / 2, Math.max(px, d) - gapW / 2, [0, -4, -10, -18, -26, -32][q]); px = d; }); }
        // where two teeth meet: a faint line from the lip down, the rounded corners make the small notch at the edge
        x.strokeStyle = "rgba(110,90,78,.22)"; x.lineWidth = Math.max(0.5, D.w / 1600);
        for (const sgn of [-1, 1]) { let px = tc; for (const w of [0, 0.11, 0.088, 0.08, 0.072, 0.066]) { px += sgn * w * D.mw; if (Math.abs(px - tc) > span) break; x.beginPath(); x.moveTo(px, upY(px)); x.lineTo(px, upY(px) + hAt(px) * 0.8); x.stroke(); } }
        x.filter = "none";
        // lower teeth: only their top edge, close to the lower lip, only on wide openings
        if (open > 0.55) { const lh = Math.min(gap * 0.14, D.mw * 0.035) * Math.min(1, (open - 0.55) / 0.25), ls = span * 0.55;
          x.beginPath(); x.moveTo(tc - ls, loY(tc - ls) + 4); for (let px = tc - ls; px <= tc + ls; px += STEP) x.lineTo(px, loY(px) + 4);
          for (let px = tc + ls; px >= tc - ls; px -= STEP) { const r = (px - tc) / ls; x.lineTo(px, loY(px) + 2 - lh * (1 - 0.7 * r * r)); } x.closePath();
          x.fillStyle = "rgba(186,175,162,.42)"; x.filter = soft; x.fill(); x.filter = "none"; }
        // shade: the corners are in shadow (the teeth turn away), and the upper lip throws a soft shadow on the teeth
        const sh = x.createLinearGradient(L, 0, R, 0); sh.addColorStop(0, "rgba(20,6,6,.97)"); sh.addColorStop(0.16, "rgba(20,6,6,.6)"); sh.addColorStop(0.32, "rgba(20,6,6,.12)"); sh.addColorStop(0.42, "rgba(20,6,6,0)");
        sh.addColorStop(0.58, "rgba(20,6,6,0)"); sh.addColorStop(0.68, "rgba(20,6,6,.12)"); sh.addColorStop(0.84, "rgba(20,6,6,.6)"); sh.addColorStop(1, "rgba(20,6,6,.97)"); x.fillStyle = sh; x.fillRect(L - 4, top - 4, R - L + 8, gap + 8);
        const ls2 = x.createLinearGradient(0, top - 2, 0, top + th * 0.45); ls2.addColorStop(0, "rgba(40,14,12,.55)"); ls2.addColorStop(1, "rgba(40,14,12,0)"); x.fillStyle = ls2; x.fillRect(L - 4, top - 4, R - L + 8, th * 0.6);
        x.restore();
        x.save(); path(); x.strokeStyle = "rgba(110,52,50,.4)"; x.lineWidth = D.w / 650; x.filter = soft; x.stroke(); x.restore();   // soft lip edge, no hard cut
      };
      let ENV_V = await env; requestAnimationFrame(frame);
      const VO = { A: "f", B: "m", C: "r", D: "k", N: "m" };
      return {
        say: (text) => new Promise((res) => { listening = false; talking = true; key = ""; const fin = () => { talking = false; res(); };
          if (window.DSpeak) DSpeak.speak([[who, text]], 1, { onPart: (i, part) => (key = DSpeak.key(VO[who], part)), onEnd: fin }); else setTimeout(fin, 1500); }),
        listen: (on) => { listening = !!on; },
        stop: () => { run = false; talking = false; if (window.DSpeak) DSpeak.stop(); },
      };
    },
    local: (stage, who) => {
      stage.insertAdjacentHTML("beforeend", svg(who)); const el = stage.querySelector(".ivAv");
      return {
        say: (text) => new Promise((res) => { el.classList.remove("nod"); el.classList.add("talk"); const fin = () => { el.classList.remove("talk"); res(); };
          if (window.DSpeak) DSpeak.speak([[who, text]], 1, { onEnd: fin }); else setTimeout(fin, 1500); }),
        listen: (on) => el.classList.toggle("nod", !!on),
        stop: () => { if (window.DSpeak) DSpeak.stop(); el.classList.remove("talk", "nod"); },
      };
    },
  };

  // ------------------------------------------------------------------ media
  let stream = null;
  const stopMedia = () => { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
  const openMedia = async (video) => { stopMedia(); stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: video ? { facingMode: "user", width: { ideal: 640 } } : false }); return stream; };
  const recType = () => (window.MediaRecorder && MediaRecorder.isTypeSupported) ? ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((t) => MediaRecorder.isTypeSupported(t)) || "" : "";
  // one answer: records only the microphone (never the camera) until done() or the time is up
  function recorder(maxSec, onTick) {
    const a = new MediaStream(stream.getAudioTracks()), t = recType(), rec = new MediaRecorder(a, t ? { mimeType: t, audioBitsPerSecond: 32000 } : {}), ch = [];
    let s = 0, iv = null, resolve; const p = new Promise((r) => (resolve = r));
    rec.ondataavailable = (e) => e.data && e.data.size && ch.push(e.data);
    rec.onstop = () => { clearInterval(iv); resolve({ blob: new Blob(ch, { type: (rec.mimeType || t || "audio/webm").split(";")[0] }), sec: s }); };
    rec.start(500); onTick(0); iv = setInterval(() => { s++; onTick(s); if (s >= maxSec && rec.state === "recording") rec.stop(); }, 1000);
    return { done: () => rec.state === "recording" && rec.stop(), cancel: () => { ch.length = 0; rec.state === "recording" && rec.stop(); }, result: p };
  }
  async function feedback(T, q, blob) {
    if (!blob || blob.size < 1500) return { skipped: true };
    const up = await fetch("/api/upload?kind=hw", { method: "POST", headers: { "Content-Type": blob.type || "audio/webm" }, body: blob }).then((r) => r.json()).catch(() => ({}));
    if (!up.key) return { error: "upload" };
    const r = await DD.post("/api/me/interview", { audio_key: up.key, track: T.id, q: q.id, lang }).catch(() => ({}));
    return r && r.ok ? r.ai : { error: (r && r.error) || "ai" };
  }

  // ------------------------------------------------------------------ the room
  async function room(T) {
    style(); const B = await bank(), who = T.iv.voice, Q = T.q;
    const R = document.createElement("div"); R.id = "ivRoom"; R.setAttribute("role", "dialog"); R.setAttribute("aria-label", L.name);
    R.innerHTML = `<div class="ivTop"><span class="ivDot" hidden></span><b class="de" dir="ltr">${esc(T.de)}</b><span id="ivN"></span><span id="ivClock" dir="ltr">00:00</span></div>
<div class="ivStage" id="ivStage"><div class="ivWin"></div><div class="ivShelf"></div><div class="ivPlant"></div><div class="ivDesk"></div>
<div class="ivTag"><b>${esc(T.iv.name)}</b><br><span style="opacity:.8">${esc(T3(T.iv.role))}</span></div>${stream && stream.getVideoTracks().length ? `<div class="ivSelf"><video autoplay muted playsinline></video></div>` : ""}</div>
<div class="ivCap" aria-live="polite"><div class="de" dir="ltr" id="ivDe"></div><div class="tr" id="ivTr" hidden></div></div>
<div class="ivBar"><div class="ivState" id="ivSt"></div><div class="ivMeter" id="ivMt" hidden><i></i></div><span id="ivBtns" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"></span>
<button type="button" class="btn soft sm" id="ivSub" aria-pressed="false">${L.sub}</button><button type="button" class="btn soft sm" id="ivEnd">${L.end}</button></div>`;
    document.body.appendChild(R); document.body.style.overflow = "hidden";
    const $r = (s) => R.querySelector(s), vid = $r(".ivSelf video"); if (vid) vid.srcObject = stream;
    const AV = await AVATARS.photo($r("#ivStage"), who, T.id).catch(() => AVATARS.local($r("#ivStage"), who)); let over = false, cur = null, showTr = false, t0 = Date.now();
    const clock = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $r("#ivClock").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 1000);
    const cap = (de, tr) => { $r("#ivDe").textContent = de || ""; $r("#ivTr").textContent = tr || ""; $r("#ivTr").hidden = !showTr || !tr; };
    $r("#ivSub").onclick = (e) => { showTr = !showTr; e.currentTarget.setAttribute("aria-pressed", String(showTr)); $r("#ivTr").hidden = !showTr || !$r("#ivTr").textContent; };
    const st = (t) => ($r("#ivSt").textContent = t || ""), btns = (h) => ($r("#ivBtns").innerHTML = h);
    const say = async (de, tr) => { if (over) return; cap(de, tr); st(""); await AV.say(de); };
    const click = (id) => new Promise((res) => { const b = $r("#" + id); if (b) b.onclick = () => res(id); });
    const answers = [];
    const finish = () => { if (over) return; over = true; clearInterval(clock); AV.stop(); if (cur) cur.cancel(); stopMedia(); R.remove(); document.body.style.overflow = ""; };
    let quit; const quitP = new Promise((r) => (quit = r));
    $r("#ivEnd").onclick = () => { if (confirm(L.endQ)) quit("end"); };
    const run = (async () => {
      await say(T.open);
      btns(`<button type="button" class="btn gold" id="ivHear">${esc(L.hear)}</button>`); await click("ivHear"); btns("");
      for (let i = 0; i < Q.length && !over; i++) {
        const q = Q[i]; $r("#ivN").textContent = `${i + 1}/${Q.length}`;
        let res = null, tries = 0;
        while (!over) {
          await say(q.de, T3(q.t)); if (over) break;
          st(L.get); await new Promise((r) => setTimeout(r, 900)); if (over) break;
          AV.listen(true); R.querySelector(".ivDot").hidden = false; $r("#ivMt").hidden = false;
          btns(`<button type="button" class="btn gold" id="ivDone">${L.done}</button><button type="button" class="btn soft sm" id="ivRep">${L.rep}</button>`);
          cur = recorder(q.sec, (s) => { st(`${L.rec} · ${s}s / ${q.sec}s`); $r("#ivMt i").style.width = Math.min(100, (s / q.sec) * 100) + "%"; });
          const act = await Promise.race([click("ivDone").then(() => "done"), click("ivRep").then(() => "rep"), cur.result.then(() => "time")]);
          if (act === "rep") { cur.cancel(); await cur.result; AV.listen(false); R.querySelector(".ivDot").hidden = true; $r("#ivMt").hidden = true; btns(""); continue; }
          cur.done(); res = await cur.result; cur = null; AV.listen(false); R.querySelector(".ivDot").hidden = true; $r("#ivMt").hidden = true; btns("");
          if (res.sec < 4 && tries++ < 1) { await say(B.nudge[who]); continue; }
          break;
        }
        if (over || !res) break;
        answers.push({ q, sec: res.sec, url: URL.createObjectURL(res.blob), fb: feedback(T, q, res.blob) });
        if (i < Q.length - 1) { const F = B.fillers[who]; await say(F[i % F.length]); }
      }
      if (!over) await say(T.close);
      return "done";
    })();
    await Promise.race([run, quitP]); finish();
    return answers;
  }

  // ------------------------------------------------------------------ pages
  const bars = (a) => `<div class="ivBars">${[["content", a.content], ["german", a.german], ["polite", a.politeness]].filter(([, v]) => v != null).map(([k, v]) => `<div><span>${L[k]}</span><span class="b"><i style="width:${Math.max(0, Math.min(100, +v || 0))}%"></i></span><b>${+v || 0}</b></div>`).join("")}</div>`;
  async function report(T, answers) {
    V.innerHTML = top(`${icon("award")} ${L.repT}`, back(["interview"])) + `<div class="card" id="ivSum" aria-busy="true"><p class="muted mt0">${L.wait}</p></div><div id="ivList"></div>`;
    const res = await Promise.all(answers.map((a) => a.fb.catch(() => ({ error: "x" }))));
    const scored = res.filter((r) => r && typeof r.score === "number"), avg = scored.length ? Math.round(scored.reduce((s, r) => s + r.score, 0) / scored.length) : null;
    if (avg != null) save(T.id, avg);
    const vd = avg == null ? "" : avg >= 75 ? L.v.strong : avg >= 55 ? L.v.ok : L.v.weak;
    const sum = document.getElementById("ivSum"); if (!sum) return; sum.removeAttribute("aria-busy");
    sum.innerHTML = avg != null ? `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="ivScore">${avg}<small style="font-size:16px">/100</small></div><div><b>${L.overall}</b><br>${esc(vd)}</div></div>`
      : `<p class="mt0">${L.noAI}</p>`;
    sum.insertAdjacentHTML("beforeend", `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn gold sm" data-ivgo='${esc(JSON.stringify(["interview", T.id]))}'>${L.again}</button><button type="button" class="btn soft sm" data-ivgo='["interview"]'>${L.other}</button></div>`);
    document.getElementById("ivList").innerHTML = answers.map((a, i) => { const r = res[i] || {}, q = a.q;
      return `<div class="card"><h3 class="mt0 de" dir="ltr">${i + 1}. ${esc(q.de)}</h3><p class="muted mt0">${esc(T3(q.t))} · <b>${L.why}:</b> ${esc(T3(q.why))}</p>
${a.url ? `<audio controls preload="none" src="${a.url}" style="width:100%;max-width:420px"></audio>` : ""}
${r.skipped ? `<p class="muted">${L.skip}</p>` : ""}${r.transcript ? `<p><b>${L.heard}:</b> <span class="de" dir="ltr">${esc(r.transcript)}</span></p>` : ""}
${typeof r.score === "number" ? `<p><b>${r.score}/100</b> ${r.cefr ? `<span class="pill">${esc(r.cefr)}</span>` : ""}</p>${bars(r)}${r.summary ? `<p>${esc(r.summary)}</p>` : ""}` : ""}
${(r.corrections || []).length ? `<p class="mt0"><b>${L.corr}</b></p><ul>${r.corrections.slice(0, 4).map((c) => `<li><span class="de" dir="ltr"><s>${esc(c.original)}</s> → <b>${esc(c.corrected)}</b></span><br><small class="muted">${esc(c.explanation || "")}</small></li>`).join("")}</ul>` : ""}
${r.better ? `<p><b>${L.better}:</b><br><span class="de" dir="ltr">${esc(r.better)}</span></p>` : ""}
<p><b>${L.tips}:</b> ${(r.tips || []).length ? `</p><ul>${r.tips.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : `${esc(T3(q.tip))}</p>`}
<p style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${L.model}</b> <button type="button" class="btn soft sm" data-ivsay="${esc(q.model)}">${icon("volume")} ${L.listen}</button></p><p class="de mt0" dir="ltr" style="background:#F8FAFC;border-radius:8px;padding:10px">${esc(q.model)}</p></div>`; }).join("");
  }
  async function brief(T) {
    stopMedia();
    V.innerHTML = top(`${icon(T.icon)} <span class="de">${esc(T.de)}</span>`, back(["interview"])) + `<div class="grid g2"><div class="card"><h3 class="mt0">${L.brief}: ${L.dressT}</h3><div class="ivCk">${(T.dress[lang] || T.dress.en).map((d, i) => `<label><input type="checkbox" class="ivc" id="ivc${i}"> <span>${esc(d)}</span></label>`).join("")}
<label style="border-top:1px solid #E5E7EB;margin-top:6px;padding-top:10px"><input type="checkbox" id="ivDress"> <b>${L.conf}</b></label></div></div>
<div class="card"><h3 class="mt0">${icon("user-check")} ${esc(T.iv.name)} · <span class="muted">${esc(T3(T.iv.role))}</span></h3><p class="muted">${esc(T3(T.x))}</p><p class="small muted">${L.sim}</p>
<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap"><div class="ivPrev" id="ivPrev"></div><div style="flex:1;min-width:180px"><p class="small">${L.camX}</p>
<button type="button" class="btn soft" id="ivCam">${icon("video")} ${L.cam}</button><p><button type="button" class="btn soft sm" id="ivNoCam" hidden>${L.noCam}</button></p><p class="small" id="ivErr" role="status" aria-live="polite" style="color:#B91C1C"></p></div></div>
<p><button type="button" class="btn gold" id="ivGo" disabled>${L.enter} →</button></p></div></div>`;
    style(); let media = "";
    const ok = () => { document.getElementById("ivGo").disabled = !(document.getElementById("ivDress").checked && media); };
    document.getElementById("ivDress").onchange = ok;
    document.getElementById("ivCam").onclick = async (e) => {
      const err = document.getElementById("ivErr"), btn = e.currentTarget; err.textContent = "";
      try { await openMedia(true); if (!stream.getVideoTracks().length) throw new Error("no camera"); media = "cam"; const v = document.createElement("video"); v.autoplay = v.muted = v.playsInline = true; v.srcObject = stream; const p = document.getElementById("ivPrev"); p.innerHTML = ""; p.appendChild(v); btn.textContent = "✓ " + L.camOn; }
      catch (e1) { media = ""; document.getElementById("ivNoCam").hidden = false;
        // camera refused or missing: ask once for the microphone alone, to tell "no camera" from "no microphone" (then let go again)
        let why = "";
        if (stream && stream.getAudioTracks().length) why = "cam"; else { try { await openMedia(false); why = "cam"; } catch (e2) { why = e2 && e2.name === "NotFoundError" ? "nomic" : "mic"; } }
        stopMedia(); err.textContent = why === "cam" ? L.noCamX : why === "nomic" ? L.noMic : L.needMic; }
      ok();
    };
    document.getElementById("ivNoCam").onclick = async () => { const err = document.getElementById("ivErr"); try { await openMedia(false); media = "mic"; err.textContent = ""; } catch (e) { media = ""; err.textContent = e && e.name === "NotFoundError" ? L.noMic : L.needMic; } ok(); };
    document.getElementById("ivGo").onclick = async () => { if (!stream) return; const answers = await room(T); if (answers.length) report(T, answers); else brief(T); };
  }
  // career guide (e.g. call centre in Egypt): our summary of public sources, each section with its links
  const link = (u) => `<a href="${esc(u)}" target="_blank" rel="noopener nofollow" class="small">${esc(new URL(u).hostname.replace(/^www\./, ""))} ↗</a>`;
  function guide(G, B) {
    const T = B.tracks.find((t) => t.id === G.track);
    V.innerHTML = top(`${icon(G.icon)} ${esc(T3(G.t))}`, back(["interview"])) + `<p class="muted">${esc(T3(G.x))}</p><div class="card" style="background:#FFFBEA;border:1px solid #F5D76E"><p class="small mt0" style="margin:0">ℹ️ ${esc(T3(G.note))}</p></div>` +
      G.sections.map((x) => `<div class="card"><h3 class="mt0">${esc(T3(x.h))}</h3>
${x.li ? `<ul>${x.li.map((l) => `<li>${esc(T3(l))}</li>`).join("")}</ul>` : ""}${x.ol ? `<ol>${x.ol.map((l) => `<li>${esc(T3(l))}</li>`).join("")}</ol>` : ""}
${x.co ? `<div class="grid g2">${x.co.map((c) => `<div style="border:1px solid #E5E7EB;border-radius:10px;padding:12px"><b dir="ltr">${esc(c.n)}</b><p class="small" style="margin:6px 0">${esc(T3(c.x))}</p>${link(c.src)}</div>`).join("")}</div>` : ""}
${x.rp ? `<ul class="ivRp">${x.rp.map((r) => `<li style="margin-bottom:8px"><span class="de" dir="ltr">${esc(r.de)}</span> <button type="button" class="btn soft sm" data-ivsay="${esc(r.de)}" aria-label="${L.listen}">${icon("volume")}</button><br><small class="muted">${esc(T3(r.t))}</small></li>`).join("")}</ul>` : ""}
${x.ck ? `<div class="ivCk">${x.ck.map((c, i) => `<label><input type="checkbox" data-ivck="${G.id}:${i}"${prog()["ck:" + G.id + ":" + i] ? " checked" : ""}> <span>${esc(T3(c))}</span></label>`).join("")}</div>` : ""}
${x.src ? `<p class="small muted" style="margin-bottom:0">${x.src.map(link).join(" · ")}</p>` : ""}</div>`).join("") +
      (T ? `<p><button type="button" class="btn gold" data-ivgo='${esc(JSON.stringify(["interview", T.id]))}'>${icon("video")} ${esc(T3(T.t))} →</button></p>` : "");
    V.querySelectorAll("[data-ivck]").forEach((c) => (c.onchange = () => { const p = prog(); p["ck:" + c.dataset.ivck] = c.checked ? 1 : 0; try { localStorage.setItem(PK, JSON.stringify(p)); } catch {} }));
  }
  const views = {
    async interview(id) {
      const B = await bank();
      const G = id && String(id).startsWith("g:") && (B.guides || []).find((g) => "g:" + g.id === id);
      if (G) { stopMedia(); return guide(G, B); }
      const T = id && B.tracks.find((t) => t.id === id);
      if (T) return brief(T);
      stopMedia(); const P = prog();
      V.innerHTML = top(`${icon("video")} ${L.name}`) + `<p class="muted">${L.x}</p><p class="small muted">${L.sim}</p>${(B.guides || []).map((g) => `<div class="card" style="border:2px solid var(--gold)"><h3 class="mt0">${icon(g.icon)} ${esc(T3(g.t))}</h3><p class="mt0">${esc(T3(g.x))}</p><button type="button" class="btn gold sm" data-ivgo='${esc(JSON.stringify(["interview", "g:" + g.id]))}'>${L.open} →</button></div>`).join("")}<div class="grid g2">${B.tracks.map((t) => { const p = P[t.id];
        return `<div class="card"><h3 class="mt0">${icon(t.icon)} ${esc(T3(t.t))}</h3><p class="de muted mt0" dir="ltr">${esc(t.de)}</p><p>${esc(T3(t.x))}</p>
<p class="small muted"><span class="pill">${esc(t.lv)}</span> ${t.q.length} ${L.q} · ~${Math.round(t.q.reduce((s, q) => s + q.sec, 0) / 60 + t.q.length * 0.4)} ${L.min} · ${esc(t.iv.name)}${p ? ` · ${L.best}: <b>${p.best}</b>/100` : ""}</p>
<button type="button" class="btn gold sm" data-ivgo='${esc(JSON.stringify(["interview", t.id]))}'>${L.prep} →</button></div>`; }).join("")}</div>`;
    },
  };
  document.addEventListener("click", (e) => {
    const g = e.target.closest && e.target.closest("[data-ivgo]"); if (g) { e.preventDefault(); const [, id] = JSON.parse(g.dataset.ivgo); history.pushState({ v: "interview", lv: id }, "", "#interview"); views.interview(id).catch((er) => (V.innerHTML = `<div class="card">✗ ${esc(er.message)}</div>`)); return; }
    const s = e.target.closest && e.target.closest("[data-ivsay]"); if (s && window.DSpeak) DSpeak.speak([["N", s.dataset.ivsay]], 1);
  });
  window.DDIvStop = stopMedia;   // the app calls it on every page change: the camera never stays on behind another page
  return { views, label: L.name, labelX: L.x };
};
