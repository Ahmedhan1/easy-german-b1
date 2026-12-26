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
    ar: { open: "افتح الدليل", noCamX: "الكاميرا لا تعمل على هذا الجهاز. يمكنك أن تكمل بالميكروفون فقط.", name: "محاكي المقابلة", x: "مقابلة كاملة بالألماني قبل المقابلة الحقيقية: محاوِر يسألك بصوته، أنت تجيب بصوتك والكاميرا مفتوحة، وفي النهاية تقرير بنقاط قوتك وأخطائك وإجابة أحسن.", sim: "هذه محاكاة للتدريب: المحاوِر شخصية افتراضية، والأسئلة مكتوبة من خبرتنا بالمقابلات الحقيقية.", q: "سؤال", min: "دقيقة", prep: "جهّز نفسك", best: "أحسن نتيجة", brief: "قبل أن تدخل", dressT: "اللبس والمكان", conf: "أرتدي ملابس رسمية وفي مكان هادئ", cam: "افتح الكاميرا والمايك", camOn: "الكاميرا تعمل", camX: "صورتك تظهر على جهازك فقط: لا تُسجَّل ولا تُرسل ولا تُحفظ. إجاباتك الصوتية فقط هي التي تُرسل من أجل التقييم.", noCam: "لا يوجد كاميرا؟ أكمل بالميكروفون فقط", needMic: "نحتاج إذن الميكروفون حتى تجيب. افتح الإذن من إعدادات المتصفح وجرّب مرة أخرى.", noMic: "لا يوجد ميكروفون على هذا الجهاز. وصّل ميكروفونًا أو سماعة بميكروفون، أو افتح المقابلة من هاتفك، وجرّب مرة أخرى.", enter: "ادخل غرفة المقابلة", hear: "Ja, ich höre Sie gut.", your: "دورك: أجب الآن", get: "جهّز نفسك…", rec: "يسجّل", done: "أنهيت إجابتي", rep: "كرّر السؤال", end: "إنهاء المقابلة", endQ: "تنهي المقابلة الآن؟", sub: "الترجمة", repT: "تقرير المقابلة", overall: "التقييم العام", wait: "نحلّل إجاباتك…", noAI: "التقييم الآلي غير متاح الآن. قارن إجابتك بالإجابة النموذجية والنصائح.", heard: "الذي فهمناه من كلامك", model: "إجابة نموذجية", better: "إجابتك بشكل أحسن", tips: "نصائح", corr: "تصحيحات", why: "يختبرون ما", again: "مقابلة مرة أخرى بنفس الأسئلة", other: "مقابلة مرة أخرى", content: "المحتوى", german: "الألمانية", polite: "الأسلوب", v: { strong: "قوي: جاهز للإنترفيو", ok: "جيد: تحتاج تدريب بسيط", weak: "تحتاج تدريب أكثر" }, skip: "لم تُسجَّل إجابة", listen: "استمع", lock: "محاكي المقابلة متاح في باقات مختارة.", slow: "الإنترنت بطيء: نكمّل رفع إجاباتك…" },
    en: { open: "Open the guide", noCamX: "The camera is not available on this device. You can continue with the microphone only.", name: "Interview simulator", x: "A real German interview before the real one: an interviewer asks you aloud, you answer by voice with your camera on, and at the end a report shows your strengths, your mistakes and a better answer.", sim: "This is a training simulation: the interviewer is a virtual character; the questions are written from our experience of real interviews.", q: "questions", min: "min", prep: "Prepare", best: "Best result", brief: "Before you go in", dressT: "Clothes and room", conf: "I am dressed formally and in a quiet place", cam: "Open camera and microphone", camOn: "Camera is on", camX: "Your picture only shows on your device: it is never recorded, sent or stored. Only your spoken answers are sent for feedback.", noCam: "No camera? Continue with the microphone only", needMic: "We need microphone access for your answers. Allow it in the browser settings and try again.", noMic: "No microphone was found on this device. Connect one (a headset works) or open the interview on your phone, then try again.", enter: "Enter the interview room", hear: "Ja, ich höre Sie gut.", your: "Your turn: answer now", get: "Get ready…", rec: "Recording", done: "I have finished my answer", rep: "Repeat the question", end: "End the interview", endQ: "End the interview now?", sub: "Translation", repT: "Interview report", overall: "Overall", wait: "Analysing your answers…", noAI: "Automatic feedback is not available right now. Compare your answer with the model answer and the tips.", heard: "What we understood", model: "Model answer", better: "Your answer, improved", tips: "Tips", corr: "Corrections", why: "What it tests", again: "Same interview again", other: "Another interview", content: "Content", german: "German", polite: "Manner", v: { strong: "Strong: ready for the interview", ok: "Good: needs a little practice", weak: "Needs more practice" }, skip: "No answer recorded", listen: "Listen", lock: "The interview simulator is part of selected packages.", slow: "Slow connection: still uploading your answers…" },
    de: { open: "Ratgeber öffnen", noCamX: "Die Kamera ist auf diesem Gerät nicht verfügbar. Du kannst nur mit dem Mikrofon weitermachen.", name: "Interview-Simulator", x: "Ein echtes Vorstellungsgespräch auf Deutsch vor dem echten: Ein Interviewer fragt laut, du antwortest mit Stimme und Kamera, am Ende zeigt ein Bericht Stärken, Fehler und eine bessere Antwort.", sim: "Das ist eine Trainings-Simulation: Der Interviewer ist eine virtuelle Figur; die Fragen beruhen auf unserer Erfahrung mit echten Gesprächen.", q: "Fragen", min: "Min.", prep: "Vorbereiten", best: "Bestes Ergebnis", brief: "Bevor es losgeht", dressT: "Kleidung und Raum", conf: "Ich bin formell gekleidet und an einem ruhigen Ort", cam: "Kamera und Mikrofon öffnen", camOn: "Kamera ist an", camX: "Dein Bild erscheint nur auf deinem Gerät: Es wird nie aufgenommen, gesendet oder gespeichert. Nur deine gesprochenen Antworten gehen zur Auswertung.", noCam: "Keine Kamera? Nur mit Mikrofon weiter", needMic: "Für die Antworten brauchen wir das Mikrofon. Bitte im Browser erlauben und erneut versuchen.", noMic: "Auf diesem Gerät wurde kein Mikrofon gefunden. Schließe eins an (ein Headset reicht) oder öffne das Interview auf dem Handy und versuche es erneut.", enter: "Den Gesprächsraum betreten", hear: "Ja, ich höre Sie gut.", your: "Du bist dran: jetzt antworten", get: "Gleich geht's los…", rec: "Aufnahme", done: "Antwort fertig", rep: "Frage wiederholen", end: "Gespräch beenden", endQ: "Das Gespräch jetzt beenden?", sub: "Übersetzung", repT: "Gesprächsbericht", overall: "Gesamt", wait: "Deine Antworten werden ausgewertet…", noAI: "Die automatische Auswertung ist gerade nicht verfügbar. Vergleiche mit der Musterantwort und den Tipps.", heard: "Das haben wir verstanden", model: "Musterantwort", better: "Deine Antwort, verbessert", tips: "Tipps", corr: "Korrekturen", why: "Was geprüft wird", again: "Dasselbe Gespräch noch einmal", other: "Anderes Gespräch", content: "Inhalt", german: "Deutsch", polite: "Auftreten", v: { strong: "Stark: bereit für das Gespräch", ok: "Gut: noch etwas üben", weak: "Mehr Übung nötig" }, skip: "Keine Antwort aufgenommen", listen: "Anhören", lock: "Der Interview-Simulator ist Teil ausgewählter Pakete.", slow: "Langsame Verbindung: Antworten werden noch hochgeladen…" },
  }[lang] || {};
  // the live conversation and the written report
  Object.assign(L, {
    ar: { liveW: "اعرض كلامي مكتوبًا وأنا أتكلم", liveWX: "يستخدم خدمة الكلام في المتصفح: في Chrome صوتك يُرسل إلى Google وفي Safari إلى Apple حتى يُكتب. بدونها تعمل المقابلة بشكل عادي وكلامك يظهر مكتوب في التقرير.", you: "أنت", listening: "يسمعك… تكلّم براحتك، وعندما تتوقّف قليلًا سيكمل", speaking: "تتكلّم", print: "اطبع / احفظ PDF", transcript: "نص المقابلة كامل", comp: "التقييم بالتفصيل", fus: "أسئلة متابعة", fus1: "سؤال متابعة", fu1: "سأل سؤال متابعة", strong: "نقاط قوتك", work: "ما تعمل عليه", none: "—", adapted: "ترك المحاوِر {n} من أصعب الأسئلة لأن الإجابات الأولى كانت قصيرة. تدرّب وجرّب مرة أخرى لتصل إليها.", cont: "(الإجابة كاملة بالأعلى: تسجيل واحد)", noWords: "سُجّل الكلام صوت فقط: هذا المتصفح لا يكتب الكلام أثناء كلامك، والتقييم الآلي غير متاح الآن.", k: ["تحتاج عمل", "مقبول", "جيد"],
      m: { what: "المهارة", val: "النتيجة", lvl: "المستوى", content: "إجاباتك ترد على السؤال وفيها تفاصيل", german: "القواعد والكلمات", polite: "الأدب واللغة الرسمية (Sie)", lat: "وقت بداية الرد", latX: "من آخر السؤال حتى بدأت تتكلّم. أقل من 3 ثوانٍ جيد", talk: "وقت الكلام", talkX: "إجمالي كلامك. الإجابة الجيدة 30–90 ثانية", wpm: "سرعة الكلام", wpmX: "كلمة في الدقيقة. 80–160 طبيعي", links: "كلمات الربط", linksX: "weil، deshalb، zum Beispiel… تجعل كلامك مترابط", reasons: "إجابات فيها سبب", reasonsX: "قل له: weil / denn / deshalb", kw: "النقاط المهمة", kwX: "النقاط التي ينتظر المحاوِر أن يسمعها", fill: "كلمات تردّد", fillX: "äh / ähm. أقل أحسن", words: "كلمة", noWords: "لا يوجد كلام مكتوب" } },
    en: { liveW: "Show my words while I speak", liveWX: "Uses your browser's speech service: Chrome sends your voice to Google, Safari to Apple, to write it down. Without it the interview works the same and your words appear in the report.", you: "You", listening: "Listening… speak freely; a short pause ends your turn", speaking: "Speaking", print: "Print / save as PDF", transcript: "Full transcript", comp: "Detailed assessment", fus: "follow-up questions", fus1: "follow-up question", fu1: "follow-up question asked", strong: "Strengths", work: "To work on", none: "—", adapted: "The interviewer left out {n} of the hardest questions because the first answers were short. Practise and try again to reach them.", cont: "(full answer above: one recording)", noWords: "Your voice was recorded only: this browser does not write down speech live, and automatic feedback is not available right now.", k: ["Needs work", "Fair", "Good"],
      m: { what: "Skill", val: "Result", lvl: "Level", content: "Your answers address the question with details", german: "Grammar and vocabulary", polite: "Politeness and formal language (Sie)", lat: "Time to answer", latX: "From the end of the question until you started. Under 3 s is good", talk: "Speaking time", talkX: "All your speaking. A good answer is 30–90 s", wpm: "Speech rate", wpmX: "Words per minute. 80–160 is natural", links: "Linking words", linksX: "weil, deshalb, zum Beispiel… make your answer hang together", reasons: "Answers with a reason", reasonsX: "Say why: weil / denn / deshalb", kw: "Key points", kwX: "The points the interviewer hopes to hear", fill: "Hesitation words", fillX: "äh / ähm. Fewer is better", words: "words", noWords: "no words written down" } },
    de: { liveW: "Meine Worte beim Sprechen anzeigen", liveWX: "Nutzt den Sprachdienst des Browsers: Chrome schickt deine Stimme dazu an Google, Safari an Apple. Ohne ihn läuft das Gespräch genauso, und deine Worte stehen im Bericht.", you: "Du", listening: "Ich höre zu… sprich frei; eine kurze Pause beendet deine Antwort", speaking: "Du sprichst", print: "Drucken / als PDF speichern", transcript: "Gesprächsprotokoll", comp: "Ausführliche Bewertung", fus: "Nachfragen", fus1: "Nachfrage", fu1: "Nachfrage gestellt", strong: "Stärken", work: "Daran arbeiten", none: "—", adapted: "Der Interviewer hat {n} der schwersten Fragen ausgelassen, weil die ersten Antworten kurz waren. Übe und versuche es erneut.", cont: "(ganze Antwort oben: eine Aufnahme)", noWords: "Deine Stimme wurde nur aufgenommen: Dieser Browser schreibt Gesprochenes nicht live mit, und die automatische Auswertung ist gerade nicht verfügbar.", k: ["Üben", "Mittel", "Gut"],
      m: { what: "Kompetenz", val: "Ergebnis", lvl: "Stufe", content: "Antworten gehen mit Details auf die Frage ein", german: "Grammatik und Wortschatz", polite: "Höflichkeit und formelle Sprache (Sie)", lat: "Reaktionszeit", latX: "Vom Ende der Frage bis zu deinem ersten Wort. Unter 3 s ist gut", talk: "Sprechzeit", talkX: "Deine gesamte Sprechzeit. Eine gute Antwort dauert 30–90 s", wpm: "Sprechtempo", wpmX: "Wörter pro Minute. 80–160 ist natürlich", links: "Verbindungswörter", linksX: "weil, deshalb, zum Beispiel… verbinden deine Sätze", reasons: "Antworten mit Begründung", reasonsX: "Sag warum: weil / denn / deshalb", kw: "Kernpunkte", kwX: "Was der Interviewer hören möchte", fill: "Füllwörter", fillX: "äh / ähm. Weniger ist besser", words: "Wörter", noWords: "nichts mitgeschrieben" } },
  }[lang] || {});
  // the room's phase chip and the interrupt button
  Object.assign(L, {
    ar: { phIv: "المحاوِر يتكلّم", phYou: "دورك: تكلّم الآن", phWait: "انتظر السؤال القادم", interrupt: "أجب الآن", skipX: "وقّف المحاوِر" },
    en: { phIv: "Interviewer speaking", phYou: "Your turn: speak now", phWait: "Next question coming", interrupt: "Interrupt and answer", skipX: "Stop the interviewer" },
    de: { phIv: "Die Interviewerin spricht", phYou: "Du bist dran: sprich jetzt", phWait: "Gleich kommt die nächste Frage", interrupt: "Unterbrechen", skipX: "Interviewer stoppen" },
  }[lang] || {});
  const privacy = {
    ar: {send:"أريد تصحيحًا فوريًا لإجاباتي المسجّلة.", how:"كيف يُصحَّح صوتي؟", how2:"يتحوّل تسجيلك إلى نص، ثم يقيّمه برنامج ذكاء اصطناعي (Groq وGoogle Gemini)، ويرى مدرّبك النص والدرجة. من دون هذا الاختيار لا يُرفع أي تسجيل. عرض الكلمات أثناء الكلام خيار منفصل يستخدم خدمة المتصفح.", local:"تدريب بدون تقييم آلي. يمكنك أن تسمع إجابتك هنا، ولن تُحفظ أي درجة."},
    en: {send:"I want instant feedback on my recorded answers.", how:"How is my voice checked?", how2:"Your recording is turned into text and scored by an AI (Groq and Google Gemini); your trainer sees the text and the score. Without this choice no recording is uploaded. Live words are a separate choice and use the browser service.", local:"Practice without AI feedback. Replay your answers here. No score will be saved."},
    de: {send:"Ich möchte sofort Feedback zu meinen aufgenommenen Antworten.", how:"Wie wird meine Stimme geprüft?", how2:"Deine Aufnahme wird in Text umgewandelt und von einer KI bewertet (Groq und Google Gemini); dein Trainer sieht Text und Punktzahl. Ohne diese Auswahl wird keine Aufnahme hochgeladen. Live-Wörter sind eine eigene Auswahl und nutzen den Dienst des Browsers.", local:"Übung ohne KI-Feedback. Du kannst deine Antworten hier anhören. Es wird keine Note gespeichert."}
  }[lang];
  const drill = {
    ar: ["تدريب على سؤال واحد", "اختر سؤالًا واكتب إجابتك بالألماني. الكلام يبقى على الجهاز ولا يُحسب في النتيجة.", "راجع إجابتي", "ابدأ التدريب بهذا السؤال", "استمع السؤال ببطء", "كلمات مقترحة، ويمكنك أن تستخدم مرادفاتها", "مثال للمقارنة", "ابدأ الإجابة بجملة كاملة.", "أضف سببًا باستخدام weil أو denn.", "أعطِ مثالًا محددًا من تجربتك.", "راجع ترتيب الفعل واقرأ إجابتك بصوت عالٍ.", "التقييم غير متاح لهذه الإجابة. راجع تسجيلك والمثال.", "تم تقييم", "تدريب هادي · وقت أطول للتفكير", "السؤال الذي بعده"],
    en: ["Single-question practice", "Pick a question and type in German. Your draft stays on this device and does not affect your score.", "Review my draft", "Practise this question next", "Play the question slowly", "Suggested words · synonyms are fine", "Compare with a sample", "Start with a full sentence.", "Give a reason using weil or denn.", "Add a specific example from your experience.", "Check the verb position and say your answer aloud.", "Feedback unavailable. Compare your recording with the sample.", "Assessed", "Relaxed pace · longer pauses", "Next question"],
    de: ["Eine Frage üben", "Wähle eine Frage und antworte schriftlich. Dein Entwurf bleibt auf diesem Gerät und zählt nicht für die Bewertung.", "Entwurf prüfen", "Übe als Nächstes diese Frage", "Frage langsam anhören", "Wortideen · Synonyme sind möglich", "Musterantwort vergleichen", "Beginne mit einem vollständigen Satz.", "Begründe deine Antwort mit weil oder denn.", "Nenne ein konkretes Beispiel aus deiner Erfahrung.", "Prüfe die Verbstellung und lies deine Antwort laut vor.", "Keine Bewertung möglich. Vergleiche deine Aufnahme mit dem Beispiel.", "Bewertet", "In Ruhe üben · längere Pausen", "Nächste Frage"]
  }[lang];
  const reviewLabels = {
    ar: ["بداية ممكنة", "راجع بنفسك بعد الإجابة", "سؤال متابعة"],
    en: ["One way to start", "Check your own answer", "Follow-up"],
    de: ["Möglicher Einstieg", "Prüfe deine Antwort", "Rückfrage"]
  }[lang];
  // Deliberately local: no transcript, microphone or score goes to the server.
  function practice(host, T, first = 0, recommended = false) {
    host.innerHTML = `<details class="card ivDrill ivNoPrint"><summary>${recommended ? drill[3] : drill[0]}</summary>
      <p class="muted">${drill[1]}</p>
      <select dir="ltr" lang="de" aria-label="${drill[0]}">${T.q.map((q,i)=>`<option value="${i}">${i+1}. ${esc(q.de)}</option>`).join("")}</select>
      <h3 dir="ltr" lang="de"></h3><p class="ivMeaning"></p>
      <button type="button" class="btn soft sm ivSlow">${icon("volume")} ${drill[4]}</button>
      <p class="ivStarter small"></p>
      <textarea dir="ltr" lang="de" rows="4" maxlength="1500" autocomplete="off" spellcheck="false"></textarea>
      <button type="button" class="btn navy ivCheck">${drill[2]}</button>
      <button type="button" class="btn soft ivNext">${drill[14]}</button>
      <div role="status"></div></details>`;
    const el = sel => host.querySelector(sel), select = el("select"), draft = el("textarea"), result = el("[role=status]");
    const drafts = new Map();
    const current = () => T.q[select.selectedIndex];
    function show() {
      window.DSpeak?.stop();
      const q = current();
      el("h3").textContent = q.de;
      el(".ivMeaning").textContent = T3(q.t);
      el(".ivStarter").innerHTML = q.starter ? reviewLabels[0] + ' · <bdi lang="de" dir="ltr">' + esc(q.starter) + '</bdi>' : "";
      draft.setAttribute("aria-label", q.de);
      draft.value = drafts.get(q.id) || "";
      result.replaceChildren();
    }
    select.selectedIndex = first;
    select.onchange = show;
    draft.oninput = () => { drafts.set(current().id, draft.value); result.replaceChildren(); };
    el(".ivSlow").onclick = () => window.DSpeak?.speak([[T.iv.voice,current().de]], .8);
    el(".ivNext").onclick = () => { select.selectedIndex = (select.selectedIndex + 1) % T.q.length; show(); draft.focus(); };
    el(".ivCheck").onclick = () => {
      const q = current(), engine = window.DDIvLive, m = engine.measure(draft.value, q);
      const advice = !m.words ? 7 : /^warum/i.test(q.de) && !m.reason ? 8 :
        engine.RE.exampleQ.test(q.de) && !m.example ? 9 : m.words < 5 ? 7 : 10;
      const action = engine.next(m, q, { fu:0, maxFu:1, asked:new Set() });
      const follow = action.act === "follow" && BANK?.live?.follow?.[T.iv.voice]?.[action.kind];
      const outline = q.outline?.length ? q.outline : [
        "Habe ich die Frage direkt beantwortet?",
        engine.RE.exampleQ.test(q.de) ? "Habe ich eine konkrete Situation beschrieben?" : "Habe ich einen Grund genannt?",
        "Habe ich meine Antwort mit einem passenden Detail ergänzt?"
      ];
      const checklist = `<fieldset dir="ltr" lang="de"><legend lang="${lang}" dir="auto">${reviewLabels[1]}</legend>
        ${outline.map(item => `<label><input type="checkbox"> ${esc(item)}</label>`).join("")}</fieldset>`;
      result.innerHTML = `<p><b>${m.words} ${L.m.words}</b> · ${drill[advice]}</p><p>${esc(T3(q.tip))}</p>
        ${checklist}
        ${follow ? `<p>${reviewLabels[2]} · <bdi lang="de" dir="ltr">${esc(follow)}</bdi> <button type="button" class="btn soft sm ivFollow">${icon("volume")} ${L.listen}</button></p>` : ""}
        <small>${drill[5]}</small><div dir="ltr" lang="de">${(q.kw || []).map(k=>`<span class="pill ${m.kw.includes(k) ? 'ivK2' : ''}">${m.kw.includes(k) ? '✓ ' : ''}${esc(k)}</span>`).join(" ")}</div>
        <details><summary>${drill[6]}</summary><p dir="ltr" lang="de">${esc(q.model)}</p><button type="button" class="btn soft sm" data-ivsay="${esc(q.model)}">${L.listen}</button></details>`;
      if (follow) el(".ivFollow").onclick = () => window.DSpeak?.speak([[T.iv.voice,follow]], .9);
    };
    show();
  }
  let BANK = null;
  const bank = () => BANK || fetch("/learn/lv/paid/interview.json", { credentials: "same-origin" }).then((r) => { if (!r.ok) throw new Error(L.lock); return r.json(); }).then((b) => (BANK = b));
  const PK = "dd_iv_u" + uid, prog = () => { try { return JSON.parse(localStorage.getItem(PK) || "{}"); } catch { return {}; } };
  const save = (id, sc) => { const p = prog(), o = p[id] || { n: 0, best: 0 }; o.n++; o.last = sc; o.best = Math.max(o.best || 0, sc || 0); p[id] = o; try { localStorage.setItem(PK, JSON.stringify(p)); } catch {} };
  const back = (to) => `<button type="button" class="btn soft sm" data-ivgo='${esc(JSON.stringify(to))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${lang === "ar" ? "رجوع" : lang === "de" ? "Zurück" : "Back"}</button>`;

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
#ivRoom .ivMeter{height:36px;width:100%;max-width:420px;display:flex;align-items:center;gap:8px}#ivRoom .ivMeter canvas{flex:1;min-width:0;height:36px}
#ivRoom .ivMic{width:30px;height:30px;border-radius:50%;flex:none;display:grid;place-items:center;background:#16A34A;box-shadow:0 0 0 0 rgba(22,163,74,.6);animation:ivPulse 1.6s infinite}@keyframes ivPulse{70%{box-shadow:0 0 0 10px rgba(22,163,74,0)}100%{box-shadow:0 0 0 0 rgba(22,163,74,0)}}
#ivRoom .ivPh{position:absolute;z-index:3;left:12px;top:12px;display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;font-size:14px;font-weight:700;background:rgba(11,18,34,.78);backdrop-filter:blur(4px);transition:background .2s}
#ivRoom .ivPh i{width:10px;height:10px;border-radius:50%;background:#9FB0CC;flex:none}
#ivRoom[data-ph="iv"] .ivPh i{background:#F5B700;animation:ivBl 1s infinite}#ivRoom[data-ph="you"] .ivPh{background:rgba(22,101,52,.9)}#ivRoom[data-ph="you"] .ivPh i{background:#86EFAC;animation:ivBl .8s infinite}
#ivRoom .ivStage{box-shadow:inset 0 0 0 0 transparent;transition:box-shadow .25s}#ivRoom[data-ph="iv"] .ivStage{box-shadow:inset 0 0 0 3px rgba(245,183,0,.85)}#ivRoom[data-ph="you"] .ivSelf{border-color:#4ADE80;box-shadow:0 0 0 3px rgba(74,222,128,.55)}
@media (prefers-reduced-motion:reduce){#ivRoom .ivMic,#ivRoom .ivPh i{animation:none!important}}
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
#ivRoom .ivMe{margin-top:6px;color:#A7F3D0;font-size:15px}#ivRoom .ivMe b{color:#6EE7B7}
.ivRH{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:flex-start;border-bottom:1px solid #E5E7EB;padding-bottom:10px}
.ivT{list-style:none;margin:0;padding:0;font-size:14px}.ivT .r{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:2px 10px;align-items:center;padding:9px 0;border-bottom:1px solid #EEF2F7}.ivT .v{font-weight:700;white-space:nowrap}.ivT .x{grid-column:1/-1}
.ivK0{background:#FEE2E2;color:#991B1B}.ivK1{background:#FEF3C7;color:#92400E}.ivK2{background:#DCFCE7;color:#166534}
.ivLog{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px}.ivLog li{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:8px;padding:8px 10px;border-radius:10px;background:#F8FAFC}.ivLog li.me{background:#ECFDF5}.ivLog li>b{grid-column:2;font-size:13px}.ivLog li>.de{grid-column:2}.ivLog .t{grid-row:span 2;color:#64748B;font-size:12px;padding-top:2px}
@media print{body:has(#ivReport) *{visibility:hidden}#ivReport,#ivReport *{visibility:visible!important}#ivReport{position:absolute;inset:0 0 auto 0}#ivReport .ivNoPrint,#ivReport audio{display:none!important}#ivReport .card{break-inside:avoid;box-shadow:none;border:1px solid #DDD}.ivLogD>summary{list-style:none}}
.ivDrill{margin:14px 0;border-inline-start:4px solid var(--gold)}
.ivDrill fieldset{min-width:0;border:1px solid #b8d4ca;border-radius:12px;background:#f1faf5;padding:8px 16px;margin:12px 0}
.ivDrill fieldset label{display:flex;gap:9px;align-items:center;min-height:44px;cursor:pointer}
.ivDrill fieldset input{width:20px;height:20px;flex:none;accent-color:#006857}
.ivDrill .ivStarter{overflow-wrap:anywhere}
.ivDrill summary{cursor:pointer;font-weight:700;padding:8px 0}
.ivDrill select,.ivDrill textarea{display:block;width:100%;min-width:0;max-width:100%;border:1px solid #8494a9;border-radius:12px;font:inherit;padding:10px;margin:14px 0;background:white;color:#17233d}
.ivDrill .pill{margin:4px}.ivDrill button{margin:4px 0}
#ivRoom{background:radial-gradient(ellipse at top,#233858,#091321 80%);overflow:auto}
#ivRoom .ivTop{padding:14px 20px;background:transparent}
#ivRoom .ivStage{margin-inline:12px;border-radius:20px;min-height:130px}
#ivRoom .ivTag{backdrop-filter:blur(12px);padding:9px 14px;border:1px solid #ffffff38;border-radius:12px}
#ivRoom .ivSelf{border:2px solid #ffffffab;box-shadow:0 5px 25px #06153452}
#ivRoom .ivCap{background:transparent;text-align:center;padding:16px 20px 0;text-wrap:pretty;overflow:auto;max-height:31dvh}
#ivRoom .ivBar{background:transparent;padding-bottom:max(16px,env(safe-area-inset-bottom))}
#ivRoom .ivMeter{flex:0 0 100%;min-height:36px;max-width:360px;overflow:hidden}
#ivRoom .ivPh{max-width:calc(76% - 32px);line-height:1.3}
#ivRoom .ivBar{flex-shrink:0}
#ivRoom .ivCap{overflow-wrap:anywhere}
#ivRoom .ivBar .btn:focus-visible{outline:3px solid #a1f4d9;outline-offset:3px}
#ivRoom .ivBar .btn{margin:0}
#ivRoom .ivMic{box-shadow:none}
@media(max-height:650px){#ivRoom .ivTop{padding:6px 12px}#ivRoom .ivCap{padding:6px 12px 0}#ivRoom .ivBar{gap:5px;padding-block:5px}}
#ivRoom .ivDot[hidden],#ivRoom .ivMeter[hidden]{display:none}
#ivRoom #ivEnd{background:#552338;color:#ffe2e7}
#ivRoom #ivSub[aria-pressed=true]{background:#a1f4d9;color:#102b32}
#ivRoom progress{width:100%;height:5px;border:none;accent-color:#ffcc39;display:block}
#ivRoom progress::-webkit-progress-bar{background:#ffffff22}
#ivRoom progress::-webkit-progress-value{background:#ffd04c}
#ivRoom #ivClock{font:600 14px monospace;color:#a1f4d9}
.ivPortrait{width:68px;height:80px;object-fit:cover;object-position:50% 25%;border-radius:16px;float:inline-end;margin-inline-start:12px}
@media(min-width:900px) and (min-height:520px){
 #ivRoom{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(360px,1fr);grid-template-rows:auto 5px minmax(0,1fr) auto;gap:12px;padding:10px 2vw 3vh}
 #ivRoom .ivTop,#ivRoom progress{grid-column:1/-1}
 #ivRoom .ivStage{grid-row:3/5;margin:0}
 #ivRoom .ivCap{align-self:center;text-align:start;font-size:clamp(21px,2vw,32px);max-height:100%;padding:24px}
 #ivRoom .ivCap .tr{font-size:18px;margin-top:16px}
 #ivRoom .ivBar{padding:20px;border-radius:18px;background:#ffffff0a}
 #ivRoom #ivBtns{width:100%}
}
@media(max-height:500px){#ivRoom .ivCap{font-size:14px;padding:6px;min-height:42px}#ivRoom .ivBar{padding:4px;gap:4px}#ivRoom .ivTop{padding:5px 10px}}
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
  const AVATARS = {
    // our own photo interviewer, one per track (app/avatar/photo.js, shared with the live-interview lab)
    photo: (stage, who, face) => window.DDPhotoAvatar(stage, who, face),
    local: (stage, who) => {
      stage.insertAdjacentHTML("beforeend", svg(who)); const el = stage.querySelector(".ivAv");
      return {
        say: (text, rate) => new Promise((res) => { el.classList.remove("nod"); el.classList.add("talk"); const fin = () => { el.classList.remove("talk"); res(); };
          if (window.DSpeak) DSpeak.speak([[who, text]], rate || 1, { onEnd: fin }); else setTimeout(fin, 1500); }),
        listen: (on) => el.classList.toggle("nod", !!on),
        talk: (on) => el.classList.toggle("talk", !!on),
        stop: () => { if (window.DSpeak) DSpeak.stop(); el.classList.remove("talk", "nod"); },
        hush: () => { if (window.DSpeak) DSpeak.stop(); el.classList.remove("talk"); },   // the student interrupts: this line only
      };
    },
  };

  // ------------------------------------------------------------------ media
  let stream = null;
  const stopMedia = () => { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
  const openMedia = async (video) => { stopMedia(); stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: video ? { facingMode: "user", width: { ideal: 640 } } : false }); return stream; };
  const recType = () => (window.MediaRecorder && MediaRecorder.isTypeSupported) ? ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((t) => MediaRecorder.isTypeSupported(t)) || "" : "";
  // one answer: records only the microphone (never the camera) until done() or the time is up. pause()/resume() leave the
  // interviewer's follow-up question out: the answer and the student's reply to the follow-up end up in one recording.
  function recorder(maxSec, onTick) {
    const a = new MediaStream(stream.getAudioTracks()), t = recType(), rec = new MediaRecorder(a, t ? { mimeType: t, audioBitsPerSecond: 32000 } : {}), ch = [];
    let s = 0, iv = null, resolve, max = maxSec; const p = new Promise((r) => (resolve = r));
    rec.ondataavailable = (e) => e.data && e.data.size && ch.push(e.data);
    rec.onstop = () => { clearInterval(iv); resolve({ blob: new Blob(ch, { type: (rec.mimeType || t || "audio/webm").split(";")[0] }), sec: s }); };
    rec.start(500); onTick(0, max); iv = setInterval(() => { if (rec.state !== "recording") return; s++; onTick(s, max); if (s >= max) rec.stop(); }, 1000);
    return { done: () => rec.state !== "inactive" && rec.stop(), cancel: () => { ch.length = 0; rec.state !== "inactive" && rec.stop(); }, result: p,
      pause: () => rec.state === "recording" && rec.pause(), resume: (more) => { max += more || 0; if (rec.state === "paused") rec.resume(); } };
  }
  async function feedback(T, q, blob, follow) {
    if (!blob || blob.size < 1500) return { skipped: true };
    const up = await fetch("/api/upload?kind=hw", { method: "POST", headers: { "Content-Type": blob.type || "audio/webm" }, body: blob }).then((r) => r.json()).catch(() => ({}));
    if (!up.key) return { error: "upload" };
    const r = await DD.post("/api/me/interview", { audio_key: up.key, track: T.id, q: q.id, lang, follow, consent:"interview-audio-v1" }).catch(() => ({}));
    return r && r.ok ? r.ai : { error: (r && r.error) || "ai" };
  }

  // live words use the browser's speech service (Chrome: Google, Safari: Apple): only when the student turns it on
  const srOK = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  // ------------------------------------------------------------------ the room
  // A conversation, not a fixed list: after each question the interviewer listens (microphone level: DDIvLive.turns),
  // shows the student's words while they speak (browser speech recognition where it exists), notices the end of the
  // answer by itself after a short pause, and reacts: asks the question again when the student asks for it (slower the
  // second time), says when it hears nothing, asks one follow-up question when the answer is short, gives no reason or
  // no example (at most a few per interview), and leaves out the hardest questions for a student who struggles.
  // The answer and the reply to the follow-up are one recording (the recorder pauses while the interviewer speaks), so
  // the AI feedback is still one call per question.
  let exitRoom = null, replay = [];
  function release() {
    if (exitRoom) exitRoom("leave");
    stopMedia();
    replay.forEach(url => URL.revokeObjectURL(url));
    replay = [];
  }
  async function room(T, relaxed, sendAudio, useSpeechService) {
    style(); const B = await bank(), who = T.iv.voice, Q = T.q, LV = window.DDIvLive, LIVE = B.live || {}, FU = (LIVE.follow || {})[who] || {}, FT = LIVE.t || {};
    const R = document.createElement("div"); R.id = "ivRoom"; R.setAttribute("role", "dialog"); R.setAttribute("aria-label", L.name);
    R.innerHTML = `<div class="ivTop"><span class="ivDot" hidden></span><b class="de" dir="ltr">${esc(T.de)}</b><span id="ivN"></span><span id="ivClock" dir="ltr">00:00</span></div>
<progress aria-label="${esc(L.q)}" value="0" max="${Q.length}"></progress><div class="ivStage" id="ivStage"><div class="ivPh" id="ivPh" role="status" aria-live="polite"><i></i><span></span></div><div class="ivWin"></div><div class="ivShelf"></div><div class="ivPlant"></div><div class="ivDesk"></div>
<div class="ivTag"><b>${esc(T.iv.name)}</b><br><span style="opacity:.8">${esc(T3(T.iv.role))}</span></div>${stream && stream.getVideoTracks().length ? `<div class="ivSelf"><video autoplay muted playsinline></video></div>` : ""}</div>
<div class="ivCap" aria-live="polite"><div class="de" dir="ltr" id="ivDe"></div><div class="tr" id="ivTr" hidden></div><div class="ivMe" id="ivMe" hidden><b>${L.you}:</b> <span class="de" dir="ltr"></span></div></div>
<div class="ivBar"><div class="ivState" id="ivSt" role="status"></div><div class="ivMeter" id="ivMt" hidden><span class="ivMic" aria-hidden="true">${icon("microphone")}</span><canvas id="ivWave" width="320" height="36" aria-hidden="true"></canvas></div><span id="ivBtns" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"></span>
<button type="button" class="btn soft sm" id="ivSub" aria-pressed="false">${L.sub}</button><button type="button" class="btn soft sm" id="ivEnd">${L.end}</button></div>`;
    document.body.appendChild(R); document.body.style.overflow = "hidden";
    const $r = (s) => R.querySelector(s), vid = $r(".ivSelf video"); if (vid) vid.srcObject = stream;
    const AV = await AVATARS.photo($r("#ivStage"), who, T.id).catch(() => AVATARS.local($r("#ivStage"), who)); let over = false, cur = null, showTr = false; const t0 = Date.now();
    const clock = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $r("#ivClock").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 1000);
    const cap = (de, tr) => { $r("#ivDe").textContent = de || ""; $r("#ivTr").textContent = tr || ""; $r("#ivTr").hidden = !showTr || !tr; };
    $r("#ivSub").onclick = (e) => { showTr = !showTr; e.currentTarget.setAttribute("aria-pressed", String(showTr)); $r("#ivTr").hidden = !showTr || !$r("#ivTr").textContent; };
    const st = (t) => ($r("#ivSt").textContent = t || ""), btns = (h) => ($r("#ivBtns").innerHTML = h);
    const me = (t) => { const m = $r("#ivMe"); m.hidden = !t; m.lastElementChild.textContent = t || ""; };
    const log = [], at = () => Math.round((Date.now() - t0) / 1000), lg = (w, de, x) => log.push({ who: w, de: de || "", at: at(), ...(x || {}) });
    // phase: «iv» the interviewer speaks, «you» the student's turn, «wait» between turns (chip, stage ring, aria-live)
    const ph = (k) => { R.dataset.ph = k; $r("#ivPh span").textContent = k === "iv" ? L.phIv : k === "you" ? L.phYou : L.phWait; };
    // the student may interrupt any line: the recording stops at once and the room moves on (a question → the answer
    // starts right away). S.barge keeps how long the audio took to stop (ms), for the report and the tests.
    const say = async (de, tr, rate) => { if (over) return; me(""); cap(de, tr); st(""); lg("iv", de); ph("iv");
      const hold = $r("#ivBtns").innerHTML; let cut; const cutP = new Promise((r) => (cut = r));
      btns(`<button type="button" class="btn soft sm" id="ivSkip" aria-label="${esc(L.skipX)}">${icon("microphone")} ${esc(L.interrupt)}</button>`);
      $r("#ivSkip").onclick = () => { const t = performance.now(), el = window.DSpeak && DSpeak.el; if (AV.hush) AV.hush(); else if (window.DSpeak) DSpeak.stop();
        const ms = Math.round(performance.now() - t); S.barge.push(el ? (el.paused ? ms : -1) : ms); lg("me", "", { barge: true }); cut("cut"); };
      const how = await Promise.race([AV.say(de, rate || 1).then(() => "end"), cutP]);
      if ($r("#ivSkip")) btns(hold); ph("wait"); return how; };
    const click = (id) => new Promise((res) => { const b = $r("#" + id); if (b) b.onclick = () => res(id); });
    const answers = [], skipped = [], S = { barge: /** @type {number[]} */ ([]), fu: 0, maxFu: Math.min(3, Math.ceil(Q.length / 2)), asked: new Set(), scores: [] };
    const finish = () => { if (over) return; over = true; clearInterval(clock); AV.stop(); if (cur) cur.cancel(); stopMedia(); R.remove(); document.body.style.overflow = ""; };
    let quit; const quitP = new Promise((r) => (quit = r));
    exitRoom = quit;
    $r("#ivEnd").onclick = () => { if (confirm(L.endQ)) quit("end"); };
    let tick = "";   // «· 12s / 90s» of the running answer
    // one student turn inside the running recording: ends by a pause (automatic), the button, the time limit, a request
    // to repeat (button) or – once per question – 9 seconds without any voice
    const turn = async (silentCheck) => {
      AV.listen(true); R.querySelector(".ivDot").hidden = false; $r("#ivMt").hidden = false; me(""); ph("you");
      const cv = /** @type {HTMLCanvasElement} */ ($r("#ivWave")), g = cv.getContext("2d"), hist = new Array(40).fill(0); let lv = 0, raf = 0;
      const draw = () => { if (!g) return; hist.push(lv); hist.shift(); g.clearRect(0, 0, cv.width, cv.height); const w = cv.width / hist.length;
        hist.forEach((v, i) => { const h = Math.max(3, Math.min(1, v * 1.6) * cv.height); g.fillStyle = talking ? "#4ADE80" : "#F5B700"; g.globalAlpha = 0.35 + 0.65 * (i / hist.length);
          g.fillRect(i * w + 1, (cv.height - h) / 2, w - 3, h); }); g.globalAlpha = 1; raf = requestAnimationFrame(draw); };
      btns(`<button type="button" class="btn gold" id="ivDone">${L.done}</button><button type="button" class="btn soft sm" id="ivRep">${L.rep}</button>`);
      let words = "", endNow; const endP = new Promise((r) => (endNow = r)), ts = Date.now();
      const sr = LV && useSpeechService && LV.recognizer({ lang: "de-DE", onText: (f, i) => { words = f; me((f + " " + i).trim()); } });
      let talking = false;
      const vad = LV && LV.turns(stream, { endSilence: relaxed ? 3600 : 1700, onStart: () => { talking = true; st(L.speaking + tick); }, onEnd: () => endNow("pause"), onLevel: (v) => { lv = v; } });
      raf = requestAnimationFrame(draw);
      st((vad ? L.listening : L.rec) + tick);
      const tk = setInterval(() => st((talking ? L.speaking : vad ? L.listening : L.rec) + tick), 500);
      const quiet = vad && silentCheck ? setTimeout(() => { if (!vad.started) endNow("silent"); }, relaxed ? 16000 : 9000) : null;
      const act = await Promise.race([endP, click("ivDone").then(() => "done"), click("ivRep").then(() => "rep"), cur.result.then(() => "time"), quitP.then(() => "quit")]);
      clearTimeout(quiet); clearInterval(tk); cancelAnimationFrame(raf);
      const speechMs = vad ? vad.speechMs : Date.now() - ts, latencyMs = vad ? vad.latencyMs : null; if (vad) vad.stop();
      const text = sr ? (await Promise.race([sr.stop(), new Promise((r) => setTimeout(() => r(words), 1500))])) || words : "";
      AV.listen(false); R.querySelector(".ivDot").hidden = true; $r("#ivMt").hidden = true; btns(""); ph("wait");
      return { act, text, speechMs, latencyMs, asr: !!sr && !sr.failed };
    };
    const run = (async () => {
      await say(T.open);
      btns(`<button type="button" class="btn gold" id="ivHear">${esc(L.hear)}</button>`);  $r("#ivPh span").textContent = L.phYou; await click("ivHear"); btns(""); lg("me", L.hear);
      for (let i = 0; i < Q.length && !over; i++) {
        const q = Q[i], lv = LV ? LV.level(S) : { rate: 1 }; $r("#ivN").textContent = `${i + 1}/${Q.length}`;
        if (lv.skipHard && q.hard) { skipped.push(q); continue; }   // adapts to the student: the hardest questions only for those who manage the others
        $r("progress").value = i + 1;
        const rate = relaxed ? .82 : lv.rate || 1, start = () => { cur = recorder(q.sec, (s, max) => (tick = ` · ${s}s / ${max}s`)); };
        const how = await say(q.de, T3(q.t), rate); if (over) break;
        if (how !== "cut") { st(L.get); await new Promise((r) => setTimeout(r, 700)); if (over) break; }
        start(); let reps = 0, silent = false, fu = null; const parts = [];
        while (!over) {
          const r = await turn(!silent); if (over || r.act === "quit") break;
          const m = LV ? LV.measure(r.text, q, r) : { heard: true };
          // a request to repeat the question: the button, or the words «Wie bitte? Können Sie das wiederholen?»
          if (r.act === "rep" || (m.repeatAsk && r.act !== "time")) {
            if (r.text) lg("me", r.text, { asr: r.asr });
            const k = reps++ ? "slow" : "repeat", again = parts.length ? FU[fu] : q.de, slow = k === "slow" ? Math.min(rate, 0.85) : rate;
            if (parts.length) cur.pause(); else { cur.cancel(); await cur.result; }
            if (FU[k]) await say(FU[k], T3(FT[k])); await say(again, parts.length ? T3(FT[fu]) : T3(q.t), slow); if (over) break;
            if (parts.length) cur.resume(); else start(); continue;
          }
          if (r.act === "time") { parts.push(r); lg("me", r.text, { asr: r.asr, q: i, part: parts.length }); break; }
          if (!m.heard || r.act === "silent") {   // nothing heard: the interviewer says so once, then waits again
            if (silent || !FU.noinput) { parts.push(r); lg("me", r.text, { asr: r.asr, q: i, part: parts.length }); break; }
            silent = true; cur.pause(); await say(FU.noinput, T3(FT.noinput)); cur.resume(15); continue;
          }
          parts.push(r); lg("me", r.text, { asr: r.asr, q: i, part: parts.length });
          const d = LV && !fu ? LV.next(m, q, S) : { act: "go" };
          if (d.act === "follow" && FU[d.kind]) { fu = d.kind; S.fu++; S.asked.add(q.id); cur.pause(); await say(FU[d.kind], T3(FT[d.kind]), rate); cur.resume(45); continue; }
          break;
        }
        if (over || !cur) break;
        cur.done(); const res = await cur.result; cur = null; tick = "";
        const text = parts.map((p) => p.text).filter(Boolean).join(" "), live = { text, asr: parts.some((p) => p.asr), fu,
          speechMs: parts.reduce((s, p) => s + (p.speechMs || 0), 0), latencyMs: parts[0] ? parts[0].latencyMs : null };
        if (LV) S.scores.push(LV.quality(LV.measure(text, q, live)));
        answers.push({ q, i, sec: res.sec, url: URL.createObjectURL(res.blob), fb: sendAudio ? feedback(T, q, res.blob, fu) : Promise.resolve({ local:true }), live });
        if (i < Q.length - 1) { const F = B.fillers[who]; await say(F[i % F.length]); }
      }
      if (!over) await say(T.close);
      return "done";
    })();
    let reason;
    try { reason = await Promise.race([run, quitP]); }
    finally { exitRoom = null; finish(); }
    replay = answers.map(a => a.url);
    if (reason === "leave") { release(); return null; }
    return { answers, log, skipped, sendAudio, fu: S.fu, barge: S.barge, t0, sec: at(), asr: answers.some((a) => a.live.asr) };
  }

  // ------------------------------------------------------------------ pages
  const bars = (a) => `<div class="ivBars">${[["content", a.content], ["german", a.german], ["polite", a.politeness]].filter(([, v]) => v != null).map(([k, v]) => `<div><span>${L[k]}</span><span class="b"><i style="width:${Math.max(0, Math.min(100, +v || 0))}%"></i></span><b>${+v || 0}</b></div>`).join("")}</div>`;
  // the report: like a recruiter's written assessment. Header, overall result, a table of competencies (the AI's scores
  // for content, German and manner, and what we measured ourselves while the student spoke), strengths and points to
  // work on, the whole conversation as a transcript, then every answer with corrections and a model answer. Printable.
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(Math.round(s) % 60).padStart(2, "0");
  async function report(T, R) {
    const answers = R.answers, LV = window.DDIvLive;
    // the room was a layer over the page: the report starts at its top, not where the page was scrolled. «instant»: the
    // site scrolls smoothly, and a smooth scroll was cut short when the report filled in (it stopped mid-page)
    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" }); toTop();
    V.innerHTML = top(`${icon("award")} ${L.repT}`, back(["interview"])) + `<div id="ivReport"><div class="card" id="ivSum" aria-busy="true"><p class="muted mt0">${L.wait}</p></div><div id="ivComp"></div><div id="ivLog"></div><div id="ivList"></div></div>`;
    const reportNode = document.getElementById("ivReport");
    const res = await Promise.all(answers.map((a) => a.fb.catch(() => ({ error: "x" }))));
    if (!reportNode?.isConnected) return;
    answers.forEach((a, i) => { const r = res[i] || {}; a.text = a.live.text || r.transcript || ""; a.m = LV ? LV.measure(a.text, a.q, a.live) : null; });
    const scored = res.filter((r) => r && typeof r.score === "number"), avg = scored.length ? Math.round(scored.reduce((s, r) => s + r.score, 0) / scored.length) : null;
    const mean = (k) => { const v = scored.map((r) => r[k]).filter((x) => typeof x === "number"); return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : null; };
    if (avg != null && scored.length === answers.length && answers.length === T.q.length) save(T.id, avg);
    const X = LV ? LV.summary(answers) : null;
    const vd = avg == null ? "" : avg >= 75 ? L.v.strong : avg >= 55 ? L.v.ok : L.v.weak;
    const sum = document.getElementById("ivSum"); if (!sum) return; toTop(); sum.removeAttribute("aria-busy");
    const when = new Date(R.t0 || Date.now()).toLocaleString(lang === "ar" ? "ar-EG-u-nu-latn" : lang === "de" ? "de-DE" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
    const partial = scored.length < T.q.length;
    const label = {ar:"الإجابات المقيَّمة", en:"Answers scored", de:"Bewertete Antworten"}[lang];
    const incomplete = {ar:"النتيجة غير مكتملة ولن تُحفظ كأفضل نتيجة. راجع الإجابات أو جرّب مرة أخرى.",en:"Incomplete assessment. This won't count as a best score. Review your answers or try again.",de:"Unvollständige Auswertung. Kein neuer Bestwert. Prüfe deine Antworten oder versuche es erneut."}[lang];
    sum.innerHTML = `<div class="ivRH"><div><b class="de" dir="ltr">${esc(T.de)}</b><br><span class="muted small">${esc(T.iv.name)} · ${esc(T3(T.iv.role))}</span></div>
<div class="small muted" dir="auto">${esc(when)} · <span dir="ltr">${mmss(R.sec || 0)}</span> · <bdi dir="ltr">${answers.length}/${T.q.length}</bdi> ${L.q}${R.fu ? ` · ${R.fu} ${R.fu === 1 ? L.fus1 : L.fus}` : ""}</div></div>` +
      `<p class="small" id="ivCoverage">${label} <bdi dir="ltr">${scored.length} / ${T.q.length}</bdi>${partial && R.sendAudio ? " · " + incomplete : ""}</p>` +
      (avg != null ? `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:12px"><div class="ivScore">${avg}<small style="font-size:16px">/100</small></div><div><b>${L.overall}</b><br>${partial ? "" : esc(vd)}</div></div>` : `<p>${R.sendAudio ? L.noAI : privacy.local}</p>`) +
      `<div class="ivNoPrint" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn gold sm" data-ivgo='${esc(JSON.stringify(["interview", T.id]))}'>${L.again}</button><button type="button" class="btn soft sm" data-ivgo='["interview"]'>${L.other}</button><button type="button" class="btn soft sm" id="ivPrint">${icon("notebook")} ${L.print}</button></div>`;
    document.getElementById("ivPrint").onclick = () => window.print();
    const practiceBox = document.createElement("div");
    sum.after(practiceBox);
    const weakest = answers[res.reduce((low, r, i) => (r?.score ?? Infinity) < (res[low]?.score ?? Infinity) ? i : low, 0)];
    practice(practiceBox, T, weakest.i, true);
    // competencies: [label, value shown, 0..2 (needs work / fair / good) or null, what it means]
    if (X) {
      const g = (v, ok, good, inv) => v == null ? null : inv ? (v <= good ? 2 : v <= ok ? 1 : 0) : (v >= good ? 2 : v >= ok ? 1 : 0);
      const rows = [
        [L.content, mean("content"), g(mean("content"), 55, 75), L.m.content],
        [L.german, mean("german"), g(mean("german"), 55, 75), L.m.german],
        [L.polite, mean("politeness"), g(mean("politeness"), 55, 75), L.m.polite],
        [L.m.lat, X.latencySec == null ? null : X.latencySec + " s", g(X.latencySec, 4, 2.5, true), L.m.latX],
        [L.m.talk, mmss(X.talkSec), g(X.answers ? X.talkSec / X.answers : null, 15, 30), L.m.talkX],
        [L.m.wpm, X.wpm, X.wpm == null ? null : X.wpm >= 80 && X.wpm <= 160 ? 2 : X.wpm >= 55 ? 1 : 0, L.m.wpmX],
        [L.m.links, X.transcribed ? X.links : null, g(X.transcribed ? X.links / X.transcribed : null, 1, 2), L.m.linksX],
        [L.m.reasons, X.transcribed ? `${X.reasons}/${X.transcribed}` : null, g(X.transcribed ? X.reasons / X.transcribed : null, 0.3, 0.6), L.m.reasonsX],
        [L.m.kw, X.kwShare == null ? null : X.kwShare + "%", g(X.kwShare, 30, 60), L.m.kwX],
        [L.m.fill, X.transcribed ? X.fillers : null, g(X.transcribed ? X.fillers / X.transcribed : null, 3, 1, true), L.m.fillX],
      ].filter((r) => r[1] != null && r[1] !== "");
      const tag = (k) => k == null ? "" : `<span class="pill ivK${k}">${L.k[k]}</span>`;
      const good = rows.filter((r) => r[2] === 2).slice(0, 3), work = rows.filter((r) => r[2] === 0).concat(rows.filter((r) => r[2] === 1)).slice(0, 3);
      document.getElementById("ivComp").innerHTML = `<div class="card"><h3 class="mt0">${L.comp}</h3><ul class="ivT" aria-label="${esc(L.comp)}">
${rows.map((r) => `<li class="r"><b>${esc(r[0])}</b><span class="v" dir="ltr">${esc(String(r[1]))}</span>${tag(r[2]) || "<span></span>"}<small class="muted x">${esc(r[3])}</small></li>`).join("")}</ul>
${!X.words && !R.asr ? `<p class="small muted">${L.m.noWords}</p>` : ""}
<div class="grid g2" style="margin-top:12px"><div><b>${L.strong}</b><ul>${good.length ? good.map((r) => `<li>${esc(r[0])}</li>`).join("") : `<li>${L.none}</li>`}</ul></div><div><b>${L.work}</b><ul>${work.length ? work.map((r) => `<li>${esc(r[0])}: ${esc(r[3])}</li>`).join("") : `<li>${L.none}</li>`}</ul></div></div>
${R.skipped && R.skipped.length ? `<p class="small muted">${L.adapted.replace("{n}", R.skipped.length)}</p>` : ""}</div>`;
    }
    // the whole conversation, as it happened
    const byQ = {}; answers.forEach((a, k) => (byQ[a.i] = k));
    document.getElementById("ivLog").innerHTML = `<div class="card"><details class="ivLogD" open><summary><b>${L.transcript}</b></summary><ol class="ivLog">${R.log.map((e) => {
      let t = e.de; if (e.who === "me" && !t && e.q != null) { const a = answers[byQ[e.q]]; t = e.part === 1 && a && a.text ? a.text : e.part > 1 ? L.cont : ""; }
      return `<li class="${e.who === "iv" ? "iv" : "me"}"><span class="t" dir="ltr">${mmss(e.at)}</span><b>${e.who === "iv" ? esc(T.iv.name) : L.you}</b><span class="de" dir="ltr">${t ? esc(t) : `<i class="muted">${L.noWords}</i>`}</span></li>`; }).join("")}</ol></details></div>`;
    document.getElementById("ivList").innerHTML = answers.map((a, i) => { const r = res[i] || {}, q = a.q, m = a.m;
      return `<div class="card"><h3 class="mt0 de" dir="ltr">${i + 1}. ${esc(q.de)}</h3><p class="muted mt0">${esc(T3(q.t))} · <b>${L.why}:</b> ${esc(T3(q.why))}</p>
${a.url ? `<audio controls preload="none" src="${a.url}" style="width:100%;max-width:420px"></audio>` : ""}
${m ? `<p class="small muted" dir="auto">${m.latencyMs != null ? `${L.m.lat}: <span dir="ltr">${(m.latencyMs / 1000).toFixed(1)} s</span> · ` : ""}${L.m.talk}: <span dir="ltr">${m.speechSec} s</span>${m.words ? ` · ${m.words} ${L.m.words}` : ""}${a.live.fu ? ` · ${L.fu1}` : ""}</p>` : ""}
${r.error ? `<p role="status">${drill[11]}</p>` : ""}${r.skipped ? `<p class="muted">${L.skip}</p>` : ""}${r.transcript ? `<p><b>${L.heard}:</b> <span class="de" dir="ltr">${esc(r.transcript)}</span></p>` : ""}
${typeof r.score === "number" ? `<p><b>${r.score}/100</b> ${r.cefr ? `<span class="pill">${esc(r.cefr)}</span>` : ""}</p>${bars(r)}${r.summary ? `<p>${esc(r.summary)}</p>` : ""}` : ""}
${(r.corrections || []).length ? `<p class="mt0"><b>${L.corr}</b></p><ul>${r.corrections.slice(0, 4).map((c) => `<li><span class="de" dir="ltr"><s>${esc(c.original)}</s> → <b>${esc(c.corrected)}</b></span><br><small class="muted">${esc(c.explanation || "")}</small></li>`).join("")}</ul>` : ""}
${r.better ? `<p><b>${L.better}:</b><br><span class="de" dir="ltr">${esc(r.better)}</span></p>` : ""}
<p><b>${L.tips}:</b> ${(r.tips || []).length ? `</p><ul>${r.tips.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : `${esc(T3(q.tip))}</p>`}
<p style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${L.model}</b> <button type="button" class="btn soft sm ivNoPrint" data-ivsay="${esc(q.model)}">${icon("volume")} ${L.listen}</button></p><p class="de mt0" dir="ltr" style="background:#F8FAFC;border-radius:8px;padding:10px">${esc(q.model)}</p></div>`; }).join("");
  }
  async function brief(T) {
    stopMedia();
    V.innerHTML = top(`${icon(T.icon)} <span class="de">${esc(T.de)}</span>`, back(["interview"])) + `<div class="grid g2"><div class="card"><h3 class="mt0">${L.brief}: ${L.dressT}</h3><div class="ivCk">${(T.dress[lang] || T.dress.en).map((d, i) => `<label><input type="checkbox" class="ivc" id="ivc${i}"> <span>${esc(d)}</span></label>`).join("")}
<label style="border-top:1px solid #E5E7EB;margin-top:6px;padding-top:10px"><input type="checkbox" id="ivDress"> <b>${L.conf}</b></label></div></div>
<div class="card"><h3 class="mt0">${icon("user-check")} ${esc(T.iv.name)} · <span class="muted">${esc(T3(T.iv.role))}</span></h3><p class="muted">${esc(T3(T.x))}</p><p class="small muted">${L.sim}</p>
<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap"><div class="ivPrev" id="ivPrev"></div><div style="flex:1;min-width:180px"><p class="small">${L.camX}</p>
<button type="button" class="btn soft" id="ivCam">${icon("video")} ${L.cam}</button><p><button type="button" class="btn soft sm" id="ivNoCam" hidden>${L.noCam}</button></p><p class="small" id="ivErr" role="status" aria-live="polite" style="color:#B91C1C"></p></div></div>
${srOK() ? `<div class="ivCk"><label><input type="checkbox" id="ivLW" autocomplete="off"> <span>${L.liveW}<br><small class="muted">${L.liveWX}</small></span></label></div>` : ""}
<div class="ivCk"><label><input type="checkbox" id="ivSendAudio" autocomplete="off"> ${privacy.send}</label><details class="small"><summary style="cursor:pointer;min-height:32px">${privacy.how}</summary>${privacy.how2}</details></div>
<div class="ivCk"><label><input type="checkbox" id="ivRelax"> ${drill[13]}</label></div><p><button type="button" class="btn gold" id="ivGo" disabled>${L.enter} ${lang === "ar" ? "←" : "→"}</button></p></div></div>`;
    style(); let media = "";
    const box = document.createElement("div");
    V.append(box);
    practice(box, T);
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
    document.getElementById("ivGo").onclick = async () => { if (!stream) return; if (exitRoom) return; const R = await room(T, document.getElementById("ivRelax").checked, document.getElementById("ivSendAudio").checked, !!document.getElementById("ivLW")?.checked); if (!R) return; if (R.answers.length) report(T, R); else brief(T); };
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
      (T ? `<p><button type="button" class="btn gold" data-ivgo='${esc(JSON.stringify(["interview", T.id]))}'>${icon("video")} ${esc(T3(T.t))} ${lang === "ar" ? "←" : "→"}</button></p>` : "");
    V.querySelectorAll("[data-ivck]").forEach((c) => (c.onchange = () => { const p = prog(); p["ck:" + c.dataset.ivck] = c.checked ? 1 : 0; try { localStorage.setItem(PK, JSON.stringify(p)); } catch {} }));
  }
  const views = {
    async interview(id) {
      release(); style();
      const B = await DD.on(bank());
      const G = id && String(id).startsWith("g:") && (B.guides || []).find((g) => "g:" + g.id === id);
      if (G) { stopMedia(); return guide(G, B); }
      const T = id && B.tracks.find((t) => t.id === id);
      if (T) return brief(T);
      stopMedia(); const P = prog();
      V.innerHTML = top(`${icon("video")} ${L.name}`) + `<p class="muted">${L.x}</p><p class="small muted">${L.sim}</p>${(B.guides || []).map((g) => `<div class="card" style="border:2px solid var(--gold)"><h3 class="mt0">${icon(g.icon)} ${esc(T3(g.t))}</h3><p class="mt0">${esc(T3(g.x))}</p><button type="button" class="btn gold sm" data-ivgo='${esc(JSON.stringify(["interview", "g:" + g.id]))}'>${L.open} ${lang === "ar" ? "←" : "→"}</button></div>`).join("")}<div class="grid g2">${B.tracks.map((t) => { const p = P[t.id];
        return `<div class="card"><img class="ivPortrait" loading="lazy" src="/app/avatar/${esc(t.id)}.webp" alt=""><h3 class="mt0">${icon(t.icon)} ${esc(T3(t.t))}</h3><p class="de muted mt0" dir="ltr">${esc(t.de)}</p><p>${esc(T3(t.x))}</p>
<p class="small muted"><span class="pill">${esc(t.lv)}</span> ${cntW(t.q.length, L.q)} · ~${cntW(Math.round(t.q.reduce((s, q) => s + q.sec, 0) / 60 + t.q.length * 0.4), L.min)} · ${esc(t.iv.name)}${p ? ` · ${L.best}: <b>${p.best}</b>/100` : ""}</p>
<button type="button" class="btn gold sm" data-ivgo='${esc(JSON.stringify(["interview", t.id]))}'>${L.prep} ${lang === "ar" ? "←" : "→"}</button></div>`; }).join("")}</div>`;
    },
  };
  document.addEventListener("click", (e) => {
    const g = e.target.closest && e.target.closest("[data-ivgo]"); if (g) { e.preventDefault(); const [, id] = JSON.parse(g.dataset.ivgo); history.pushState({ v: "interview", lv: id }, "", "#interview"); views.interview(id).catch((er) => (V.innerHTML = `<div class="card">✗ ${esc(er.message)}</div>`)); return; }
    const s = e.target.closest && e.target.closest("[data-ivsay]"); if (s && window.DSpeak) DSpeak.speak([["N", s.dataset.ivsay]], 1);
  });
  window.addEventListener("pagehide", release);
  window.DDIvStop = release;   // the app calls it on every page change: the camera never stays on behind another page
  return { views, label: L.name, labelX: L.x };
};
