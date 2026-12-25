// dabei Deutsch – Einstufungstest engine (ar / en / de UI)
(() => {
  const { $, esc, fmt, wa, fill, post, salesNumber, icon, L, lang, cur } = DD;
  const B = window.BANK, LV = B.levels;
  const TX = {
    ar: { parts: ["قواعد ومفردات", "قراءة", "استماع", "كتابة", "كلام"], eyebrow: "اختبار تحديد المستوى · Einstufungstest", h: "اعرف مستواك في الألمانية بدقة",
      intro: "الاختبار مبني على شكل امتحانات <b class='de'>Goethe</b> و<b class='de'>telc</b> ويتكيّف مع مستواك. في النهاية تحصل على تقرير تفصيلي، وتقييم لكتابتك وكلامك يراجعه مدرّب معتمد، و<b>تجربة مجانية لأول وحدة A1.1</b>.",
      dur: ["15 دقيقة", "12 دقيقة", "10 دقائق", "15 + 3 دقائق"], goal: "هدفك من تعلّم الألمانية", goals: ["السفر والعمل في ألمانيا", "الدراسة في ألمانيا", "امتحان (جوته / telc / ÖSD)", "لم الشمل / تأشيرة", "هواية وتطوير نفسي"], pick: "اختر…",
      self: "تقييمك لنفسك", selfs: ["مبتدئ تمامًا", "درست قليلًا (A1–A2)", "أتكلم جيدًا (B1)", "متقدم (B2+)"], tip: "استخدم سماعات للاستماع. اترك السؤال إذا لم تعرفه، ولا تخمّن.", start: "ابدأ الاختبار",
      g: "اختر الإجابة الصحيحة لكل جملة. تبدأ الأسئلة سهلة، وتصبح أصعب عندما تجيب صحيحًا وأسهل عندما تخطئ.", r: "اقرأ النص وأجب عن الأسئلة.", lis: "اسمع وأجب. يمكنك أن تسمع <b>مرتين فقط</b> مثل الامتحان الحقيقي. <small class=\"muted\">(الصوت هنا صوت كمبيوتر للتدريب، وفي الكورس تسمع ألمانًا حقيقيين.)</small>", play: "اسمع", twoLeft: "مرتين متبقيين", oneLeft: "مرة واحدة متبقية", none: "انتهت مرات الاستماع",
      w: "اكتب بالألمانية. تُقيَّم كتابتك فورًا، ويراجعها الترينر.", skipW: (n) => `كتبت ${n} كلمة فقط. الكتابة عليها 25 درجة من 100، وإذا أكملت هكذا ستحصل على صفر أو درجة قليلة. اكتب أكثر، أو اضغط مرة أخرى إذا كنت متأكدًا.`, skipGo: "متأكد – أكمل بدون كتابة", skipS: "الكلام عليه 25 درجة من 100. إذا أكملت بدون تسجيل ستحصل على صفر في الكلام ولن يستطيع الترينر أن يقيّمك. سجّل إجابتك، أو اضغط مرة أخرى إذا كنت متأكدًا.", skipSGo: "متأكد – أكمل بدون تسجيل", goalReq: "اختر هدفك من تعلم الألمانية حتى يكون التقرير مناسبًا لك.", words: "كلمة", need: "المطلوب حوالي", sp: "سجّل إجابتك (حتى 90 ثانية). سيسمع الترينر كلامك ويقيّمه.", opt: "اختياري", rec: "ابدأ التسجيل", stop: "إيقاف", again: "سجّل مرة أخرى", recd: "تم التسجيل", recing: "جارٍ التسجيل…", mic: "لم نستطع الوصول إلى الميكروفون. اسمح به أو تخطَّ هذا الجزء.", finish: "أنهِ الاختبار", skip: "تخطي", next: "التالي",
      done: "انتهيت من الاختبار!", prelim: "مستواك المبدئي", form: "اكتب بياناتك لترى <b>التقرير التفصيلي</b> وتقييم كتابتك وكلامك، و<b>يمكنك أن تجرّب أول وحدة A1.1 مجانًا</b>.", name: "الاسم", phone: "رقم الموبايل (واتساب)", email: "الإيميل (اختياري)", show: "اعرض تقريري وابدأ تجربة A1.1 المجانية", preparing: "نجهّز التقرير…",
      rep: "تقرير مستواك · Ergebnis", now: "المستوى الحالي", from: "تبدأ من الكتاب", mins: "مدة الاختبار", skills: "المهارات", wAuto: "تقييم مبدئي", spNone: "لم تسجّل. يمكنك أن تعمله مع الترينر في مكالمة التعارف.", noAudio: "هذا المتصفح لا يشغّل الصوت.",
      byLv: "النتيجة حسب المستوى", lvl: "المستوى", qs: "أسئلة", ok: "صحيح", mast: "✅ متمكن", part: "🟡 جزئيًا", notyet: "⚪ ليس بعد", focus: "ركّز على", strong: "نقاط قوتك", plan: "خطتك المقترحة",
      planL: (s) => [`ابدأ من كتاب <b class="de">${s}</b> وراجع النقاط التي تحتاج إلى تركيز.`, "حل واجب كل درس، ويُصحَّح فورًا ويراجعه الترينر.", "تدريب المحاكاة (Shadowing) 10 دقائق يوميًا، وجلسة كلام كل أسبوع.", "امتحان نهاية المستوى بنظام جوته وtelc، وبعدها شهادتك."],
      ai: "نقيّم كتابتك وكلامك…", aiNo: "يصلك التقييم التفصيلي من الترينر على واتساب.", trialOn: "🎁 تجربة A1.1 المجانية جاهزة!", trialUsed: "هذا الرقم أخذ الفصل المجاني من قبل.", openTrial: "ابدأ تجربة A1.1 المجانية",
      rec2: "الباقة المقترحة لك", sendWa: "أرسل نتيجتي واشترك على واتساب", all: "كل الباقات", print: "اطبع التقرير", begin: "مبتدئ – قبل A1", a1b: "A1 (بداية)", near: (a, b) => `${a} (قوي – قريب من ${b})`, waLevel: (r) => `${r.label} – أبدأ من ${r.start}` },
    en: { parts: ["Grammar & vocabulary", "Reading", "Listening", "Writing", "Speaking"], eyebrow: "Placement test · Einstufungstest", h: "Find out your exact German level",
      intro: "Modelled on <b>Goethe</b> and <b>telc</b> exams and adaptive to your level. At the end you get a detailed report, a rating of your writing and speaking reviewed by a certified trainer, and <b>a free trial of the first unit (A1.1)</b>.",
      dur: ["15 min", "12 min", "10 min", "15 + 3 min"], goal: "Your goal", goals: ["Moving and working in Germany", "Studying in Germany", "Exam (Goethe / telc / ÖSD)", "Family reunion / visa", "Hobby and personal growth"], pick: "Choose…",
      self: "Your own estimate", selfs: ["Complete beginner", "Studied a bit (A1–A2)", "I speak well (B1)", "Advanced (B2+)"], tip: "Use headphones for listening. Skip a question if you don't know it – don't guess.", start: "Start the test",
      g: "Choose the correct answer for each sentence. Questions start easy, get harder when you answer right and easier when you miss.", r: "Read the text and answer the questions.", lis: "Listen and answer. You may listen <b>only twice</b>, like the real exam. <small class=\"muted\">(This is a computer voice for practice; in the course you hear real Germans.)</small>", play: "Play", twoLeft: "2 plays left", oneLeft: "1 play left", none: "No plays left",
      w: "Write in German. You get instant feedback and a trainer reviews it.", skipW: (n) => `You have written only ${n} words. Writing is worth 25 of 100 points – if you continue now you will get zero or very few. Write more, or click again if you are sure.`, skipGo: "I'm sure – continue without writing", skipS: "Speaking is worth 25 of 100 points. Without a recording you get zero and the trainer cannot rate you. Record your answer, or click again if you are sure.", skipSGo: "I'm sure – continue without recording", goalReq: "Please choose your goal so the report fits you.", words: "words", need: "aim for about", sp: "Record your answer (up to 90 seconds). A trainer listens and rates your speaking.", opt: "optional", rec: "Start recording", stop: "Stop", again: "Record again", recd: "Recorded", recing: "Recording…", mic: "Microphone not available. Allow it or skip this part.", finish: "Finish the test", skip: "Skip", next: "Next",
      done: "Test complete!", prelim: "Your preliminary level", form: "Enter your details to see the <b>detailed report</b> and rating – and <b>try the first unit (A1.1) for free</b>.", name: "Name", phone: "Mobile (WhatsApp)", email: "Email (optional)", show: "Show my report & unlock the chapter", preparing: "Preparing your report…",
      rep: "Your level report · Ergebnis", now: "Current level", from: "Start with book", mins: "Test time", skills: "Skills", wAuto: "Preliminary rating", spNone: "No recording – you can do it with a trainer in the intro call.", noAudio: "This browser cannot play audio.",
      byLv: "Result by level", lvl: "Level", qs: "Questions", ok: "Correct", mast: "✅ Mastered", part: "🟡 Partly", notyet: "⚪ Not yet", focus: "Focus on", strong: "Your strengths", plan: "Suggested plan",
      planL: (s) => [`Start with book <b class="de">${s}</b> and review your focus topics.`, "Do the homework after each lesson – it's corrected instantly and your trainer reviews it.", "10 minutes of shadowing a day, plus a weekly speaking session.", "Level exam in Goethe/telc format, then your certificate."],
      ai: "Rating your writing and speaking…", aiNo: "Your trainer will send you the detailed rating on WhatsApp.", trialOn: "🎁 Your free A1.1 trial is ready!", trialUsed: "This number already used the free chapter.", openTrial: "Start the free A1.1 trial",
      rec2: "Recommended package", sendWa: "Send my result & subscribe on WhatsApp", all: "All packages", print: "Print report", begin: "Beginner – below A1", a1b: "A1 (beginning)", near: (a, b) => `${a} (strong – close to ${b})`, waLevel: (r) => `${r.label} – start ${r.start}` },
    de: { parts: ["Grammatik & Wortschatz", "Lesen", "Hören", "Schreiben", "Sprechen"], eyebrow: "Einstufungstest", h: "Finde dein genaues Deutsch-Niveau heraus",
      intro: "Aufgebaut wie die Prüfungen von <b>Goethe</b> und <b>telc</b> und adaptiv. Am Ende: detaillierter Bericht, Bewertung von Schreiben und Sprechen durch zertifizierte Trainer und <b>einen Gratis-Test der ersten Einheit (A1.1)</b>.",
      dur: ["15 Min.", "12 Min.", "10 Min.", "15 + 3 Min."], goal: "Dein Ziel", goals: ["Arbeiten und leben in Deutschland", "Studium in Deutschland", "Prüfung (Goethe / telc / ÖSD)", "Familiennachzug / Visum", "Hobby und persönliche Entwicklung"], pick: "Bitte wählen…",
      self: "Deine Selbsteinschätzung", selfs: ["Absolute:r Anfänger:in", "Etwas gelernt (A1–A2)", "Ich spreche gut (B1)", "Fortgeschritten (B2+)"], tip: "Kopfhörer für das Hören benutzen. Unbekannte Fragen auslassen – nicht raten.", start: "Test starten",
      g: "Wähle die richtige Lösung. Die Fragen beginnen leicht, werden bei richtigen Antworten schwerer und bei falschen leichter.", r: "Lies den Text und beantworte die Fragen.", lis: "Hör zu und antworte. Du darfst <b>nur zweimal</b> hören – wie in der Prüfung. <small class=\"muted\">(Computerstimme zum Üben – im Kurs hörst du echte Deutsche.)</small>", play: "Abspielen", twoLeft: "noch 2×", oneLeft: "noch 1×", none: "Keine Wiedergabe mehr",
      w: "Schreib auf Deutsch. Du bekommst sofort Feedback, ein Trainer prüft nach.", skipW: (n) => `Du hast erst ${n} Wörter geschrieben. Schreiben zählt 25 von 100 Punkten – wenn du jetzt weitermachst, bekommst du null oder sehr wenige. Schreib mehr oder klick nochmal, wenn du sicher bist.`, skipGo: "Sicher – ohne Text weiter", skipS: "Sprechen zählt 25 von 100 Punkten. Ohne Aufnahme bekommst du null und die Trainerin kann dich nicht bewerten. Nimm deine Antwort auf oder klick nochmal, wenn du sicher bist.", skipSGo: "Sicher – ohne Aufnahme weiter", goalReq: "Bitte wähle dein Ziel, damit der Bericht zu dir passt.", words: "Wörter", need: "Ziel: etwa", sp: "Nimm deine Antwort auf (bis 90 Sekunden). Ein Trainer hört zu und bewertet dein Sprechen.", opt: "optional", rec: "Aufnahme starten", stop: "Stopp", again: "Neu aufnehmen", recd: "Aufgenommen", recing: "Aufnahme läuft…", mic: "Kein Mikrofon. Bitte erlauben oder überspringen.", finish: "Test beenden", skip: "Überspringen", next: "Weiter",
      done: "Test geschafft!", prelim: "Dein vorläufiges Niveau", form: "Gib deine Daten ein für den <b>detaillierten Bericht</b> und die Bewertung – und <b>teste die erste Einheit (A1.1) gratis</b>.", name: "Name", phone: "Handy (WhatsApp)", email: "E-Mail (optional)", show: "Bericht zeigen & Kapitel freischalten", preparing: "Bericht wird erstellt…",
      rep: "Dein Ergebnis", now: "Aktuelles Niveau", from: "Start mit Buch", mins: "Testdauer", skills: "Fertigkeiten", wAuto: "Vorläufige Bewertung", spNone: "Keine Aufnahme – gerne im Erstgespräch mit dem Trainer.", noAudio: "Dieser Browser spielt kein Audio ab.",
      byLv: "Ergebnis nach Niveau", lvl: "Niveau", qs: "Fragen", ok: "Richtig", mast: "✅ Sicher", part: "🟡 Teilweise", notyet: "⚪ Noch nicht", focus: "Daran arbeiten", strong: "Deine Stärken", plan: "Dein Plan",
      planL: (s) => [`Starte mit Buch <b class="de">${s}</b> und wiederhole deine Schwerpunkte.`, "Hausaufgabe nach jeder Lektion – sofort korrigiert, dein Trainer prüft nach.", "Täglich 10 Minuten Shadowing und wöchentliche Sprechstunde.", "Niveau-Prüfung im Goethe-/telc-Format, dann dein Zertifikat."],
      ai: "Schreiben und Sprechen werden bewertet…", aiNo: "Dein Trainer schickt dir die Bewertung per WhatsApp.", trialOn: "🎁 Dein Gratis-Test A1.1 ist bereit!", trialUsed: "Diese Nummer hat das Gratis-Kapitel schon genutzt.", openTrial: "Gratis-Test A1.1 starten",
      rec2: "Empfohlenes Paket", sendWa: "Ergebnis senden & per WhatsApp buchen", all: "Alle Pakete", print: "Bericht drucken", begin: "Anfänger:in – unter A1", a1b: "A1 (Einstieg)", near: (a, b) => `${a} (stark – nah an ${b})`, waLevel: (r) => `${r.label} – Start ${r.start}` },
  }[lang];
  const S = { goal: "", start: 1, g: [], r: [], h: [], w: "", wLevel: "", t0: Date.now() };
  const box = $("#app");
  const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  let timer = null;
  function clock(sec, onEnd) {
    clearInterval(timer); const end = Date.now() + sec * 1000;
    const tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)), el = $("#clock"); if (el) { el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; el.classList.toggle("low", s < 60); } if (!s) { clearInterval(timer); onEnd(); } };
    tick(); timer = setInterval(tick, 500);
  }
  function frame(step, title, sub, inner) {
    box.innerHTML = `<div class="tbar"><div class="steps">${TX.parts.map((n, i) => `<span class="${i < step ? "done" : i === step ? "on" : ""}">${i + 1}. ${n}</span>`).join("")}</div><div class="clockw">${icon("clock")} <b id="clock">–</b></div></div>
      <div class="card tcard"><div class="eyebrow">${esc(title)}</div><p class="muted mt0">${sub}</p>${inner}</div>`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  // options in a new order on every run (richtig/falsch stays in place): the position of the right answer tells nothing
  const mc = (it, name) => `<div class="mc">${(it.o.length > 2 ? shuffle(it.o.map((o, i) => [o, i])) : it.o.map((o, i) => [o, i])).map(([o, i]) => `<label class="opt"><input type="radio" name="${name}" value="${i}"><span class="de">${esc(o)}</span></label>`).join("")}</div>`;
  const val = (name) => { const x = document.querySelector(`input[name="${name}"]:checked`); return x ? +x.value : -1; };
  const nextBtn = (label = TX.next) => `<button class="btn navy block" id="nx">${label} ${icon("arrow-right", "ic flipx")}</button>`;

  let intro = function () {
    const icons = ["book-2", "notebook", "headset", "microphone"];
    box.innerHTML = `<div class="card tcard"><div class="eyebrow">${TX.eyebrow}</div><h2 class="mt0">${TX.h}</h2><p class="muted">${TX.intro}</p>
      <div class="grid g4 parts">${[0, 1, 2, 3].map((i) => `<div class="part">${icon(icons[i])}<b>${i === 3 ? TX.parts[3] + " + " + TX.parts[4] : TX.parts[i]}</b><small class="muted">${TX.dur[i]}</small></div>`).join("")}</div>
      <label class="f" for="goal">${TX.goal}</label><select class="f" id="goal"><option value="">${TX.pick}</option>${TX.goals.map((g) => `<option>${esc(g)}</option>`).join("")}</select>
      <label class="f" for="self">${TX.self}</label><select class="f" id="self">${TX.selfs.map((s, i) => `<option value="${i}"${i === 1 ? " selected" : ""}>${esc(s)}</option>`).join("")}</select>
      <p class="muted" style="font-size:14px;display:flex;gap:8px">${icon("bolt")} ${TX.tip}</p><button class="btn gold block" id="go">${TX.start} ${icon("arrow-right", "ic flipx")}</button></div>`;
    const contactText = {
      ar:["أريد أن يتابع أحد معي الاختبار (اختياري)","الاسم","رقم واتساب","أوافق أن يتواصل معي فريق المنصة بخصوص تحديد المستوى حتى لو لم أكمل الاختبار.","إرسال طلب تواصل","وصل طلبك. يمكنك أن تبدأ الاختبار."],
      en:["Request a callback (optional)","Name","WhatsApp number","I agree to be contacted about placement even if I do not finish.","Request contact","Request sent. You can start the test."],
      de:["Rückruf anfordern (optional)","Name","WhatsApp-Nummer","Ich bin mit einer Kontaktaufnahme zur Einstufung einverstanden, auch wenn ich den Test nicht beende.","Anfrage senden","Gesendet. Du kannst den Test starten."]
    }[lang];
    $("#go").insertAdjacentHTML("beforebegin",`<details id="follow" style="margin-bottom:16px"><summary style="cursor:pointer;padding:12px;background:#edf6f5;border-radius:12px">${contactText[0]}</summary>
      <form id="callback" method="post"><label class="f">${contactText[1]}<input class="f" name="name" required minlength="2" maxlength="80" autocomplete="name"></label>
      <label class="f">${contactText[2]}<input class="f" type="tel" dir="ltr" name="phone" required maxlength="24" autocomplete="tel"></label>
      <label><input type="checkbox" required> ${contactText[3]}</label><div id="cbTs"></div>
      <button class="btn soft" type="submit">${contactText[4]}</button><p role="status"></p></form></details>`);
    let token;
    $("#follow").ontoggle=()=>{ if($("#follow")?.open && !token) token=DD.turnstile($("#cbTs")); };
    $("#callback").onsubmit=async e=>{
      e.preventDefault(); const f=e.currentTarget, btn=f.querySelector("button"), status=f.querySelector("p");
      btn.disabled=true;
      try {
        const r=await post("/api/question",{...Object.fromEntries(new FormData(f)),topic:"تحديد المستوى",message:contactText[3],ts:token?(await token)():""});
        if(r.ok) f.textContent=contactText[5]; else status.textContent=r.error || "✗";
      } catch {status.textContent="✗";} finally {btn.disabled=false;}
    };
    $("#go").onclick = () => { if (!$("#goal").value) { $("#goal").focus(); $("#goal").style.borderColor = "var(--red)"; let m = $("#gwarn"); if (!m) { m = Object.assign(document.createElement("div"), { id: "gwarn", className: "msg err" }); $("#goal").insertAdjacentElement("afterend", m); } m.textContent = TX.goalReq; return; } post("/api/activity",{stage:"start"}).catch(()=>{}); S.goal = $("#goal").value; S.start = Math.max(0, Math.min(+$("#self").value, 2) - 1); /* one level below the own estimate, then adaptive (audit #20) */ grammar(); };
  }
  function grammar() {
    const used = Object.fromEntries(LV.map((l) => [l, shuffle(B.grammar[l].map((x, i) => i))]));
    // adaptive: three questions per step, up after 3/3, down after ≤ 1/3; then the floor: every level below the highest one
    // reached gets at least three questions of its own, so «B1» is never given to someone who was not checked at A1/A2
    let lvl = S.start, block = 0, checking = false, done = false; const MAXB = 8, floor = [];
    const floorCheck = () => {
      checking = true;
      const top = Math.max(0, ...S.g.map((x) => LV.indexOf(x.lv)));
      for (let i = 0; i < top; i++) if (S.g.filter((x) => x.lv === LV[i]).length < 3 && used[LV[i]].length >= 3) floor.push(i);
      if (!floor.length) return finish();
      lvl = floor.shift(); ask();
    };
    const ask = () => {
      const lv = LV[lvl];
      if (!checking && (!used[lv].length || block >= MAXB)) return floorCheck();
      const items = used[lv].splice(0, 3).map((i) => ({ ...B.grammar[lv][i], lv }));
      frame(0, `Teil 1 · Grammatik und Wortschatz · ${checking ? "✓" : `${block + 1}/${MAXB}`}`, TX.g, items.map((it, k) => `<div class="qq"><div class="de qt">${esc(it.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</div>${mc(it, "g" + k)}</div>`).join("") + nextBtn());
      if (!block && !checking) clock(15 * 60, finish);
      $("#nx").onclick = () => {
        let ok = 0; items.forEach((it, k) => { const v = val("g" + k), c = v === it.a; ok += c; S.g.push({ lv: it.lv, topic: it.topic, ok: c, skip: v < 0, n: it.o.length }); });
        if (checking) { if (floor.length) { lvl = floor.shift(); return ask(); } return finish(); }
        block++; if (ok === 3 && lvl < 3) lvl++; else if (ok <= 1 && lvl > 0) lvl--; ask();
      };
    };
    // the level the reading, listening and writing tasks are set at (routing only; the result comes from DDScore.decide)
    const finish = () => { if (done) return; done = true; let g = -1; LV.forEach((lv, i) => { const it = S.g.filter((x) => x.lv === lv); if (it.length >= 3 && DDScore.corrected(it) >= 0.5) g = i; }); S.gLevel = Math.max(0, g); reading(); };
    ask();
  }
  function reading() {
    const lvls = [...new Set([S.gLevel, Math.min(3, S.gLevel + 1)])].map((i) => LV[i]); let k = 0;
    const show = () => {
      if (k >= lvls.length) return listening();
      const lv = lvls[k], tx = B.reading[lv];
      frame(1, `Teil 2 · Lesen · Text ${k + 1}/${lvls.length}`, TX.r, `<div class="text de"><b>${esc(tx.title)}</b><br>${esc(tx.text).replace(/\n/g, "<br>")}</div>` + tx.items.map((it, j) => `<div class="qq"><div class="de qt">${j + 1}. ${esc(it.q)}</div>${mc(it, "r" + j)}</div>`).join("") + nextBtn());
      if (!k) clock(12 * 60, () => { k = 99; listening(); });
      $("#nx").onclick = () => { tx.items.forEach((it, j) => { const v = val("r" + j); S.r.push({ lv, ok: v === it.a, skip: v < 0, n: it.o.length }); }); k++; show(); };
    };
    show();
  }
  // natural recorded voices (speak.js); the browser voice only for a sentence without a recording
  const speak = (lines, rate) => DSpeak.speak(lines, rate);
  function listening() {
    if (!window.DSpeak) { S.hNoAudio = true; return writing(); }
    const lvls = [...new Set([Math.max(0, S.gLevel - (S.gLevel > 1 ? 1 : 0)), S.gLevel, Math.min(3, S.gLevel + 1)])].map((i) => LV[i]).slice(-2);
    const clips = lvls.flatMap((lv) => B.listening[lv].map((c) => ({ ...c, lv }))); let k = 0;
    const show = () => {
      if (k >= clips.length) { DSpeak.stop(); return writing(); }
      const c = clips[k]; let plays = 0;
      frame(2, `Teil 3 · Hören · ${k + 1}/${clips.length}`, TX.lis, `<div class="listen"><button class="btn gold" id="play">${icon("player-play")} ${TX.play}</button><span class="muted" id="pl">${TX.twoLeft}</span><span class="de muted">«${esc(c.title)}»</span></div>` + c.items.map((it, j) => `<div class="qq"><div class="de qt">${j + 1}. ${esc(it.q)}</div>${mc(it, "h" + j)}</div>`).join("") + nextBtn());
      if (!k) clock(10 * 60, () => { k = 99; DSpeak.stop(); writing(); });
      $("#play").onclick = () => { if (plays >= 2) return; plays++; speak(c.lines, c.lv === "A1" ? 0.85 : c.lv === "A2" ? 0.92 : 1); $("#pl").textContent = plays >= 2 ? TX.none : TX.oneLeft; if (plays >= 2) $("#play").disabled = true; };
      $("#nx").onclick = () => { DSpeak.stop(); c.items.forEach((it, j) => { const v = val("h" + j); S.h.push({ lv: c.lv, ok: v === it.a, skip: v < 0, n: it.o.length }); }); k++; show(); };   // the audio stops on Next (audit #58)
    };
    show();
  }
  function writing() {
    const lv = LV[S.gLevel], w = B.writing[lv]; S.wLevel = lv; S.wTask = w.task;
    frame(3, `Teil 4 · Schreiben (${lv})`, TX.w, `<div class="text de">${esc(w.task)}<br><small class="muted">(ca. ${w.min} Wörter)</small></div><textarea class="f de" id="wt" rows="9" spellcheck="false" placeholder="Schreiben Sie hier…"></textarea><div class="muted" id="wc" style="font-size:14px">0 ${TX.words}</div><div style="margin-top:10px">${nextBtn()}</div>`);
    $("#wt").oninput = () => { const n = ($("#wt").value.match(/\p{L}+/gu) || []).length; $("#wc").textContent = `${n} ${TX.words}` + (n < w.min ? ` (${TX.need} ${w.min})` : " ✓"); };
    clock(15 * 60, () => $("#nx").click());
    let warned = false;
    $("#nx").onclick = () => { const txt = $("#wt").value.trim(), n = (txt.match(/\p{L}+/gu) || []).length;
      if (n < Math.ceil(w.min / 2) && !warned) { warned = true; const m = $("#wwarn") || $("#nx").insertAdjacentElement("beforebegin", Object.assign(document.createElement("div"), { id: "wwarn", className: "msg err" })); m.textContent = TX.skipW(n); $("#nx").innerHTML = TX.skipGo; return; }
      S.w = txt; S.wMin = w.min; speaking(); };
  }
  function speaking() {
    const lv = LV[S.gLevel]; S.spTask = B.speaking[lv];
    frame(4, `Teil 5 · Sprechen (${lv}) – ${TX.opt}`, TX.sp, `<div class="text de">${esc(B.speaking[lv])}</div><div class="listen"><button class="btn gold" id="rec">${icon("microphone")} ${TX.rec}</button><span id="rs" class="muted"></span></div><audio id="pb" controls class="hide" style="width:100%;margin:8px 0"></audio>
      <div style="margin-top:10px">${nextBtn(TX.finish)}</div><button class="btn soft sm" id="skip" style="margin-top:8px">${TX.skip}</button>`);
    clearInterval(timer); $("#clock").textContent = "🎙 max 1:30";   // the recording limit, not a running clock (audit #22)
    let rec = null, chunks = [], t = 0, iv = null;
    $("#rec").onclick = async () => {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true });
        rec = new MediaRecorder(st, MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? { mimeType: "audio/webm;codecs=opus", audioBitsPerSecond: 32000 } : {}); chunks = [];
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => { clearInterval(iv); st.getTracks().forEach((x) => x.stop()); S.blob = new Blob(chunks, { type: (rec.mimeType || "audio/webm").split(";")[0] }); $("#pb").src = URL.createObjectURL(S.blob); $("#pb").classList.remove("hide"); $("#rec").innerHTML = `${icon("microphone")} ${TX.again}`; $("#rs").textContent = `${TX.recd} (${t}s)`; };
        rec.start(); t = 0; $("#rec").textContent = "⏹ " + TX.stop; iv = setInterval(() => { t++; $("#rs").textContent = `${TX.recing} ${t}s`; $("#clock").textContent = `${Math.floor((90 - t) / 60)}:${String((90 - t) % 60).padStart(2, "0")}`; if (t >= 90) rec.stop(); }, 1000);
      } catch { $("#rs").textContent = TX.mic; }
    };
    let warnedS = false;
    $("#skip").onclick = () => { if (!warnedS) { warnedS = true; $("#skip").textContent = TX.skipSGo; const m = Object.assign(document.createElement("div"), { className: "msg err" }); m.textContent = TX.skipS; $("#skip").insertAdjacentElement("beforebegin", m); return; } S.blob = null; contact(); };
    $("#nx").onclick = () => { if (rec && rec.state === "recording") { rec.onstop2 = true; rec.stop(); setTimeout(() => contact(), 400); } else contact(); };
  }
  // the level: DDScore.decide (score.js) – conservative, see the rules there
  function score() {
    const pct = (arr) => (arr.length ? Math.round((arr.filter((x) => x.ok).length / arr.length) * 100) : null);
    const D = DDScore.decide({ g: S.g, r: S.r, h: S.hNoAudio ? [] : S.h, writing: { text: S.w, min: S.wMin || 50, taskLevel: LV.indexOf(S.wLevel), mins: LV.map((l) => (B.writing[l] || {}).min) }, books: B.books });
    const W = D.writing || { words: 0, conns: 0, ind: 0 };
    const label = D.level < 0 ? (D.plus ? TX.a1b : TX.begin) : D.label;
    const weak = {}; S.g.filter((x) => !x.ok).forEach((x) => (weak[x.topic] = (weak[x.topic] || 0) + 1));
    const strong = [...new Set(S.g.filter((x) => x.ok).map((x) => x.topic))].filter((t) => !weak[t]);
    const pkg = S.goal && TX.goals.indexOf(S.goal) <= 3 && D.level < 2 ? "ziel" : "pro";
    return { overall: D.overall, label, plus: D.plus, start: D.start, byLv: D.byLv, why: D.why, rule: D.rule, skills: { Grammatik: pct(S.g), Lesen: pct(S.r), Hören: S.hNoAudio ? null : pct(S.h), Schreiben: S.w ? W.ind : 0 },
      writing: { words: W.words, conns: W.conns, level: S.wLevel }, weak: Object.entries(weak).sort((a, b) => b[1] - a[1]).map((x) => x[0]), strong, pkg, minutes: Math.round((Date.now() - S.t0) / 60000) };
  }
  // ---------- after the test: blurred preview → registration → trainer review ----------
  const RX = {
    ar: { done: "انتهيت من الاختبار! 🎉", lead: "نتيجتك وشهادتك جاهزتان للمراجعة. سيسمع <b>الترينر المعتمد</b> تسجيلك ويراجع كتابتك، ويرسل لك <b>التقرير التفصيلي والشهادة</b> على حسابك وعلى واتساب خلال 24 ساعة.", why: "سجّل بياناتك لنصدر لك الشهادة باسمك (كما سيُكتب عليها بالضبط):",
      first: "الاسم الأول", last: "اسم العائلة", phone: "رقم واتساب", email: "الإيميل", country: "الدولة", city: "المدينة", bdate: "تاريخ الميلاد", bplace: "مكان الميلاد", pw: "باسورد لحسابك (8 حروف على الأقل)", send: "أرسل للترينر وافتح حسابي", sending: "جارٍ الإرسال…",
      logged: (n) => `أهلاً ${n}! اضغط لترسل نتيجتك إلى الترينر المعتمد.`, sendL: "أرسل نتيجتي إلى الترينر", ok: "✅ وصلت إلى الترينر المعتمد", okx: "سيراجع تسجيلك وكتابتك ويرسل لك التقرير والشهادة على حسابك وواتساب.", trial: "🎁 ويمكنك أيضًا أن تجرّب أول وحدة A1.1 مجانًا.", openTrial: "ابدأ تجربة A1.1 المجانية", myAcc: "حسابي", have: "عندك حساب؟ سجّل دخول", prev: "معاينة · تُفتح بعد المراجعة" },
    en: { done: "Test complete! 🎉", lead: "Your result and certificate are ready for review. A <b>certified trainer</b> listens to your recording, checks your writing and sends you the <b>detailed report and certificate</b> in your account and on WhatsApp within 24 hours.", why: "Register so we can issue the certificate in your name (exactly as it will be printed):",
      first: "First name", last: "Last name", phone: "WhatsApp number", email: "Email", country: "Country", city: "City", bdate: "Date of birth", bplace: "Place of birth", pw: "Password for your account (min. 8)", send: "Send to trainer & open my account", sending: "Sending…",
      logged: (n) => `Hi ${n}! Send your result to the certified trainer.`, sendL: "Send my result to the trainer", ok: "✅ Sent to the certified trainer", okx: "They review your recording and writing and send the report and certificate to your account and WhatsApp.", trial: "🎁 You can also try the first unit (A1.1) for free.", openTrial: "Start the free A1.1 trial", myAcc: "My account", have: "Already registered? Log in", prev: "Preview · unlocked after review" },
    de: { done: "Test geschafft! 🎉", lead: "Ergebnis und Zertifikat sind bereit zur Prüfung. Eine <b>zertifizierte Trainerin</b> hört deine Aufnahme, prüft deinen Text und schickt dir <b>Bericht und Zertifikat</b> in dein Konto und per WhatsApp – innerhalb von 24 Stunden.", why: "Registriere dich, damit wir das Zertifikat auf deinen Namen ausstellen (genau so wird es gedruckt):",
      first: "Vorname", last: "Nachname", phone: "WhatsApp-Nummer", email: "E-Mail", country: "Land", city: "Stadt", bdate: "Geburtsdatum", bplace: "Geburtsort", pw: "Passwort (mind. 8 Zeichen)", send: "An Trainer senden & Konto öffnen", sending: "Wird gesendet…",
      logged: (n) => `Hallo ${n}! Schick dein Ergebnis an die Trainerin.`, sendL: "Ergebnis an Trainer senden", ok: "✅ An die zertifizierte Trainerin gesendet", okx: "Sie prüft Aufnahme und Text und schickt Bericht und Zertifikat in dein Konto und per WhatsApp.", trial: "🎁 Außerdem kannst du die erste Einheit (A1.1) gratis testen.", openTrial: "Gratis-Test A1.1 starten", myAcc: "Mein Konto", have: "Schon registriert? Einloggen", prev: "Vorschau · nach Prüfung freigeschaltet" },
  }[lang];
  const preview = (lv, start) => `<div class="blurwrap"><div class="blurred"><div class="hero2"><div><small class="muted">${TX.now}</small><div class="big de">${esc(lv)}</div></div><div><small class="muted">${TX.from}</small><div class="big de" style="color:var(--red)">${esc(start || lv + ".1")}</div></div></div>
    <div class="mockcert"><img src="/assets/logo.svg" alt="" style="height:30px"><b class="de">Einstufungstest · ${esc(lv)}</b><div class="de">Hören ██,██ / 25 · Lesen ██,██ / 25<br>Schreiben ██,██ / 25 · Sprechen ██,██ / 25</div><div class="de"><b>Gesamt ██ / 100</b></div></div></div><div class="lockb">${icon("lock")} ${RX.prev}</div></div>`;
  // one random id per finished test in this browser: links the run to the registration that follows (no personal data)
  function runSid() { const id = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)).replace(/[^\w-]/g, "").slice(0, 40); try { sessionStorage.setItem("dd_run", id); } catch {} return id; }
  // a finished test stays in this browser until the server has confirmed it: a closed page, a sign-in on another page or a lost
  // connection never costs the student the result (tests/placement_keep.js)
  const OUT = "dd_test_out", KX = { ar: { have: "نتيجة اختبارك محفوظة ولم تُرسل بعد", x: "أنهيت الاختبار من قبل. أكمل بياناتك لتصل نتيجتك إلى المدرّب. لا تحتاج أن تعيد الاختبار.", go: "أكمل إرسال نتيجتي", other: (n) => `لست ${n}؟ أرسل النتيجة باسم طالب آخر`, net: "لم يصل الإرسال. نتيجتك محفوظة هنا. اضغط مرة أخرى.", drop: "احذف هذه النتيجة وابدأ من جديد", next: "طالب آخر على هذا الجهاز؟ ابدأ الاختبار باسمه" }, en: { have: "Your test result is saved and not sent yet", x: "You have already finished the test. Add your details so that the result reaches the trainer. You do not need to repeat the test.", go: "Send my result", other: (n) => `Not ${n}? Send the result for another student`, net: "It was not sent. Your result is saved here. Please press again.", drop: "Delete this result and start again", next: "Another student on this device? Start the test for them" }, de: { have: "Dein Testergebnis ist gespeichert, aber noch nicht gesendet", x: "Du hast den Test schon beendet. Ergänze deine Daten, damit das Ergebnis beim Trainer ankommt. Du musst den Test nicht wiederholen.", go: "Ergebnis senden", other: (n) => `Nicht ${n}? Ergebnis für eine andere Person senden`, net: "Das Senden hat nicht geklappt. Dein Ergebnis ist hier gespeichert. Drücke bitte noch einmal.", drop: "Dieses Ergebnis löschen und neu beginnen", next: "Andere Person an diesem Gerät? Test für sie starten" } }[lang];
  const kept = () => { try { const o = JSON.parse(localStorage.getItem(OUT) || "null"); return o && o.sid && o.res && Date.now() - o.at < 30 * 864e5 ? o : null; } catch { return null; } }, forget = () => { try { localStorage.removeItem(OUT); } catch {} };
  const keep = async () => { const o = { at: Date.now(), sid: S.sid, res: S.res, goal: S.goal, w: S.w, wTask: S.wTask, spTask: S.spTask, key: S.key || null }; const put = (x) => { try { localStorage.setItem(OUT, JSON.stringify(x)); return true; } catch { return false; } }; put(o);
    if (S.blob && S.blob.size > 1000 && S.blob.size < 2e6 && !S.key) { const d = await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.onerror = () => r(null); f.readAsDataURL(S.blob); }); const c = kept(); if (d && c && c.sid === o.sid) put({ ...o, snd: d }); } };
  const signOut = () => fetch("/api/auth/logout").catch(() => {});
  async function contact(old) {
    clearInterval(timer); if (old && old.sid) { Object.assign(S, { sid: old.sid, res: old.res, goal: old.goal, w: old.w, wTask: old.wTask, spTask: old.spTask, key: old.key }); if (old.snd) S.blob = await fetch(old.snd).then((r) => r.blob()).catch(() => null); }
    else { S.res = score(); post("/api/activity",{stage:"finish"}).catch(()=>{}); S.sid = runSid(); keep(); }
    post("/api/placement/run", { sid: S.sid, level: S.res.overall || "-", label: S.res.label, scores: S.res.skills, goal: S.goal, lang, minutes: S.res.minutes }).catch(() => {}); try { localStorage.setItem("dd_level", TX.waLevel(S.res)); localStorage.setItem("dd_test_done", "1"); } catch {}
    const me = await fetch("/api/me").then((r) => r.json()).catch(() => ({}));
    const formHtml = me.ok ? `<p class="center">${RX.logged(esc(me.user.first_name || me.user.name))}</p><button class="btn gold block" id="sendL">${RX.sendL} ${icon("arrow-right", "ic flipx")}</button><button type="button" class="btn soft block" id="otherS" style="margin-top:8px;white-space:normal">${KX.other(esc(me.user.first_name || me.user.name))}</button>`
      : `<p>${RX.why}</p><form method="post" action="#" id="rf" class="regf"><div class="g2f"><div><label class="f">${RX.first}</label><input class="f" name="first_name" required maxlength="50" autocomplete="given-name"></div><div><label class="f">${RX.last}</label><input class="f" name="last_name" required maxlength="50" autocomplete="family-name"></div>
        <div><label class="f">${RX.phone}</label><input class="f de" name="phone" required inputmode="tel" maxlength="30" placeholder="01xxxxxxxxx" autocomplete="tel"></div><div><label class="f">${RX.email}</label><input class="f de" name="email" type="email" required maxlength="120" autocomplete="email"></div>
        <div><label class="f">${RX.country}</label><input class="f" name="country" required maxlength="60" value="${lang === "ar" ? "مصر" : lang === "de" ? "Ägypten" : "Egypt"}" autocomplete="country-name"></div><div><label class="f">${RX.city}</label><input class="f" name="city" required maxlength="60" autocomplete="address-level2"></div>
        <div><label class="f">${RX.bdate}</label><input class="f" name="birth_date" type="date" required max="${new Date().toISOString().slice(0, 10)}"></div><div><label class="f">${RX.bplace}</label><input class="f" name="birth_place" maxlength="60"></div></div>
        <label class="f">${RX.pw}</label><input class="f" name="password" type="password" required minlength="8" autocomplete="new-password"><div id="ts" style="margin-top:10px"></div><button class="btn gold block" style="margin-top:12px">${RX.send}</button><p class="muted" style="font-size:14px"><a href="/account/?next=/test/">${RX.have}</a></p></form>`;
    box.innerHTML = `<div class="card tcard"><div class="center"><h2 class="mt0">${RX.done}</h2><p class="muted">${RX.lead}</p></div>${preview(S.res.overall, S.res.start)}${formHtml}<div class="msg" id="lm"></div></div>`;
    window.scrollTo({ top: 0, behavior: "smooth" });
    const submit = async () => {
      const m = $("#lm"); m.className = "msg"; m.textContent = RX.sending; let key = null;
      if (S.key) key = S.key; else if (S.blob && S.blob.size > 1000) { const u = await fetch("/api/upload", { method: "POST", headers: { "Content-Type": S.blob.type || "audio/webm" }, body: S.blob }).then((r) => r.json()).catch(() => ({})); key = u.key || null; if (key) { S.key = key; const c = kept(); if (c && c.sid === S.sid) { delete c.snd; try { localStorage.setItem(OUT, JSON.stringify({ ...c, key })); } catch {} } } }
      const R = S.res, r = await post("/api/placement", { goal: S.goal, level: R.overall, scores: { label: R.label, start: R.start, ...R.skills }, detail: { byLv: R.byLv, weak: R.weak, strong: R.strong, writing: R.writing, minutes: R.minutes, plus: R.plus, why: R.why, rule: R.rule }, writing: S.w, speaking_key: key, package: R.pkg, task: S.wTask, speak_task: S.spTask, sid: S.sid }).catch(() => ({}));
      if (!r.ok) { m.className = "msg err"; m.textContent = r.error || KX.net; return; } forget();
      box.innerHTML = `<div class="card tcard center"><h2 class="mt0">${RX.ok}</h2><p class="muted">${RX.okx}</p>${r.trial === "active" ? `<div class="trialok"><b>${RX.trial}</b><a class="btn gold" href="/trial/">${icon("player-play")} ${RX.openTrial}</a></div>` : ""}<a class="btn navy" href="/app/#placement">${icon("user-check")} ${RX.myAcc}</a></div>`;
    };
    if (me.ok) { $("#sendL").onclick = async () => { const b = $("#sendL"); b.disabled = true; await submit(); if (b.isConnected) b.disabled = false; }; $("#otherS").onclick = async () => { await signOut(); contact(kept() || S); }; }
    else {
      let tsGet = () => ""; DD.turnstile($("#ts")).then((f) => (tsGet = f));
      $("#rf").onsubmit = async (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); const m = $("#lm"); m.className = "msg"; m.textContent = RX.sending;
        const b = $("#rf button"); b.disabled = true; try { if (!S.regd) { const reg = await post("/api/auth/register", { ...d, ts: tsGet() }).catch(() => ({ error: KX.net })); if (!reg.ok) { m.className = "msg err"; m.textContent = reg.error || KX.net; return; } S.regd = 1; } await submit(); } finally { if (b.isConnected) b.disabled = false; } };
    }
  }
  // skip link on the intro screen
  const _intro = intro;
  // a signed-in student whose last result is still being reviewed: say so before the test starts (audit #87)
  fetch("/api/me").then((r) => r.json()).then((me) => { const pl = me && me.ok && me.placement; if (!pl || pl.review !== "pending") return; const g = document.querySelector("#go"); if (!g) return;
    g.insertAdjacentHTML("beforebegin", `<div class="msg" id="plPend" style="background:#FFFBEA;border:1px solid #F5D77A;border-radius:10px;padding:10px;margin-bottom:10px">⏳ ${{ ar: "نتيجتك السابقة ما زالت عند الترينر للمراجعة. سيظهر التقرير والشهادة في حسابك بعد المراجعة.", en: "Your last result is still being reviewed by the trainer. The report and certificate appear in your account once it is reviewed.", de: "Dein letztes Ergebnis wird noch geprüft. Bericht und Zertifikat erscheinen danach in deinem Konto." }[lang]} <a href="/app/#placement">→</a><br><button type="button" class="btn soft sm" id="nextS" style="margin-top:8px;white-space:normal">${KX.next}</button></div>`); g.disabled = true; $("#nextS").onclick = async () => { await signOut(); location.reload(); }; }).catch(() => {});
  intro = function () { _intro(); const c = document.querySelector("#go"); if (c) c.insertAdjacentHTML("afterend", `<a class="btn soft block" style="margin-top:8px" href="/" id="skipT">${{ ar: "تخطَّ الآن – سأعمله لاحقًا", en: "Skip for now – I'll do it later", de: "Jetzt überspringen – später machen" }[lang]}</a>`); $("#skipT").onclick = () => { try { localStorage.setItem("dd_test_skip", String(Date.now())); } catch {} }; };
  intro();
  // a finished test that never reached the server: send it now instead of taking the test again
  { const o = kept(), g = $("#go"); if (o && g) { g.insertAdjacentHTML("beforebegin", `<div class="msg" id="outS" style="background:#FFFBEA;color:#3A2A00;border:1px solid #F5D77A;border-radius:10px;padding:12px;margin-bottom:12px"><b>${KX.have}</b><br>${KX.x}<br><button type="button" class="btn gold block" id="outGo" style="margin-top:8px">${KX.go}</button><button type="button" class="btn soft sm" id="outX" style="margin-top:8px;white-space:normal">${KX.drop}</button></div>`); $("#outGo").onclick = () => contact(o); $("#outX").onclick = () => { forget(); $("#outS").remove(); }; } }
})();
