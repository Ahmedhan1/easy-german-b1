// Train to Hire (B1 → C1 customer-service course) in the student app: course map, and per unit 13 steps – video with a
// timed transcript (the cursor follows the speaker, tap a line to jump), words, recorded dialogue with word-by-word
// highlight and Arabic under each line, key phrases, grammar, translation, dictation, shadowing, a phone simulation,
// writing and a voice memo for the trainer, and a weekly test. Content: /learn/lv/paid/hire.json (tools/hire_build.py).
// Progress: P.hire[unit] = { st: { step: best score }, done } (synced by learn.js through /api/me/learn). The writing and
// the voice memo go to the trainers (/api/me/hire); the server lets the student book the next live session only when
// the units before it are ready (self-study done + both hand-ins).
window.DDHire = (ctx) => {
  const { V, lang, esc, icon, top, kit } = ctx;
  const { quiz, wireQuiz, cmpWords, speak, hush, P, save, tick, saveAll, wgrid, shuffle, hash, css, ready } = kit;
  const ENT = ctx.ent || {};
  const L = {
    ar: { name: "Train to Hire", x: "كورس خدمة العملاء بالألماني من B1 حتى C1: 24 وحدة، فيديوهات بنص يتحرّك مع الكلام، حوارات بصوت حقيقي، تمارين كثيرة، وواجب يجب تسليمه قبل كل جلسة.", cont: "أكمل", start: "ابدأ", unit: "الوحدة", of: "من", units: "وحدة", done: "أنهيت", ready: "جاهزة", lockU: "تُفتح عندما تنهي الوحدة التي قبلها", back: "كل الوحدات", next: "الخطوة القادمة", prev: "الذي قبلها", phase: "المرحلة", rules: "قواعد الكورس", honest: "بصراحة", facts: "الكورس في أرقام", listen: "استمع كل يوم", sess: "الجلسة القادمة", sessOk: (u) => `واجبك كامل. يمكنك أن تحجز جلسات ${u}.`, sessNo: (m) => `حتى تحجز الجلسة القادمة يجب أن تنهي واجب: ${m}`, toSess: "احجز جلسة", st: { start: "البداية", video: "الفيديو", words: "الكلمات", dialog: "الحوار", phrases: "جمل جاهزة", grammar: "القواعد", translate: "الترجمة", dict: "الإملاء", shadow: "شادوينج", role: "محاكاة مكالمة", write: "الكتابة", speak: "رسالة صوتية", test: "اختبار الأسبوع" },
      goals: "ستقدر بعد هذه الوحدة", warm: "موضوع الأسبوع (فكّر فيه قبل الجلسة)", how: "اتبع الخطوات بالترتيب. كل خطوة عليها ✓ عندما تنتهي. الوحدة تصبح جاهزة عندما تنتهي كل الخطوات وترسل الكتابة والرسالة الصوتية للمدرّب.", need: "مطلوب", vpre: "قبل المشاهدة", follow: "النص يتبع الفيديو", slow: "أبطأ", loop: "كرّر الجملة", subs: "ترجمة الفيديو", off: "بدون", auto: "هذا النص مكتوب آليًا، وقد تكون فيه أخطاء صغيرة.", src: "المصدر", tapLine: "اضغط على أي سطر حتى تنتقل إليه في الفيديو.", vq: "أسئلة على الفيديو", more: "فيديو إضافي", play: "شغّل", stop: "وقف", ar: "الترجمة", hideAr: "أخفِ الترجمة", listenFirst: "استمع إلى الحوار مرة حتى النهاية دون أن تنظر إلى النص، ثم يظهر النص.", showTx: "أظهر النص", q: "أسئلة على الحوار", saveAll: "احفظ كل الكلمات في مراجعتي", saved: (n) => `الكلمات المحفوظة: ${n}`, wq: "اختبر نفسك في الكلمات", phq: "اختر الجملة الألمانية الصحيحة", rule: "القاعدة", ex: "أمثلة", mist: "أخطاء نقع فيها", gq: "تمارين", trX: "ترجم للألماني. اكتب ثم اضغط «صحّح». ليس ضروريًا أن يكون مثل النموذج بالضبط.", check: "صحّح", model: "النموذج", dictX: "استمع واكتب ما سمعته بالضبط (بالحروف الكبيرة والصغيرة).", hear: "استمع", slowH: "استمع ببطء", shX: "استمع إلى الجملة، ثم سجّل نفسك وأنت تقولها بنفس السرعة والنغمة.", rec: "سجّل", recStop: "وقف التسجيل", said: "ما سُمع", self: "قلتها 3 مرات ✓", noSR: "هذا المتصفح لا يفهم الكلام. قل الجملة بصوت عالٍ 3 مرات ثم اضغط «قلتها».", simX: "محاكاة مكالمة: أنت تلعب دور", simGo: "ابدأ المكالمة", simYour: "دورك: قل الجملة بالألماني", simHint: "المعنى", simShow: "أظهر الجملة الأصلية", simNext: "أكمل", simEnd: "انتهت المكالمة. أحسنت! جرّب مرة أخرى بالدور الثاني في الجلسة.", roles: "بطاقات لعب الأدوار (للجلسة)", wX: "الكتابة تذهب للمدرّب يصححها. النموذج يظهر بعد أن ترسل.", words: "كلمة", send: "أرسل للمدرّب", sent: "أُرسل للمدرّب ✓", rev: "المدرّب رد", redo: "مطلوب تعديل", tooShort: (n) => `اكتب ${arN(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")} على الأقل.`, spX: "سجّل رسالة صوتية للمدرّب", sec: "ثانية", sendA: "أرسل التسجيل", micNo: "الميكروفون لا يعمل: اسمح للمتصفح باستخدام الميكروفون وجرّب مرة أخرى.", testX: "12 سؤالًا من الأسبوع كله. تحتاج إلى 70% على الأقل.", min70: "تحتاج إلى 70% حتى تُحسب الخطوة", unitDone: "الوحدة جاهزة ✓ – الواجب كامل", unitTodo: "باقٍ حتى تصبح الوحدة جاهزة:", nextU: "الوحدة القادمة", hw: "واجب إضافي من المدرّب", plan: "كيف تسير الجلسات", gate: "بدون واجب لا توجد جلسة قادمة: المنصة تغلق حجز جلسات الأسبوع القادم حتى ينتهي الواجب.", err: "حدثت مشكلة، جرّب مرة أخرى.", lockT: "Train to Hire غير متاح في اشتراكك", lockX: "هذا كورس مستقل لخدمة العملاء بالألماني (B1 → C1). تواصل معنا على واتساب حتى تعرف المواعيد والسعر.", map: "خريطة الكورس" },
    en: { name: "Train to Hire", x: "Customer service in German from B1 to C1: 24 units, videos whose transcript follows the speaker, recorded dialogues, lots of exercises, and homework that must be handed in before every session.", cont: "Continue", start: "Start", unit: "Unit", of: "of", units: "units", done: "done", ready: "ready", lockU: "Opens when you finish the unit before", back: "All units", next: "Next step", prev: "Back", phase: "Phase", rules: "Course rules", honest: "To be clear", facts: "The course in numbers", listen: "Listen every day", sess: "Next session", sessOk: (u) => `Your homework is complete. You can book the sessions of ${u}.`, sessNo: (m) => `To book the next session, first finish the homework of: ${m}`, toSess: "Book a session", st: { start: "Start", video: "Video", words: "Words", dialog: "Dialogue", phrases: "Key phrases", grammar: "Grammar", translate: "Translation", dict: "Dictation", shadow: "Shadowing", role: "Call simulation", write: "Writing", speak: "Voice memo", test: "Weekly test" },
      goals: "After this unit you can", warm: "Topic of the week (think about it before the session)", how: "Go through the steps in order. Each step gets a ✓ when it is done. The unit is ready when every step is done and your writing and voice memo are sent to the trainer.", need: "required", vpre: "Before you watch", follow: "Transcript follows the video", slow: "Slower", loop: "Repeat line", subs: "Video subtitles", off: "Off", auto: "This transcript was made automatically and may contain small mistakes.", src: "Source", tapLine: "Tap any line to jump there in the video.", vq: "Questions on the video", more: "More videos", play: "Play", stop: "Stop", ar: "Translation", hideAr: "Hide translation", listenFirst: "Listen to the whole dialogue once without the text; then the text appears.", showTx: "Show text", q: "Questions on the dialogue", saveAll: "Save all words to my review", saved: (n) => `${n} words saved`, wq: "Test yourself on the words", phq: "Choose the right German phrase", rule: "Rule", ex: "Examples", mist: "Typical mistakes", gq: "Exercises", trX: "Translate into German. Write, then press «Check». It does not have to match the model exactly.", check: "Check", model: "Model", dictX: "Listen and write exactly what you hear (with capitals).", hear: "Listen", slowH: "Listen slowly", shX: "Listen to the sentence, then record yourself saying it with the same speed and melody.", rec: "Record", recStop: "Stop", said: "Heard", self: "I said it 3 times ✓", noSR: "This browser cannot recognise speech. Say the sentence aloud 3 times, then press «I said it».", simX: "Call simulation: you play", simGo: "Start the call", simYour: "Your turn: say it in German", simHint: "Meaning", simShow: "Show the original line", simNext: "Continue", simEnd: "The call is over. Well done! Try the other role in the session.", roles: "Role cards (for the session)", wX: "Your text goes to the trainer for correction. The model appears after you send it.", words: "words", send: "Send to the trainer", sent: "Sent to the trainer ✓", rev: "Trainer answered", redo: "Please revise", tooShort: (n) => `Write at least ${n} words.`, spX: "Record a voice memo for the trainer", sec: "seconds", sendA: "Send the recording", micNo: "Microphone blocked: allow it in the browser and try again.", testX: "12 questions from the whole week. You need at least 70%.", min70: "You need 70% for this step to count", unitDone: "Unit ready ✓ – homework complete", unitTodo: "Still to do for this unit:", nextU: "Next unit", hw: "Extra homework from the trainer", plan: "How the sessions run", gate: "No homework, no next session: the platform locks booking next week's sessions until the homework is done.", err: "Something went wrong, please try again.", lockT: "Train to Hire is not in your plan", lockX: "This is a separate course for customer service in German (B1 → C1). Message us on WhatsApp for dates and price.", map: "Course map" },
    de: { name: "Train to Hire", x: "Kundenservice auf Deutsch von B1 bis C1: 24 Einheiten, Videos mit mitlaufendem Transkript, gesprochene Dialoge, viele Übungen – und Hausaufgaben, die vor jeder Session fertig sein müssen.", cont: "Weiter", start: "Starten", unit: "Einheit", of: "von", units: "Einheiten", done: "fertig", ready: "bereit", lockU: "Öffnet sich, wenn die Einheit davor fertig ist", back: "Alle Einheiten", next: "Nächster Schritt", prev: "Zurück", phase: "Phase", rules: "Kursregeln", honest: "Ehrlich gesagt", facts: "Der Kurs in Zahlen", listen: "Jeden Tag hören", sess: "Nächste Session", sessOk: (u) => `Deine Hausaufgaben sind komplett. Du kannst die Sessions von ${u} buchen.`, sessNo: (m) => `Für die nächste Session zuerst die Hausaufgaben fertig machen: ${m}`, toSess: "Session buchen", st: { start: "Start", video: "Video", words: "Wörter", dialog: "Dialog", phrases: "Redemittel", grammar: "Grammatik", translate: "Übersetzung", dict: "Diktat", shadow: "Shadowing", role: "Anruf-Simulation", write: "Schreiben", speak: "Sprachnachricht", test: "Wochentest" },
      goals: "Nach dieser Einheit kannst du", warm: "Thema der Woche (vor der Session nachdenken)", how: "Geh die Schritte der Reihe nach durch. Jeder fertige Schritt bekommt ein ✓. Die Einheit ist bereit, wenn alle Schritte fertig sind und Text und Sprachnachricht an die Trainerin oder den Trainer gesendet sind.", need: "Pflicht", vpre: "Vor dem Sehen", follow: "Transkript folgt dem Video", slow: "Langsamer", loop: "Zeile wiederholen", subs: "Untertitel", off: "Aus", auto: "Dieses Transkript wurde automatisch erstellt; kleine Fehler sind möglich.", src: "Quelle", tapLine: "Tippe auf eine Zeile, um im Video dorthin zu springen.", vq: "Fragen zum Video", more: "Mehr Videos", play: "Abspielen", stop: "Stopp", ar: "Übersetzung", hideAr: "Übersetzung ausblenden", listenFirst: "Hör den Dialog einmal ganz ohne Text; danach erscheint der Text.", showTx: "Text zeigen", q: "Fragen zum Dialog", saveAll: "Alle Wörter in meine Wiederholung", saved: (n) => `${n} Wörter gespeichert`, wq: "Teste dich: Wörter", phq: "Wähle den richtigen deutschen Satz", rule: "Regel", ex: "Beispiele", mist: "Typische Fehler", gq: "Übungen", trX: "Übersetze ins Deutsche. Schreib und drück «Prüfen». Es muss nicht genau wie das Muster sein.", check: "Prüfen", model: "Muster", dictX: "Hör zu und schreib genau, was du hörst (mit Groß- und Kleinschreibung).", hear: "Hören", slowH: "Langsam hören", shX: "Hör den Satz und nimm dich dann auf: gleiches Tempo, gleiche Melodie.", rec: "Aufnehmen", recStop: "Stopp", said: "Gehört", self: "3× gesagt ✓", noSR: "Dieser Browser erkennt keine Sprache. Sag den Satz 3× laut und drück dann «3× gesagt».", simX: "Anruf-Simulation: Du spielst", simGo: "Anruf starten", simYour: "Du bist dran: sag es auf Deutsch", simHint: "Bedeutung", simShow: "Originalsatz zeigen", simNext: "Weiter", simEnd: "Der Anruf ist zu Ende. Super! Probier in der Session die andere Rolle.", roles: "Rollenkarten (für die Session)", wX: "Dein Text geht zur Korrektur an die Trainerin oder den Trainer. Das Muster siehst du nach dem Senden.", words: "Wörter", send: "An den Trainer senden", sent: "Gesendet ✓", rev: "Trainer hat geantwortet", redo: "Bitte überarbeiten", tooShort: (n) => `Schreib mindestens ${n} Wörter.`, spX: "Nimm eine Sprachnachricht für den Trainer auf", sec: "Sekunden", sendA: "Aufnahme senden", micNo: "Mikrofon blockiert: im Browser erlauben und erneut versuchen.", testX: "12 Fragen aus der ganzen Woche. Du brauchst mindestens 70 %.", min70: "70 % nötig, damit der Schritt zählt", unitDone: "Einheit bereit ✓ – Hausaufgaben komplett", unitTodo: "Noch offen für diese Einheit:", nextU: "Nächste Einheit", hw: "Zusätzliche Hausaufgabe", plan: "So laufen die Sessions", gate: "Ohne Hausaufgabe keine nächste Session: Die Plattform sperrt die Buchung der nächsten Woche, bis die Hausaufgaben fertig sind.", err: "Etwas ist schiefgelaufen, bitte noch einmal.", lockT: "Train to Hire ist nicht in deinem Paket", lockX: "Das ist ein eigener Kurs für Kundenservice auf Deutsch (B1 → C1). Schreib uns auf WhatsApp für Termine und Preis.", map: "Kursübersicht" },
  }[lang] || {};
  // the steps of a unit; «need» = best score that counts (1 = done once); write/speak count when the server has them
  const STEPS = [["start", "rocket", 0], ["video", "player-play", 60], ["words", "cards", 70], ["dialog", "headset", 60], ["phrases", "message-circle", 70], ["grammar", "language", 70], ["translate", "world", 1], ["dict", "notebook", 1], ["shadow", "microphone", 1], ["role", "phone", 1], ["write", "mail", 1], ["speak", "microphone", 1], ["test", "target", 70]];
  const mean = (o) => (o ? (lang === "ar" ? o.ar : o.de || o.ar) : "");   // our translations are Arabic; de/en readers see German
  const mix = (a, seed) => shuffle(a, seed).map(([x]) => x);   // learn.js shuffle returns [item, index] pairs
  const T3 = (o) => (o ? o[lang] || o.en || o.de : "");
  const U = (id) => (P.hire = P.hire && typeof P.hire === "object" ? P.hire : {})[id] || (P.hire[id] = { st: {} });
  const sc = (id, k) => (U(id).st || {})[k];
  let SRV = null;   // /api/me/hire: hand-ins of the writing and voice memo
  const srv = async (force) => { if (SRV && !force) return SRV; SRV = await fetch("/api/me/hire").then((r) => (r.ok ? r.json() : null)).catch(() => null) || { items: [], ready: [], next: null }; return SRV; };
  const handed = (id, part) => (SRV && SRV.items || []).filter((x) => x.unit === id && x.part === part).pop() || null;
  const stepOk = (u, k, need) => (k === "write" ? !!handed(u.id, "w") : k === "speak" ? !!handed(u.id, "s") : k === "start" ? true : (sc(u.id, k) || 0) >= need);
  const open = (u) => STEPS.filter(([k, , n]) => k !== "start" && !stepOk(u, k, n)).map(([k]) => k);
  const setSc = (u, k, v) => { const S = (U(u.id).st = U(u.id).st || {}); if (!(S[k] >= v)) S[k] = v; if (!open(u).length && !U(u.id).done) U(u.id).done = Date.now(); tick(); save(); paintNav(u); };
  let D = null;
  const load = async () => D || (D = await fetch("/learn/lv/paid/hire.json").then((r) => (r.ok ? r.json() : Promise.reject(new Error("locked " + r.status)))));
  const unitOpen = (D, u) => ENT.all || u.n === 1 || !!U(D.units[u.n - 2].id).done;

  const style = () => { css(); if (document.getElementById("hireCss")) return; const s = document.createElement("style"); s.id = "hireCss"; s.textContent = `
    .hz-hero{background:linear-gradient(135deg,var(--navy,#0B1F3A),#163a6b);color:#fff;border-radius:18px;padding:22px;margin-bottom:14px;position:relative;overflow:hidden}
    .hz-hero h2{color:#fff;margin:0 0 6px}.hz-hero p{color:#D9E2F2;margin:0 0 12px;max-width:720px}.hz-hero .hz-chip{background:rgba(255,255,255,.12);color:#fff}
    .hz-hero::after{content:"";position:absolute;inset-inline-end:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(242,183,5,.35),transparent 70%)}
    .hz-chip{display:inline-flex;gap:6px;align-items:center;border-radius:999px;padding:4px 10px;font-size:13px;background:#EEF2FA;color:var(--navy,#0B1F3A);margin:0 6px 6px 0}
    .hz-ring{--p:0;width:74px;height:74px;border-radius:50%;background:conic-gradient(var(--gold,#F2B705) calc(var(--p)*1%),rgba(255,255,255,.18) 0);display:grid;place-items:center;flex:none}
    .hz-ring b{width:58px;height:58px;border-radius:50%;background:var(--navy,#0B1F3A);display:grid;place-items:center;font-size:15px}
    .hz-ph{margin:18px 0 8px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}.hz-ph h3{margin:0}
    .hz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
    .hz-u{display:flex;gap:10px;align-items:flex-start;text-align:start;border:1px solid var(--line,#E5E7EB);background:#fff;border-radius:14px;padding:12px;cursor:pointer;width:100%;font:inherit;color:inherit;min-height:44px}
    .hz-u:hover{border-color:var(--gold,#F2B705);box-shadow:0 4px 14px rgba(11,31,58,.08)}.hz-u[disabled]{opacity:.55;cursor:not-allowed}
    .hz-u .n{width:38px;height:38px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:700;background:#EEF2FA;color:var(--navy,#0B1F3A)}
    .hz-u.ok .n{background:#1f7a4d;color:#fff}.hz-u.cur .n{background:var(--gold,#F2B705);color:#111}.hz-u small{display:block;color:var(--muted,#6B7385)}
    .hz-top{min-width:0;max-width:100%;overflow:hidden;position:sticky;top:0;z-index:5;background:var(--bg,#F6F7FB);padding:6px 0 8px}
    .hz-steps{display:flex;gap:6px;overflow-x:auto;min-width:0;max-width:100%;padding:4px 2px 8px;scrollbar-width:thin}
    .hz-steps button{flex:none;display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line,#E5E7EB);background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-size:14px;cursor:pointer;min-height:40px;color:inherit}
    .hz-steps button.on{background:var(--navy,#0B1F3A);color:#fff;border-color:var(--navy,#0B1F3A)}.hz-steps button.ok::after{content:"✓";color:#1f7a4d;font-weight:700}.hz-steps button.on.ok::after{color:#7CE0A8}
    .hz-tx{max-height:340px;overflow:auto;border:1px solid var(--line,#E5E7EB);border-radius:12px;padding:8px;background:#fff;font-size:17px;line-height:1.7}
    .hz-l{display:block;width:100%;text-align:start;background:none;border:0;padding:4px 8px;border-radius:8px;font:inherit;color:#3b4256;cursor:pointer}
    .hz-l .tm{font-size:12px;color:var(--muted,#6B7385);margin-inline-end:8px;font-variant-numeric:tabular-nums}
    .hz-l.cur{background:#FFF6D6;color:#111}.hz-w{transition:background .12s,color .12s;border-radius:4px;padding:0 1px}.hz-w.on{background:var(--gold,#F2B705);color:#111}.hz-w.past{color:#111}
    .hz-dl{border-inline-start:4px solid transparent;padding:6px 10px;border-radius:8px;margin-bottom:6px}.hz-dl.cur{background:#FFF6D6;border-color:var(--gold,#F2B705)}
    .hz-dl .who{font-weight:700;margin-inline-end:6px}.hz-dl .ar{display:block;color:var(--muted,#6B7385);font-size:15px;margin-top:2px}.hz-noar .hz-dl .ar{display:none}
    .hz-dl button.say{border:0;background:none;cursor:pointer;color:var(--navy2,#1D4ED8);padding:0 4px;font-size:16px}
    .hz-ph-g{margin-bottom:12px}.hz-ph-g h4{margin:0 0 6px;color:var(--navy2,#1D4ED8)}.hz-ph-i{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px dashed var(--line,#E5E7EB)}
    .hz-tab{width:100%;border-collapse:collapse;font-size:15px}.hz-tab td,.hz-tab th{border:1px solid var(--line,#E5E7EB);padding:6px 8px;text-align:start}.hz-tab th{background:#EEF2FA}
    .hz-mist{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}.hz-mist .bad{background:#FDECEC;border-radius:8px;padding:6px 8px;text-decoration:line-through;text-decoration-color:#C0392B}.hz-mist .good{background:#E8F3EE;border-radius:8px;padding:6px 8px}.hz-mist small{grid-column:1/-1;color:var(--muted,#6B7385)}
    .hz-it{border:1px solid var(--line,#E5E7EB);border-radius:12px;padding:12px;margin-bottom:10px;background:#fff}.hz-it .res{margin-top:8px;font-size:16px}.hz-it .res .ok{color:#1f7a4d}.hz-it .res .miss{color:#C0392B;text-decoration:underline dotted}.hz-it .res .no{color:#B7791F}
    .hz-sim{background:#0B1F3A;color:#fff;border-radius:16px;padding:16px;min-height:220px}.hz-sim .bub{background:rgba(255,255,255,.1);border-radius:12px;padding:10px 12px;margin:8px 0}.hz-sim .me{background:rgba(242,183,5,.18)}.hz-sim .muted{color:#B8C4DA}
    .hz-ok{background:#E8F3EE;border:1px solid #BFE3CF;border-radius:12px;padding:12px}.hz-warn{background:#FFF8E1;border:1px solid #F5D77A;border-radius:12px;padding:12px}
    .hz-foot{display:flex;justify-content:space-between;gap:8px;margin-top:14px;flex-wrap:wrap}
    .hz-yt{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}.hz-yt iframe,.hz-yt>div{position:absolute;inset:0;width:100%;height:100%}
    #view .hz-unit .g2,#view .hz-home .g2{grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}.hz-unit .grid>*,.hz-home .grid>*,.hz-vg>*{min-width:0}.hz-unit,.hz-home{min-width:0;max-width:100%}
    @media(min-width:980px){.hz-vg{display:grid;grid-template-columns:1.25fr 1fr;gap:14px;align-items:start}.hz-vg .hz-tx{max-height:460px}}`; document.head.appendChild(s); };

  // ---- course map
  async function home() {
    style(); await DD.on(ready); const d = await DD.on(load()); await DD.on(srv(true).catch(() => {}));
    const c = d.course, n = d.units.length, ok = d.units.filter((u) => U(u.id).done).length, cur = d.units.find((u) => !U(u.id).done) || d.units[n - 1];
    const nx = SRV && SRV.next, sess = nx ? (nx.miss.length ? `<div class="hz-warn">${esc(L.sessNo(nx.miss.map((x) => x.toUpperCase()).join(", ")))}</div>` : `<div class="hz-ok">${esc(L.sessOk(nx.unit.toUpperCase()))} <a class="btn gold sm" href="#sess" data-hzsess="1">${L.toSess} ${lang === "ar" ? "←" : "→"}</a></div>`) : "";
    const tile = (u) => { const done = !!U(u.id).done, op = unitOpen(d, u), st = STEPS.filter(([k, , nn]) => k !== "start" && stepOk(u, k, nn)).length;
      return `<button type="button" class="hz-u${done ? " ok" : u === cur ? " cur" : ""}" ${op ? `data-lgo='${esc(JSON.stringify(["hire", u.id]))}'` : `disabled title="${esc(L.lockU)}"`}><span class="n">${done ? "✓" : u.n}</span><span><b class="de" dir="ltr">${esc(u.t.de)}</b><small>${esc(lang === "de" ? u.t.en : T3(u.t))}</small><small>${op ? `${st}/${STEPS.length - 1}` : "🔒 " + esc(L.lockU)}</small></span></button>`; };
    V.innerHTML = top(`${icon("headset")} ${L.name}`) + `<div class="hz-home"><div class="hz-hero"><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="hz-ring" style="--p:${Math.round((ok / n) * 100)}"><b>${ok}/${n}</b></div><div style="flex:1;min-width:220px"><h2>${esc(T3(c.title))}</h2><p>${esc(T3(c.sub))}</p></div></div>
        <div>${c.facts.map(([k, de, ar]) => `<span class="hz-chip"><b>${esc(k)}</b> ${esc(lang === "ar" ? ar : de)}</span>`).join("")}</div>
        <div style="margin-top:10px"><button type="button" class="btn gold" data-lgo='${esc(JSON.stringify(["hire", cur.id]))}'>${ok ? L.cont : L.start}: ${L.unit} ${cur.n} – <span class="de" dir="ltr">${esc(cur.t.de)}</span> ${lang === "ar" ? "←" : "→"}</button></div></div>
      ${sess ? `<div class="card" style="margin-bottom:14px"><h3 class="mt0">${icon("calendar")} ${L.sess}</h3>${sess}</div>` : ""}
      <div class="card" style="margin-bottom:14px;border-inline-start:4px solid var(--gold,#F2B705)"><b>${icon("lock")} ${L.gate}</b></div>
      ${c.phases.map((ph) => { const us = d.units.filter((u) => u.id.slice(0, 2).toUpperCase() === ph.units.slice(0, 2).toUpperCase());
        return `<div class="hz-ph"><span class="pill de">${esc(ph.id)} · ${esc(ph.lv)}</span><h3>${esc(lang === "ar" ? ph.ar : ph.de)}</h3><span class="muted small">${esc(lang === "ar" ? ph.goal.ar : ph.goal.de)}</span></div><div class="hz-grid">${us.map(tile).join("") || `<p class="muted small">…</p>`}</div>`; }).join("")}
      <div class="grid g2" style="margin-top:16px"><div class="card"><h3 class="mt0">${L.rules}</h3><ul>${c.rules.map(([de, ar]) => `<li>${esc(lang === "ar" ? ar : de)}</li>`).join("")}</ul><h4>${L.honest}</h4>${c.honest.map(([de, ar]) => `<p class="small muted">${esc(lang === "ar" ? ar : de)}</p>`).join("")}</div>
        <div class="card"><h3 class="mt0">${L.plan}</h3>${c.week.map((w) => `<p><b>${esc(w.s)} · ${w.min} min</b><br><span class="small">${esc(lang === "ar" ? w.ar : w.de)}</span></p>`).join("")}<h4>${L.listen}</h4><ul>${c.listen.map(([nm, url, ar]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(nm)}</a> – <span class="small">${esc(ar)}</span></li>`).join("")}</ul></div></div></div>`;
    V.onclick = (e) => { if (e.target.closest("[data-hzsess]")) { e.preventDefault(); const b = document.querySelector('#nav button[data-v="sess"]'); if (b) b.click(); } };
  }

  // ---- one unit
  let curU = null;
  const paintNav = (u) => { if (curU !== u) return; document.querySelectorAll(".hz-steps [data-hst]").forEach((b) => { const s = STEPS.find((x) => x[0] === b.dataset.hst); b.classList.toggle("ok", !!s && s[0] !== "start" && stepOk(u, s[0], s[2])); });
    const pr = document.getElementById("hzPr"); if (pr) { const n = STEPS.length - 1, d = n - open(u).length; pr.style.width = Math.round((d / n) * 100) + "%"; } };
  async function unit(id, step) {
    style(); await DD.on(ready); const d = await DD.on(load()); await DD.on(srv().catch(() => {}));
    const u = d.units.find((x) => x.id === id); if (!u) return home();
    if (!unitOpen(d, u)) return home();
    curU = u; step = STEPS.some((s) => s[0] === step) ? step : "start";
    const i = STEPS.findIndex((s) => s[0] === step), prev = STEPS[i - 1], next = STEPS[i + 1];
    V.innerHTML = `<div class="hz-top"><div class="topline"><h2 style="font-size:clamp(20px,2.4vw,28px)"><span class="pill de">${esc(u.lv)}</span> <bdi>${L.unit} ${u.n}</bdi> · <bdi class="de" dir="ltr">${esc(u.t.de)}</bdi></h2><button type="button" class="btn soft sm" data-lgo='["hire"]'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button></div>
      <div style="height:6px;background:#E9ECF4;border-radius:6px;overflow:hidden"><i id="hzPr" style="display:block;height:100%;width:0;background:var(--gold,#F2B705);transition:width .3s"></i></div>
      <nav class="hz-steps" aria-label="${esc(L.map)}">${STEPS.map(([k, ic]) => `<button type="button" data-hst="${k}" class="${k === step ? "on" : ""}" ${k === step ? 'aria-current="step"' : ""} data-lgo='${esc(JSON.stringify(["hire", u.id, k]))}'>${icon(ic)} ${L.st[k]}</button>`).join("")}</nav></div>
      <div id="hzS" class="hz-unit"></div>
      <div class="hz-foot">${prev ? `<button type="button" class="btn soft" data-lgo='${esc(JSON.stringify(["hire", u.id, prev[0]]))}'>${lang === "ar" ? "→" : "←"} ${L.st[prev[0]]}</button>` : "<span></span>"}${next ? `<button type="button" class="btn gold" data-lgo='${esc(JSON.stringify(["hire", u.id, next[0]]))}'>${L.st[next[0]]} ${lang === "ar" ? "←" : "→"}</button>` : nextUnitBtn(d, u)}</div>`;
    paintNav(u); { const nv = document.querySelector(".hz-steps"), on = nv && nv.querySelector(".on"); if (on) nv.scrollLeft += on.getBoundingClientRect().left - nv.getBoundingClientRect().left - (nv.clientWidth - on.offsetWidth) / 2; }   // only the step bar scrolls, never the page
    V.onclick = null; await DD.on(R[step](u, document.getElementById("hzS"), d));
  }
  const nextUnitBtn = (d, u) => { const n = d.units[u.n]; return n && U(u.id).done ? `<button type="button" class="btn gold" data-lgo='${esc(JSON.stringify(["hire", n.id]))}'>${L.nextU}: ${esc(n.t.de)} ${lang === "ar" ? "←" : "→"}</button>` : "<span></span>"; };
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const sayBtn = (t, who = "N") => `<button type="button" class="say" data-hsay="${esc(t)}" data-who="${who}" aria-label="${esc(L.play)}">🔊</button>`;
  const wireSay = (box) => box.addEventListener("click", (e) => { const b = e.target.closest("[data-hsay]"); if (b) speak([[b.dataset.who || "N", b.dataset.hsay]], 0.95); });

  // YouTube IFrame API, loaded once
  let ytP = null; const yt = () => ytP || (ytP = new Promise((res) => { if (window.YT && window.YT.Player) return res(window.YT); const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(window.YT); }; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => res(null); document.head.appendChild(s); }));
  // words of a line as spans; w[i] = start of word i in ms after the line start
  const wordsHtml = (x) => x.split(" ").map((w, i) => `<span class="hz-w" data-i="${i}">${esc(w)}</span>`).join(" ");

  const R = {
    async start(u, S) {
      S.innerHTML = `<div class="grid g2"><div class="card"><h3 class="mt0">${icon("target")} ${L.goals}</h3><ul>${u.goal.map((g) => `<li><span class="de" dir="ltr">${esc(g.de)}</span>${lang === "ar" ? `<br><small class="muted">${esc(g.ar)}</small>` : ""}</li>`).join("")}</ul></div>
        <div class="card"><h3 class="mt0">${icon("message-circle")} ${L.warm}</h3><ol>${u.warm.map((g) => `<li><span class="de" dir="ltr">${esc(g.de)}</span>${lang === "ar" ? `<br><small class="muted">${esc(g.ar)}</small>` : ""}</li>`).join("")}</ol></div></div>
        <div class="card" style="margin-top:14px"><p class="mt0">${L.how}</p><div class="hz-steps" style="flex-wrap:wrap">${STEPS.slice(1).map(([k, ic, n]) => `<span class="hz-chip">${stepOk(u, k, n) ? "✓" : "○"} ${icon(ic)} ${L.st[k]}</span>`).join("")}</div>
        ${U(u.id).done ? `<div class="hz-ok" style="margin-top:10px">${L.unitDone}</div>` : ""}${u.hw.length ? `<h4>${L.hw}</h4><ul>${u.hw.map((h) => `<li>${esc(lang === "ar" ? h.ar : h.de)}</li>`).join("")}</ul>` : ""}</div>`;
    },
    async video(u, S) {
      const v = u.video, lines = v.tx || [];
      S.innerHTML = `<div class="card" style="margin-bottom:12px"><b>${L.vpre}:</b> <span class="de" dir="ltr">${esc(v && u.vpre.de)}</span>${lang === "ar" ? `<br><small class="muted">${esc(u.vpre.ar)}</small>` : ""}</div>
        <div class="hz-vg"><div><div class="hz-yt"><div id="hzYt"></div></div>
          <div class="small" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0"><label style="display:inline-flex;gap:4px;align-items:center"><input type="checkbox" id="hzF" checked> ${L.follow}</label><button type="button" class="btn soft sm" id="hzSl">${L.slow}</button><button type="button" class="btn soft sm" id="hzLp">${L.loop}</button>
            <span style="margin-inline-start:auto"><b>${L.subs}:</b> ${[["de", "DE"], ["ar", "عربي"], ["en", "EN"], ["off", L.off]].map(([c, n]) => `<button type="button" class="btn soft sm" data-hcc="${c}">${n}</button>`).join("")}</span></div>
          ${v.auto ? `<p class="small muted mt0">${L.auto}</p>` : ""}</div>
          <div><p class="small muted mt0">${L.tapLine}</p><div class="hz-tx" id="hzTx" lang="de" dir="ltr">${lines.map((l, i) => `<button type="button" class="hz-l" data-li="${i}" data-t="${l.t}"><span class="tm">${fmt(l.t)}</span>${wordsHtml(l.x)}</button>`).join("")}</div></div></div>
        <h3>${L.vq}</h3>${quiz("hzv-" + u.id, u.vq.map((q) => ({ q: q.q, o: q.o.map((o, k) => [o, k]), a: 0, x: { ar: q.x, en: q.x } })))}
        ${u.more.length ? `<h3>${L.more}</h3><div class="grid g2">${u.more.map((m) => `<div class="card"><div class="hz-yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.id)}?rel=0&playsinline=1&hl=de" title="${esc(m.t)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><p class="small"><b>${esc(m.t)}</b> · ${esc(m.ch)}<br><span class="muted">${esc(m.ar)}</span></p></div>`).join("")}</div>` : ""}
        ${u.listen.length ? `<h3>${L.listen}</h3><ul>${u.listen.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.n)}</a> – ${esc(x.ar)}</li>`).join("")}</ul>` : ""}`;
      wireQuiz("hzv-" + u.id, (p) => setSc(u, "video", p));
      const TX = document.getElementById("hzTx"), LN = [...TX.querySelectorAll(".hz-l")];
      let player = null, loop = null, last = -1, lastW = -1;
      const Y = await yt(); const host = document.getElementById("hzYt"); if (!host) return;
      if (!Y) { host.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?start=${v.a}&end=${v.b}&rel=0&playsinline=1" title="${esc(v.t)}" allow="encrypted-media; fullscreen" allowfullscreen></iframe>`; return; }
      player = new Y.Player(host, { host: "https://www.youtube-nocookie.com", videoId: v.id, playerVars: { start: v.a, end: v.b, rel: 0, playsinline: 1, hl: "de", cc_load_policy: 0, modestbranding: 1, origin: location.origin } });
      const seek = (t) => { try { player.seekTo(t, true); player.playVideo(); } catch {} };
      TX.addEventListener("click", (e) => { const b = e.target.closest(".hz-l"); if (b) { loop = null; seek(+b.dataset.t); } });
      document.getElementById("hzSl").onclick = (e) => { try { const slow = player.getPlaybackRate() < 1; player.setPlaybackRate(slow ? 1 : 0.75); e.target.classList.toggle("gold", !slow); } catch {} };
      document.getElementById("hzLp").onclick = (e) => { if (loop) { loop = null; e.target.classList.remove("gold"); return; } if (last >= 0) { loop = lines[last]; e.target.classList.add("gold"); seek(loop.t); } };
      S.querySelectorAll("[data-hcc]").forEach((b) => (b.onclick = () => { const c = b.dataset.hcc; try { if (c === "off") player.unloadModule("captions"); else { player.loadModule("captions"); player.setOption("captions", "track", c === "de" ? { languageCode: "de" } : { languageCode: "de", translationLanguage: { languageCode: c } }); } } catch {} S.querySelectorAll("[data-hcc]").forEach((x) => x.classList.toggle("gold", x === b)); }));
      // the cursor: the line playing now, and inside it the word (word times from the captions)
      const tickV = () => { if (!document.body.contains(TX)) { try { player.destroy(); } catch {} return; }
        let t = 0; try { t = player.getCurrentTime() || 0; } catch {}
        if (loop && t >= loop.e) seek(loop.t);
        let i = -1; for (let k = 0; k < lines.length; k++) { if (lines[k].t <= t + 0.05) i = k; else break; }
        if (i >= 0 && t > lines[i].e + 1.5) i = -1;
        if (i !== last) { if (LN[last]) { LN[last].classList.remove("cur"); LN[last].querySelectorAll(".hz-w").forEach((w) => w.classList.remove("on", "past")); } last = i; lastW = -1;
          if (LN[i]) { LN[i].classList.add("cur"); if (document.getElementById("hzF").checked) TX.scrollTo({ top: LN[i].offsetTop - TX.clientHeight / 3, behavior: "smooth" }); } }
        if (i >= 0) { const ms = (t - lines[i].t) * 1000, w = lines[i].w; let j = 0; while (j + 1 < w.length && w[j + 1] <= ms) j++;
          if (j !== lastW) { const sp = LN[i].querySelectorAll(".hz-w"); sp.forEach((x, k) => { x.classList.toggle("on", k === j); x.classList.toggle("past", k < j); }); lastW = j; } }
        requestAnimationFrame(tickV); };
      requestAnimationFrame(tickV);
    },
    async words(u, S) {
      const W = u.w, mn = (w) => (lang === "ar" ? w[1] : w[2]);
      const pick = mix(W, hash(u.id + new Date().toDateString())).slice(0, 10);
      const qs = pick.map((w) => { const others = mix(W.filter((x) => x !== w), hash(w[0])).slice(0, 3); return { q: w[0], o: [[mn(w), 0], ...others.map((x, k) => [mn(x), k + 1])], a: 0 }; });
      S.innerHTML = `<div class="card"><p class="mt0"><button type="button" class="btn gold sm" id="hzSA">${L.saveAll}</button> <span class="small muted" id="hzSAr"></span></p>${wgrid(W.map((w) => [w[0], mn(w)]))}</div>
        <div class="card" style="margin-top:12px"><h3 class="mt0">${L.ex}</h3>${W.map((w) => `<p class="de" dir="ltr" style="margin:4px 0">${sayBtn(w[3])} <b>${esc(w[0])}</b> – ${esc(w[3])}</p>`).join("")}</div>
        <h3>${L.wq}</h3><p class="small muted">${L.min70}</p>${quiz("hzw-" + u.id, qs)}`;
      wireSay(S); S.addEventListener("click", (e) => { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say, 0.9); });
      document.getElementById("hzSA").onclick = () => { document.getElementById("hzSAr").textContent = L.saved(saveAll(W.map((w) => [w[0], w[1], w[2]]))); };
      wireQuiz("hzw-" + u.id, (p) => setSc(u, "words", p));
    },
    async dialog(u, S) {
      const lines = u.lines, heard = (sc(u.id, "dialog") || 0) > 0 || !!U(u.id).heard;
      const ord = lines.length >= 7 ? lines.slice(2, 7) : lines.slice(0, 5);
      const qs = [...u.q.map((q) => ({ q: q.q, o: q.o.map((o, k) => [o, k]), a: 0, x: { ar: q.x, en: q.x } })), ...u.rf.map((q) => ({ t: "rf", q: q.q, a: q.a, x: { ar: q.x, en: q.x } })), { t: "order", o: ord.map((l, k) => [l[1], k]) }];
      S.innerHTML = `<div class="card"><p class="mt0"><b>${esc(u.sit.de)}</b>${lang === "ar" ? `<br><small class="muted">${esc(u.sit.ar)}</small>` : ""}</p>
        <p class="small">${Object.entries(u.who).map(([k, w]) => `<span class="hz-chip"><b>${k}</b> ${esc(w.de)}</span>`).join("")}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn navy" id="hzP">🔊 ${L.play}</button><button type="button" class="btn soft" id="hzPs">${L.slowH}</button><button type="button" class="btn soft" id="hzX">■ ${L.stop}</button><button type="button" class="btn soft sm" id="hzT">${heard ? L.hideAr : L.showTx}</button></div>
        ${heard ? "" : `<p class="small muted" id="hzLk">🔒 ${L.listenFirst}</p>`}
        <div id="hzD" lang="de" dir="ltr" style="margin-top:12px;font-size:17px;${heard ? "" : "display:none"}">${lines.map(([w, de, ar], i) => `<div class="hz-dl" data-l="${i}"><span class="who" style="color:${{ A: "#C2410C", B: "#1D4ED8", C: "#7C3AED", D: "#047857" }[w]}">${esc((u.who[w] || {}).de ? u.who[w].de.split(",")[0] : w)}:</span>${sayBtn(de, w)}<span class="tx">${wordsHtml(de)}</span>${lang === "ar" ? `<span class="ar" dir="rtl" lang="ar">${esc(ar)}</span>` : ""}</div>`).join("")}</div></div>
        <h3>${L.q}</h3>${quiz("hzd-" + u.id, qs)}`;
      wireSay(S);
      const box = document.getElementById("hzD"), DL = [...box.querySelectorAll(".hz-dl")];
      // word highlight inside the playing line: the recording's own clock (DSpeak.el), spread over the words by length
      let raf = 0, curL = -1;
      const follow = () => { cancelAnimationFrame(raf); const el = window.DSpeak && DSpeak.el; const stepW = () => { if (!document.body.contains(box)) return; const d = DL[curL];
        if (d && el && el.duration > 0) { const ws = d.querySelectorAll(".hz-w"), tot = [...ws].reduce((a, w) => a + w.textContent.length + 1, 0), at = (el.currentTime / el.duration) * tot; let acc = 0; ws.forEach((w) => { const s0 = acc; acc += w.textContent.length + 1; w.classList.toggle("on", at >= s0 && at < acc); w.classList.toggle("past", at >= acc); }); }
        raf = requestAnimationFrame(stepW); }; raf = requestAnimationFrame(stepW); };
      // one recording per sentence: map the sentence index back to the dialogue line
      const lineOf = lines.flatMap(([, de], i) => kit.split(de).map(() => i));
      const show = () => { box.style.display = "block"; const k = document.getElementById("hzLk"); if (k) k.remove(); U(u.id).heard = 1; save(); };
      const play = (r) => { speak(lines.map(([w, de]) => [w, de]), r, { onPart: (i) => { const l = lineOf[i]; if (l !== curL) { if (DL[curL]) { DL[curL].classList.remove("cur"); DL[curL].querySelectorAll(".hz-w").forEach((w) => w.classList.remove("on", "past")); } curL = l; if (DL[l]) DL[l].classList.add("cur"); } }, onEnd: () => { cancelAnimationFrame(raf); DL.forEach((d) => d.classList.remove("cur")); curL = -1; show(); } }); follow(); };
      document.getElementById("hzP").onclick = () => play(1); document.getElementById("hzPs").onclick = () => play(0.8);
      document.getElementById("hzX").onclick = () => { hush(); cancelAnimationFrame(raf); };
      document.getElementById("hzT").onclick = (e) => { if (box.style.display === "none") { show(); e.target.textContent = L.hideAr; return; } const off = box.classList.toggle("hz-noar"); e.target.textContent = off ? L.ar : L.hideAr; };
      wireQuiz("hzd-" + u.id, (p) => { show(); setSc(u, "dialog", p); });
    },
    async phrases(u, S) {
      const groups = [...new Set(u.r.map((r) => r[0]))];
      const qs = mix(u.r, hash(u.id + "r")).slice(0, 6).map((r) => phQ(r, 3, hash(r[1])));
      S.innerHTML = `<div class="card">${groups.map((g) => `<div class="hz-ph-g"><h4>${esc(g)}</h4>${u.r.filter((r) => r[0] === g).map(([, de, ar]) => `<div class="hz-ph-i">${sayBtn(de)}<div><b class="de" dir="ltr">${esc(de)}</b>${lang === "ar" ? `<br><small class="muted">${esc(ar)}</small>` : ""}</div></div>`).join("")}</div>`).join("")}</div>
        <h3>${L.phq}</h3><p class="small muted">${L.min70}</p>${quiz("hzr-" + u.id, qs)}`;
      wireSay(S); wireQuiz("hzr-" + u.id, (p) => setSc(u, "phrases", p));
    },
    async grammar(u, S) {
      const g = u.g, rule = (r) => (lang === "ar" ? r.ar : r.en);
      S.innerHTML = `<div class="card"><h3 class="mt0 de" dir="ltr">${esc(g.de)}</h3><p class="muted mt0">${esc(lang === "ar" ? g.ar : g.en)}</p><h4>${L.rule}</h4><ul>${u.gr.map((r) => `<li>${esc(rule(r))}</li>`).join("")}</ul>
        ${u.gt.length ? `<div style="overflow-x:auto" dir="ltr"><table class="hz-tab"><tr>${u.gt[0].map((c) => `<th>${esc(c)}</th>`).join("")}</tr>${u.gt.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>` : ""}
        <h4>${L.ex}</h4>${u.gx.map(([de, ar]) => `<p class="de" dir="ltr" style="margin:4px 0">${sayBtn(de)} ${esc(de)}${lang === "ar" ? ` <small class="muted" dir="rtl">– ${esc(ar)}</small>` : ""}</p>`).join("")}
        <h4>${L.mist}</h4>${u.mist.map(([bad, good, why]) => `<div class="hz-mist"><span class="bad de" dir="ltr">${esc(bad)}</span><span class="good de" dir="ltr">✓ ${esc(good)}</span>${lang === "ar" ? `<small>${esc(why)}</small>` : ""}</div>`).join("")}</div>
        <h3>${L.gq}</h3><p class="small muted">${L.min70}</p>${quiz("hzg-" + u.id, u.gq.map((q) => ({ q: q.q, o: q.o.map((o, k) => [o, k]), a: 0, x: { ar: q.x, en: q.x } })))}`;
      wireSay(S); wireQuiz("hzg-" + u.id, (p) => setSc(u, "grammar", p));
    },
    async translate(u, S) { await typeTask(u, S, "translate", u.tr.map((t) => ({ show: `<span dir="rtl" lang="ar">${esc(t.ar)}</span>`, want: t.de, ci: true })), L.trX); },
    async dict(u, S) { await typeTask(u, S, "dict", u.dict.map((n) => { const [w, de] = u.lines[n - 1]; return { show: `<button type="button" class="btn navy sm" data-dsay="${esc(de)}" data-who="${w}">🔊 ${L.hear}</button> <button type="button" class="btn soft sm" data-dsay="${esc(de)}" data-who="${w}" data-slow="1">${L.slowH}</button>`, want: de, ci: false, hideModel: true }; }), L.dictX); },
    async shadow(u, S) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition, items = u.shadow.map((n) => u.lines[n - 1]);
      const got = (U(u.id).sh = U(u.id).sh || {});
      S.innerHTML = `<div class="card"><p class="mt0">${L.shX}</p>${SR ? "" : `<p class="hz-warn small">${L.noSR}</p>`}</div>` + items.map(([w, de, ar], i) => `<div class="hz-it" data-si="${i}"><p class="de" dir="ltr" style="font-size:18px;margin:0 0 6px">${wordsHtml(de)}</p>${lang === "ar" ? `<small class="muted">${esc(ar)}</small>` : ""}
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn navy sm" data-sp="${i}">🔊 ${L.hear}</button>${SR ? `<button type="button" class="btn gold sm" data-sr="${i}">🎙 ${L.rec}</button>` : ""}<button type="button" class="btn soft sm" data-self="${i}">${L.self}</button></div><div class="res" id="hzSr${i}">${got[i] != null ? "✓ " + got[i] + "%" : ""}</div></div>`).join("");
      const doneCheck = () => { if (items.every((_, i) => got[i] != null)) setSc(u, "shadow", 1); else save(); };
      S.addEventListener("click", (e) => {
        const p = e.target.closest("[data-sp]"); if (p) { const [w, de] = items[+p.dataset.sp]; speak([[w, de]], 1); return; }
        const s = e.target.closest("[data-self]"); if (s) { got[+s.dataset.self] = got[+s.dataset.self] || 0; document.getElementById("hzSr" + s.dataset.self).textContent = "✓"; doneCheck(); return; }
        const r = e.target.closest("[data-sr]"); if (!r || !SR) return; const i = +r.dataset.sr, out = document.getElementById("hzSr" + i), rec = new SR(); if (window.DRec) DRec.sr = rec; rec.lang = "de-DE"; rec.interimResults = false; rec.maxAlternatives = 1;
        r.textContent = "… " + L.recStop; rec.onresult = (ev) => { const said = ((ev.results[0] || [])[0] || {}).transcript || "", c = cmpWords(items[i][1], said, true); out.innerHTML = `${c.html} <b>${c.p}%</b><br><small class="muted">${L.said}: <bdi dir="ltr" lang="de">„${esc(said)}“</bdi></small>`; got[i] = Math.max(got[i] || 0, c.p); doneCheck(); };
        rec.onend = () => { r.textContent = "🎙 " + L.rec; }; rec.onerror = () => { r.textContent = "🎙 " + L.rec; out.textContent = L.micNo; }; try { rec.start(); } catch {} });
    },
    async role(u, S) {
      const me = "B", lines = u.lines; let i = -1;
      S.innerHTML = `<div class="hz-sim" id="hzSim"><p class="mt0"><b>${L.simX}: ${esc((u.who[me] || {}).de || me)}</b></p><p class="muted small">${esc(lang === "ar" ? u.sit.ar : u.sit.de)}</p><div id="hzSb"></div><button type="button" class="btn gold" id="hzSg">📞 ${L.simGo}</button></div>
        <h3>${L.roles}</h3><div class="grid g2">${u.role.map((r) => `<div class="card"><h4 class="mt0">${esc(r.r)} · ${esc(r.t)}</h4><p class="de" dir="ltr">${esc(r.de)}</p>${lang === "ar" ? `<p class="small muted">${esc(r.ar)}</p>` : ""}</div>`).join("")}</div>`;
      const sb = document.getElementById("hzSb"), go = document.getElementById("hzSg");
      const step = () => { i++; if (i >= lines.length) { sb.insertAdjacentHTML("beforeend", `<div class="bub">✅ ${L.simEnd}</div>`); go.style.display = "none"; setSc(u, "role", 1); return; }
        const [w, de, ar] = lines[i];
        if (w !== me) { sb.insertAdjacentHTML("beforeend", `<div class="bub" dir="ltr" lang="de"><b>${esc((u.who[w] || {}).de.split(",")[0])}:</b> ${esc(de)}</div>`); go.textContent = "…"; speak([[w, de]], 1, { onEnd: () => { go.textContent = L.simNext + (lang === "ar" ? " ←" : " →"); step(); } }); }
        else { sb.insertAdjacentHTML("beforeend", `<div class="bub me"><b>${L.simYour}</b><br><small class="muted">${L.simHint}: ${esc(lang === "ar" ? ar : "")}</small> <button type="button" class="btn soft sm" data-show="${i}">${L.simShow}</button><div class="hide de" dir="ltr" id="hzSo${i}">${esc(de)}</div></div>`); go.textContent = L.simNext + (lang === "ar" ? " ←" : " →"); }
        sb.lastElementChild.scrollIntoView({ block: "nearest" }); };
      go.onclick = () => { go.textContent = L.simNext + (lang === "ar" ? " ←" : " →"); step(); };
      sb.addEventListener("click", (e) => { const b = e.target.closest("[data-show]"); if (b) { document.getElementById("hzSo" + b.dataset.show).classList.remove("hide"); b.remove(); } });
    },
    async write(u, S) {
      const w = u.write, h = handed(u.id, "w"), dk = kit.dkey ? kit.dkey("dd_hire_w_" + u.id) : "dd_hire_w_" + u.id, cnt = (t) => t.split(/\s+/).filter(Boolean).length;
      S.innerHTML = `<div class="card"><p class="mt0 de" dir="ltr"><b>${esc(w.de)}</b></p>${lang === "ar" ? `<p class="small muted">${esc(w.ar)}</p>` : ""}<p class="small muted">${w.min}–${cntW(w.max, L.words)} · ${L.wX}</p>
        ${h ? status(h) : `<textarea class="inp" id="hzWt" rows="9" dir="ltr" lang="de" style="width:100%;font-size:16px">${esc(localStorage.getItem(dk) || "")}</textarea>
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span class="small muted" id="hzWc"></span><button type="button" class="btn gold" id="hzWs">${L.send}</button><span class="msg" id="hzWm"></span></div>`}</div>
        ${h ? `<div class="card" style="margin-top:12px"><h3 class="mt0">${L.model}</h3><p class="de" dir="ltr" style="white-space:pre-line">${esc(u.model.join("\n"))}</p></div>` : ""}`;
      if (h) return;
      const ta = document.getElementById("hzWt"), wc = () => { document.getElementById("hzWc").textContent = cnt(ta.value) + " " + L.words; }; wc();
      ta.oninput = () => { wc(); try { localStorage.setItem(dk, ta.value); } catch {} };
      const sb = document.getElementById("hzWs"); if (sb) sb.onclick = async () => { const m = document.getElementById("hzWm"); if (cnt(ta.value) < Math.max(20, Math.round(w.min * 0.8))) { m.className = "msg err"; m.textContent = L.tooShort(Math.max(20, Math.round(w.min * 0.8))); return; }
        sb.disabled = true; const r = await fetch("/api/me/hire", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ unit: u.id, part: "w", text: ta.value, lang }) }).then((x) => x.json()).catch(() => ({}));
        if (!r.ok) { sb.disabled = false; m.className = "msg err"; m.textContent = r.error || L.err; return; }
        try { localStorage.removeItem(dk); } catch {} await srv(true); setSc(u, "write", 1); if (sb.isConnected) unit(u.id, "write"); };
    },
    async speak(u, S) {
      const sp = u.speak, h = handed(u.id, "s"), can = !!(window.DRec && navigator.mediaDevices && window.MediaRecorder);
      S.innerHTML = `<div class="card"><h3 class="mt0">${icon("microphone")} ${L.spX}</h3><p class="de" dir="ltr"><b>${esc(sp.de)}</b></p>${lang === "ar" ? `<p class="small muted">${esc(sp.ar)}</p>` : ""}<p class="small muted">≈ ${sp.sec} ${L.sec}</p>
        ${h ? status(h) : can ? `<p><button type="button" class="btn gold" id="hzRc">🎙 ${L.rec}</button> <span class="small muted" id="hzRt"></span></p><audio id="hzAu" controls class="hide" style="width:100%"></audio><p><button type="button" class="btn navy hide" id="hzRs">${L.sendA}</button> <span class="msg" id="hzRm"></span></p>` : `<p class="hz-warn">${L.micNo}</p>`}</div>`;
      if (h || !can) return;
      const R0 = DRec((st, t, url) => { const b = document.getElementById("hzRc"); if (!b) return; if (st === "rec") { b.textContent = "■ " + L.recStop; document.getElementById("hzRt").textContent = fmt(t); } else { b.textContent = "🎙 " + L.rec; if (url) { const a = document.getElementById("hzAu"); a.src = url; a.classList.remove("hide"); document.getElementById("hzRs").classList.remove("hide"); } } });
      document.getElementById("hzRc").onclick = async () => { try { await R0.toggle(); } catch { document.getElementById("hzRm").textContent = L.micNo; } };
      document.getElementById("hzRs").onclick = async (e) => { const m = document.getElementById("hzRm"); e.target.disabled = true; m.className = "msg"; m.textContent = "…";
        let key = null; try { key = await R0.upload(); } catch {} if (!key) { e.target.disabled = false; m.className = "msg err"; m.textContent = L.err; return; }
        const r = await fetch("/api/me/hire", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ unit: u.id, part: "s", audio_key: key, text: sp.de.slice(0, 200), lang }) }).then((x) => x.json()).catch(() => ({}));
        if (!r.ok) { e.target.disabled = false; m.className = "msg err"; m.textContent = r.error || L.err; return; }
        await srv(true); setSc(u, "speak", 1); if (e.target.isConnected) unit(u.id, "speak"); };
    },
    async test(u, S) {
      const seed = hash(u.id + "t" + new Date().toDateString()), mn = (w) => (lang === "ar" ? w[1] : w[2]);
      const voc = mix(u.w, seed).slice(0, 4).map((w) => ({ q: w[0], o: [[mn(w), 0], ...mix(u.w.filter((x) => x !== w), hash(w[0] + "t")).slice(0, 3).map((x, k) => [mn(x), k + 1])], a: 0 }));
      const ph = mix(u.r, seed + 1).slice(0, 2).map((r) => phQ(r, 2, hash(r[1] + "t")));
      const gr = mix(u.gq, seed + 2).slice(0, 4).map((q) => ({ q: q.q, o: q.o.map((o, k) => [o, k]), a: 0, x: { ar: q.x, en: q.x } }));
      const dq = mix(u.q, seed + 3).slice(0, 2).map((q) => ({ q: q.q, o: q.o.map((o, k) => [o, k]), a: 0, x: { ar: q.x, en: q.x } }));
      S.innerHTML = `<div class="card"><p class="mt0">${L.testX}</p>${sc(u.id, "test") != null ? `<p><b>${sc(u.id, "test")}%</b></p>` : ""}</div>${quiz("hzt-" + u.id, [...voc, ...ph, ...gr, ...dq])}<div id="hzTd" style="margin-top:12px"></div>`;
      wireQuiz("hzt-" + u.id, (p) => { setSc(u, "test", p); const td = document.getElementById("hzTd"), o = open(u);
        td.innerHTML = !o.length ? `<div class="hz-ok"><b>${L.unitDone}</b><br>${nextUnitBtn(D, u)}</div>` : `<div class="hz-warn">${L.unitTodo} ${o.map((k) => `<a href="#" data-lgo='${esc(JSON.stringify(["hire", u.id, k]))}'>${L.st[k]}</a>`).join(" · ")}</div>`; });
    },
  };
  // a key-phrase question: Arabic meaning → the German phrase; without Arabic: the function («Nachfragen») → a phrase of it
  function phQ([g, de, ar], n, seed) { const pool = lang === "ar" ? curU.r.filter((x) => x[1] !== de) : curU.r.filter((x) => x[0] !== g);
    return { q: lang === "ar" ? ar : g + " → ?", o: [[de, 0], ...mix(pool, seed).slice(0, n).map((x, k) => [x[1], k + 1])], a: 0 }; }
  const status = (h) => `<div class="${h.status === "redo" ? "hz-warn" : "hz-ok"}" style="margin-bottom:8px"><b>${h.status === "reviewed" ? L.rev + (h.grade != null ? ` · ${h.grade}/100` : "") : h.status === "redo" ? L.redo : L.sent}</b>${h.feedback ? `<div style="margin-top:6px;white-space:pre-line">${esc(h.feedback)}</div>` : ""}</div>`;
  // translation and dictation: type, check word by word, see the model
  async function typeTask(u, S, key, items, intro) {
    const got = ((U(u.id).ty = U(u.id).ty || {})[key] = (U(u.id).ty || {})[key] || {});
    S.innerHTML = `<div class="card"><p class="mt0">${intro}</p></div>` + items.map((it, i) => `<div class="hz-it"><div style="margin-bottom:8px">${i + 1}. ${it.show}</div><input class="inp" dir="ltr" lang="de" style="width:100%;font-size:16px" data-ti="${i}" autocomplete="off" spellcheck="false"><div style="margin-top:6px"><button type="button" class="btn gold sm" data-tc="${i}">${L.check}</button></div><div class="res" id="hzR${key}${i}">${got[i] != null ? "✓ " + got[i] + "%" : ""}</div></div>`).join("");
    S.addEventListener("click", (e) => {
      const d = e.target.closest("[data-dsay]"); if (d) { speak([[d.dataset.who || "N", d.dataset.dsay]], d.dataset.slow ? 0.75 : 1); return; }
      const c = e.target.closest("[data-tc]"); if (!c) return; const i = +c.dataset.tc, it = items[i], val = S.querySelector(`[data-ti="${i}"]`).value.trim(); if (!val) return;
      const r = cmpWords(it.want, val, it.ci); got[i] = Math.max(got[i] || 0, r.p);
      document.getElementById(`hzR${key}${i}`).innerHTML = `${r.html} <b>${r.p}%</b>${it.hideModel && r.p === 100 ? "" : `<br><small class="muted">${L.model}:</small> <span dir="ltr" lang="de">${esc(it.want)}</span>`}`;
      if (items.every((_, k) => got[k] != null)) setSc(u, key, Math.max(1, Math.round(Object.values(got).reduce((a, b) => a + b, 0) / items.length))); else save();
    });
    S.addEventListener("keydown", (e) => { const t = e.target.closest && e.target.closest("[data-ti]"); if (t && e.key === "Enter") { e.preventDefault(); S.querySelector(`[data-tc="${t.dataset.ti}"]`).click(); } });
  }

  const view = async (id, step) => {
    if (!ENT.all && !(ENT.sec || []).includes("hire")) {
      style(); const T = await DD.on(fetch("/learn/lv/teaser/hire.json").then((r) => (r.ok ? r.json() : null)).catch(() => null));
      V.innerHTML = top(`${icon("headset")} ${L.name}`) + `<div class="card lockc" style="border:2px solid var(--gold);background:#FFFBEA"><h3 class="mt0">🔒 ${L.lockT}</h3><p class="muted">${L.lockX}</p><p>${L.x}</p></div>` +
        (T ? `<h3>${L.map}</h3><div class="hz-grid">${T.units.map((u) => `<button type="button" class="hz-u" disabled><span class="n">${u.n}</span><span><b class="de" dir="ltr">${esc(u.t.de)}</b><small>${esc(lang === "de" ? u.t.en : T3(u.t))}</small><small class="de">${esc(u.lv)}</small></span></button>`).join("")}</div>` : "");
      return;
    }
    return id ? unit(id, step) : home();
  };
  return { view, label: L.name, labelX: L.x };
};
