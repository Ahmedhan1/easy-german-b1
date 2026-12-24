// Learning area of the student app: learning path, long reading texts (tap a word), exam-style writing,
// Goethe/telc exam training with periodic tests, and series/cartoons with words and questions.
// All content is static (public/learn/*.json, written by hand, built by tools/learn_build.py).
// Progress is kept in this browser (localStorage "dd_learn_u<user id>") and on the server (/api/me/learn), so it follows
// the student to every device and the trainer sees a summary. Also: vocabulary trainer, dictation, daily goal and streak.
window.DDLearn = (ctx) => {
  const { V, lang, esc, icon, api, top, booksTo, C } = ctx;
  // the picture of a topic (drawn once offline, tools/learn_photo.py → /learn/img/gen/<id>.webp); hidden if there is none
  // word lists: one tidy card per word – article in its colour, the word, the meaning, a play button
  const ART = { der: "#2563EB", die: "#DC2626", das: "#16A34A" };
  const wcard = (de, mn) => { const m = String(de).match(/^(der|die|das)\s+(.*)$/);
    return `<div class="wc"><button type="button" class="wcs" data-say="${esc(de)}" aria-label="${L.say}"><svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#i-volume"/></svg></button><div class="wct"><b class="de" dir="ltr">${m ? `<span style="color:${ART[m[1]]}">${m[1]}</span> ${esc(m[2])}` : esc(de)}</b><span>${esc(mn)}</span></div></div>`; };
  const wgrid = (rows) => `<div class="wgrid">${rows.map(([de, mn]) => wcard(de, mn)).join("")}</div>`;
  // lessons without a picture of their own borrow one of the same level; tools/art_import.py takes a lesson out when its picture is there
  const practiceArt = {};
  const pic = (id) => `<img class="cpic" src="/learn/img/gen/${esc(practiceArt[id] || id)}.webp" alt="" width="768" height="512" loading="lazy" decoding="async" onerror="this.remove()">`;
  // picture dictionary (tools/art_import.py): the pictures lie on the books host, WA tells the meaning when a word has several
  const WP = "abfahrt absender abstellkammer adventskalender altbau ampel ananas ankunft anzeigetafel aprikose arbeitsplatte ast aubergine aufstrich aussicht ausweis autobahn automat backenzahn bauch baumarkt baumwolle beamer becher benzin bildschirm birne blinker boden bordrestaurant bratkartoffeln brieftasche bruch buegeleisen buehne butterbrot computer dach dachterrasse decke denkmal dusche ehepaar ei eichhoernchen eimer einbahnstrasse einkaufsliste einschreiben einschulung eiswuerfel eiszapfen erde etikett fahrplan farbe feder feld fernglas fernseher festplatte fieber finger foto frischkaese futter gangschaltung garderobe gardine gartenmoebel gebirge geburtstagskarte gefrierfach gegensprechanlage geldautomat gemaelde gepaeck gepaeckablage gepaecktraeger geruest geschirr gesicht getraenk giesskanne guertel haar haarschnitt haarspange hafermilch hals halsband halsschmerzen handschuhfach harke hauptbahnhof hauseingang heizkoerper hemd herbst himbeere himmel hochbeet hochhaus holz honig hosentasche hubschrauber hundeleine husten innenhof innenstadt kamm kaninchen karteikarte kassenbon kehrblech keller kinderwagen kiosk klappfahrrad kleber kleid kleidung kleingeld knospe kochloeffel koerper kofferraum konferenzraum konzert kopfschmerzen kraehe krankenhaus krawatte kreuzung kuechenuhr kugelschreiber kunde kuscheltier kuvert ladegeraet laden lappen lastenrad laub lautsprecher leinwand leiter lenkrad lieferbote lippe loch loewe magen mahlzeit markt mehrkornbroetchen mensa messer mietvertrag mikrowelle milchkaffee moebel moewe mohnschnecke motorhaube muecke muelltrennung nachmittag nachttisch nagel nase notruf oeffnungszeiten ohr orange orangensaft paeckchen papier parkluecke pfandflasche pfanne pfeil pfirsich pflaster pfote pollenflug preis rasen rasierer rechnung rechtsanwaeltin regenjacke regionalzug reifen reisepass rock roentgenbild rosenkohl rosine ruecken sattel schatten schatz schaufel scheibe scheibenwischer scheinwerfer schlagzeug schlauch schliessfach schluesselbund schmetterling schneeballschlacht schneeflocke schneekugel schneidebrett schreibwaren schrippe schueler schuerze schuessel schwester seife serviette skulptur sofa sonnenaufgang sonnenbrand sonnenbrille sonnenhut spachtel spaeti sperrmuell spielfigur spielzeug sporthalle spuele spuelmittel stadt steckdose stift stirn stoff stromausfall tacker tal taschentuch tastatur telefonzelle ticket tier tisch tomate traene tresen trichter tuerknauf turm ufer verband vitrine vorspeise waage walnuss waschbecken waschmittel wasserkocher weg weihnachten werbeplakat weste windschutzscheibe wohnmobil wohnzimmer wolke wuerfel zahnreinigung zange zeigefinger zeugnis ziege zimmerschluessel zugbegleiter zutat", WS = new Set(WP.split(" ")), WA = { decke: /^(?!.*ceiling).*blanket/i, abfahrt: /^(?!.*exit)/i, geschirr: /^(?!.*harness)/i, schatz: /^(?!darling)/i, leiter: /ladder/i, verband: /bandag|dressing/i, preis: /price|cost/i, scheibe: /slice/i, bruch: /fractur|break|broken/i, erde: /earth/i, weg: /way|path/i, feder: /feather/i, boden: /floor/i, becher: /cup|tub|pot/i, stoff: /fabric|cloth/i, turm: /tower/i, ticket: /ticket/i };
  const wpic = (de, en) => { const m = String(de).match(/^(?:(?:der|die|das) )?([A-ZÄÖÜ][a-zäöüß]+)(?=$|[,/(]| [/(])/), k = m ? m[1].toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss") : "";
    return WS.has(k) && k && (!WA[k] || WA[k].test(en || "")) ? `<img class="wpic" src="https://books.dabeideutsch.com/_dabei/words/${k}.webp" alt="" width="480" height="360" loading="lazy" decoding="async" onerror="this.remove()">` : ""; };
  const LV = ["A1", "A2", "B1", "B2", "C1"];
  const L = {
    ar: { phonT: "قبل A1: دورة النطق المجانية", phonX: "12 درسًا قصيرًا بصوت ألماني طبيعي: الحروف، وä وö وü، وch وR، والأرقام.", vocSet: "المفردات", vocSetX: "كلمات كل نص قبل أن تقرأه: استمع إليها، اقلب البطاقات، وتُحفظ في مراجعتك.", revT: "المراجعة", revX: "الكلمات التي حان وقت مراجعتها، والقواعد والنصوص التي كانت نتيجتك فيها ضعيفة.", vocAdd: (n) => `أُضيفت ${n} كلمة إلى مراجعتك`, gram: "القواعد", gramX: "كل قاعدة فيها: الشرح، والإثبات والنفي والسؤال، والأخطاء الشائعة، وفيديوهان، وتمارين مع التصحيح والشرح، ثم نصوص تستخدم القاعدة نفسها.", gRule: "القاعدة", gForms: "إثبات · نفي · سؤال", gAff: "✔ إثبات", gNeg: "✖ نفي", gQ: "? سؤال", gMist: "أخطاء شائعة", gVid: "الشرح بالفيديو", gEx: "تمارين", gUse: "اقرأ نصوصًا فيها هذه القاعدة", gRev: "راجع القواعد التي نتيجتك فيها أقل من 70%", recT: "مقترح لك", recLow: (s, p) => `نتيجتك في «${s}» ${p}% – راجع هذا التمرين مرة أخرى:`, recGap: (s) => `لم تتدرّب بعد بما يكفي على «${s}» – ابدأ بهذا:`, recDue: (n) => `لديك ${n} كلمة تحتاج إلى مراجعة اليوم`, spCur: "تدريب المحادثة", spCurX: "مواقف مثل الامتحان والحياة اليومية: اقرأ المهمة، وحضّر بالتعبيرات، واستمع إلى النموذج، ثم سجّل صوتك وقارنه.", spRep: "تكرار الجمل من النصوص", spPrep: "حضّر هذه النقاط", spPhr: "تعبيرات مفيدة", spModel: "نموذج إجابة (مسجّل)", spModelT: "اعرض نص النموذج", spTurn: "دورك", spRec: "⏺ سجّل", spRecStop: "⏹ أوقف التسجيل", spRecHint: "سجّل إجابتك (حتى دقيقتين ونصف)، ثم استمع إليها وقارنها بالنموذج. يبقى التسجيل على جهازك فقط.", spNoRec: "هذا المتصفح لا يدعم التسجيل – تحدّث بصوت عالٍ وقيّم نفسك بالقائمة.", spSR: "تحدّث وسأكتب ما تقوله", spUsed: "الكلمات المهمة التي استخدمتها", spWords: "عدد الكلمات التي قلتها", spCheck: "قيّم نفسك", spMark: "✓ أنهيت التمرين", spKinds: { vorstellen: "التعريف بالنفس", fragen: "أسئلة وأجوبة", bitten: "طلبات", bild: "وصف صورة", rollenspiel: "لعب أدوار", praesentieren: "عرض / حديث متصل", planen: "التخطيط مع شخص آخر", diskutieren: "نقاش ورأي" }, wNote: "هذه تمارين بشكل امتحانات Goethe وtelc لتتعوّد عليها – وليست أسئلة امتحان رسمية.", wVoc: "كلمات الموضوع", preT: "قبل الاستماع", trLock: "يظهر النص بعد أول استماع (أو بعد تصحيح الأسئلة)", speedT: "السرعة", kinds: { gespraech: "حوار", telefon: "مكالمة هاتفية", durchsage: "إعلان", interview: "مقابلة", monolog: "حديث شخص واحد", nachrichten: "أخبار" }, credL: "حقوق الأصوات", voicesCr: "الأصوات: Piper (Kerstin، Thorsten – CC0؛ Ramona، Karlsson – M-AILABS)", orderQ: "رتّب الجمل كما وردت في النص: اضغط على الجمل واحدة تلو الأخرى", vocT: "كلمات مهمة", exT: "تعبيرات مهمة", gramT: "القواعد في النص", photoBy: "صورة", beruf: "Ausbildung والعمل", berufX: "تعلّم ألمانية المهنة التي تريد العمل بها: التمريض، ومساعد الطبيب، وتقنية المعلومات، والفنادق، والمطبخ، والمتاجر، والمخازن، والسيارات. لكل مهنة حوارات بصوت طبيعي، وأهم الكلمات، وجمل العمل، واختبار كلمات، وفيديوهات رسمية، ومعلومات عن الـ Ausbildung نفسها.", facts: "الـ Ausbildung باختصار", vidsT: "فيديوهات رسمية عن المهنة", linksT: "مصادر رسمية", phr: "جمل تُقال في العمل", wtest: "اختبار الكلمات", dlgT: "حوارات من العمل", tasksT: "تمرين كتابة", needT: "استخدم هذه الكلمات", wayT: "الطريق إلى الـ Ausbildung خطوة بخطوة (التأشيرة، والأوراق، والعقد)", wayGo: "افتح دليل ألمانيا", factsNote: "الأرقام للاسترشاد فقط (ديسمبر 2026) وتختلف حسب الولاية والشركة. المرجع الرسمي هو المصادر أدناه.", kbBook: "كتاب Menschen im Beruf – Pflege B1 في مكتبة B1", unitsN: "حوار", wDone: "تعلّمت", subs: "الترجمة على الفيديو", subsTip: "إذا لم تظهر الترجمة العربية: ⚙️ في الفيديو ← Untertitel/Subtitles ← Automatisch übersetzen ← Arabisch.", noSubs: "بدون", anki: "⬇️ تصدير إلى Anki", ankiX: "ملف كلماتك (ألماني – معنى – قواعد). افتح Anki ← File ← Import واختر الملف.", saveAll: "⭐ احفظ كل الكلمات", savedAll: (n) => `حُفظت ${n} كلمة في «كلماتي» ✓`, flip: "اقلب البطاقة", fcHint: "اضغط على البطاقة أو زر المسافة لقلبها", hear: "الاستماع", hearX: "حوارات من الحياة اليومية بأصوات ألمانية طبيعية (رجل وامرأة)، ثم أسئلة مثل الامتحان.", trans: "اعرض النص", hideT: "إخفاء النص", sitT: "الموقف", linesN: "جملة", hearTip: "في المرة الأولى استمع دون النص.", plT: "قوائم كاملة", plX: "قوائم وحلقات رسمية من DW وEasy German وقنوات الرسوم المتحركة (Heidi، Mascha، Biene Maja) تعمل داخل المنصة – والحلقة التالية تبدأ تلقائيًا.", plTip: "شاهد حلقة أو اثنتين يوميًا، وشغّل الترجمة الألمانية (CC)، واكتب 3 كلمات جديدة في «كلماتي».", plDone: "✓ شاهدت اليوم", plN: "قائمة", plV: "فيديو", plPart: "الجزء", speakL: "النطق", speakX: "استمع إلى الجملة وكرّرها بصوتك – يسمعك المتصفح ويُظهر لك الكلمات التي نطقتها صحيحة.", talk: "تحدّث الآن", listening: "أستمع إليك…", heard: "سمعت", noSR: "هذا المتصفح لا يستطيع سماعك (جرّب Chrome). قل الجملة بصوت عالٍ وقيّم نفسك:", selfR: ["👍 جيد", "🙂 متوسط", "👎 ليس بعد"], speakDone: (p) => `أنهيت تمرين النطق: ${p}%`, readIt: "اقرأ الجملة بصوت عالٍ:", toTrainer: "أرسله إلى المدرّب", sentT: "تم الإرسال ✓ – سيرد عليك المدرّب في «الرسائل».", selfT: "مراجعة سريعة أثناء الكتابة", cWords: "عدد الكلمات", cHello: "تحية في البداية (Liebe… / Sehr geehrte…)", cBye: "تحية في النهاية (Viele Grüße…)", cConn: "أدوات ربط (weil, dass, deshalb …)", cCaps: "الجمل تبدأ بحرف كبير", best: "أفضل نتيجة", cont: "تابِع", sents: "جملة", vocab: "كلماتي", wordsX: "الكلمات التي حفظتها من القراءة والفيديوهات – تُراجَع في الوقت المناسب حتى لا تنساها.", dict: "الإملاء", dictX: "استمع إلى جملة من النص واكتبها – أفضل تمرين للسمع والإملاء معًا.", streak: "يوم متتالٍ", streak1: "يوم", goal: "هدف اليوم", goalX: (a, b) => `${a} من ${b} أنشطة`, due: "كلمات حان دورها", review: "راجِع", typeIt: "اكتب الكلمة", show: "اعرض المعنى", knew: "✓ أعرفها", forgot: "✗ ليس بعد", learned: "محفوظة", total: "كل الكلمات", starter: (l) => `أضف كلمات المستوى ${l}`, starterNone: "كل كلمات هذا المستوى موجودة في قائمتك بالفعل", emptyW: "لا توجد كلمات محفوظة بعد. اضغط على أي كلمة في نص قراءة واحفظها، أو أضف كلمات المستوى.", noneDue: "لا توجد كلمات تحتاج إلى مراجعة الآن. أحسنت!", practiceAll: "تدرّب على الكل", finished: "أنهيت المراجعة", sentence: (a, b) => `جملة ${a} من ${b}`, play: "استمع", showS: "اعرض الجملة", nextS: "الجملة التالية", yourA: "اكتب ما سمعته…", noVoice: "لا يوجد صوت ألماني على جهازك – اضغط «اعرض الجملة» وانسخها، أو جرّب من الهاتف.", dictDone: (p) => `أنهيت الإملاء: ${p}%`, art: "مع الأداة", saveW: "احفظ", sync: "تقدّمك محفوظ في حسابك ويظهر على أي جهاز.", wrongCase: "انتبه للحروف الكبيرة والصغيرة", learn: "مسار التعلّم", read: "القراءة", write: "الكتابة", prep: "تدريب الامتحان", fun: "مسلسلات ورسوم متحركة", learnX: "كل ما تحتاجه في هذا المستوى بالترتيب – ابدأ من أول خطوة لم تُنهِها.", today: "اليوم", todayX: "الخطوة التالية في مسارك", go: "ابدأ", done: "مكتمل", open: "افتح", min: "دقيقة", words: "كلمة", qs: "سؤال", back: "رجوع", tap: "اضغط على أي كلمة لترى معناها وتصريفها.", listen: "استمع إلى النص", slow: "أبطأ", stop: "إيقاف", check: "صحّح", again: "حاول مرة أخرى", result: (a, b) => `${a} من ${b} صحيحة`, questions: "أسئلة على النص", save: "☆ احفظ الكلمة", saved: "★ محفوظة", myWords: "كلماتي من القراءة", none: "لا يوجد", say: "انطق", step: "خطوة", books: "الكتاب والفصل", booksX: "تابع في الكتاب التفاعلي (Kursbuch) بالصوت والحلول.", kompass: "بوصلة القواعد", kompassX: "تعلّم القاعدة التالية بالفيديو والشرح.", readX: "نصوص طويلة بالصور: اضغط على أي كلمة لترى ترجمتها، ثم أجب عن الأسئلة.", writeX: "موضوعات مثل الامتحان تمامًا، مع تعبيرات جاهزة وقائمة مراجعة ونموذج إجابة.", funX: "مسلسلات ورسوم متحركة وفيديوهات ألمانية داخل المنصة، مع أهم الكلمات وأسئلة.", testX: "اختبار قصير كل فترة يوضح لك مستواك.", prepX: "شكل امتحان جوته وtelc، ونصائح لكل جزء، ونماذج امتحانات رسمية.", tests: "اختبارات دورية", task: "المطلوب", points: "اكتب عن", red: "تعبيرات تساعدك (اضغط لإضافتها)", checklist: "قبل الإرسال", model: "نموذج إجابة", showModel: "اعرض نموذج الإجابة", send: "أرسل للتصحيح", sending: "جارٍ التصحيح…", wc: "كلمة", target: "المطلوب", timer: "المؤقّت", ownText: "اكتب هنا…", noAi: "التصحيح غير متاح الآن – قارن بنموذج الإجابة أو أرسله إلى المدرّب في الواجبات.", steps: "الطريقة", exam: "الامتحان", parts: "أجزاء الامتحان", official: "نماذج امتحانات رسمية (مجانًا)", kb: "امتحان تجريبي في الكتاب (بالصوت والحل)", tips: "نصائح عامة", telc: "telc", start: "ابدأ الاختبار", watchT: "أثناء المشاهدة", wordsT: "أهم الكلمات والجمل", qT: "أسئلة", all: "الكل", more: "المزيد من المصدر", how: "كيف تستفيد", lvl: "المستوى", progress: "التقدّم في المستوى", mark: "ضع علامة أنك أنهيته" },
    en: { phonT: "Before A1: the free pronunciation course", phonX: "12 short lessons with a natural German voice: letters, ä ö ü, ch and R, numbers.", vocSet: "Vocabulary", vocSetX: "The key words of each text before you read it: listen, flip the cards, and they stay in your review.", revT: "Revision", revX: "Words that are due, and the grammar and texts where your score was low.", vocAdd: (n) => `${n} words added to your review`, gram: "Grammar", gramX: "Every topic: the rule, affirmative / negative / question forms, typical mistakes, two videos and exercises with explanations – then texts that use it.", gRule: "The rule", gForms: "Affirmative · negative · question", gAff: "✔ Affirmative", gNeg: "✖ Negative", gQ: "? Question", gMist: "Typical mistakes", gVid: "Explained on video", gEx: "Exercises", gUse: "Read texts that use this rule", gRev: "Review the topics where you scored under 70%", recT: "Recommended for you", recLow: (s, p) => `Your score in “${s}” is ${p}% – repeat this one:`, recGap: (s) => `You have practised “${s}” least – start here:`, recDue: (n) => `${n} words are due for review today`, spCur: "Speaking practice", spCurX: "Exam and real-life situations: read the task, prepare with the phrases, listen to a model, then record yourself and compare.", spRep: "Repeat sentences from the texts", spPrep: "Prepare these points", spPhr: "Useful phrases", spModel: "Model answer (recorded)", spModelT: "Show model text", spTurn: "Your turn", spRec: "⏺ Record", spRecStop: "⏹ Stop recording", spRecHint: "Record your answer (up to 2½ minutes), listen back and compare it with the model. The recording stays on your device.", spNoRec: "This browser can't record – speak aloud and rate yourself with the checklist.", spSR: "Speak and I'll write down what you said", spUsed: "Key words you used", spWords: "Words recognised", spCheck: "Rate yourself", spMark: "✓ I did this task", spKinds: { vorstellen: "Introducing yourself", fragen: "Questions & answers", bitten: "Requests", bild: "Describing a picture", rollenspiel: "Role play", praesentieren: "Talk / presentation", planen: "Planning together", diskutieren: "Discussion & opinion" }, wNote: "Practice tasks in the format of the Goethe and telc exams – not official exam questions.", wVoc: "Words for this task", preT: "Before you listen", trLock: "The transcript opens after your first listen (or after you check the questions)", speedT: "Speed", kinds: { gespraech: "Conversation", telefon: "Phone call", durchsage: "Announcement", interview: "Interview", monolog: "Monologue", nachrichten: "News" }, credL: "Voice credits", voicesCr: "Voices: Piper (Kerstin, Thorsten – CC0; Ramona, Karlsson – M-AILABS)", orderQ: "Put the sentences in the order of the text: tap them one after another", vocT: "Key words", exT: "Useful expressions", gramT: "Grammar in this text", photoBy: "Photo", beruf: "Ausbildung & work", berufX: "Learn the German of the job you want: nursing, medical assistant, IT, hotels, kitchen, retail, warehouse and cars. Every job has dialogues with natural voices, key words, phrases for work, a word test, official videos and facts about the Ausbildung itself.", facts: "The Ausbildung in short", vidsT: "Official videos about the job", linksT: "Official sources", phr: "Phrases you use at work", wtest: "Word test", dlgT: "Dialogues from work", tasksT: "Writing task", needT: "Use these words", wayT: "The way to an Ausbildung step by step (visa, documents, contract)", wayGo: "Open the Germany guide", factsNote: "Figures are for orientation (December 2026) and differ by state and employer. The official sources below are binding.", kbBook: "The book Menschen im Beruf – Pflege B1 in the B1 library", unitsN: "dialogues", wDone: "learned", subs: "Subtitles", subsTip: "If Arabic subtitles don't appear: ⚙️ in the video → Subtitles → Auto-translate → Arabic.", noSubs: "Off", anki: "⬇️ Export to Anki", ankiX: "A file of your words (German – meaning – grammar). In Anki: File → Import and choose the file.", saveAll: "⭐ Save all words", savedAll: (n) => `${n} words saved to “My words” ✓`, flip: "Flip the card", fcHint: "Tap the card or press space to flip it", hear: "Listening", hearX: "Everyday dialogues with natural German voices (a man and a woman), then exam-style questions.", trans: "Show transcript", hideT: "Hide transcript", sitT: "Situation", linesN: "lines", hearTip: "The first time, listen without the transcript.", plT: "Full playlists", plX: "Official playlists from DW, Easy German and the cartoon studios (Heidi, Masha, Maya the Bee), playing inside the platform – the next episode starts by itself.", plTip: "Watch one or two episodes a day, switch on German subtitles (CC) and add 3 new words to “My words”.", plDone: "✓ Watched today", plN: "playlist", plV: "videos", plPart: "Part", speakL: "Speaking", speakX: "Listen to the sentence and repeat it – the browser listens and shows which words came out right.", talk: "Speak now", listening: "Listening…", heard: "I heard", noSR: "This browser can't listen (try Chrome). Say the sentence aloud and rate yourself:", selfR: ["👍 Good", "🙂 So-so", "👎 Not yet"], speakDone: (p) => `Speaking practice finished: ${p}%`, readIt: "Read the sentence aloud:", toTrainer: "Send to my trainer", sentT: "Sent ✓ – your trainer will answer in Messages.", selfT: "Quick check while you write", cWords: "Word count", cHello: "Greeting at the start (Liebe… / Sehr geehrte…)", cBye: "Closing at the end (Viele Grüße…)", cConn: "Linking words (weil, dass, deshalb …)", cCaps: "Sentences start with a capital letter", best: "Best score", cont: "Continue", sents: "sentences", vocab: "My words", wordsX: "Words you saved from reading and videos – reviewed at the right time so you don't forget them.", dict: "Dictation", dictX: "Listen to a sentence from the text and write it – listening and spelling in one exercise.", streak: "days in a row", streak1: "day in a row", goal: "Today's goal", goalX: (a, b) => `${a} of ${b} activities`, due: "words to review", review: "Review", typeIt: "Type the word", show: "Show meaning", knew: "✓ I knew it", forgot: "✗ Not yet", learned: "learned", total: "all words", starter: (l) => `Add ${l} words`, starterNone: "All the words of this level are already in your list", emptyW: "No saved words yet. Tap any word in a reading text and save it, or add the words of your level.", noneDue: "Nothing to review right now. Well done!", practiceAll: "Practise all", finished: "Review finished", sentence: (a, b) => `Sentence ${a} of ${b}`, play: "Listen", showS: "Show sentence", nextS: "Next sentence", yourA: "Write what you hear…", noVoice: "Your device has no German voice – tap «Show sentence» and copy it, or try on your phone.", dictDone: (p) => `Dictation finished: ${p}%`, art: "with the article", saveW: "Save", sync: "Your progress is saved to your account and shows on every device.", wrongCase: "Watch capital and small letters", learn: "Learning path", read: "Reading", write: "Writing", prep: "Exam training", fun: "Series & cartoons", learnX: "Everything for this level in order – start with the first step that isn't done.", today: "Today", todayX: "Your next step", go: "Start", done: "Done", open: "Open", min: "min", words: "words", qs: "questions", back: "Back", tap: "Tap any word to see its meaning and forms.", listen: "Listen to the text", slow: "Slower", stop: "Stop", check: "Check", again: "Try again", result: (a, b) => `${a} of ${b} correct`, questions: "Questions on the text", save: "☆ Save word", saved: "★ Saved", myWords: "My words from reading", none: "none", say: "Say it", step: "Step", books: "Book & chapter", booksX: "Continue in the interactive Kursbuch with audio and answer keys.", kompass: "Grammar Compass", kompassX: "Learn the next grammar topic with a video and explanation.", readX: "Long texts with pictures: tap a word for its translation, then answer the questions.", writeX: "Exactly like the exam, with ready phrases, a checklist and a model answer.", funX: "Series, cartoons and German videos inside the platform, with key words and questions.", testX: "A short test every few weeks shows how far you've come.", prepX: "Goethe and telc exam formats, tips for every part and official model tests.", tests: "Periodic tests", task: "Task", points: "Write about", red: "Useful phrases (tap to add)", checklist: "Before you send", model: "Model answer", showModel: "Show model answer", send: "Send for correction", sending: "Correcting…", wc: "words", target: "target", timer: "Timer", ownText: "Write here…", noAi: "Correction is not available right now – compare with the model answer or send it to your trainer as homework.", steps: "How it works", exam: "Exam", parts: "Exam parts", official: "Official model tests (free)", kb: "Practice test in the book (with audio and key)", tips: "General tips", telc: "telc", start: "Start the test", watchT: "While watching", wordsT: "Key words and phrases", qT: "Questions", all: "All", more: "More from the source", how: "How to use it", lvl: "Level", progress: "Progress in this level", mark: "Mark as done" },
    de: { phonT: "Vor A1: der kostenlose Aussprachekurs", phonX: "12 kurze Lektionen mit natürlicher Stimme: Buchstaben, ä ö ü, ch und R, Zahlen.", vocSet: "Wortschatz", vocSetX: "Die Schlüsselwörter jedes Textes vor dem Lesen: anhören, Karten umdrehen – sie bleiben in deiner Wiederholung.", revT: "Wiederholung", revX: "Fällige Wörter sowie Grammatik und Texte mit schwachem Ergebnis.", vocAdd: (n) => `${n} Wörter zu deiner Wiederholung hinzugefügt`, gram: "Grammatik", gramX: "Zu jedem Thema: Regel, Aussage / Verneinung / Frage, typische Fehler, zwei Videos und Übungen mit Erklärung – danach Texte, die die Regel benutzen.", gRule: "Regel", gForms: "Aussage · Verneinung · Frage", gAff: "✔ Aussage", gNeg: "✖ Verneinung", gQ: "? Frage", gMist: "Typische Fehler", gVid: "Im Video erklärt", gEx: "Übungen", gUse: "Texte mit dieser Regel lesen", gRev: "Wiederhole die Themen unter 70 %", recT: "Empfohlen für dich", recLow: (s, p) => `Dein Ergebnis in „${s}“: ${p}% – wiederhole diese Übung:`, recGap: (s) => `„${s}“ hast du am wenigsten geübt – fang hier an:`, recDue: (n) => `${n} Wörter sind heute zum Wiederholen dran`, spCur: "Sprechtraining", spCurX: "Situationen aus Prüfung und Alltag: Aufgabe lesen, mit Redemitteln vorbereiten, Musterlösung hören, dann sich selbst aufnehmen und vergleichen.", spRep: "Sätze aus den Texten nachsprechen", spPrep: "Bereiten Sie diese Punkte vor", spPhr: "Redemittel", spModel: "Musterlösung (Aufnahme)", spModelT: "Text der Musterlösung zeigen", spTurn: "Jetzt Sie", spRec: "⏺ Aufnehmen", spRecStop: "⏹ Aufnahme beenden", spRecHint: "Nehmen Sie Ihre Antwort auf (bis 2½ Minuten), hören Sie sie an und vergleichen Sie mit der Musterlösung. Die Aufnahme bleibt auf Ihrem Gerät.", spNoRec: "Dieser Browser kann nicht aufnehmen – sprechen Sie laut und bewerten Sie sich mit der Checkliste.", spSR: "Sprechen – ich schreibe mit", spUsed: "Verwendete Schlüsselwörter", spWords: "Erkannte Wörter", spCheck: "Selbstcheck", spMark: "✓ Aufgabe gemacht", spKinds: { vorstellen: "Sich vorstellen", fragen: "Fragen & Antworten", bitten: "Bitten", bild: "Bildbeschreibung", rollenspiel: "Rollenspiel", praesentieren: "Vortrag / Monolog", planen: "Gemeinsam planen", diskutieren: "Diskussion & Meinung" }, wNote: "Übungsaufgaben im Format der Goethe- und telc-Prüfungen – keine offiziellen Prüfungsaufgaben.", wVoc: "Wortschatz zur Aufgabe", preT: "Vor dem Hören", trLock: "Der Text öffnet sich nach dem ersten Hören (oder nach dem Prüfen der Fragen)", speedT: "Tempo", kinds: { gespraech: "Gespräch", telefon: "Telefonat", durchsage: "Durchsage", interview: "Interview", monolog: "Monolog", nachrichten: "Nachrichten" }, credL: "Stimmnachweise", voicesCr: "Stimmen: Piper (Kerstin, Thorsten – CC0; Ramona, Karlsson – M-AILABS)", orderQ: "Bringen Sie die Sätze in die Reihenfolge des Textes: tippen Sie sie nacheinander an", vocT: "Wichtige Wörter", exT: "Wichtige Ausdrücke", gramT: "Grammatik im Text", photoBy: "Foto", beruf: "Ausbildung & Beruf", berufX: "Lerne das Deutsch für deinen Wunschberuf: Pflege, MFA, IT, Hotel, Küche, Handel, Lager und Kfz. Zu jedem Beruf gibt es Dialoge mit natürlichen Stimmen, wichtige Wörter, Sätze für den Arbeitsalltag, einen Wortschatztest, offizielle Videos und Infos zur Ausbildung.", facts: "Die Ausbildung kurz", vidsT: "Offizielle Videos zum Beruf", linksT: "Offizielle Quellen", phr: "Sätze für den Arbeitsalltag", wtest: "Wortschatztest", dlgT: "Dialoge aus dem Beruf", tasksT: "Schreibaufgabe", needT: "Diese Wörter sollen vorkommen", wayT: "Der Weg zur Ausbildung Schritt für Schritt (Visum, Unterlagen, Vertrag)", wayGo: "Deutschland-Guide öffnen", factsNote: "Die Zahlen dienen der Orientierung (Dezember 2026) und unterscheiden sich je nach Bundesland und Betrieb. Verbindlich sind die offiziellen Quellen unten.", kbBook: "Das Buch Menschen im Beruf – Pflege B1 in der B1-Bibliothek", unitsN: "Dialoge", wDone: "gelernt", subs: "Untertitel", subsTip: "Wenn keine arabischen Untertitel erscheinen: ⚙️ im Video → Untertitel → Automatisch übersetzen → Arabisch.", noSubs: "Aus", anki: "⬇️ Für Anki exportieren", ankiX: "Eine Datei mit deinen Wörtern (Deutsch – Bedeutung – Grammatik). In Anki: Datei → Importieren.", saveAll: "⭐ Alle Wörter speichern", savedAll: (n) => `${n} Wörter unter „Meine Wörter“ gespeichert ✓`, flip: "Karte umdrehen", fcHint: "Tippe auf die Karte oder drück die Leertaste", hear: "Hören", hearX: "Alltagsdialoge mit natürlichen deutschen Stimmen (Mann und Frau), danach Fragen wie in der Prüfung.", trans: "Text zeigen", hideT: "Text ausblenden", sitT: "Situation", linesN: "Sätze", hearTip: "Beim ersten Mal ohne Text hören.", plT: "Ganze Playlists", plX: "Offizielle Playlists von DW, Easy German und den Zeichentrick-Studios (Heidi, Mascha, Biene Maja), direkt in der Plattform – die nächste Folge startet von selbst.", plTip: "Schau ein bis zwei Folgen am Tag, schalte deutsche Untertitel (CC) ein und notiere 3 neue Wörter unter „Meine Wörter“.", plDone: "✓ Heute geschaut", plN: "Playlist", plV: "Videos", plPart: "Teil", speakL: "Sprechen", speakX: "Hör den Satz und sprich ihn nach – der Browser hört zu und zeigt, welche Wörter richtig waren.", talk: "Jetzt sprechen", listening: "Ich höre zu…", heard: "Gehört", noSR: "Dieser Browser kann nicht zuhören (probier Chrome). Sprich den Satz laut und bewerte dich selbst:", selfR: ["👍 Gut", "🙂 Geht so", "👎 Noch nicht"], speakDone: (p) => `Sprechtraining fertig: ${p}%`, readIt: "Lies den Satz laut:", toTrainer: "An meinen Trainer schicken", sentT: "Gesendet ✓ – dein Trainer antwortet unter «Nachrichten».", selfT: "Schnellcheck beim Schreiben", cWords: "Wortzahl", cHello: "Anrede am Anfang (Liebe… / Sehr geehrte…)", cBye: "Gruß am Ende (Viele Grüße…)", cConn: "Konnektoren (weil, dass, deshalb …)", cCaps: "Sätze beginnen groß", best: "Beste Bewertung", cont: "Weiter", sents: "Sätze", vocab: "Meine Wörter", wordsX: "Wörter, die du beim Lesen und bei den Videos gemerkt hast – zur richtigen Zeit wiederholt, damit du sie nicht vergisst.", dict: "Diktat", dictX: "Hör einen Satz aus dem Text und schreib ihn – Hören und Rechtschreibung in einer Übung.", streak: "Tage in Folge", streak1: "Tag in Folge", goal: "Tagesziel", goalX: (a, b) => `${a} von ${b} Aktivitäten`, due: "Wörter zum Wiederholen", review: "Wiederholen", typeIt: "Wort schreiben", show: "Bedeutung zeigen", knew: "✓ Gewusst", forgot: "✗ Noch nicht", learned: "gelernt", total: "alle Wörter", starter: (l) => `Wörter ${l} hinzufügen`, starterNone: "Alle Wörter dieser Stufe sind schon in deiner Liste", emptyW: "Noch keine Wörter gemerkt. Tippe in einem Lesetext auf ein Wort und merk es dir, oder füg die Wörter deines Niveaus hinzu.", noneDue: "Gerade nichts zu wiederholen. Super!", practiceAll: "Alle üben", finished: "Wiederholung fertig", sentence: (a, b) => `Satz ${a} von ${b}`, play: "Anhören", showS: "Satz zeigen", nextS: "Nächster Satz", yourA: "Schreib, was du hörst…", noVoice: "Dein Gerät hat keine deutsche Stimme – tippe auf «Satz zeigen» und schreib ihn ab, oder probier es am Handy.", dictDone: (p) => `Diktat fertig: ${p}%`, art: "mit Artikel", saveW: "Merken", sync: "Dein Fortschritt ist in deinem Konto gespeichert und auf jedem Gerät da.", wrongCase: "Achte auf Groß- und Kleinschreibung", learn: "Mein Lernweg", read: "Lesen", write: "Schreiben", prep: "Prüfungstraining", fun: "Serien & Cartoons", learnX: "Alles für dein Niveau in der richtigen Reihenfolge – fang mit dem ersten offenen Schritt an.", today: "Heute", todayX: "Dein nächster Schritt", go: "Los", done: "Erledigt", open: "Öffnen", min: "Min.", words: "Wörter", qs: "Fragen", back: "Zurück", tap: "Tippe auf ein Wort: Bedeutung und Formen.", listen: "Text anhören", slow: "Langsamer", stop: "Stopp", check: "Prüfen", again: "Nochmal", result: (a, b) => `${a} von ${b} richtig`, questions: "Fragen zum Text", save: "☆ Wort merken", saved: "★ Gemerkt", myWords: "Meine Wörter aus den Texten", none: "keine", say: "Aussprechen", step: "Schritt", books: "Buch & Kapitel", booksX: "Weiter im interaktiven Kursbuch mit Audio und Lösungen.", kompass: "Grammatik-Kompass", kompassX: "Das nächste Grammatikthema mit Video und Erklärung.", readX: "Lange Texte mit Bildern: Wort antippen, Übersetzung sehen, dann Fragen beantworten.", writeX: "Wie in der Prüfung, mit Redemitteln, Checkliste und Musterlösung.", funX: "Serien, Cartoons und Videos auf Deutsch direkt hier, mit Wörtern und Fragen.", testX: "Alle paar Wochen ein kurzer Test: Wo stehst du?", prepX: "Prüfungsformate von Goethe und telc, Tipps zu jedem Teil und offizielle Modellsätze.", tests: "Zwischentests", task: "Aufgabe", points: "Inhaltspunkte", red: "Redemittel (antippen zum Einfügen)", checklist: "Vor dem Abschicken", model: "Musterlösung", showModel: "Musterlösung zeigen", send: "Korrigieren lassen", sending: "Wird korrigiert…", wc: "Wörter", target: "Ziel", timer: "Timer", ownText: "Hier schreiben…", noAi: "Die Korrektur ist gerade nicht verfügbar – vergleiche mit der Musterlösung oder schick den Text als Hausaufgabe an deinen Trainer.", steps: "So geht's", exam: "Prüfung", parts: "Prüfungsteile", official: "Offizielle Modellsätze (kostenlos)", kb: "Übungstest im Buch (mit Audio und Lösungen)", tips: "Allgemeine Tipps", telc: "telc", start: "Test starten", watchT: "Beim Sehen", wordsT: "Wichtige Wörter und Sätze", qT: "Fragen", all: "Alle", more: "Mehr bei der Quelle", how: "So lernst du damit", lvl: "Niveau", progress: "Fortschritt im Niveau", mark: "Als erledigt markieren" },
  }[lang];
  const tx = (o) => (o ? o[lang] || o.en || "" : "");
  const txa = (o) => (o ? (o[lang] || o.en) : "");   // explanations exist in ar/en
  // --- progress (this browser)
  const LKEY = "dd_learn" + (ctx.uid ? "_u" + ctx.uid : "");
  if (ctx.uid) try { localStorage.removeItem("dd_learn"); } catch {}   // the old key was shared by every account of the browser (it is on the server)
  const P = (() => { try { return JSON.parse(localStorage.getItem(LKEY) || "{}"); } catch { return {}; } })();
  const iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), today = () => iso(new Date());
  let pushT = null, dirty = false;
  const flush = () => { if (!dirty) return Promise.resolve(); dirty = false; clearTimeout(pushT); pushT = null; api.drop && api.drop(); return fetch("/api/me/learn", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data: P }) }).then((r) => { if (!r.ok) dirty = true; }).catch(() => { dirty = true; }); };
  const push = () => { dirty = true; if (!pushT) pushT = setTimeout(flush, 20000); };   // one request for everything done in 20 s; leaving the page sends at once
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); }); addEventListener("pagehide", flush);
  const save = (sync = true) => { try { localStorage.setItem(LKEY, JSON.stringify(P)); } catch {} if (sync) push(); };
  const tick = () => { const D = (P.days = P.days || {}); D[today()] = (D[today()] || 0) + 1; };
  const mark = (k, id, v = 1) => { (P[k] = P[k] || {})[id] = v; tick(); save(); if (ENT0.trial && !ENT0.paid && !ENT0.all) setTimeout(() => tasterCheck().catch(() => {}), 400); };
  const ENT0 = ctx.ent || {};
  const got = (k, id) => P[k] && P[k][id] != null;
  // what the server has (another device) + this browser: best score, every word (0 = removed), newest card state
  const merge = (S) => {
    if (!S || typeof S !== "object") return; const M = (k) => (P[k] = P[k] && typeof P[k] === "object" ? P[k] : {});
    for (const k of ["read", "test", "dict", "write", "speak", "hear", "gram", "voc", "mock"]) for (const [id, v] of Object.entries(S[k] || {})) if (typeof v === "number" && !(M(k)[id] >= v)) M(k)[id] = v;
    for (const k of ["fun", "words", "bm", "plan"]) for (const [id, v] of Object.entries(S[k] || {})) if (!(id in M(k))) M(k)[id] = v;
    for (const [d, v] of Object.entries(S.days || {})) if (!(M("days")[d] >= v)) M("days")[d] = v;
    for (const [w, v] of Object.entries(S.srs || {})) if (v && (!M("srs")[w] || (v.t || 0) > (M("srs")[w].t || 0))) M("srs")[w] = v;
    if (S.goal && !P.goal) P.goal = S.goal;
    for (const [id, v] of Object.entries(S.kids && typeof S.kids === "object" ? S.kids : {})) { if (!v || typeof v !== "object") continue; const k = (M("kids")[id] = M("kids")[id] || { st: {} }); k.st = k.st || {};
      for (const [s, n] of Object.entries(v.st || {})) if (typeof n === "number" && !(k.st[s] >= n)) k.st[s] = n; if (v.done && !k.done) k.done = v.done; }
    for (const [id, v] of Object.entries(S.book && typeof S.book === "object" ? S.book : {})) { if (!v || typeof v !== "object") continue; const k = (M("book")[id] = M("book")[id] || { st: {} }); k.st = k.st || {};   // the interactive C1 book (c1book.js)
      for (const [s, n] of Object.entries(v.st || {})) if (typeof n === "number" && !(k.st[s] >= n)) k.st[s] = n; if (v.done && !k.done) k.done = v.done; if (!(k.at >= v.at) && v.at) k.at = v.at; }
    // Train to Hire (hire.js): per unit the best score of every step, the finished flag and the typed/spoken items
    const mx = (a, b) => { const o = { ...(a || {}) }; for (const [k, v] of Object.entries(b || {})) if (typeof v === "number" && !(o[k] >= v)) o[k] = v; return o; };
    for (const [id, v] of Object.entries(S.hire && typeof S.hire === "object" ? S.hire : {})) { if (!v || typeof v !== "object") continue; const h = (M("hire")[id] = M("hire")[id] || { st: {} });
      h.st = mx(h.st, v.st); if (v.done && !h.done) h.done = v.done; if (v.heard) h.heard = 1; h.sh = mx(h.sh, v.sh);
      if (v.ty) { h.ty = h.ty || {}; for (const [k, t] of Object.entries(v.ty)) h.ty[k] = mx(h.ty[k], t); } }
  };
  const synced = (ctx.pre && ctx.pre["/api/me/learn"] ? Promise.resolve(ctx.pre["/api/me/learn"]) : fetch("/api/me/learn").then((r) => (r.ok ? r.json() : null))).then((r) => { if (!r || !r.ok) return; const before = JSON.stringify(r.data || {}); merge(r.data); save(false); if (JSON.stringify(P) !== before) push(); }).catch(() => {});
  const ready = Promise.race([synced, new Promise((r) => setTimeout(r, 2500))]);
  const streak = () => { const D = P.days || {}; let n = 0, t = new Date(); if (!D[iso(t)]) t = new Date(t - 864e5); while (D[iso(t)] && n < 999) { n++; t = new Date(t - 864e5); } return n; };
  // vocabulary trainer: saved words with Leitner boxes (0 → 6), next review after 0, 1, 2, 4, 8, 16, 32 days
  const IV = [0, 1, 2, 4, 8, 16, 32].map((d) => d * 864e5);
  const deck = () => Object.entries(P.words || {}).filter(([, v]) => v).map(([de, v]) => ({ de, g: v[0] || "", ar: v[1] || "", en: v[2] || "", s: (P.srs || {})[de] || { b: 0, d: 0 } }));
  const isDue = (w) => (w.s.d || 0) <= Date.now();
  // --- data
  const cache = {};
  // what this student may open (server: entitlements() in _worker.js): all = staff/preview, paid = enrolled levels,
  // trial = the A1.1 sample only. The server refuses every other file; here we only load what is allowed and say why
  // the rest is locked.
  const ENT = ctx.ent || { all: false, paid: false, trial: false, levels: [] };
  const isOpen = (l) => ENT.all || (ENT.levels || []).includes(l);
  const KX = { ar: { lock: "هذا المستوى غير متاح في اشتراكك", lockX: "اشتراكك يفتح {L}. لفتح هذا المستوى اختر باقة تشمله.", trial: "أنت في التجربة المجانية", trialX: "مفتوح لك جزء تجريبي من A1: قاعدتين جرامر، وقليل من القراءة والاستماع والكتابة، ٣ فيديوهات وكتاب A1.1. باقي A1 ظاهر لك مغلق 🔒، وهو وكل المستويات الثانية تُفتح بالاشتراك.", none: "هذا يُفتح في التجربة المجانية أو بعد الاشتراك.", go: "شاهد الباقات", start: "ابدأ التجربة المجانية", paidOnly: "ألمانية المهن والأوسبيلدونج جزء من الباقات المدفوعة." },
    en: { lock: "This level is not in your plan", lockX: "Your plan opens {L}. Choose a package that includes this level to open it.", trial: "You are on the free trial", trialX: "A small taste of A1 is open for you: 2 grammar rules, some reading, listening and writing, 3 videos and book A1.1. The rest of A1 is shown locked 🔒; it and all other levels open with a subscription.", none: "This opens with the free trial or a subscription.", go: "See packages", start: "Start the free trial", paidOnly: "German for jobs and Ausbildung is part of the paid packages." },
    de: { lock: "Dieses Niveau ist nicht in deinem Paket", lockX: "Dein Paket öffnet {L}. Wähle ein Paket mit diesem Niveau, um es zu öffnen.", trial: "Du testest gerade kostenlos", trialX: "Für dich ist eine kleine A1-Kostprobe offen: 2 Grammatikregeln, etwas Lesen, Hören und Schreiben, 3 Videos und Buch A1.1. Der Rest von A1 ist gesperrt sichtbar 🔒 und öffnet sich wie alle anderen Niveaus mit einem Abo.", none: "Das öffnet sich mit dem kostenlosen Test oder einem Abo.", go: "Pakete ansehen", start: "Kostenlos testen", paidOnly: "Deutsch für Beruf und Ausbildung gehört zu den bezahlten Paketen." } }[lang];
  const lockCard = (x) => `<div class="card lockc" style="border:2px solid var(--gold);background:#FFFBEA;margin-bottom:14px"><h3 class="mt0">🔒 ${x.t}</h3><p class="muted">${x.x}</p><div style="display:flex;gap:8px;flex-wrap:wrap">${x.start ? `<button type="button" class="btn gold sm" data-trialstart>${KX.start}</button>` : ""}<a class="btn ${x.start ? "soft" : "gold"} sm" href="#shop" data-go="shop">${KX.go}</a></div></div>`;
  const trialNote = () => `<div class="card" style="border:1px dashed var(--gold);background:#FFFBEA;margin-bottom:14px"><b>⭐ ${KX.trial}</b><p class="muted small" style="margin:6px 0 0">${KX.trialX}</p><a class="btn gold sm" style="margin-top:8px" href="#shop" data-go="shop">${KX.go}</a></div>`;
  const levelGate = (lv) => (isOpen(lv) ? "" : ENT.trial && lv === "A1" ? trialNote() : lockCard(ENT.paid ? { t: KX.lock, x: KX.lockX.replace("{L}", (ENT.levels || []).join(", ")) } : ENT.trial ? { t: KX.lock, x: KX.trialX } : { t: KX.lock, x: KX.none, start: true }));
  // the trial sees the rest of A1 too – blurred, with a lock and the way to subscribe (titles only, bucket teaser)
  const trialA1 = (lv) => ENT.trial && !ENT.all && !isOpen("A1") && lv === "A1";
  const TQ = { ar: ["🔒 مغلق – يُفتح بالاشتراك", "اشترك وافتح الكل", (n) => `+${n} درس أيضًا في A1 ننتظرك`], en: ["🔒 Locked – opens with a subscription", "Subscribe to open everything", (n) => `+${n} more A1 lessons are waiting`], de: ["🔒 Gesperrt – öffnet sich mit einem Abo", "Abo abschließen und alles öffnen", (n) => `+${n} weitere A1-Lektionen warten`] }[lang] || [];
  const teaser = () => cache.__teaser || (cache.__teaser = Promise.all(["grammar", "reading", "listening", "writing", "speaking", "fun", "exams"].map((n) => fetch("/learn/lv/teaser/" + n + ".json").then((r) => (r.ok ? r.json() : {})).catch(() => ({}))))
    .then(([g, r, h, w, sp, f, e]) => { const ti = (a, ...k) => (a || []).map((x) => k.map((q) => x[q]).find(Boolean)).filter(Boolean);
      const rd = ti(r.texts, "title", "t"); return { gram: ti(g.topics, "de", "title"), voc: rd, read: rd, dict: rd, hear: ti(h.items, "t", "title"), write: ti(w.tasks, "exam", "title"), speak: ti(sp.units, "title", "t"), fun: ti(f.items, "t", "title"), test: ti(((e.tests || {}).A1), "t", "title") }; }));
  const lockBtn = (t) => `<a class="btn soft sm paylock" href="#shop" data-go="shop" aria-label="${esc(TQ[0])}" title="${esc(TQ[0])}"><span class="pli" aria-hidden="true">🔒</span> <span class="plt">${esc(t)}</span></a>`;
  const teaseCard = (list) => !list || !list.length ? "" : `<div class="card paycard" style="margin-top:14px"><div class="plg">${list.slice(0, 12).map(lockBtn).join("")}</div><div class="plcta"><b>${esc(TQ[2](list.length))}</b><span class="muted small">${esc(TQ[0])}</span><a class="btn gold" href="#shop" data-go="shop">${esc(TQ[1])} ${lang === "ar" ? "←" : "→"}</a></div></div>`;
  const fetchJ = (u) => fetch(u).then((r) => (r.ok ? r.json() : Promise.reject(new Error("locked " + r.status))));
  const mergeJ = (parts) => { const o = {};
    for (const d of parts) for (const [k, v] of Object.entries(d || {})) {
      if (Array.isArray(v)) { const a = Array.isArray(o[k]) ? o[k] : (o[k] = []), seen = new Set(a.map((x) => x && x.id)); for (const x of v) if (!(x && x.id && seen.has(x.id))) a.push(x); }
      else if (v && typeof v === "object" && o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) { for (const [kk, vv] of Object.entries(v)) o[k][kk] = Array.isArray(vv) && Array.isArray(o[k][kk]) ? mergeJ([{ x: o[k][kk] }, { x: vv }]).x : vv; }
      else if (!(k in o)) o[k] = v;
    } return o; };
  // the server cannot build the pack (daily request limit): the same parts one by one as plain files
  const pack = (n, bs) => fetch("/learn/pack/" + n + ".json?b=" + bs.join(",")).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .catch((e) => (e === 403 ? [] : Promise.all(bs.map((b) => fetchJ("/learn/lv/" + b + "/" + n + ".json").catch(() => ({}))))));
  const data = (n) => cache[n] || (cache[n] = ENT.all ? fetchJ("/learn/" + n + ".json")
    : n === "beruf" ? fetchJ("/learn/lv/paid/beruf.json")
    : pack(n, ["common", ...(ENT.levels || []), ...((ENT.trial || ENT.paid) && !(ENT.levels || []).includes("A1") ? ["trial"] : [])])
      .then((a) => Array.isArray(a) ? a : [], () => []).then(mergeJ));   // one request per section: the worker sends every part the account may read
  // a level outside the plan is never rendered: asking for it (old link, typed hash) shows your own level instead
  const canSee = (l) => isOpen(l) || (ENT.trial && l === "A1");
  const myLv = (lv) => { const c = String(ctx.level || "").slice(0, 2).toUpperCase(), first = LV.find(canSee) || "A1";
    return LV.includes(lv) && canSee(lv) ? lv : canSee(c) ? c : first; };
  const lvBar = (lv, view) => `<div class="card" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px" role="group" aria-label="${L.lvl}">${LV.map((l) => canSee(l) ? `<button type="button" class="btn sm ${l === lv ? "gold" : "soft"}" data-lv="${l}" data-view="${view}" aria-pressed="${l === lv}">${l}</button>` : `<button type="button" class="btn sm soft lvlock" disabled aria-disabled="true" title="${KX.lock}">🔒 ${l}</button>`).join("")}${LV.some((l) => !canSee(l)) ? `<a class="small" style="margin-inline-start:auto;align-self:center" href="#shop" data-go="shop">🔒 ${KX.go}</a>` : ""}</div>` + levelGate(lv);
  document.addEventListener("click", async (e) => { const b = e.target.closest && e.target.closest("[data-trialstart]"); if (!b) return; b.disabled = true;
    const r = await fetch("/api/me/trial", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }).then((x) => x.json()).catch(() => ({}));
    if (r.ok) location.reload(); else { b.disabled = false; alert(r.error || "…"); } });
  const shuffle = (a, seed) => { const r = a.map((x, i) => [x, i]); let s = seed; for (let i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 100000, 7);
  const cast = (d, lv) => ((lv || d.lv) === "C1" ? d.lines.map(([w, t]) => [{ A: "W", B: "M" }[w] || w, t]) : d.lines);   // C1 has its own two voices (tools/voice_build.py)
  const speak = (t, rate = 0.9, o) => { if (window.DSpeak) DSpeak.speak(Array.isArray(t) ? t : [["N", t]], rate, o); };
  const hush = () => { if (window.DSpeak) DSpeak.stop(); };
  const split = (t) => (window.DSpeak ? DSpeak.split(t) : String(t).match(/[^.!?]+[.!?]*/g) || []);
  const withArt = (lemma, gram) => { const a = (String(gram || "").match(/^(der|die|das) /) || [])[1]; return a ? a + " " + lemma : lemma; };
  const css = () => { document.getElementById("wsheet")?.remove(); if (document.getElementById("learnCss")) return; const s = document.createElement("style"); s.id = "learnCss"; s.textContent = `
    .lw{display:block}.lw>summary{display:flex;gap:12px;align-items:flex-start;cursor:pointer;list-style:none}.lw>summary::-webkit-details-marker{display:none}.lw>summary::after{content:"▾";margin-inline-start:auto;color:var(--muted,#6B7385);transition:transform .2s}.lw[open]>summary::after{transform:rotate(180deg)}.lw>.b{padding-inline-start:46px}.lw .n{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:#E9ECF4;color:var(--navy2)}.lw.ok .n{background:var(--ok,#2F9E6A);color:#fff}.lw.cur .n{background:var(--gold);color:#0F1626}
    .done-ic{width:64px;height:64px;margin:4px auto 8px;border-radius:50%;background:#e8f3ee;color:#1f7a4d;font-size:34px;line-height:64px;font-weight:700;text-align:center}.lw .b{flex:1;min-width:0}.lw h3{margin:4px 0}.lw .it{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.lw .it a,.lw .it button{font-size:13px;white-space:normal;max-width:100%;text-align:start}
    .rd{font:400 19px/1.95 var(--fl);direction:ltr;text-align:left}.rd p{margin:0 0 14px}.rd .sn{border-radius:6px;transition:background .2s}.rd .sn.cur{background:#E3ECFF;box-shadow:0 0 0 3px #E3ECFF}.rd w{cursor:pointer;border-radius:4px;padding:0 1px}.rd w:hover,.rd w.on{background:#FFE9A8}.rd w.sv{border-bottom:2px solid var(--gold)}
    .rdimg{width:100%;aspect-ratio:9/4;object-fit:cover;border-radius:14px;display:block;margin-bottom:14px;background:#EEF2F8}
    .wpic{display:block;width:min(100%,280px);height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:14px;margin:0 auto 12px;background:#EEF2F8}.wsheet .wpic{width:180px;margin:10px 0 0}
    .wsheet{position:fixed;inset:auto 0 0 0;z-index:200;background:#fff;border-top:3px solid var(--gold);box-shadow:0 -10px 30px #0002;padding:16px 18px 20px;max-height:60vh;overflow:auto}
    @media(min-width:901px){.wsheet{inset:auto 24px 24px auto;width:380px;border:1px solid var(--line);border-top:3px solid var(--gold);border-radius:16px}}
    .wsheet .lm{font:800 24px var(--fl);direction:ltr;text-align:left}.wsheet .gr{color:var(--muted);direction:ltr;text-align:left;font-family:var(--fl);font-size:14px}
    .qz .o{display:block;width:100%;text-align:left;direction:ltr;font-family:var(--fl);margin:6px 0;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:#fff;cursor:pointer}.qz .o.sel{border-color:var(--navy2);background:#F1F4FB}.qz .o.ok{border-color:#2F9E6A;background:#F1FBF5}.qz .o.no{border-color:#D33;background:#FFF3F2}
    .ordA{min-height:20px;margin:6px 0;padding-inline-start:22px;direction:ltr;text-align:left}.ordA .o{margin:4px 0}.ordP{border-top:1px dashed var(--line);padding-top:4px}.qz.done .ordP:empty{display:none}.ordR{direction:ltr;text-align:left;font-family:var(--fl)}
    .vtab{width:100%;border-collapse:collapse;font-size:15px}.vtab td{border-bottom:1px solid var(--line);padding:6px 8px;vertical-align:top}.vtab td:first-child{font-family:var(--fl);direction:ltr;text-align:left;font-weight:700;overflow-wrap:break-word}.vtab .g{color:var(--muted);font-weight:400;font-size:13px}
    .rdcred{font-size:12px;color:var(--muted);margin:-8px 0 12px}
    .qz .x{display:none;font-size:14px;margin-top:4px}.qz.done .x{display:block}.qz .qn{font:600 17px var(--fl);direction:ltr;text-align:left}
    .wt textarea{width:100%;min-height:220px;font:400 17px/1.7 var(--fl);direction:ltr;text-align:left;border:1.5px solid var(--line);border-radius:12px;padding:12px}
    .chip{display:inline-block;border:1px solid var(--line);background:#F6F8FC;border-radius:999px;padding:5px 10px;margin:3px;cursor:pointer;font-family:var(--fl);direction:ltr;font-size:14px}
    .tcard{cursor:pointer;padding:0;overflow:hidden}.tcard:focus-visible{outline:3px solid var(--gold,#F5B800);outline-offset:3px}.tcard img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#111}.tcard .b{padding:12px 14px}
    .fc{max-width:560px;margin:0 auto;text-align:center;padding:26px 18px}.fc .de1{font:800 clamp(24px,7.6vw,32px)/1.25 var(--fl);direction:ltr;overflow-wrap:anywhere;hyphens:auto}.fc .g{color:var(--muted);font-family:var(--fl);direction:ltr}.fc .m{font-size:20px;margin:14px 0}
    .dots i{display:inline-block;width:14px;height:14px;border-radius:50%;background:#E9ECF4;margin:0 3px;vertical-align:middle}.dots i.on{background:var(--gold)}
    .df{font:500 19px/1.9 var(--fl);direction:ltr;text-align:left}.df .ok{color:#1E7A4F}.df .no{color:#C62828;text-decoration:underline wavy}.df .miss{color:#C62828;background:#FFF3F2;border-radius:4px;padding:0 3px}
    .dinp{width:100%;font:400 19px/1.6 var(--fl);direction:ltr;text-align:left;border:1.5px solid var(--line);border-radius:12px;padding:12px}
    .ytbox{display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#111}`; document.head.appendChild(s); };
const KIND = { gespraech: "", telefon: "", durchsage: "", interview: "", monolog: "", nachrichten: "📰" }, SPC = { A: "#B4561E", B: "var(--navy2)", C: "#7A3EA8", D: "#1E7A4F", N: "var(--muted)" };
  let CRED = null;   // credits of the Commons photos (img "de/<key>.webp")
  const cred = (img) => { const m = /^de\/(.+)\.webp$/.exec(img || ""), c = m && CRED && CRED[m[1]]; return c ? `<div class="rdcred">${L.photoBy}: <a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.author)}</a>, <a href="${esc(c.licence_url)}" target="_blank" rel="noopener">${esc(c.licence)}</a> · Wikimedia Commons</div>` : ""; };
  const bar = (p) => `<div style="height:10px;background:#E9ECF4;border-radius:10px;overflow:hidden"><i style="display:block;height:100%;width:${p}%;background:var(--gold)"></i></div>`;

  // --- multiple-choice quiz block: items [{q, o:[…], a, x}] ; returns html + wire(onDone)
  // kx: the server sent the lesson without its answer key (mastery course, not passed yet): the server marks it (srvCheck)
  const quiz = (id, items, kx) => {
    const html = `<div id="qz-${id}"${kx ? ' data-srv="1"' : ""}>` + (kx ? `<p class="small muted mt0">${esc(CL.need)}</p>` : "") + items.map((q, i) => {
      if (q.t === "order") return `<div class="qz card" data-order="1" style="margin-bottom:10px"><div class="qn">${i + 1}. ${esc(L.orderQ)}</div><ol class="ordA"></ol><div class="ordP">${shuffle(q.o, hash(id + i)).map(([o, k]) => `<button type="button" class="o" data-k="${k}">${esc(o)}</button>`).join("")}</div>${kx ? "" : `<ol class="x ordR">${q.o.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`}${q.x ? `<div class="x muted">${esc(txa(q.x))}</div>` : ""}</div>`;
      const opts = q.t === "rf" ? [["Richtig", 0], ["Falsch", 1]] : shuffle(q.o, hash(id + i)).map(([o, k]) => [o, k]);
      return `<div class="qz card"${kx ? "" : ` data-a="${q.a}"`}${q.t === "rf" ? ' data-rf="1"' : ""} style="margin-bottom:10px"><div class="qn">${i + 1}. ${esc(q.q)}</div>${opts.map(([o, k]) => `<button type="button" class="o" data-k="${k}">${esc(o)}</button>`).join("")}${q.x ? `<div class="x muted">${esc(txa(q.x))}</div>` : ""}</div>`;
    }).join("") + `<button type="button" class="btn gold" data-qcheck="${id}">${L.check}</button> <b class="qres" role="status" style="margin-inline-start:10px"></b></div>`;
    return html;
  };
  // the server marks a lesson of the mastery course: right / wrong per question; the answers and explanations after a pass
  const srvCheck = async (box, c, srv, onDone) => {
    const qs = [...box.querySelectorAll(".qz")], res = box.querySelector(".qres");
    const ans = qs.map((q) => { if (q.dataset.order) return [...q.querySelectorAll(".ordA .o")].map((b) => b.textContent); const s = q.querySelector(".o.sel"); return !s ? null : q.dataset.rf ? +s.dataset.k : s.textContent; });
    c.disabled = true; res.textContent = "…";
    const r = await fetch("/api/me/course/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lv: srv.lv, k: srv.k, id: srv.id, version: srv.version, ans, lang }) }).then((x) => x.json()).catch(() => ({}));
    c.disabled = false;
    if (r.error === "quiz_version") {
      res.textContent = { ar: "تم تحديث التمرين. أعد تحميل الصفحة.", en: "This quiz was updated. Reload the page.", de: "Die Übung wurde aktualisiert. Lade die Seite neu." }[lang];
      return;
    }
    if (!r.ok) { res.textContent = r.error === "tries" ? CL.tries(Math.max(1, Math.ceil((r.wait_ms || 0) / 6e4))) : r.error === "locked" ? lockText(r.lock) : CL.err; return; }
    qs.forEach((q, i) => { q.classList.add("done"); const ok = !!(r.res || [])[i], K = r.keys && r.keys[i];
      if (q.dataset.order) { q.querySelectorAll(".ordA .o").forEach((b) => b.classList.add(ok ? "ok" : "no")); if (K && !q.querySelector(".ordR")) q.insertAdjacentHTML("beforeend", `<ol class="x ordR">${K.a.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`); }
      else { const sel = q.querySelector(".o.sel"); if (sel) sel.classList.add(ok ? "ok" : "no"); if (K) q.querySelectorAll(".o").forEach((b) => { if (q.dataset.rf ? +b.dataset.k === +K.a : b.textContent === String(K.a)) b.classList.add("ok"); }); }
      if (K && K.x && !q.querySelector(".x.xs")) q.insertAdjacentHTML("beforeend", `<div class="x xs muted">${esc(txa(K.x))}</div>`); });
    res.textContent = "✓ " + L.result(r.right, r.n) + " · " + (r.pass ? (window.DDNext && DDNext(srv.k, srv.lv, srv.id) ? CL.passed(r.score).split(" – ")[0] : CL.passed(r.score)) : CL.failed(r.score)); c.textContent = L.again; c.dataset.again = "1";
    if (r.pass) { cRefresh(srv.lv); const dn = window.DDNext ? DDNext(srv.k, srv.lv, srv.id) : ""; if (dn) res.insertAdjacentHTML("afterend", ` <span class="cnext">${dn}</span>`); else if (r.next) res.insertAdjacentHTML("afterend", ` <span class="cnext">${r.next.k === "hw" ? `<button type="button" class="btn gold sm" data-go="hw">${esc(CX.hwGo)} ${lang === "ar" ? "←" : "→"}</button>` : goBtn(r.next.go, esc(CX.next) + (lang === "ar" ? " ←" : " →"))}</span>`); }
    onDone && onDone(r.score, r.pass);
  };
  // what the student answered, wrote or said goes to the student's file, where the trainer can open it (score alone says little)
  const work = (k, lv, id, score, d) => { if (!ctx.uid || !(d.q || String(d.text || "").trim())) return; fetch("/api/me/work", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k, lv, id, score, ...d }) }).catch(() => {}); };
  const wireQuiz = (id, onDone, srv) => {
    const box = document.getElementById("qz-" + id); if (!box) return;
    box.addEventListener("click", (e) => {
      const oo = e.target.closest("[data-order] .o"); if (oo) { const q = oo.closest(".qz"); if (!q.classList.contains("done")) { if (oo.closest(".ordP")) { const li = document.createElement("li"); li.appendChild(oo); q.querySelector(".ordA").appendChild(li); } else { const li = oo.parentElement; q.querySelector(".ordP").appendChild(oo); li.remove(); } } return; }
      const o = e.target.closest(".o"); if (o && !o.closest(".qz").classList.contains("done")) { o.parentElement.querySelectorAll(".o").forEach((b) => b.classList.remove("sel")); o.classList.add("sel"); return; }
      const c = e.target.closest("[data-qcheck]"); if (!c) return;
      if (c.dataset.again) { const nx = box.querySelector(".cnext"); if (nx) nx.remove(); box.querySelectorAll(".qz").forEach((q) => { q.classList.remove("done"); q.querySelectorAll(".o").forEach((b) => b.classList.remove("sel", "ok", "no")); if (q.dataset.order) { q.querySelectorAll(".ordA .o").forEach((b) => q.querySelector(".ordP").appendChild(b)); q.querySelector(".ordA").innerHTML = ""; } }); c.textContent = L.check; delete c.dataset.again; box.querySelector(".qres").textContent = ""; return; }
      if (box.dataset.srv && srv) { srvCheck(box, c, srv, onDone); return; }
      let ok = 0; const qs = [...box.querySelectorAll(".qz")];
      const ordOk = (q) => { const seq = [...q.querySelectorAll(".ordA .o")].map((b) => +b.dataset.k); q.querySelectorAll(".ordA .o").forEach((b, j) => b.classList.add(+b.dataset.k === j ? "ok" : "no")); return seq.length === q.querySelectorAll(".o").length && seq.every((k, j) => k === j); };
      qs.forEach((q) => { if (q.dataset.order) { q.classList.add("done"); if (ordOk(q)) ok++; return; } q.classList.add("done"); const a = q.dataset.a, s = q.querySelector(".o.sel"); q.querySelectorAll(".o").forEach((b) => { if (b.dataset.k === a) b.classList.add("ok"); }); if (s && s.dataset.k === a) ok++; else if (s) s.classList.add("no"); });
      const kd = srv ? srv.k : id.startsWith("kd-") ? "kids" : /^hz\w-/.test(id) ? "hire" : "";
      if (kd) work(kd, srv && srv.lv, srv ? srv.id : id.replace(/^(kd|hz\w)-/, ""), Math.round((ok / qs.length) * 100), { q: qs.map((q) => { const t = q.querySelector(".qn").textContent.replace(/^\d+\. /, "").trim();
        if (q.dataset.order) { const seq = [...q.querySelectorAll(".ordA .o")], all = [...q.querySelectorAll(".o")].sort((x, y) => x.dataset.k - y.dataset.k).map((b) => b.textContent).join(" / "), g = seq.map((b) => b.textContent).join(" / "); return [t, g, g === all, all]; }
        const m = q.querySelector(".o.sel"), r = [...q.querySelectorAll(".o")].find((b) => b.dataset.k === q.dataset.a); return [t, m ? m.textContent : "", !!m && m === r, r ? r.textContent : ""]; }) });
      box.querySelector(".qres").textContent = "✓ " + L.result(ok, qs.length); c.textContent = L.again; c.dataset.again = "1";
      onDone && onDone(Math.round((ok / qs.length) * 100));
    });
  };

  // --- learning path for one level
  // longest common subsequence of words → which expected words were written / said right (ci: ignore capitals, for speech)
  const toks = (x) => (x.match(/[A-Za-zÄÖÜäöüßé0-9]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*/g) || []);
  const cmpWords = (want, got, ci = false) => {
    const a = toks(want), b = toks(got), eq = (u, v) => (ci ? u.toLowerCase() === v.toLowerCase() : u === v), m = a.map(() => b.map(() => 0));
    for (let x = a.length - 1; x >= 0; x--) for (let y = b.length - 1; y >= 0; y--) m[x][y] = eq(a[x], b[y]) ? 1 + ((m[x + 1] || [])[y + 1] || 0) : Math.max((m[x + 1] || [])[y] || 0, m[x][y + 1] || 0);
    const ok = new Set(); for (let x = 0, y = 0; x < a.length && y < b.length;) { if (eq(a[x], b[y])) { ok.add(x); x++; y++; } else if (((m[x + 1] || [])[y] || 0) >= (m[x][y + 1] || 0)) x++; else y++; }
    const near = (w) => !ci && b.some((g) => g.toLowerCase() === w.toLowerCase());
    return { html: a.map((w, k) => ok.has(k) ? `<span class="ok">${esc(w)}</span>` : near(w) ? `<span class="no" title="${L.wrongCase}">${esc(w)}</span>` : `<span class="miss">${esc(w)}</span>`).join(" "), p: a.length ? Math.round((ok.size / a.length) * 100) : 0 };
  };
  // YouTube inside the platform, German subtitles on; the student can switch them to Arabic or English
  // a vetted playlist plays only its checked videos (vids, tools/yt_vet.py), 50 per part (YouTube's limit for a list of ids)
  const PLN = 50;
  const plSrc = (pl, n) => { const v = (pl.vids || []).slice(n * PLN, n * PLN + PLN); return v.length ? "https://www.youtube-nocookie.com/embed/" + v[0] + "?playlist=" + v.join(",") : pl.pl ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + pl.pl : "https://www.youtube-nocookie.com/embed/" + pl.yt; };
  const plParts = (pl) => { const k = Math.ceil((pl.vids || []).length / PLN); return k > 1 ? `<div class="small" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:4px 0"><b>${L.plPart}:</b>${Array.from({ length: k }, (_, i) => `<button type="button" class="btn sm ${i ? "soft" : "gold"}" data-plpart="${i}">${i * PLN + 1}–${Math.min((i + 1) * PLN, pl.vids.length)}</button>`).join("")}</div>` : ""; };
  const ytBox = (src, title) => `<iframe class="ytbox" id="ytF" src="${esc(src)}${src.includes("?") ? "&" : "?"}rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de&enablejsapi=1&origin=${encodeURIComponent(location.origin)}" title="${esc(title)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <div class="small" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0 2px"><b>${L.subs}:</b>${[["de", "Deutsch"], ["ar", "عربي"], ["en", "English"], ["off", L.noSubs]].map(([c, n]) => `<button type="button" class="btn ${c === "de" ? "gold" : "soft"} sm" data-cc="${c}">${n}</button>`).join("")}</div><p class="small muted" style="margin:2px 0 8px">${L.subsTip}</p>`;
  const wireCC = () => document.querySelectorAll("[data-cc]").forEach((b) => (b.onclick = () => {
    const f = document.getElementById("ytF"), c = b.dataset.cc; if (!f) return;
    // YouTube's own player commands: German captions, or German captions auto-translated by YouTube into Arabic/English.
    // Sent a few times, because the player accepts them only once its captions module is loaded (after playback starts).
    const cmd = (func, args) => f.contentWindow && f.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
    const apply = () => { if (c === "off") return cmd("unloadModule", ["captions"]);
      cmd("loadModule", ["captions"]); cmd("setOption", ["captions", "track", c === "de" ? { languageCode: "de" } : { languageCode: "de", translationLanguage: { languageCode: c } }]); };
    f.contentWindow && f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "ytF" }), "*");
    clearInterval(f._cc); let n = 0; apply(); f._cc = setInterval(() => { apply(); if (++n > 8) clearInterval(f._cc); }, 1200);
    document.querySelectorAll("[data-cc]").forEach((x) => (x.className = "btn " + (x === b ? "gold" : "soft") + " sm"));
  }));
  // save every word of a video / dialogue at once
  const saveAll = (W) => { P.words = P.words || {}; let n = 0; for (const [de, ar, en] of W) if (!P.words[de]) { P.words[de] = ["", ar, en]; n++; } save(); return n; };
  const lockT = (lv, t) => `<div class="card"><h3 class="mt0 de">${esc(t.title)}</h3><p class="muted mt0">🔒 ${esc(CL.lockT)}</p>${goBtn(["read", lv, t.id], "🔒 " + esc(L.open), "soft")}</div>`;
  const lockGo = async (v, lv, id) => { await views[v](lv); const x = cLock(["read", lv, id]); if (x) cAsk(x); };
  const sents = (t) => { const S = split((t.paras || []).join(" ")).filter((x) => { const n = x.split(/\s+/).length; return n >= 4 && n <= 14; }); const k = Math.max(1, Math.floor(S.length / 8)); return S.filter((_, i) => i % k === 0).slice(0, 8); };
  const BAND_LV = Object.fromEntries([[1, 5, "A1"], [6, 11, "A2"], [21, 27, "B1"], [12, 16, "B2"]].flatMap(([a, z, l]) => Array.from({ length: z - a + 1 }, (_, i) => [a + i, l])));
  async function plan(lv) {
    await ready;
    const [R, W, F, E, H, SP, GR] = await Promise.all([data("reading"), data("writing"), data("fun"), data("exams"), data("listening"), data("speaking").catch(() => ({ units: [] })), data("grammar").catch(() => ({ topics: [] }))]);
    // the book step opens the chapter the student is on (saved by the books), otherwise the books of this level
    const cont = await api("/api/me/continue").catch(() => ({})), it = ((cont && cont.items) || []).find((x) => BAND_LV[x.band] === lv);
    const bookLink = booksTo(it ? "/band" + it.band + "/#k" + it.kap : "/" + lv.toLowerCase());
    const rd = R.texts.filter((t) => t.lv === lv), wr = W.tasks.filter((t) => t.lv === lv), fn = F.items.filter((t) => t.lv === lv), ts = (E.tests[lv] || []);
    const steps = [
      { k: "books", ic: "book-2", t: L.books, x: L.booksX, items: [], link: bookLink, ext: true },
      { k: "kompass", ic: "language", t: L.kompass, x: L.kompassX, items: [], link: booksTo("/kompass/" + lv.toLowerCase()), ext: true },
      { k: "gram", ic: "language", t: L.gram, x: L.gramX, items: GR.topics.filter((g) => g.lv === lv).map((g) => ({ id: g.id, t: g.de, done: got("gram", g.id), go: ["gram", lv, g.id] })) },
      { k: "voc", ic: "cards", t: L.vocSet, x: L.vocSetX, items: rd.filter((t) => (t.voc || []).length).map((t) => ({ id: t.id, t: t.title, done: got("voc", t.id), go: ["words", lv, "t:" + t.id] })) },
      { k: "read", ic: "cards", t: L.read, x: L.readX, items: rd.map((t) => ({ id: t.id, t: t.title, done: got("read", t.id), go: ["read", lv, t.id] })) },
      { k: "hear", ic: "headset", t: L.hear, x: L.hearX, items: H.items.filter((t) => t.lv === lv).map((t) => ({ id: t.id, t: t.t, done: got("hear", t.id), go: ["hear", lv, t.id] })) },
      { k: "write", ic: "notebook", t: L.write, x: L.writeX, items: wr.map((t) => ({ id: t.id, t: t.exam, done: doneU(lv, "write", t.id), go: ["write", lv, t.id] })) },
      { k: "speak", ic: "microphone", t: L.speakL, x: L.speakX, items: SP.units.filter((u) => u.lv === lv).map((u) => ({ id: u.id, t: u.title, done: doneU(lv, "speak", u.id), go: ["speak", lv, u.id] })) },
      { k: "dict", ic: "headset", t: L.dict, x: L.dictX, items: rd.map((t) => ({ id: t.id, t: t.title, done: got("dict", t.id), go: ["dict", lv, t.id] })) },
      { k: "fun", ic: "movie", t: L.fun, x: L.funX, items: fn.map((t) => ({ id: t.id, t: t.t, done: got("fun", t.id), go: ["fun", lv, t.id] })) },
      { k: "words", ic: "star", t: L.revT, x: L.revX, items: [], go: ["words", lv], n: deck().filter(isDue).length },
      { k: "test", ic: "target", t: L.tests, x: L.testX, items: ts.map((t) => ({ id: t.id, t: t.t, done: got("test", t.id), go: ["prep", lv, t.id] })) },
      { k: "prep", ic: "shield-check", t: L.prep, x: L.prepX, items: [], go: ["prep", lv] },
    ];
    const all = steps.flatMap((s) => s.items), done = all.filter((i) => i.done).length;
    // next step: alternate reading → video → writing → test, first one not done
    const order = ["gram", "voc", "read", "hear", "write", "speak", "dict", "fun", "test"], next = (() => { for (let r = 0; r < 20; r++) for (const k of order) { const s = steps.find((x) => x.k === k), it = s.items[r]; if (it && !it.done) return { ...it, k, ic: s.ic, st: s.t }; } return null; })();
    // weak points: lowest average score (values > 1 are % scores), and the skill practised least
    const rec = [], sk = steps.filter((x) => x.items.length && ["gram", "voc", "read", "hear", "write", "speak", "dict", "test"].includes(x.k));
    const sc = sk.map((x) => { const v = x.items.map((it) => +((P[x.k] || {})[it.id]) || 0).filter((n) => n > 1); return { x, avg: v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null, low: x.items.filter((it) => +((P[x.k] || {})[it.id]) > 1 && +P[x.k][it.id] < 70)[0] }; });
    const w = sc.filter((o) => o.avg !== null && o.avg < 75 && o.low).sort((a, b) => a.avg - b.avg)[0]; if (w) rec.push({ t: L.recLow(w.x.t, w.avg), it: w.low });
    const g = sk.map((x) => ({ x, r: x.items.filter((i) => i.done).length / x.items.length })).sort((a, b) => a.r - b.r)[0]; if (g && g.r < 1 && (!w || g.x.k !== w.x.k)) rec.push({ t: L.recGap(g.x.t), it: g.x.items.find((i) => !i.done) });
    const due = deck().filter(isDue).length; if (due) rec.push({ t: L.recDue(due), it: { t: L.review, go: ["words", lv] } });
    if (trialA1(lv)) { const T = await teaser(); steps.forEach((x) => { if (T[x.k]) x.lock = T[x.k]; }); }
    SEQ[lv] = Object.fromEntries(steps.filter((x) => x.items.length).map((x) => [x.k, x.items.map((i) => ({ id: i.id, t: i.t, go: i.go }))]));
    return { steps, pct: all.length ? Math.round((done / all.length) * 100) : 0, next, rec };
  }
  // ---- the course of a level, week by week (like a course platform): one order through the same lessons as the skill
  // sections. Week w holds the homework of week w (tools/hw_plan.py: reading, listening, writing and speaking item w of the
  // level, so the course and the homework always agree); the level's grammar topics and videos are spread evenly over the
  // weeks, the other texts are «extra» practice, a periodic test closes each third, the mock and level exam the last week.
  // Done = the same progress store (P) as everywhere, nothing new is saved. Shown to students whose plan opens the level.
  const CWEEKS = { A1: 8, A2: 12, B1: 12, B2: 12, C1: 12 };
  const CX = {
    ar: { h: (lv, n) => `كورس ${lv} · ${n} ${n > 10 ? "أسبوعًا" : "أسابيع"}`, ov: "عن الكورس", obj: "في آخر الكورس ستقدر", gram: "القواعد التي ستتعلمها", pre: "المطلوب قبل أن تبدأ", pre0: "لا يوجد – الكورس يبدأ من الصفر.", preN: (p) => `مستوى ${p} أو نتيجة اختبار تحديد المستوى.`, dur: "المدة", durX: (n) => `${n} ${n > 10 ? "أسبوعًا" : "أسابيع"} – مقترح: حوالي ساعة في اليوم، 5 أيام في الأسبوع.`, how: "كيف تنهي الكورس",
      howX: ["الدروس تُفتح بالترتيب: كل درس فيه أسئلة يجب أن تحصل فيها على 80% أو أكثر حتى يُفتح الدرس التالي. يمكنك أن تعيد أي درس أنهيته في أي وقت، والدروس «الإضافية» لا تقفل شيء.", "الأسبوع التالي يُفتح عندما يكتمل هذا الأسبوع: كل الدروس بـ 80% أو أكثر، وواجب الكتابة والكلام مسلَّم ومصحَّح بـ 80% أو أكثر (تصحيح الذكاء الاصطناعي يُحسب فورًا، والمدرّب ممكن يطلب تعديل). جلسة الأسبوع تُفتح للحجز بعد أن الأسبوع يكمل.", "الاختبارات الدورية والامتحان التجريبي يُرونك مستواك قبل الامتحان الحقيقي.", "امتحان المستوى: تنجح لو متوسطك 60% أو أكثر ولا يوجد جزء أقل من 40%، وبعدها تأخذ شهادة لها رقم تحقق."],
      pro: "تقدّمك في الكورس", wkOf: (w, n) => `الأسبوع ${w} من ${n}`, wk: (w) => `الأسبوع ${w}`, cont: "أكمل من هنا", start: "ابدأ الكورس", les: (d, t) => `${d} من ${t} دروس`, opt: "إضافي", hw: "واجب", hwW: (d, t) => `الواجبات المطلوبة: ${d} من ${t} سُلّمت`, ext: (n) => `تمارين إضافية (${n})`, hwGo: "واجبات الأسبوع",
      k: { gram: "قواعد", voc: "مفردات", read: "قراءة", hear: "استماع", fun: "فيديو", dict: "إملاء", speak: "كلام", write: "كتابة", test: "اختبار دوري", mock: "امتحان تجريبي", exam: "امتحان المستوى" }, mock: "الامتحان التجريبي الكامل", exam: "امتحان المستوى والشهادة",
      allDone: "أنهيت كل الدروس الأساسية ✓ خذ الامتحان التجريبي ثم امتحان المستوى.", lib: "كل المواد حسب المهارة", libX: "نفس الدروس مقسّمة حسب المهارة، لو تريد أن تتمرّن أكثر على شيء معيّن.", pos: (w, i, t) => `الأسبوع ${w} · الدرس ${i} من ${t}`, sv: ["احفظ الدرس", "محفوظ"], svT: "الدروس التي حفظتها", prev: "السابق", next: "التالي", outline: "محتوى الكورس", of: (lv) => `كورس ${lv}`,
      objL: { A1: ["تعرّف بنفسك وتسأل وتردّ على أسئلة بسيطة عن الاسم والسكن والعمل والعائلة.", "تفهم جمل الحياة اليومية: التسوق، المواعيد، الأرقام، الأسعار والاتجاهات.", "تكتب رسالة قصيرة أو تملأ استمارة ببياناتك.", "تتكلّم في مواقف بسيطة لو كان من أمامك يتكلّم ببطء ووضوح."],
        A2: ["تحكي عن يومك وعملك وأشياء حدثت في الماضي.", "تتعامل في مواقف يومية: الطبيب، المواصلات، السكن، المحلات والمكاتب.", "تفهم النصوص القصيرة والإعلانات والرسائل البسيطة.", "تكتب بريد إلكتروني بسيط تطلب فيه شيء أو تعتذر أو تشرح موقف."],
        B1: ["تتعامل مع أغلب مواقف السفر والعمل والحياة في ألمانيا.", "تحكي عن تجارب وخطط وتشرح رأيك وأسبابك.", "تفهم الأفكار الرئيسية في كلام واضح عن العمل والدراسة والأخبار.", "تكتب نص مترابط: بريد إلكتروني رسمي، رأي، أو وصف تجربة."],
        B2: ["تفهم نصوص ومناقشات معقّدة عن العمل والدراسة والأخبار.", "تتكلّم بطلاقة وتلقائية مع متحدثين ألمان.", "تدافع عن رأي، تقارن بين حلول، وتشرح المزايا والعيوب.", "تكتب نصوص واضحة ومفصّلة ورسائل رسمية بأسلوب مناسب."], C1: ["تفهم نصوصًا طويلة وصعبة وتلتقط المعنى الضمني.", "تعبّر عن أفكارك بطلاقة ودون أن تبحث كثيرًا عن الكلمات.", "تقدّم عرضًا وتناقش وتردّ على الاعتراضات في العمل والدراسة.", "تكتب نصوصًا مترابطة عن موضوعات معقّدة بأسلوب مناسب للقارئ."] } },
    en: { h: (lv, n) => `${lv} course · ${n} weeks`, ov: "About this course", obj: "By the end you can", gram: "Grammar you will learn", pre: "Before you start", pre0: "Nothing – the course starts from zero.", preN: (p) => `Level ${p} or a placement test result.`, dur: "Duration", durX: (n) => `${n} weeks – suggested: about one hour a day, 5 days a week.`, how: "How to complete the course",
      howX: ["Lessons open in order: a lesson with questions needs 80% or more before the next one opens. You can repeat any finished lesson at any time; «extra» lessons never block anything.", "The next week opens when this week is complete: every lesson at 80% or more and the writing and speaking homework handed in and marked 80% or more (the AI mark counts at once; your trainer may ask for corrections). The week's session can be booked once the week is complete.", "The periodic tests and the mock exam show your level before the real exam.", "Level exam: you pass with an average of 60% or more and no part below 40%, and you get a certificate with a verification number."],
      pro: "Your course progress", wkOf: (w, n) => `Week ${w} of ${n}`, wk: (w) => `Week ${w}`, cont: "Continue here", start: "Start the course", les: (d, t) => `${d} of ${t} lessons`, opt: "Extra", hw: "Homework", hwW: (d, t) => `Required homework: ${d} of ${t} handed in`, ext: (n) => `Extra practice (${n})`, hwGo: "This week's homework",
      k: { gram: "Grammar", voc: "Vocabulary", read: "Reading", hear: "Listening", fun: "Video", dict: "Dictation", speak: "Speaking", write: "Writing", test: "Periodic test", mock: "Mock exam", exam: "Level exam" }, mock: "The full mock exam", exam: "Level exam and certificate",
      allDone: "All core lessons done ✓ Take the mock exam, then the level exam.", lib: "All materials by skill", libX: "The same lessons sorted by skill, for extra practice on one thing.", pos: (w, i, t) => `Week ${w} · Lesson ${i} of ${t}`, sv: ["Save lesson", "Saved"], svT: "Your saved lessons", prev: "Previous", next: "Next", outline: "Course outline", of: (lv) => `${lv} course`,
      objL: { A1: ["Introduce yourself and ask and answer simple questions about name, home, work and family.", "Understand everyday phrases: shopping, appointments, numbers, prices and directions.", "Write a short message or fill in a form with your details.", "Talk in simple situations when the other person speaks slowly and clearly."],
        A2: ["Talk about your day, your work and things that happened in the past.", "Manage everyday situations: doctor, transport, housing, shops and offices.", "Understand short texts, notices and simple messages.", "Write a simple email to ask for something, apologise or explain a situation."],
        B1: ["Manage most situations of travel, work and life in Germany.", "Describe experiences and plans and give your opinion with reasons.", "Understand the main points of clear speech about work, study and the news.", "Write connected text: a formal email, an opinion or an account of an experience."],
        B2: ["Understand complex texts and discussions about work, study and the news.", "Speak fluently and spontaneously with German speakers.", "Argue a point of view, compare solutions and explain pros and cons.", "Write clear, detailed texts and formal letters in a suitable style."], C1: ["Understand long, demanding texts and recognise implicit meaning.", "Express yourself fluently without much searching for words.", "Give a talk, discuss and answer objections at work and at university.", "Write well-structured texts on complex subjects in a suitable style."] } },
    de: { h: (lv, n) => `Kurs ${lv} · ${n} Wochen`, ov: "Über den Kurs", obj: "Am Ende kannst du", gram: "Grammatik in diesem Kurs", pre: "Voraussetzungen", pre0: "Keine – der Kurs beginnt bei null.", preN: (p) => `Niveau ${p} oder ein Ergebnis im Einstufungstest.`, dur: "Dauer", durX: (n) => `${n} Wochen – Vorschlag: etwa eine Stunde am Tag, 5 Tage pro Woche.`, how: "So schließt du den Kurs ab",
      howX: ["Die Lektionen öffnen sich der Reihe nach: eine Lektion mit Fragen braucht mindestens 80 %, bevor die nächste aufgeht. Abgeschlossene Lektionen kannst du jederzeit wiederholen; «Extra»-Lektionen sperren nichts.", "Die nächste Woche öffnet sich, wenn diese Woche abgeschlossen ist: jede Lektion mit mindestens 80 % und die Schreib- und Sprechaufgabe abgegeben und mit mindestens 80 % bewertet (die KI-Bewertung zählt sofort; dein Trainer kann eine Korrektur verlangen). Die Sitzung der Woche ist danach buchbar.", "Die Zwischentests und die Probeprüfung zeigen dein Niveau vor der echten Prüfung.", "Niveauprüfung: bestanden mit durchschnittlich mindestens 60 % und keinem Teil unter 40 %; danach bekommst du ein Zertifikat mit Prüfnummer."],
      pro: "Dein Kursfortschritt", wkOf: (w, n) => `Woche ${w} von ${n}`, wk: (w) => `Woche ${w}`, cont: "Hier weitermachen", start: "Kurs beginnen", les: (d, t) => `${d} von ${t} Lektionen`, opt: "Extra", hw: "Hausaufgabe", hwW: (d, t) => `Pflichtaufgaben: ${d} von ${t} abgegeben`, ext: (n) => `Zusätzliche Übungen (${n})`, hwGo: "Hausaufgaben der Woche",
      k: { gram: "Grammatik", voc: "Wortschatz", read: "Lesen", hear: "Hören", fun: "Video", dict: "Diktat", speak: "Sprechen", write: "Schreiben", test: "Zwischentest", mock: "Probeprüfung", exam: "Niveauprüfung" }, mock: "Die komplette Probeprüfung", exam: "Niveauprüfung und Zertifikat",
      allDone: "Alle Kernlektionen erledigt ✓ Mach die Probeprüfung, dann die Niveauprüfung.", lib: "Alle Materialien nach Fertigkeit", libX: "Dieselben Lektionen nach Fertigkeit sortiert – für mehr Übung in einem Bereich.", pos: (w, i, t) => `Woche ${w} · Lektion ${i} von ${t}`, sv: ["Lektion merken", "Gemerkt"], svT: "Deine gemerkten Lektionen", prev: "Zurück", next: "Weiter", outline: "Kursübersicht", of: (lv) => `Kurs ${lv}`,
      objL: { A1: ["Dich vorstellen und einfache Fragen zu Name, Wohnort, Arbeit und Familie stellen und beantworten.", "Alltagssätze verstehen: Einkaufen, Termine, Zahlen, Preise und Wege.", "Eine kurze Nachricht schreiben oder ein Formular mit deinen Daten ausfüllen.", "In einfachen Situationen sprechen, wenn dein Gegenüber langsam und deutlich spricht."],
        A2: ["Über deinen Tag, deine Arbeit und Vergangenes erzählen.", "Alltagssituationen bewältigen: Arzt, Verkehr, Wohnen, Geschäfte und Ämter.", "Kurze Texte, Aushänge und einfache Nachrichten verstehen.", "Eine einfache E-Mail schreiben, um etwas zu bitten, dich zu entschuldigen oder etwas zu erklären."],
        B1: ["Die meisten Situationen auf Reisen, bei der Arbeit und im Leben in Deutschland bewältigen.", "Erfahrungen und Pläne beschreiben und deine Meinung begründen.", "Die Hauptpunkte klarer Sprache über Arbeit, Studium und Nachrichten verstehen.", "Zusammenhängende Texte schreiben: eine formelle E-Mail, eine Meinung oder einen Erfahrungsbericht."],
        B2: ["Komplexe Texte und Diskussionen über Arbeit, Studium und Nachrichten verstehen.", "Fließend und spontan mit Deutschsprachigen sprechen.", "Einen Standpunkt vertreten, Lösungen vergleichen sowie Vor- und Nachteile erklären.", "Klare, detaillierte Texte und formelle Briefe in passendem Stil schreiben."], C1: ["Lange, anspruchsvolle Texte verstehen und auch erfassen, was nur angedeutet wird.", "Dich fließend ausdrücken, ohne oft nach Worten zu suchen.", "Einen Vortrag halten, diskutieren und in Beruf und Studium auf Einwände reagieren.", "Gut aufgebaute Texte über komplexe Themen im passenden Stil schreiben."] } },
  }[lang] || {};
  // the mastery course: locks, the 80 % mark, homework marks
  const CL = {
    ar: { lockT: "هذا الدرس ما زال مغلق", lockPrev: (t) => `يُفتح عندما تنهي الدرس الذي قبله: «${t}».`, lockWeek: (w) => `هذا الأسبوع يُفتح عندما تنهي الأسبوع ${w} كله.`, need: "حتى يُحسب الدرس تحتاج 80% أو أكثر. التصحيح يتم على السيرفر.",
      passed: (s) => `نجحت بـ ${s}% – الدرس التالي فُتح`, failed: (s) => `${s}% – تحتاج 80% على الأقل. راجع الأسئلة التي عليها ✗ وجرّب مرة أخرى.`, tries: (m) => `استخدمت كل المحاولات المتاحة الآن. راجع الدرس وجرّب مرة أخرى بعد حوالي ${m} دقيقة.`, err: "حصلت مشكلة في التصحيح، جرّب مرة أخرى.",
      st: { wait: "وصل للمدرّب ✓ وينتظر التصحيح", low: (g) => `✓ مسلَّم · ${g}%`, redo: "المدرّب طلب تعديل – سلّم مرة أخرى", todo: "لم يُسلَّم بعد", ai: (g) => `✓ ${g}% (تصحيح مبدئي بالذكاء الاصطناعي، ويمكن للمدرّب أن يغيّره)`, staff: "✓ معتمد من الإدارة", best: (g) => `أحسن نتيجة ${g}% – تحتاج 80%`, open: "ما زال" },
      miss: (w) => `الباقي حتى يكتمل الأسبوع ${w}:`, waiting: (w) => `أنهيت دروس الأسبوع ${w} – الأسبوع التالي يُفتح بعد أن تسلّم الواجب.`, go: "اذهب إلى هذه الخطوة", close: "تمام", hwK: "واجب", vocQ: "اختبار المفردات", vocQX: "اختر المعنى الصحيح لكل كلمة. 80% أو أكثر حتى يُحسب الدرس.", wkLock: (w) => `🔒 يُفتح بعد الأسبوع ${w}` },
    en: { lockT: "This lesson is still locked", lockPrev: (t) => `It opens when you finish the lesson before it: “${t}”.`, lockWeek: (w) => `This week opens when week ${w} is complete.`, need: "This lesson counts with 80% or more. It is marked on the server.",
      passed: (s) => `Passed with ${s}% – the next lesson is open`, failed: (s) => `${s}% – you need at least 80%. Look at the questions marked ✗ and try again.`, tries: (m) => `You have used all attempts for now. Review the lesson and try again in about ${m} minutes.`, err: "Marking failed, please try again.",
      st: { wait: "Handed in – waiting for your trainer's grade", low: (g) => `✓ Handed in · ${g}%`, redo: "Your trainer asked for corrections – hand it in again", todo: "Not handed in yet", ai: (g) => `✓ ${g}% (provisional AI mark, your trainer may change it)`, staff: "✓ Approved by the school", best: (g) => `Best result ${g}% – you need 80%`, open: "To do" },
      miss: (w) => `Still needed to complete week ${w}:`, waiting: (w) => `You finished the lessons of week ${w} – the next week opens as soon as you hand in the homework.`, go: "Go to that step", close: "OK", hwK: "Homework", vocQ: "Vocabulary check", vocQX: "Choose the right meaning of each word. 80% or more counts the lesson.", wkLock: (w) => `🔒 Opens after week ${w}` },
    de: { lockT: "Diese Lektion ist noch gesperrt", lockPrev: (t) => `Sie öffnet sich, wenn du die Lektion davor abschließt: „${t}“.`, lockWeek: (w) => `Diese Woche öffnet sich, wenn Woche ${w} abgeschlossen ist.`, need: "Die Lektion zählt ab 80 %. Bewertet wird auf dem Server.",
      passed: (s) => `Bestanden mit ${s} % – die nächste Lektion ist offen`, failed: (s) => `${s} % – du brauchst mindestens 80 %. Sieh dir die mit ✗ markierten Fragen an und versuch es noch einmal.`, tries: (m) => `Alle Versuche sind im Moment verbraucht. Wiederhole die Lektion und versuch es in etwa ${m} Minuten noch einmal.`, err: "Die Bewertung hat nicht geklappt, bitte noch einmal.",
      st: { wait: "Abgegeben – wartet auf die Bewertung deines Trainers", low: (g) => `✓ Abgegeben · ${g} %`, redo: "Dein Trainer möchte eine Korrektur – bitte neu abgeben", todo: "Noch nicht abgegeben", ai: (g) => `✓ ${g} % (vorläufige KI-Bewertung, dein Trainer kann sie ändern)`, staff: "✓ Von der Schule bestätigt", best: (g) => `Bestes Ergebnis ${g} % – du brauchst 80 %`, open: "Offen" },
      miss: (w) => `Noch offen, um Woche ${w} abzuschließen:`, waiting: (w) => `Die Lektionen von Woche ${w} sind fertig – die nächste Woche öffnet sich, sobald du die Hausaufgabe abgibst.`, go: "Zu diesem Schritt", close: "OK", hwK: "Hausaufgabe", vocQ: "Wortschatz-Check", vocQX: "Wähle die richtige Bedeutung jedes Wortes. Ab 80 % zählt die Lektion.", wkLock: (w) => `🔒 Öffnet nach Woche ${w}` },
  }[lang] || {};
  const canCourse = (lv) => !!CWEEKS[lv] && isOpen(lv);
  const CK = { gram: 1, voc: 2, read: 3, hear: 4, fun: 5, dict: 6, speak: 7, write: 8, test: 12, mock: 13, exam: 14 };
  // the course comes from the server (/api/me/course): the same weeks and lessons for every device, with what is passed
  // (marked on the server, 80 % or more), what is open and what is locked and why. Staff and the preview see everything.
  // CT: when the course was last asked; «fresh» asks again only after 30 s (one screen asks several times), a passed
  // check (cRefresh) or a write (api.drop / «dd:write») always asks again.
  const CQ = {}, CS = {}, CT = {};
  addEventListener("dd:write", () => { for (const k of Object.keys(CT)) delete CT[k]; });
  const cSig = (S) => S ? JSON.stringify(S.weeks.map((w) => [w.open, w.items.map((i) => i.st + (i.lock ? "L" : ""))])) : "";
  const cState = (lv, fresh) => {
    if (CQ[lv] && (!fresh || Date.now() - (CT[lv] || 0) < 30e3)) return CQ[lv];
    const cu = "/api/me/course?lv=" + encodeURIComponent(lv), p0 = ctx.pre && ctx.pre[cu]; if (p0) delete ctx.pre[cu];   // the first answer comes with /api/me
    const request = (p0 ? Promise.resolve(p0) : fetch(cu, { cache:"no-store" }).then(r => r.ok ? r.json() : null)).catch(() => null).then(S => {
        if (CQ[lv] !== request) return CQ[lv] || null;
        if (!S?.ok) { delete CQ[lv]; return null; }
        if (CS[lv] && cSig(CS[lv]) !== cSig(S)) for (const k of Object.keys(cache)) delete cache[k];
        CS[lv] = S;
        return S;
      });
    CQ[lv] = request; CT[lv] = Date.now();
    return request;
  };
  const cRefresh = (lv) => { delete CQ[lv]; delete CT[lv]; api.drop && api.drop(); for (const k of Object.keys(cache)) delete cache[k]; return cState(lv, true); };
  async function course(lv, fresh) {
    await ready; const S = await cState(lv, fresh); if (!S) throw new Error("course");
    const M = S.weeks.map((wk) => { const items = wk.items.map((o) => ({ ...o, t: o.k === "mock" ? CX.mock : o.k === "exam" ? CX.exam : o.t, done: o.st === "pass" || (!S.gate && got(o.k, o.id)) }));
      const core = items.filter((i) => !i.opt && i.k !== "exam"); return { w: wk.w, items, core, nd: core.filter((i) => i.done).length, open: wk.open, wdone: wk.done, miss: wk.miss || [], extra: wk.extra || [] }; });
    const core = M.flatMap((m) => m.core.map((i) => ({ ...i, w: m.w }))), done = core.filter((i) => i.done).length;
    const next = S.gate ? (S.next ? core.find((i) => i.k === S.next.k && i.id === S.next.id) || { ...S.next } : null) : core.find((i) => !i.done) || null;
    const gram = M.flatMap((m) => m.items.filter((i) => i.k === "gram")).map((i) => ({ id: i.id, de: i.t }));
    return { lv, n: S.n, M, pct: S.gate ? S.pct : core.length ? Math.round((done / core.length) * 100) : 0, next, cur: S.gate ? S.cur : next ? next.w : S.n, gram, gate: S.gate, waiting: S.waiting,
      seq: M.flatMap((m) => m.items.filter((i) => i.go[0] !== "exam").map((i) => ({ ...i, w: m.w }))), core };
  }
  // how many questions / videos / lines a card has: a locked card (lock: 1) has no lists, only their lengths in cnt
  const NN = (x, k) => (x && x.cnt && x.cnt[k] != null ? x.cnt[k] : ((x && x[k]) || []).length);
  // a lesson of the course that is locked: which one, and why (the lesson before it, or the week before it)
  const cLock = (g) => { if (!Array.isArray(g) || !g[1]) return null; const S = CS[g[1]]; if (!S || !S.gate) return null;
    const m = g[0] === "prep" && g[2] === "mock" ? ["mock", g[1]] : seqKey(g[0], g[2]); if (!m) return null;
    for (const wk of S.weeks) { const it = wk.items.find((o) => o.k === m[0] && o.id === String(m[1])); if (it) return it.lock ? { it, wk, S } : null; } return null; };
  const lockText = (x) => !x ? CL.lockT : x.r === "prev" ? CL.lockPrev("\u2068" + x.t + "\u2069") : CL.lockWeek(x.w);
  const stText = (o) => o.st === "pass" ? (o.by === "staff" ? CL.st.staff : o.by === "ai" ? CL.st.ai(o.g) : "✓") : o.st === "wait" ? CL.st.wait : o.st === "low" ? CL.st.low(o.g) : o.st === "redo" ? CL.st.redo : o.st === "todo" ? CL.st.todo : o.g != null ? CL.st.best(o.g) : CL.st.open;
  const missHtml = (S, w) => { const wk = S && S.weeks[w - 1]; if (!wk || wk.done) return ""; return `<p class="small" style="margin:10px 0 4px"><b>${esc(CL.miss(w))}</b></p><ul class="cmiss">${wk.miss.map((o) => `<li><span class="muted">${esc(CX.k[o.k] || CL.hwK)}</span> · <bdi class="de" lang="de">${esc(o.t)}</bdi> – ${esc(stText(o))}</li>`).join("")}</ul>`; };
  const nextBtn = (S) => !S || !S.next ? "" : S.next.k === "hw" ? `<button type="button" class="btn gold sm" data-go="hw">${esc(CX.hwGo)} ${lang === "ar" ? "←" : "→"}</button>` : goBtn(S.next.go, esc(CL.go) + (lang === "ar" ? " ←" : " →"));
  const cAsk = (x) => { const old = document.getElementById("seqDlg"); if (old) old.remove(); const L0 = x.it.lock;
    document.body.insertAdjacentHTML("beforeend", `<div id="seqDlg" role="dialog" aria-modal="true" aria-labelledby="cDlgT" style="position:fixed;inset:0;z-index:300;background:rgba(11,18,34,.55);display:grid;place-items:center;padding:16px"><div class="card" style="max-width:460px;text-align:start;max-height:90vh;overflow:auto"><h3 id="cDlgT" style="margin-top:0">🔒 ${esc(CL.lockT)}</h3><p>${esc(lockText(L0))}</p>${L0.r === "week" ? missHtml(x.S, L0.w) : ""}${x.S.waiting ? `<p class="small muted">${esc(CL.waiting(x.S.waiting.w))}</p>` : ""}<p style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:0">${nextBtn(x.S).replace('class="btn', 'id="seqGo" class="btn')}<button type="button" class="btn soft sm" id="seqNo">${esc(CL.close)}</button></p></div></div>`);
    const d = document.getElementById("seqDlg"), close = () => d.remove(); document.getElementById("seqNo").onclick = close; d.onclick = (e) => { if (e.target === d || e.target.closest("#seqGo")) setTimeout(close, 0); }; (document.getElementById("seqGo") || document.getElementById("seqNo")).focus(); };
  // the course block on the learning path: overview (folded once started), progress with «continue», the weeks as modules
  // the interactive books inside the course: the book on top, the chapters of each week, the chapters of a grammar lesson
  const BX = { ar: { wk: "الكتاب التفاعلي", ch: "الفصول", one: "الفصل", dn: (d, n) => `أنهيت ${d} من ${n}`, in: "نفس القاعدة في كتابك", inX: "شاهدها في مشهد حقيقي ثم حلّ تمارينها في الكتاب." }, en: { wk: "Interactive book", ch: "Chapters", one: "Chapter", dn: (d, n) => `${d} of ${n} done`, in: "The same grammar in your book", inX: "See it in a real scene, then do its exercises in the book." }, de: { wk: "Interaktives Buch", ch: "Kapitel", one: "Kapitel", dn: (d, n) => `${d} von ${n} geschafft`, in: "Dieselbe Grammatik in deinem Buch", inX: "Sieh sie in einer echten Szene und mach die Übungen im Buch." } }[lang];
  const bookState = async (lv) => { if (!window.DDMyBooks) return null; const [M, r] = await Promise.all([DDMyBooks.map(), (ENT.paid || ENT.all) ? api("/api/me/continue").catch(() => ({})) : {}]), items = [...((await ready, DDMyBooks.extra)()), ...((r && r.items) || [])];
    if (!(M.lv[lv] || []).length) return null; const D = Object.fromEntries(items.map((x) => [x.band, new Set(x.dk || [])]));
    return { M, items, done: (b, k) => !!(D[b] && D[b].has(k)), all: M.lv[lv].flatMap((b) => M.ch[b].map((c, i) => [b, i + 1])) }; };
  // week w of n: its share of the chapters in reading order; opens the first one that is not finished
  const weekBook = (B, w, n) => { const a = B.all, L0 = a.slice(Math.floor((w - 1) * a.length / n), Math.floor(w * a.length / n)); if (!L0.length) return ""; const d = L0.filter(([b, k]) => B.done(b, k)).length, nx = L0.find(([b, k]) => !B.done(b, k)) || L0[0], by = [...new Set(L0.map((x) => x[0]))];
    return `<a class="crow bkw${d === L0.length ? " ok" : ""}" ${DDMyBooks.at(nx[0], nx[1])}><span class="ci" aria-hidden="true">${d === L0.length ? "✓" : icon("book-2")}</span><span class="cb"><small>${BX.wk} · ${BX.dn(d, L0.length)}</small><span class="ct" dir="auto">${by.map((b) => { const k = L0.filter((x) => x[0] === b).map((x) => x[1]); return `<bdi class="de">${esc(B.M.b[b][0])}</bdi> · ${k.length > 1 ? `${BX.ch} <bdi dir="ltr">${k[0]}–${k[k.length - 1]}</bdi>` : `${BX.one} ${k[0]}`}`; }).join(" + ")}</span></span></a>`; };
  const gramBook = async (id, lv) => { const B = await bookState(lv).catch(() => null), h = B && (B.M.gram[id] || []); if (!h || !h.length) return ""; const trial = ENT.trial && !ENT.paid && !ENT.all, L0 = (trial ? h.filter(([b, k]) => b === 1 && k <= 2) : h).slice(0, 4); if (!L0.length) return "";
    return `<div class="card" id="gBook" style="margin-top:12px;border-inline-start:4px solid var(--gold)"><h3 class="mt0">${icon("book-2")} ${BX.in}</h3><p class="muted mt0">${BX.inX}</p><div class="it">${L0.map(([b, k]) => `<a class="btn soft sm" style="white-space:normal;text-align:start;height:auto" ${DDMyBooks.at(b, k)}>${B.done(b, k) ? "✓ " : ""}<span class="de">${esc(B.M.b[b][0])}</span>&nbsp;· ${BX.one} ${k}: <bdi lang="de">${esc(B.M.ch[b][k - 1][0])}</bdi></a>`).join("")}</div></div>`; };
  const courseHtml = (c, hwr, B) => {
    const lv = c.lv, ic = { gram: "language", voc: "cards", read: "notebook", hear: "headset", fun: "movie", dict: "volume", speak: "microphone", write: "notebook", test: "target", mock: "shield-check", exam: "certificate" };
    const prevLv = LV[LV.indexOf(lv) - 1], hwBy = {};
    for (const a of (hwr && hwr.items) || []) { const w = a.week || 0; if (!w || !a.required) continue; const o = (hwBy[w] = hwBy[w] || { d: 0, t: 0 }); o.t++; if (["submitted", "reviewed", "done"].includes(a.status)) o.d++; }
    // a locked lesson stays a button: it opens the dialog that says why it is locked and where to go (cAsk)
    const stx = (i) => c.gate && i.k !== "exam" && (i.asg || (!i.done && i.best != null)) ? `<small class="cst${i.st === "pass" ? " ok" : ["low", "redo"].includes(i.st) ? " no" : ""}">${esc(stText(i))}</small>` : "";
    const row = (i) => `<li><button type="button" class="crow${i.done ? " ok" : ""}${i.lock ? " clk" : ""}" data-lgo='${esc(JSON.stringify(i.go))}'${i.lock ? ` title="${esc(lockText(i.lock))}"` : ""}><span class="ci" aria-hidden="true">${i.done ? "✓" : i.lock ? "🔒" : icon(ic[i.k] || "check")}</span><span class="cb"><small>${esc(CX.k[i.k] || i.k)}${i.hw ? ` · <b class="chw">${CX.hw}</b>` : ""}${i.opt ? ` · <span class="copt">${CX.opt}</span>` : ""}</small><span class="ct de">${esc(i.t)}</span>${stx(i)}</span>${i.done ? `<span class="sr-only">✓</span>` : i.lock ? `<span class="sr-only">${esc(CL.lockT)}</span>` : ""}</button></li>`;
    const ov = `<details class="card cov"${c.pct === 0 ? " open" : ""}><summary><b>${icon("school")} ${CX.ov}</b></summary><div class="covb">
      <div><h4>${CX.obj}</h4><ul>${(CX.objL[lv] || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div><h4>${CX.gram}</h4><p class="de" style="line-height:1.9">${c.gram.map((g) => `<span class="pill">${esc(g.de)}</span>`).join(" ")}</p>
      <h4>${CX.pre}</h4><p class="mt0">${prevLv ? CX.preN(prevLv) : CX.pre0}</p><h4>${CX.dur}</h4><p class="mt0">${CX.durX(c.n)}</p></div>
      <div style="grid-column:1/-1"><h4>${CX.how}</h4><ol>${CX.howX.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div></div></details>`;
    const pro = `<div class="card cpro" id="cPro"><div class="cph"><b>${CX.pro}: ${c.pct}%</b><small class="muted">${CX.wkOf(c.cur, c.n)}</small></div>${bar(c.pct)}
      ${c.next ? `<p style="margin:12px 0 8px"><small class="muted">${esc(CX.wk(c.next.w))} · ${esc(CX.k[c.next.k] || CL.hwK)}</small><br><b class="de">${esc(c.next.t)}</b>${c.gate && c.next.st && c.next.st !== "open" ? `<br><small class="cst no">${esc(stText(c.next))}</small>` : ""}</p>${c.next.k === "hw" ? `<button type="button" class="btn gold sm" data-go="hw">${esc(CX.hwGo)} ${lang === "ar" ? "←" : "→"}</button>` : goBtn(c.next.go, (c.pct ? CX.cont : CX.start) + (lang === "ar" ? " ←" : " →"))}`
        : c.waiting ? `<p style="margin:12px 0 8px" id="cWait">⏳ ${esc(CL.waiting(c.waiting.w))}</p>${missHtml(CS[lv], c.waiting.w)}<button type="button" class="btn soft sm" data-go="hw">${esc(CX.hwGo)} ${lang === "ar" ? "←" : "→"}</button>`
        : `<p style="margin:12px 0 8px">${CX.allDone}</p><button type="button" class="btn gold sm" data-go="exam">${CX.exam} ${lang === "ar" ? "←" : "→"}</button>`}</div>`;
    const mods = c.M.map((m) => { const h = hwBy[m.w], all = m.core.length && m.nd === m.core.length, cur = m.w === c.cur;
      const sub = [...new Set(m.items.filter((i) => ["gram", "read"].includes(i.k) && !i.opt).map((i) => i.t))].slice(0, 3).join(" · ");
      const shut = c.gate && !m.open, wsub = c.gate && m.open && !m.wdone && m.core.length && m.nd === m.core.length && m.extra.length ? missHtml(CS[lv], m.w) : "";
      return `<details class="card cw${all ? " ok" : ""}${cur ? " cur" : ""}${shut ? " wlk" : ""}" id="cw${m.w}"${cur ? " open" : ""}><summary><span class="n">${all ? "✓" : shut ? "🔒" : m.w}</span><span class="b"><b>${CX.wk(m.w)}</b>${shut ? `<small class="cwl">${esc(CL.wkLock(m.w - 1))}</small>` : ""}<small class="de">${esc(sub)}</small><span class="cm">${bar(m.core.length ? Math.round((m.nd / m.core.length) * 100) : 0)}<small>${CX.les(m.nd, m.core.length)}${h ? ` · ${CX.hwW(h.d, h.t)}` : ""}</small></span></span></summary>
        ${wsub}${B ? `<div style="margin-top:12px">${weekBook(B, m.w, c.n)}</div>` : ""}<ol class="cl">${m.items.filter((i) => !i.opt || i.hw).map(row).join("")}</ol>${m.items.some((i) => i.opt && !i.hw) ? `<details class="cx"><summary>${CX.ext(m.items.filter((i) => i.opt && !i.hw).length)}</summary><ol class="cl">${m.items.filter((i) => i.opt && !i.hw).map(row).join("")}</ol></details>` : ""}${h ? `<p style="margin:10px 0 0"><button type="button" class="btn soft sm" data-go="hw">${icon("checklist")} ${CX.hwGo}</button></p>` : ""}</details>`; }).join("");
    const bms = Object.entries(P.bm || {}).filter(([k, v]) => v && k.startsWith(lv + "|")).sort((a, b) => b[1].at - a[1].at);
    const saved = bms.length ? `<div class="card" id="cBms" style="margin-bottom:12px"><b>★ ${CX.svT}</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${bms.map(([, v]) => goBtn(v.go, esc(v.t), "soft")).join("")}</div></div>` : "";
    return `<section class="course" aria-label="${esc(CX.h(lv, c.n))}"><h2 class="mt0" style="margin-bottom:10px">${esc(CX.h(lv, c.n))}</h2>${ov}${pro}${saved}${mods}</section>`;
  };
  const courseCss = () => { if (document.getElementById("courseCss")) return; const s = document.createElement("style"); s.id = "courseCss"; s.textContent = `
    .course{margin-bottom:22px}.cov>summary,.cw>summary{cursor:pointer;list-style:none}.cov>summary::-webkit-details-marker,.cw>summary::-webkit-details-marker{display:none}
    .covb{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 24px;margin-top:10px}.covb h4{margin:12px 0 6px;font-size:15px}.covb ul,.covb ol{margin:0;padding-inline-start:20px;line-height:1.8}
    .cpro{margin:12px 0;border:2px solid var(--gold)}.cph{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline;margin-bottom:8px}
    .cw{margin-bottom:10px;padding:14px 16px}.cw>summary{display:flex;gap:12px;align-items:flex-start}.cw>summary::after{content:"▾";margin-inline-start:auto;color:var(--muted,#6B7385);transition:transform .2s}.cw[open]>summary::after{transform:rotate(180deg)}
    .cw .n{flex:none;width:34px;height:34px;border-radius:50%;background:#EEF1F7;display:grid;place-items:center;font-weight:800}.cw.cur .n{background:var(--gold);color:#111}.cw.ok .n{background:#E3F4EA;color:#1F7A4D}
    .cw .b{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.cw .b small{color:var(--muted,#6B7385);overflow-wrap:anywhere}.cw .cm{display:block;margin-top:6px;max-width:420px}.cw .cm small{display:block;margin-top:4px}
    .cl{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}.crow{display:flex;gap:10px;align-items:center;width:100%;min-height:48px;text-align:start;background:#F7F8FB;border:1px solid var(--line,#E4E7EE);border-radius:12px;padding:8px 12px;cursor:pointer;font:inherit;color:inherit}
    .crow:hover{border-color:var(--navy2,#1E2A44)}.crow:focus-visible{outline:3px solid var(--gold,#F5B800);outline-offset:2px}.crow.ok{background:#F1FAF4}.crow.bkw{text-decoration:none;background:#FFF9E6;border-color:#EBD48F}.crow.bkw.ok{background:#F1FAF4;border-color:#BFE3CD}.crow .ci{flex:none;width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;border:1px solid var(--line,#E4E7EE)}.crow.ok .ci{background:#E3F4EA;color:#1F7A4D;font-weight:800;border-color:#BFE3CD}
    .crow .cb{flex:1;min-width:0;display:flex;flex-direction:column}.crow .cb small{color:var(--muted,#6B7385);font-size:13px}.crow .ct{font-weight:600;overflow-wrap:anywhere;direction:ltr;text-align:${lang === "ar" ? "right" : "left"}}.cw .b small.de,.cpro b.de{direction:ltr;text-align:${lang === "ar" ? "right" : "left"};display:block}.cx{margin-top:10px}.cx>summary{cursor:pointer;color:var(--muted,#6B7385);font-weight:600;min-height:44px;display:flex;align-items:center}.chw{color:#B45309}.copt{color:#6B7385}
    .cnav{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:0 0 12px;padding:8px 10px;border:1px solid var(--line,#E4E7EE);border-radius:12px;background:#fff}.cnav .cpos{flex:1 1 180px;min-width:0;font-size:14px;color:var(--muted,#6B7385)}.cnav .cpos b{color:var(--ink,#0B1222)}
    @media(max-width:640px){.cnav{gap:6px}.cnav .cpos{flex:1 1 100%}.cnav .btn{padding-inline:12px;min-width:44px;justify-content:center}.cnav .btn.navy{flex:1 1 auto;order:4}.cnav .cl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}
    .sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.crow{position:relative}.hwin{border:2px solid var(--gold,#F5B800)}.hwres{margin-top:12px;padding:12px 14px;border-radius:12px;border:1px solid #BFE3CD;background:#F1FAF4}.hwres b{color:#1F7A4D;font-size:1.1em}.hwres p{margin:6px 0 0}.hwres.low{border-color:#F3D08A;background:#FFFBEA}.hwres.bad{border-color:#F5C2C9;background:#FFF5F6}.hwres:focus{outline:none}.hwn .btn{white-space:normal;max-width:100%}.aibox .h .de{white-space:nowrap}#spHw{scroll-margin-top:80px}.hwbusy{margin:12px 0 0;font-weight:600}.btn[hidden]{display:none!important}.lpH{margin:26px 0 4px}.crow.clk{background:#F3F4F7;color:#4B5263}.crow.clk .ct{color:#4B5263}.cw.wlk>summary .n{background:#E9EBF0}.cwl{color:#8A5A00!important;font-weight:600}
    .cst{display:block;margin-top:2px;font-size:13px;color:#8A5A00}.cst.ok{color:#1F7A4D}.cst.no{color:#B42318}.cmiss{margin:0 0 8px;padding-inline-start:20px;line-height:1.8;font-size:14px}`; document.head.appendChild(s); };
  // on a lesson of the course: where am I (week, lesson i of n), previous / next lesson and the way back to the outline
  // the vocabulary lesson of the course: after the cards, a short check marked on the server (the meanings of the text's words)
  const vocCheck = async (lv, id) => { const S = await cState(lv, true).catch(() => null), x = S && courseItemC(S, "voc", id); if (!x || x.st === "pass" || x.lock) return;
    const r = await fetch(`/api/me/course/voc?lv=${encodeURIComponent(lv)}&id=${encodeURIComponent(id)}&lang=${lang}`).then((y) => y.json()).catch(() => ({})); if (!r.ok || !(r.items || []).length) return;
    const fc = V.querySelector(".fc"); if (!fc) return;
    fc.insertAdjacentHTML("afterend", `<div class="card" id="vocQ" style="max-width:860px;margin:14px auto 0"><h3 class="mt0">${icon("cards")} ${esc(CL.vocQ)}</h3><p class="muted mt0">${esc(CL.vocQX)}</p>${quiz("voc-" + id, r.items, 1)}</div>`);
    wireQuiz("voc-" + id, (sc, ok) => { if (ok) mark("voc", id, sc); }, { lv, k: "voc", id, version: r.quiz_version }); };
  const courseItemC = (S, k, id) => { for (const wk of S.weeks) { const it = wk.items.find((o) => o.k === k && o.id === String(id)); if (it) return it; } return null; };
  const courseNav = async (v, lv, id) => {
    if (id == null || !canCourse(lv)) return; const g = v === "words" ? "voc" : v === "prep" ? (id === "mock" ? "mock" : "test") : v;
    const c = await course(lv).catch(() => null); if (!c) return; const key = g === "mock" ? lv : String(id).replace(/^t:/, "");
    const i = c.seq.findIndex((x) => x.k === g && String(x.id) === key); if (i < 0 || document.getElementById("cNav")) return;
    // previous / next walk through the core lessons; an extra exercise leads back to the course (the next open lesson)
    const it = c.seq[i], ci = c.core.findIndex((x) => x.k === it.k && String(x.id) === String(it.id)), wk = c.core.filter((x) => x.w === it.w);
    const pv = ci > 0 ? c.core[ci - 1] : null, nx = ci >= 0 ? c.core[ci + 1] : c.next;
    courseCss(); V.insertAdjacentHTML("afterbegin", `<nav class="cnav" id="cNav" aria-label="${esc(CX.of(lv))}"><span class="cpos"><b>${esc(CX.of(lv))}</b> · ${esc(ci >= 0 ? CX.pos(it.w, wk.findIndex((x) => x.k === it.k && String(x.id) === String(it.id)) + 1, wk.length) : CX.wk(it.w) + " · " + CX.opt)}</span>${pv ? goBtn(pv.go, `${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${CX.prev}`, "soft") : ""}${nx ? goBtn(nx.go, `${CX.next} ${icon(lang === "ar" ? "arrow-left" : "arrow-right")}`, "navy") : ""}<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["learn", lv]))}'>${icon("menu-2")} <span class="cl">${CX.outline}</span></button><button type="button" class="btn soft sm" id="cBm" aria-pressed="false"></button></nav>`);
    // bookmark: saved with the progress (P.bm, on the server too), listed on the course page; 0 = removed
    const bk = lv + "|" + it.k + "|" + it.id, bb = document.getElementById("cBm"), paint = () => { const on = !!(P.bm || {})[bk]; bb.innerHTML = `${on ? "★" : "☆"} <span class="cl">${CX.sv[on ? 1 : 0]}</span>`; bb.title = CX.sv[on ? 1 : 0]; bb.setAttribute("aria-pressed", String(on)); };
    paint(); bb.onclick = () => { P.bm = P.bm || {}; P.bm[bk] = P.bm[bk] ? 0 : { t: it.t, go: it.go, at: Date.now() }; save(); paint(); };
  };
  // ---- one step after the other (like a course platform): inside every part of a level the next lesson opens when the
  // one before it is done. Done lessons stay open for repetition. Series playlists, revision and the exam training stay free.
  const SEQ = {};
  const SQ = { ar: ["🔒 أنهِ الدرس الذي قبله الأول", (t) => `الدروس تُفتح بالترتيب. الخطوة التي عليك الآن: «${t}».`, "اذهب إلى هذه الخطوة", "ليس الآن"],
    en: ["🔒 Finish the lesson before this one first", (t) => `Lessons open one after the other. Your step now: “${t}”.`, "Go to that step", "Not now"],
    de: ["🔒 Erst die Lektion davor abschließen", (t) => `Die Lektionen öffnen sich nacheinander. Dein Schritt jetzt: „${t}“.`, "Zu diesem Schritt", "Später"] }[lang] || [];
  const seqKey = (v, id) => id == null ? null : v === "words" ? (String(id).startsWith("t:") ? ["voc", String(id).slice(2)] : null) : v === "prep" ? ["test", id] : ["gram", "read", "hear", "write", "speak", "dict", "fun"].includes(v) ? [v, id] : null;
  // off for the admin preview and for automated test browsers (their scripts jump straight to any lesson); tests/seqgate.js
  // switches it on with localStorage dd_seq=1. It is a guide for students, the server does not depend on it.
  const SEQ_ON = !ENT.all && (!navigator.webdriver || (() => { try { return localStorage.getItem("dd_seq") === "1"; } catch { return false; } })());
  const seqBlock = (v, lv, id) => {
    if (!SEQ_ON || (CS[lv] && CS[lv].gate)) return null;
    const m = seqKey(v, id), list = m && SEQ[lv] && SEQ[lv][m[0]]; if (!list) return null;
    const i = list.findIndex((x) => String(x.id) === String(m[1])); if (i <= 0 || got(m[0], m[1])) return null;
    const first = list.findIndex((x) => !got(m[0], x.id)); return first >= 0 && i > first ? list[first] : null;
  };
  const seqLoading = {};
  const seqMark = () => SEQ_ON && document.querySelectorAll("#view [data-lgo]").forEach((b) => { let g; try { g = JSON.parse(b.dataset.lgo); } catch { return; }
    if (g[1] && seqKey(g[0], g[2]) && !SEQ[g[1]] && !seqLoading[g[1]]) { seqLoading[g[1]] = plan(g[1]).then(seqMark).catch(() => {}); return; }
    const bl = seqBlock(g[0], g[1], g[2]); b.classList.toggle("seqlock", !!bl); if (bl) { b.title = SQ[0]; if (!b.querySelector(".sqi")) b.insertAdjacentHTML("afterbegin", `<span class="sqi" role="img" aria-label="${esc(SQ[0].replace(/^🔒\s*/, ""))}">🔒 </span>`); }
    else { const q = b.querySelector(".sqi"); if (q) q.remove(); } });
  // No aria-disabled on a locked lesson: it stays a working button (it opens the «finish the one before» dialog); the lock is announced by the icon's label.
  // the first lesson of a level waits for the course state: a moving line at the top shows that the tap was heard, and the tap
  // still counts when its button was drawn anew meanwhile (not when the student has gone somewhere else)
  const tapAgain = (b, q) => { const here = DD.here(), to = b.dataset.lgo; let w = document.getElementById("ddWait");
    if (!w) { w = document.createElement("div"); w.id = "ddWait"; w.setAttribute("role", "status"); w.innerHTML = `<style>#ddWait{position:fixed;inset:0 0 auto 0;height:4px;z-index:1300;overflow:hidden;background:rgba(242,183,5,.25)}#ddWait i{position:absolute;top:0;height:100%;width:35%;background:var(--gold);animation:ddw 1s linear infinite}@keyframes ddw{from{left:-35%}to{left:100%}}</style><i></i>`; document.body.append(w); }
    q.catch(() => false).then((ok) => { if (w.isConnected) w.remove(); if (!ok || !here()) return; if (b.isConnected) return b.click();
      const x = document.createElement("button"); x.hidden = true; x.dataset.lgo = to; document.body.append(x); x.click(); x.remove(); }); };
  const seqAsk = (to) => { const old = document.getElementById("seqDlg"); if (old) old.remove();
    document.body.insertAdjacentHTML("beforeend", `<div id="seqDlg" role="dialog" aria-modal="true" style="position:fixed;inset:0;z-index:300;background:rgba(11,18,34,.55);display:grid;place-items:center;padding:16px"><div class="card" style="max-width:420px;text-align:center"><h3 style="margin-top:0">${SQ[0]}</h3><p>${esc(SQ[1](to.t))}</p><p style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:0"><button type="button" class="btn gold" id="seqGo" data-lgo='${esc(JSON.stringify(to.go))}'>${SQ[2]} ${lang === "ar" ? "←" : "→"}</button><button type="button" class="btn soft" id="seqNo">${SQ[3]}</button></p></div></div>`);
    const d = document.getElementById("seqDlg"), close = () => d.remove(); document.getElementById("seqNo").onclick = close; d.onclick = (e) => { if (e.target === d || e.target.id === "seqGo") setTimeout(close, 0); }; document.getElementById("seqGo").focus(); };
  // the picture cards (reading texts, series, playlists) are buttons for the keyboard too: Enter or Space opens them (QA-A11Y-02)
  document.addEventListener("keydown", (e) => { const c = e.target.closest && e.target.closest(".tcard[data-lgo]"); if (!c || e.target !== c || !(e.key === "Enter" || e.key === " ")) return; e.preventDefault(); c.click(); });
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-lgo]"); if (!b || b.id === "seqGo") return; let g; try { g = JSON.parse(b.dataset.lgo); } catch { return; }
    if (!SEQ_ON || !seqKey(g[0], g[2]) || !g[1]) return;
    if (!SEQ[g[1]]) { e.preventDefault(); e.stopImmediatePropagation(); tapAgain(b, plan(g[1]).then(() => true)); return; }
    const bl = seqBlock(g[0], g[1], g[2]); if (bl) { e.preventDefault(); e.stopImmediatePropagation(); seqAsk(bl); } }, true);
  new MutationObserver(() => { clearTimeout(seqMark.t); seqMark.t = setTimeout(seqMark, 60); }).observe(V, { childList: true, subtree: true });
  // the mastery course: a locked lesson does not open (any link to it, on any page); its button says why. The server sends no
  // content for it either, so this is the explanation, not the protection.
  const cTried = {}, cOn = (lv) => !ENT.all && canCourse(lv);
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-lgo]"); if (!b || b.closest("#seqDlg")) return; let g; try { g = JSON.parse(b.dataset.lgo); } catch { return; }
    if (!g[1] || !cOn(g[1]) || g[2] == null) return;
    if (!CS[g[1]] && !cTried[g[1]]) { cTried[g[1]] = 1; e.preventDefault(); e.stopImmediatePropagation(); tapAgain(b, cState(g[1]).then(() => true)); return; }
    const x = cLock(g); if (x) { e.preventDefault(); e.stopImmediatePropagation(); cAsk(x); } }, true);
  const cMark = () => document.querySelectorAll("#view [data-lgo]").forEach((b) => { let g; try { g = JSON.parse(b.dataset.lgo); } catch { return; } if (!g[1] || !cOn(g[1]) || g[2] == null) return;
    if (!CS[g[1]]) { if (!cTried[g[1]]) { cTried[g[1]] = 1; cState(g[1]).then(cMark); } return; }
    const x = cLock(g); b.classList.toggle("clk", !!x); if (x) { b.title = lockText(x.it.lock); if (!b.querySelector(".cli") && !b.classList.contains("crow")) b.insertAdjacentHTML("afterbegin", `<span class="cli" role="img" aria-label="${esc(CL.lockT)}">🔒 </span>`); }
    else { const q = b.querySelector(".cli"); if (q) q.remove(); } });
  new MutationObserver(() => { clearTimeout(cMark.t); cMark.t = setTimeout(cMark, 80); }).observe(V, { childList: true, subtree: true });
  // buttons with data-lgo='["view", level, id]' are opened by the app (one click handler for every page, see app.js)
  const goBtn = (g, label, cls = "gold") => `<button type="button" class="btn ${cls} sm" data-lgo='${esc(JSON.stringify(g))}'>${label}</button>`;
  const onLv = (e) => { const b = e.target.closest("[data-lv]"); if (!b) return false; views[b.dataset.view](b.dataset.lv); return true; };

  // ---------- the video inside a lesson: three stills to guess from, the embedded player, three stops with a question ----------
  const VX = { ar: { h: "شاهد الموضوع في فيديو", b: "قبل المشاهدة: انظر إلى اللقطات الثلاث. ماذا يحدث؟ خمّن ثم شغّل.", w: "يتوقف الفيديو ثلاث مرات ويسألك.", now: "اسألني الآن", q: "ما معنى", say: "قل جملة واحدة بصوت عالٍ عمّا رأيته الآن. هذه البداية تساعدك:", said: "قلتها، أكمل", ok: "صحيح!", no: "ليست هذه. حاول مرة أخرى.", end: "أحسنت! الآن أكمل الدرس.", more: "فيديو آخر", fail: "إذا لم يعمل الفيديو، حدّث الصفحة." },
    en: { h: "Watch the topic", b: "Before you watch: look at the three pictures. What happens? Guess, then press play.", w: "The video stops three times and asks you something.", now: "Ask me now", q: "What does this mean:", say: "Say one sentence out loud about what you just saw. This beginning helps you:", said: "I said it, go on", ok: "Correct!", no: "Not this one. Try again.", end: "Well done! Now go on with the lesson.", more: "Another video", fail: "If the video does not start, reload the page." },
    de: { h: "Das Thema im Video", b: "Vor dem Sehen: Sieh dir die drei Bilder an. Was passiert? Rate und starte dann.", w: "Das Video stoppt dreimal und fragt dich etwas.", now: "Frag mich jetzt", q: "Was bedeutet", say: "Sag laut einen Satz über das, was du gerade gesehen hast. Dieser Anfang hilft dir:", said: "Gesagt, weiter", ok: "Richtig!", no: "Das passt nicht. Versuch es noch einmal.", end: "Gut gemacht! Mach jetzt mit der Lektion weiter.", more: "Noch ein Video", fail: "Wenn das Video nicht startet, lade die Seite neu." } }[lang] || {};
  const STARTS = ["Ich sehe …", "Die Person sagt, dass …", "Am Anfang …, dann …"];
  let LVQ = null;   // the open lesson: { v: videos, t: title, w: [[word, ar, en]], p: [[phrase, ar, en]] }
  const lvid = (x, w, p) => { if (!(x.vid || []).length) return ""; LVQ = { v: x.vid, t: x.t && typeof x.t === "string" && x.t.length < 60 ? x.t : x.title || "", w: (w || []).filter((y) => y && y[1] && y[2]), p: p || [] };
    return `<section class="card lvid" id="lvid" aria-label="${esc(VX.h)}"></section>`; };
  const lvidOpen = (n, auto) => {
    const box = document.getElementById("lvid"), Q = LVQ; if (!box || !Q) return; const [id, t, sec] = Q.v[n], YT = "https://www.youtube-nocookie.com", shots = [1, 2, 3].map((k) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hq${k}.jpg`);
    const rnd = (a) => a.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), W = rnd(Q.w), me = (x) => (lang === "ar" ? x[1] : x[2]), quiz = W.length >= 3;
    box.innerHTML = `<div class="lv-h"><h3>${icon("video")} ${esc(VX.h)}</h3>${Q.v.length > 1 ? `<div class="lv-n">${Q.v.map((y, i) => `<button type="button" class="btn ${i === n ? "gold" : "soft"} sm" data-lvn="${i}" aria-pressed="${i === n}">${i + 1}</button>`).join("")}</div>` : ""}</div>
      <p class="muted lv-b">${esc(VX.b)}</p><div class="lv-s" aria-hidden="true">${shots.map((u) => `<img src="${u}" alt="" width="480" height="270" loading="lazy" referrerpolicy="no-referrer">`).join("")}</div>
      <div class="lv-f"><iframe title="${esc(t || Q.t || VX.h)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="${YT}/embed/${encodeURIComponent(id)}?${auto ? "autoplay=1&" : ""}rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=1&cc_lang_pref=de&hl=de&enablejsapi=1&origin=${encodeURIComponent(location.origin)}"></iframe><div class="lv-q" role="status"></div></div>
      <div class="lv-t"><b class="de" lang="de" dir="auto">${esc(t || Q.t)}</b><span class="muted small">${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} · ${esc(VX.w)}</span><button type="button" class="btn navy sm" data-now>${esc(VX.now)}</button></div>`;
    const F = box.querySelector("iframe"), A = box.querySelector(".lv-q"), stops = [0.3, 0.6, 0.92].map((x) => x * sec); let at = 0, open = 0, tm = 0;
    const cmd = (f) => { try { F.contentWindow.postMessage(JSON.stringify({ event: "command", func: f, args: [] }), YT); } catch {} };
    const next = () => { open = 0; at++; A.innerHTML = at >= 3 ? `<p class="lv-ok">✓ ${esc(VX.end)}</p>` : ""; if (at >= 3) box.querySelector("[data-now]").hidden = true; cmd("playVideo"); };
    const ask = () => { if (open || at >= 3) return; open = 1; A.dataset.n = at; cmd("pauseVideo");
      if (quiz) { const w = W[at % W.length], O = rnd([w, ...rnd(W.filter((x) => me(x) !== me(w))).slice(0, 2)]);
        A.innerHTML = `<div class="lv-a"><p>${esc(VX.q)} <button type="button" class="btn soft sm" data-say="${esc(w[0])}">🔊</button> <b class="de" lang="de" dir="ltr">${esc(w[0])}</b></p><div class="lv-o">${O.map((o) => `<button type="button" class="btn soft" data-lva="${o === w ? 1 : 0}">${esc(me(o))}</button>`).join("")}</div><p class="small" data-m></p></div>`; }
      else { const ph = Q.p.length ? Q.p[at % Q.p.length] : [STARTS[at]];
        A.innerHTML = `<div class="lv-a"><p>${esc(VX.say)}</p><p class="de lv-p" lang="de" dir="ltr"><button type="button" class="btn soft sm" data-say="${esc(ph[0].replace(/…/g, ""))}">🔊</button> ${esc(ph[0])}</p><button type="button" class="btn gold" data-lva="1">${esc(VX.said)}</button></div>`; }
      A.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    box.onclick = (e) => { const n2 = e.target.closest("[data-lvn]"), a = e.target.closest("[data-lva]"); if (n2) { off(); return lvidOpen(+n2.dataset.lvn, 1); } if (e.target.closest("[data-now]")) return ask(); if (!a || !open) return;
      const m = A.querySelector("[data-m]"); if (a.dataset.lva !== "1") { a.classList.add("bad"); a.disabled = true; m.textContent = VX.no; return; }
      if (!m) return next(); a.classList.add("good"); m.textContent = "✓ " + VX.ok; A.querySelectorAll("[data-lva]").forEach((b) => (b.disabled = true)); setTimeout(() => box.isConnected && next(), 900); };
    const onMsg = (e) => { if (!F.isConnected) return off(); if (e.source !== F.contentWindow || e.origin !== YT) return; let m; try { m = JSON.parse(e.data); } catch { return; } const i = (m && m.info) || {}; if (i.playerState === 1 && window.hush) window.hush(); if (at < 3 && !open && (i.currentTime >= stops[at] || i.playerState === 0)) ask(); };
    const off = () => { removeEventListener("message", onMsg); clearInterval(tm); }; addEventListener("message", onMsg);
    tm = setInterval(() => { if (!F.isConnected) return off(); try { F.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YT); } catch {} }, 1000);
  };
  new MutationObserver(() => { const b = document.getElementById("lvid"); if (b && !b.firstChild) lvidOpen(0); }).observe(V, { childList: true, subtree: true });

  // ---- homework is handed in inside the lesson itself: record (or write) → it goes to the server → result → next lesson.
  // hwOf = the lesson as the server sees it when it is a homework of this student (null for staff, the trial and extra units)
  const HI = {
    ar: { tag: "واجب", jump: "🎙 سجّل واجبك", recX: "اضغط «سجّل» وتحدّث، ثم اضغط «أوقف التسجيل». يُسلَّم الواجب ويُصحَّح هنا تلقائيًا، ولا تحتاج إلى أي خطوة أخرى.", wrX: "اكتب إجابتك ثم اضغط «سلّم الواجب». التصحيح يظهر هنا، ولا تحتاج إلى أي خطوة أخرى.", wrB: "سلّم الواجب", again: "سلّم نسخة جديدة", up: "جارٍ رفع التسجيل…", chk: "جارٍ التسليم والتصحيح… لا تغلق الصفحة.", short: "التسجيل قصير جدًا ولم يُسلَّم. سجّل مرة أخرى وتحدّث بضع جُمل.", less: "اكتب جملتين على الأقل، ثم سلّم.", mic: "الميكروفون لا يعمل. اسمح للموقع باستخدام الميكروفون (العلامة بجانب العنوان) ثم جرّب مرة أخرى، أو أرسل ملفًا صوتيًا من هاتفك.", file: "🎙 أرسل تسجيلًا من الهاتف", type: "نوع الملف غير مدعوم. أرسل ملف MP3 أو M4A أو WAV أصغر من 3 ميجابايت.", fail: "لم يكتمل التسليم بسبب الاتصال. إجابتك ما زالت هنا.", retry: "أعد الإرسال",
      done: "✓ تم تسليم الواجب", pass: (g) => (g != null ? `درجتك ${g}%. أحسنت، الواجب محسوب.` : "الواجب محسوب."), wait: "وصل لمدرّبك، ولا تحتاج أن ترسله مرة أخرى. عندما يصحّحه يصلك إشعار. أكمل الآن.", low: (g) => `درجتك ${g}%. الواجب محسوب ووصل لمدرّبك، ولا تحتاج أن ترسله مرة أخرى. اقرأ الملاحظات بالأسفل ثم أكمل.`, redo: "المدرّب طلب تعديلًا. سلّم نسخة جديدة من هنا.", next: "الدرس التالي", path: "ارجع إلى مسار التعلّم", prac: "الواجب محسوب. ما تسجّله الآن للتدريب فقط ويبقى على جهازك." },
    en: { tag: "Homework", jump: "🎙 Record your homework", recX: "Press “Record” and speak, then press “Stop recording”. Your homework is handed in and marked right here, automatically. Nothing else to do.", wrX: "Write your answer, then press “Hand in”. The marking appears right here. Nothing else to do.", wrB: "Hand in", again: "Hand in a new version", up: "Uploading your recording…", chk: "Handing in and marking… please keep this page open.", short: "The recording is too short and was not handed in. Record again and say a few sentences.", less: "Write at least two sentences, then hand in.", mic: "The microphone does not work. Allow it for this site (the sign next to the address) and try again, or send an audio file from your phone.", file: "🎙 Send a recording from your phone", type: "This file type does not work. Send an MP3, M4A or WAV file under 3 MB.", fail: "The connection failed before it was handed in. Your answer is still here.", retry: "Send again",
      done: "✓ Homework handed in", pass: (g) => (g != null ? `Your grade: ${g}%. Well done, it counts.` : "It counts."), wait: "Your trainer has it; you do not need to send it again. You get a notification when it is marked. Go on now.", low: (g) => `Your grade: ${g}%. It counts and your trainer has it; you do not need to send it again. Read the notes below, then go on.`, redo: "Your trainer asked for corrections. Hand in a new version here.", next: "Next lesson", path: "Back to the learning path", prac: "This homework counts already. What you record now is only practice and stays on your device." },
    de: { tag: "Hausaufgabe", jump: "🎙 Hausaufgabe aufnehmen", recX: "Tippe auf „Aufnehmen“ und sprich, dann auf „Aufnahme beenden“. Deine Hausaufgabe wird hier automatisch abgegeben und bewertet. Mehr musst du nicht tun.", wrX: "Schreib deine Antwort und tippe auf „Abgeben“. Die Bewertung erscheint gleich hier. Mehr musst du nicht tun.", wrB: "Abgeben", again: "Neue Version abgeben", up: "Aufnahme wird hochgeladen…", chk: "Wird abgegeben und bewertet… bitte die Seite offen lassen.", short: "Die Aufnahme ist zu kurz und wurde nicht abgegeben. Nimm noch einmal auf und sprich ein paar Sätze.", less: "Schreib mindestens zwei Sätze und gib dann ab.", mic: "Das Mikrofon funktioniert nicht. Erlaube es für diese Seite (Zeichen neben der Adresse) und versuch es noch einmal, oder schick eine Audiodatei vom Handy.", file: "🎙 Aufnahme vom Handy schicken", type: "Dieser Dateityp geht nicht. Schick eine MP3-, M4A- oder WAV-Datei unter 3 MB.", fail: "Die Verbindung ist abgebrochen, bevor abgegeben wurde. Deine Antwort ist noch da.", retry: "Noch einmal senden",
      done: "✓ Hausaufgabe abgegeben", pass: (g) => (g != null ? `Deine Note: ${g} %. Gut gemacht, sie zählt.` : "Sie zählt."), wait: "Dein Trainer hat sie; du musst nichts noch einmal schicken. Du bekommst eine Mitteilung, wenn sie korrigiert ist. Mach jetzt weiter.", low: (g) => `Deine Note: ${g} %. Sie zählt und liegt bei deinem Trainer; du musst nichts noch einmal schicken. Lies die Hinweise unten und mach dann weiter.`, redo: "Dein Trainer möchte eine Korrektur. Gib hier eine neue Version ab.", next: "Nächste Lektion", path: "Zurück zum Lernpfad", prac: "Diese Hausaufgabe zählt schon. Was du jetzt aufnimmst, ist nur Übung und bleibt auf deinem Gerät." },
  }[lang] || {};
  const hwOf = (lv, k, id) => { const S = CS[lv]; if (!S || !S.gate) return null; for (const w of S.weeks) { const it = w.items.find((o) => o.k === k && o.id === String(id)); if (it) return it.asg && !it.lock ? it : null; } return null; };
  // done for the lists: a homework is done when the server has it, not when the page was only practised on this device
  const doneU = (lv, k, id) => { const it = hwOf(lv, k, id); return it ? ["pass", "wait"].includes(it.st) : got(k, id); };
  // the lesson to go to after a hand-in: the next open one of the path that is not this homework itself
  const hwNext = (lv, it) => { const S = CS[lv]; if (!S) return null; if (S.next && !(S.next.k === it.k && S.next.id === it.id)) return S.next;
    for (const w of S.weeks) { if (!w.open) break; const n = w.items.find((o) => !o.opt && o.k !== "exam" && !o.lock && !["pass", "wait"].includes(o.st) && !(o.k === it.k && o.id === it.id)); if (n) return n; } return null; };
  const hwState = (lv, it, ai, fresh) => { if (it.st === "todo") return ""; const n = it.st === "redo" ? null : hwNext(lv, it), bad = it.st === "redo";
    return `<div class="hwres${bad ? " bad" : it.st === "low" ? " low" : ""}" role="status"${fresh ? ' tabindex="-1" id="hwNew"' : ""}>${bad ? "" : `<b>${esc(HI.done)}</b>`}<p>${esc(it.st === "pass" ? HI.pass(it.g) : it.st === "low" ? HI.low(it.g) : bad ? HI.redo : HI.wait)}</p>${bad ? "" : `<p class="hwn">${window.DDNext && DDNext(it.k, lv, it.id) ? DDNext(it.k, lv, it.id) : n ? (n.k === "hw" ? `<button type="button" class="btn gold" data-go="hw">${esc(HI.next)} ${lang === "ar" ? "←" : "→"}</button>` : `<button type="button" class="btn gold" data-lgo='${esc(JSON.stringify(n.go))}'>${esc(HI.next)} ${lang === "ar" ? "←" : "→"}</button>`) : `<button type="button" class="btn gold" data-go="learn">${esc(HI.path)}</button>`}</p>`}</div>${ai ? DD.aiWriting(ai.writing) + DD.aiSpeaking(ai.speaking) : ""}`; };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16)));
  // send one hand-in and show the result in «box»; job = { text, blob, key, rid }: a retry sends the same job, never a second one
  async function handIn(lv, k, it, job, box, onDone) {
    const say = (h) => { if (box.isConnected) box.innerHTML = h; };
    const fail = (m) => { say(`<div class="hwres bad" role="alert"><p>${esc(m)}</p><p class="hwn"><button type="button" class="btn gold" id="hwRe">${esc(HI.retry)}</button></p></div>`); const b = box.isConnected && box.querySelector("#hwRe"); if (b) b.onclick = () => handIn(lv, k, it, job, box, onDone); };
    job.rid = job.rid || uuid();
    if (job.blob && !job.key) {
      say(`<p class="hwbusy" role="status">⏳ ${esc(HI.up)}</p>`);
      const u = await fetch("/api/upload?kind=hw", { method: "POST", headers: { "Content-Type": job.type || job.blob.type || "audio/webm" }, body: job.blob }).then((x) => x.json()).catch(() => ({}));
      if (!u.key) { if (["unsupported", "size"].includes(u.error)) { say(`<div class="hwres bad" role="alert"><p>${esc(HI.type)}</p></div>`); return onDone(false); } fail(HI.fail); return onDone(false); }
      job.key = u.key;
    }
    say(`<p class="hwbusy" role="status">⏳ ${esc(HI.chk)}</p>`);
    const res = await DD.post("/api/me/submit", { assignment_id: it.asg, text: job.text || "", audio_key: job.key || null, request_id: job.rid }).catch(() => ({}));
    if (!res.ok) { fail(/\s/.test(res.error || "") ? res.error : HI.fail); return onDone(false); }
    const S = await cRefresh(lv).catch(() => null), now = (S && hwOf(lv, k, it.id)) || { ...it, st: "wait" };
    mark(k, it.id, now.g || 1); say(hwState(lv, now, res.ai, true));
    const el = box.isConnected && box.querySelector("#hwNew"); if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
    onDone(true, now, res);
  }
  const spUnit = async (lv, u) => {   // one speaking unit: task, photo, preparation, phrases with audio, recorded model, own recording, speech check, checklist
    if (!u) return views.speak(lv);
    await DD.on(cState(lv).catch(() => null));
    let HW = hwOf(lv, "speak", u.id); const open0 = HW && HW.st !== "pass";   // open0: a recording is handed in
    const back = `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["speak", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, canRec = !!(navigator.mediaDevices && window.MediaRecorder && window.DRec);
    const tr = lang === "de" ? "" : `<p class="muted mt0">${esc(u.t[lang] || u.t.en)}</p>`;
    V.innerHTML = top(`<span class="de">${esc(u.title)}</span>`, back) + lvid(u, [], u.phr) + `<div class="grid g2 wt"><div>
      <div class="card"><span class="pill">${esc(L.spKinds[u.kind] || u.kind)}</span> <span class="pill de">${esc(u.exam)}</span><h3>${L.task}</h3><div class="task de" dir="ltr" style="text-align:left">${esc(u.t.de)}</div>${tr}
      ${u.img ? `<img class="spimg" src="/learn/img/${esc(u.img)}" alt="${esc(u.title)}" width="768" height="512" decoding="async"><div class="rdcred small muted" id="spCr"></div>` : ""}${open0 ? `<p style="margin:12px 0 0"><button type="button" class="btn gold" id="spJ">${esc(HI.jump)} ↓</button></p>` : ""}</div>
      <div class="card" style="margin-top:12px"><h3 class="mt0">${L.spPrep}</h3>${u.prep.map((x) => `<span class="chip de">${esc(x)}</span>`).join("")}</div>
      <div class="card" style="margin-top:12px"><h3 class="mt0">${L.spPhr}</h3><table class="vtab">${u.phr.map(([d, a, e], i) => `<tr><td><button type="button" class="btn soft sm" data-ph="${i}" aria-label="${L.play}">🔊</button></td><td class="de" dir="ltr">${esc(d)}</td><td>${esc(lang === "ar" ? a : e)}</td></tr>`).join("")}</table></div></div>
      <div><div class="card"><h3 class="mt0">${L.spModel}</h3><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn gold" id="spMp">🔊 ${L.play}</button><button type="button" class="btn soft" id="spMs">${L.slow}</button><button type="button" class="btn soft" id="spMx">⏹ ${L.stop}</button><button type="button" class="btn soft" id="spMt">${L.spModelT}</button></div>
      <div id="spMl" style="display:none;margin-top:10px">${u.lines.map(([w, t]) => `<p class="df" dir="ltr" style="text-align:left;margin:6px 0"><b style="color:${SPC[w] || "#123"}">${esc(u.who[w] || w)}:</b> ${esc(t)}</p>`).join("")}</div></div>
      <div class="card${HW ? " hwin" : ""}" id="spHw" style="margin-top:12px"><h3 class="mt0">${L.spTurn}${HW ? ` <span class="pill chw">${esc(HI.tag)}</span>` : ""}</h3><p class="${open0 ? "" : "small muted"}" id="spHint">${esc(open0 ? HI.recX : HW ? HI.prac : canRec ? L.spRecHint : L.spNoRec)}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${canRec ? `<button type="button" class="btn gold" id="spRc">${L.spRec}</button><span id="spRt" class="muted"></span>` : ""}${SR && !open0 ? `<button type="button" class="btn navy" id="spSr">${L.spSR}</button>` : ""}${open0 ? `<label class="btn soft" id="spFl"${canRec ? " hidden" : ""}>${esc(HI.file)}<input type="file" id="spFi" accept="audio/*" capture hidden></label>` : ""}</div>
      <audio id="spAu" controls style="display:none;width:100%;margin-top:10px"></audio><div id="spSo" class="df" style="margin-top:10px"></div><div id="spRs">${HW ? hwState(lv, HW) : ""}</div></div>
      <div class="card" style="margin-top:12px"><h3 class="mt0">${L.spCheck}</h3>${u.check.map((c) => `<label style="display:flex;gap:8px;align-items:center;direction:ltr;text-align:left;font-family:var(--fl);margin:4px 0"><input type="checkbox" class="spCk"> ${esc(c)}</label>`).join("")}
      ${HW ? "" : `<button type="button" class="btn navy" id="spDn" style="margin-top:10px">${got("speak", u.id) ? "✓ " + L.done : L.spMark}</button>`}</div></div></div>`;
    if (u.img) (CRED ? Promise.resolve() : fetch("/learn/img/de/credits.json").then((r) => r.json()).then((c) => { CRED = c; }).catch(() => {})).then(() => { const c = cred(u.img); if (c && $("#spCr")) $("#spCr").innerHTML = c; });
    $("#spMp").onclick = () => { speak(cast(u, lv), 1); $("#spMl").style.display = "block"; }; $("#spMs").onclick = () => speak(cast(u, lv), 0.75); $("#spMx").onclick = () => hush();
    $("#spMt").onclick = () => { const m = $("#spMl"); m.style.display = m.style.display === "none" ? "block" : "none"; };
    V.onclick = (e) => { const b = e.target.closest("[data-ph]"); if (b) speak(u.phr[+b.dataset.ph][0], 0.9); };
    let busy = false;
    const send = (blob, type) => { if (busy) return; busy = true; const b = $("#spRc"); if (b) b.disabled = true;
      handIn(lv, "speak", HW, { blob, type }, $("#spRs"), (ok, it) => { busy = false; const c = $("#spRc"); if (c) c.disabled = false; if (ok) { HW = it; if (it.st === "pass" && $("#spHint")) $("#spHint").textContent = HI.prac; } }); };
    const phoneFile = () => { const f = $("#spFl"); if (f) f.hidden = false; };
    if (open0) $("#spFi").onchange = (e) => { const f = e.target.files[0]; e.target.value = ""; if (f) send(f, /mp4a|m4a/.test(f.type) || /\.m4a$/i.test(f.name) ? "audio/mp4" : f.type); };
    if (canRec) {
      const R = DRec((st, t, url) => { const b = $("#spRc"); if (!b) return; if (st === "rec") { b.textContent = L.spRecStop; $("#spRt").textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; } else { b.textContent = L.spRec; const a = $("#spAu"); a.src = url; a.style.display = "block";
        if (HW && HW.st !== "pass") { if (t < 4 || R.blob.size < 1000) $("#spRs").innerHTML = `<div class="hwres bad" role="alert"><p>${esc(HI.short)}</p></div>`; else send(R.blob); }
        else if (!HW && !got("speak", u.id)) mark("speak", u.id); } });
      $("#spRc").onclick = () => { hush(); R.toggle().catch(() => { $("#spRt").textContent = open0 ? HI.mic : L.spNoRec; phoneFile(); }); };
    }
    if ($("#spSr")) $("#spSr").onclick = (e) => {
      const btn = e.target; if (btn.dataset.on) { btn.dataset.on = ""; try { btn._r.stop(); } catch {} return; }
      hush(); const rec = new SR(); if (window.DRec) DRec.sr = rec; rec.lang = "de-DE"; rec.continuous = true; rec.interimResults = false; let said = ""; btn._r = rec; btn.dataset.on = "1"; btn.textContent = L.listening + " ⏹";
      rec.onresult = (ev) => { for (let i = ev.resultIndex || 0; i < ev.results.length; i++) if (ev.results[i].isFinal !== false) said += " " + ev.results[i][0].transcript; };
      rec.onend = () => { if (!btn.isConnected) return; btn.dataset.on = ""; btn.textContent = L.spSR; const low = said.toLowerCase(), n = (said.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length;
        $("#spSo").innerHTML = `<small class="muted">${L.heard}:</small> <bdi dir="ltr" lang="de">„${esc(said.trim())}“</bdi><p class="mt0"><b>${L.spWords}:</b> ${n}</p>` + (u.need.length ? `<p class="mt0"><b>${L.spUsed}:</b> ${u.need.map((w) => `<span class="chip">${low.includes(w) ? "✓" : "○"} <span class="de">${esc(w)}</span></span>`).join("")}</p>` : "");
        if (n > 5) work("speak", lv, u.id, null, { task: u.t.de, text: said.trim() });
        if (n > 5 && !HW && !got("speak", u.id)) mark("speak", u.id); };
      rec.onerror = () => {}; try { rec.start(); } catch { btn.dataset.on = ""; btn.textContent = L.spSR; }
    };
    if ($("#spJ")) $("#spJ").onclick = () => $("#spHw").scrollIntoView({ behavior: "smooth", block: "start" });
    if ($("#spDn")) $("#spDn").onclick = (e) => { mark("speak", u.id, Math.max(1, Math.round(100 * [...document.querySelectorAll(".spCk")].filter((x) => x.checked).length / u.check.length))); e.target.textContent = "✓ " + L.done; };
  };
  // ---- Probeprüfung: a short mock exam in the Goethe format, built only from this level's own content ----
  // Lesen + Hören are marked automatically; Schreiben + Sprechen are rated with the official-style checklist by the student
  // (and can be sent to the trainer). Answers, timers and the current module are kept in localStorage, so a reload or a
  // lost connection does not lose anything; the result goes into the progress (P.mock).
  const MX = {
    ar: { t: "امتحان تجريبي كامل", x: "امتحان قصير بنفس شكل جوته: قراءة، استماع، كتابة، وكلام. كل جزء له وقت، والاستماع يُسمع مرتين داخل السؤال نفسه. في النهاية ترى نتيجتك وتراجع كل إجابة.", start: "ابدأ الامتحان التجريبي", resume: "أكمل الامتحان", again: "امتحان تجريبي جديد", last: "آخر نتيجة", mods: { Lesen: "القراءة", "Hören": "الاستماع", Schreiben: "الكتابة", Sprechen: "الكلام" }, min: "دقيقة", left: "الوقت الباقي", timeUp: "انتهى وقت هذا الجزء، إجاباتك حُفظت.", next: "الجزء الذي بعده", prev: "الذي قبله", submit: "سلّم الامتحان", yes: "نعم، سلّم", no: "رجوع للامتحان", rateS: "قيّم كلامك (ضع علامة على ما قلته):", sure: (n) => n ? `ما زال هناك ${n} سؤال بدون إجابة. هل تريد التسليم؟` : "تسلّم الامتحان الآن؟", play: "▶ استمع", plays: (n) => n >= 2 ? "سمعته مرتين" : n ? "بقيت مرة واحدة – اضغط «استمع» بعد انتهاء الصوت" : "ستسمعه مرتين", playing: "🔊 الصوت يعمل…", sit: "الموقف", words: (n, a, b) => `${n} كلمة (المطلوب ${a}–${b})`, points: "يجب أن تكتب عن:", rec: "🎙️ سجّل إجابتك", recStop: "⏹ وقّف", noRec: "التسجيل غير متاح في هذا المتصفح – تكلّم بصوت عالٍ وقيّم نفسك بالقائمة بالأسفل.", prepT: "حضّر هذه النقاط", resT: "نتيجة الامتحان التجريبي", pass: "ناجح ✓", fail: "تحتاج تمرين أكثر", passX: "مثل جوته: لازم 60% في كل جزء.", auto: "صُحّح تلقائي", self: "تقييمك لنفسك بالقائمة", selfX: "ضع علامة على ما أنجزته فعلًا – هذا تقييم تقريبي. أرسله للمدرّب حتى يصحّحه بدقة.", review: "راجع الإجابات", your: "إجابتك", right: "الصحيح", none: "بدون إجابة", model: "نموذج إجابة", send: "أرسل كتابتي للمدرّب", sent: "اتبعتت للمدرّب ✓", short: "نسخة قصيرة من الامتحان: الوقت الرسمي", total: "الإجمالي", back: "رجوع للتحضير", noContent: "لا يوجد بعد محتوى كافٍ لهذا المستوى في باقتك.", n: (i) => `امتحان تجريبي ${i}`, four: "4 امتحانات تجريبية كاملة لكل مستوى، كل واحد بنصوص ومهام مختلفة.", notOff: "امتحانات تدريب من dabei بنفس شكل جوته – ليست امتحانات رسمية من معهد جوته.", best: "أحسن نتيجة", fresh: "جديد", inProg: "يعمل", retry: "اعمل هذا الامتحان مرة أخرى", nextEx: (i) => `الامتحان التجريبي ${i} ←` },
    en: { t: "Full mock exam", x: "A short exam in the Goethe format: reading, listening, writing and speaking. Each module has its own time, and you hear the listening twice right inside the question. At the end you see your result and review every answer.", start: "Start the mock exam", resume: "Continue the exam", again: "New mock exam", last: "Last result", mods: { Lesen: "Reading", "Hören": "Listening", Schreiben: "Writing", Sprechen: "Speaking" }, min: "min", left: "Time left", timeUp: "Time is up for this module – your answers are saved.", next: "Next module", prev: "Previous", submit: "Hand in the exam", yes: "Yes, hand in", no: "Back to the exam", rateS: "Rate your answer (tick what you said):", sure: (n) => n ? `${n} questions are still unanswered. Hand in anyway?` : "Hand in the exam now?", play: "▶ Listen", plays: (n) => n >= 2 ? "Heard twice" : n ? "1 more play – press Listen when the audio has ended" : "You hear it twice", playing: "🔊 Playing…", sit: "Situation", words: (n, a, b) => `${n} words (target ${a}–${b})`, points: "Write about:", rec: "🎙️ Record your answer", recStop: "⏹ Stop", noRec: "Recording is not available in this browser – speak out loud and rate yourself with the checklist below.", prepT: "Prepare these points", resT: "Mock exam result", pass: "Passed ✓", fail: "Needs more practice", passX: "As at Goethe: 60% in every module.", auto: "marked automatically", self: "your self-check with the checklist", selfX: "Tick what you really did – this is an estimate. Send it to your trainer for a real mark.", review: "Review the answers", your: "Your answer", right: "Correct", none: "no answer", model: "Model answer", send: "Send my writing to the trainer", sent: "Sent to your trainer ✓", short: "Short version of the exam: official time", total: "Total", back: "Back to exam training", noContent: "There is not enough content for this level in your plan yet.", n: (i) => `Mock exam ${i}`, four: "4 full mock exams per level, each with different texts and tasks.", notOff: "Practice exams by dabei in the Goethe format – not official Goethe-Institut exams.", best: "Best result", fresh: "new", inProg: "in progress", retry: "Take this exam again", nextEx: (i) => `Mock exam ${i} →` },
    de: { t: "Komplette Probeprüfung", x: "Eine kurze Prüfung im Goethe-Format: Lesen, Hören, Schreiben und Sprechen. Jedes Modul hat seine Zeit, die Hörtexte hörst du zweimal direkt in der Aufgabe. Am Ende siehst du dein Ergebnis und kannst jede Antwort prüfen.", start: "Probeprüfung starten", resume: "Prüfung fortsetzen", again: "Neue Probeprüfung", last: "Letztes Ergebnis", mods: { Lesen: "Lesen", "Hören": "Hören", Schreiben: "Schreiben", Sprechen: "Sprechen" }, min: "Min.", left: "Restzeit", timeUp: "Die Zeit für dieses Modul ist um – deine Antworten sind gespeichert.", next: "Nächstes Modul", prev: "Zurück", submit: "Prüfung abgeben", yes: "Ja, abgeben", no: "Zurück zur Prüfung", rateS: "Bewerte deine Antwort (hake ab, was du gesagt hast):", sure: (n) => n ? `${n} Aufgaben sind noch offen. Trotzdem abgeben?` : "Prüfung jetzt abgeben?", play: "▶ Hören", plays: (n) => n >= 2 ? "Zweimal gehört" : n ? "Noch 1× – drück Hören, wenn der Text zu Ende ist" : "Du hörst den Text zweimal", playing: "🔊 Läuft…", sit: "Situation", words: (n, a, b) => `${n} Wörter (Ziel ${a}–${b})`, points: "Schreiben Sie zu:", rec: "🎙️ Antwort aufnehmen", recStop: "⏹ Stopp", noRec: "Aufnahme geht in diesem Browser nicht – sprich laut und bewerte dich mit der Checkliste unten.", prepT: "Bereite diese Punkte vor", resT: "Ergebnis der Probeprüfung", pass: "Bestanden ✓", fail: "Noch mehr üben", passX: "Wie bei Goethe: 60 % in jedem Modul.", auto: "automatisch bewertet", self: "deine Selbstbewertung mit der Checkliste", selfX: "Kreuze an, was du wirklich gemacht hast – das ist eine Schätzung. Schick es deinem Trainer für eine echte Bewertung.", review: "Antworten prüfen", your: "Deine Antwort", right: "Richtig", none: "keine Antwort", model: "Musterlösung", send: "Text an den Trainer schicken", sent: "An den Trainer geschickt ✓", short: "Kurzfassung der Prüfung – offizielle Zeit", total: "Gesamt", back: "Zurück zur Prüfungsvorbereitung", noContent: "Für dieses Niveau gibt es in deinem Paket noch nicht genug Inhalte.", n: (i) => `Probeprüfung ${i}`, four: "4 komplette Probeprüfungen pro Niveau, jede mit anderen Texten und Aufgaben.", notOff: "Übungsprüfungen von dabei im Goethe-Format – keine offiziellen Prüfungen des Goethe-Instituts.", best: "Bestes Ergebnis", fresh: "neu", inProg: "läuft", retry: "Diese Prüfung wiederholen", nextEx: (i) => `Probeprüfung ${i} →` },
  }[lang];
  const MODS = ["Lesen", "Hören", "Schreiben", "Sprechen"];
  const mockMin = (lv) => ({ Lesen: { A1: 15, A2: 20, B1: 25, B2: 30, C1: 35 }[lv], "Hören": { A1: 10, A2: 12, B1: 15, B2: 15, C1: 20 }[lv], Schreiben: { A1: 20, A2: 25, B1: 30, B2: 40, C1: 50 }[lv], Sprechen: { A1: 8, A2: 10, B1: 12, B2: 15, C1: 15 }[lv] });
  // four fixed Probeprüfungen per level: number n always uses content set n-1, so the four exams never share a text or task
  const MOCKS = 4, mockKey = (lv, no) => "dd_mock_" + lv + (no > 1 ? "_" + no : "") + (ctx.uid ? "_u" + ctx.uid : "");
  const mockState = (lv, no) => { try { return JSON.parse(localStorage.getItem(mockKey(lv, no)) || "null"); } catch { return null; } };
  const mockBest = (lv, no) => { const v = (P.mock || {})[lv + "#" + no]; return typeof v === "number" ? v : null; };
  const setBest = (lv, no, v) => { P.mock = P.mock || {}; const k = lv + "#" + no; if (!(P.mock[k] >= v)) P.mock[k] = v; };
  async function mockExam(lv, fresh, no) {
    no = Math.min(MOCKS, Math.max(1, +no || 1));
    const KEY = mockKey(lv, no), Lget = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } };
    const [R, H, W, S, E] = await DD.on(Promise.all([data("reading"), data("listening"), data("writing"), data("speaking").catch(() => ({ units: [] })), data("exams")]));
    const pick = (arr, n, k) => { const a = arr.slice().sort((x, y) => (x.id < y.id ? -1 : 1)); return a.length ? Array.from({ length: Math.min(n, a.length) }, (_, i) => a[(k * n + i) % a.length]) : []; };
    // (mastery course: only texts whose answers the browser has, i.e. passed lessons; never a locked title card)
    const rT = R.texts.filter((t) => t.lv === lv && !t.lock && !t.kx && (t.q || []).some((q) => q.t === "mc" || q.t === "rf")), hT = H.items.filter((t) => t.lv === lv && !t.lock && !t.kx && (t.q || []).length);
    const wT = W.tasks.filter((t) => t.lv === lv && !t.lock), sT = (S.units || []).filter((u) => u.lv === lv && u.t && !u.lock);
    const back = `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["prep", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${MX.back}</button>`;
    if (!rT.length || !hT.length || !wT.length) { V.innerHTML = top(MX.t, back) + `<div class="card">${MX.noContent}</div>`; V.onclick = (e) => { onLv(e); }; return; }
    let st = Lget();
    if (fresh || !st || st.v !== 1) {
      const k = no - 1;
      st = { v: 1, lv, no, mod: "Lesen", items: { r: pick(rT, 2, k).map((t) => t.id), h: pick(hT, 2, k).map((t) => t.id), w: pick(wT, 1, k)[0].id, s: (pick(sT, 1, k)[0] || {}).id || "" }, ans: {}, end: {}, plays: {}, text: "", chk: {}, done: false };
      localStorage.setItem(KEY, JSON.stringify(st));
    }
    const keep = () => localStorage.setItem(KEY, JSON.stringify(st));
    const RT = st.items.r.map((id) => R.texts.find((t) => t.id === id)).filter(Boolean), HT = st.items.h.map((id) => H.items.find((t) => t.id === id)).filter(Boolean);
    const WT = W.tasks.find((t) => t.id === st.items.w) || wT[0], ST = sT.find((u) => u.id === st.items.s);
    // all marked questions: [key, question, options[], correct index, explanation]
    const QS = [];
    RT.forEach((t) => t.q.forEach((q, i) => { if (q.t === "mc") QS.push({ m: "Lesen", k: `r:${t.id}:${i}`, src: t.id, q: q.q, o: q.o, a: q.a, x: q.x }); else if (q.t === "rf") QS.push({ m: "Lesen", k: `r:${t.id}:${i}`, src: t.id, q: q.q, o: ["Richtig", "Falsch"], a: q.a, x: q.x }); }));
    HT.forEach((t) => t.q.forEach(([q, o, a, x], i) => QS.push({ m: "Hören", k: `h:${t.id}:${i}`, src: t.id, q, o, a, x })));
    const MIN = mockMin(lv), modsOf = MODS.filter((m) => m !== "Sprechen" || ST);
    const open = (m) => QS.filter((q) => q.m === m && st.ans[q.k] == null).length;
    const clk = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
    const official = Object.fromEntries((E.levels[lv]?.parts || []).map((p) => [p.m, p.min]));
    let iv = null; const stopClock = () => { if (iv) clearInterval(iv); iv = null; };
    const result = () => {
      const pct = (m) => { const q = QS.filter((x) => x.m === m); return q.length ? Math.round((q.filter((x) => st.ans[x.k] === x.a).length / q.length) * 100) : 0; };
      const self = (m, list) => (list || []).length ? Math.round(((list || []).filter((_, i) => st.chk[m + i]).length / list.length) * 100) : 0;
      const r = { Lesen: pct("Lesen"), "Hören": pct("Hören"), Schreiben: self("w", WT.check) };
      if (ST) r.Sprechen = self("s", ST.check);
      return r;
    };
    const showResult = () => {
      stopClock(); hush(); const r = result(), mods = Object.keys(r), tot = Math.round(mods.reduce((s, m) => s + r[m], 0) / mods.length), ok = mods.every((m) => r[m] >= 60);
      const optTxt = (q, i) => (i == null ? `<i class="muted">${MX.none}</i>` : `<span class="de">${esc(q.o[i])}</span>`);
      V.innerHTML = top(MX.resT + ` <span class="de">${lv}</span> · ${esc(MX.n(no))}`, back) +
        `<div class="card center" style="margin-bottom:12px"><h2 class="mt0">${ok ? MX.pass : MX.fail}</h2><div style="font:900 56px var(--fl);color:${ok ? "var(--ok)" : "var(--red)"}">${tot}%</div><p class="muted small" style="margin:0">${MX.passX}</p>
        <div class="grid g2" style="text-align:start;margin-top:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${mods.map((m) => `<div class="card" style="margin:0"><b class="de">${m}</b> <small class="muted">· ${esc(MX.mods[m])}</small><b style="font:800 26px var(--fl);display:block;color:${r[m] >= 60 ? "var(--ok)" : "var(--red)"}">${r[m]}%</b><small class="muted">${/Lesen|Hören/.test(m) ? MX.auto : MX.self}</small></div>`).join("")}</div>
        <p style="margin:14px 0 0;display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button type="button" class="btn gold" id="mkNew">${MX.retry}</button>${no < MOCKS ? `<button type="button" class="btn navy" id="mkNext">${esc(MX.nextEx(no + 1))}</button>` : ""}</p></div>` +
        `<div class="card" id="mkSelf" style="margin-bottom:12px"><h3 class="mt0">✍️ Schreiben – ${MX.self}</h3><p class="small muted mt0">${MX.selfX}</p>${(WT.check || []).map((c, i) => `<label style="display:flex;gap:8px;align-items:center;padding:4px 0"><input type="checkbox" data-chk="w${i}"${st.chk["w" + i] ? " checked" : ""}> <span class="de">${esc(c)}</span></label>`).join("")}
          <details style="margin-top:8px"><summary>${MX.model}</summary><div class="de" dir="ltr" style="text-align:left;white-space:pre-wrap;margin-top:6px">${esc(WT.model || "")}</div></details>
          ${st.text.trim() ? `<p style="margin:10px 0 0"><button type="button" class="btn navy sm" id="mkSend">${MX.send}</button> <span class="small" id="mkSent"></span></p>` : ""}</div>` +
        (ST ? `<div class="card" style="margin-bottom:12px"><h3 class="mt0">🎙️ Sprechen – ${MX.self}</h3>${(ST.check || []).map((c, i) => `<label style="display:flex;gap:8px;align-items:center;padding:4px 0"><input type="checkbox" data-chk="s${i}"${st.chk["s" + i] ? " checked" : ""}> <span class="de">${esc(c)}</span></label>`).join("")}</div>` : "") +
        `<h3>${icon("checklist")} ${MX.review}</h3>` + ["Lesen", "Hören"].map((m) => `<div class="card" style="margin-bottom:12px"><h3 class="mt0 de">${m}</h3>${QS.filter((q) => q.m === m).map((q, n) => { const y = st.ans[q.k], good = y === q.a;
          return `<div style="border-top:1px solid #eee;padding:8px 0"><b>${n + 1}.</b> <span class="de">${esc(q.q)}</span><br><span class="${good ? "ok" : "err"}" style="color:${good ? "var(--ok)" : "var(--red)"}">${good ? "✓" : "✗"} ${MX.your}: ${optTxt(q, y)}</span>${good ? "" : ` · ${MX.right}: ${optTxt(q, q.a)}`}${q.x ? `<div class="small muted">${esc(txa(q.x))}</div>` : ""}</div>`; }).join("")}</div>`).join("");
      $("#mkNew").onclick = () => mockExam(lv, true, no);
      if ($("#mkNext")) $("#mkNext").onclick = () => { const s2 = mockState(lv, no + 1); mockExam(lv, !!(s2 && s2.done), no + 1); };
      V.querySelectorAll("[data-chk]").forEach((c) => (c.onchange = () => { st.chk[c.dataset.chk] = c.checked; keep(); const n = result(), v = Math.round(Object.values(n).reduce((s, v) => s + v, 0) / Object.keys(n).length); (P.mock = P.mock || {})[lv] = v; setBest(lv, no, v); save(); }));
      if ($("#mkSend")) $("#mkSend").onclick = async (e) => { e.target.disabled = true; const r2 = await DD.post("/api/me/messages", { body: (`${MX.t} ${lv} · Schreiben: ${WT.exam}\n${WT.t.slice(0, 300)}\n\n` + st.text.trim()).slice(0, 2000) }).catch(() => ({}));
        $("#mkSent").textContent = r2.ok ? MX.sent : r2.error || "✗"; if (!r2.ok) e.target.disabled = false; };
      V.onclick = (e) => { onLv(e); };
    };
    if (st.done) return showResult();
    const handIn = () => { stopClock(); hush(); st.done = true; keep(); const r = result(), n = Object.keys(r).length;
      P.mock = P.mock || {}; P.mock[lv] = Math.round(Object.values(r).reduce((s, v) => s + v, 0) / n); setBest(lv, no, P.mock[lv]); P.mock[lv + ":n"] = +(P.mock[lv + ":n"] || 0) + 1; tick(); save(); flush(); work("mock", lv, lv + "#" + no, P.mock[lv], { q: QS.map((q) => { const y = st.ans[q.k]; return [q.m + ": " + q.q, y == null ? "" : q.o[y], y === q.a, q.o[q.a]]; }), text: st.text.trim(), task: WT.t });   /* an exam result goes to the server at once */ showResult(); };
    const render = () => {
      stopClock(); hush(); const m = st.mod;
      if (!st.end[m]) { st.end[m] = Date.now() + MIN[m] * 60e3; keep(); }
      const over = () => Date.now() >= st.end[m], lock = over() ? " disabled" : "";
      const qHtml = (q, n) => `<div class="qz card" style="margin-bottom:10px" data-q="${q.k}"><div class="qn">${n}. <span class="de">${esc(q.q)}</span></div>${q.o.map((o, i) => `<button type="button" class="o${st.ans[q.k] === i ? " sel" : ""}" data-mo="${q.k}" data-i="${i}"${lock}>${esc(o)}</button>`).join("")}</div>`;
      let body = "", n = 0;
      if (m === "Lesen") body = RT.map((t, ti) => `<div class="card" style="margin-bottom:12px"><div class="eyebrow">Teil ${ti + 1}</div><h3 class="mt0 de">${esc(t.title)}</h3><div class="rd de" dir="ltr" lang="de" style="text-align:left">${t.paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>` + QS.filter((q) => q.src === t.id).map((q) => qHtml(q, ++n)).join("")).join("");
      if (m === "Hören") body = HT.map((t, ti) => { const pl = +(st.plays[t.id] || 0);
        return `<div class="card" style="margin-bottom:12px"><div class="eyebrow">Teil ${ti + 1}</div><p class="mt0"><b>${MX.sit}:</b> <span class="de">${esc((t.sit || {}).de || tx(t.sit))}</span></p>
          <p style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 10px"><button type="button" class="btn navy sm" data-mplay="${t.id}"${pl >= 2 || over() ? " disabled" : ""}>${MX.play}</button><span class="small muted" data-mpl="${t.id}">${MX.plays(pl)}</span></p>
          ${QS.filter((q) => q.src === t.id).map((q) => qHtml(q, ++n)).join("")}</div>`; }).join("");
      if (m === "Schreiben") { const wc = (st.text.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length;
        body = `<div class="card"><div class="eyebrow de">${esc(WT.exam)}</div><p class="de" dir="ltr" style="text-align:left;font-size:17px">${esc(WT.t)}</p><p class="mt0"><b>${MX.points}</b></p><ul class="de" dir="ltr" style="text-align:left">${(WT.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          <textarea class="f de" id="mkW" rows="10" dir="ltr" style="text-align:left;width:100%" spellcheck="false"${lock}>${esc(st.text)}</textarea><p class="small muted" id="mkWc">${MX.words(wc, WT.words[0], WT.words[1])}</p></div>`; }
      if (m === "Sprechen" && ST) body = `<div class="card"><div class="eyebrow de">${esc(ST.exam || "Sprechen")}</div><p class="de" dir="ltr" style="text-align:left;font-size:17px">${esc(ST.t.de || tx(ST.t))}</p>${lang !== "de" ? `<p class="muted">${esc(tx(ST.t))}</p>` : ""}
          ${ST.img ? `<img src="/learn/img/${esc(ST.img)}" alt="" style="width:100%;max-height:320px;object-fit:cover;border-radius:12px;margin:0 0 10px">` : ""}
          ${(ST.prep || []).length ? `<p class="mt0"><b>${MX.prepT}:</b></p><ul class="de" dir="ltr" style="text-align:left;margin-top:0">${ST.prep.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${window.DRec && navigator.mediaDevices && window.MediaRecorder ? `<p><button type="button" class="btn gold" id="mkRec"${lock}>${MX.rec}</button> <span class="small muted" id="mkRt"></span></p><audio id="mkAu" controls style="display:none;width:100%"></audio>` : `<p class="muted">${MX.noRec}</p>`}
          ${(ST.check || []).length ? `<p style="margin:12px 0 4px"><b>${MX.rateS}</b></p>${ST.check.map((c, i) => `<label style="display:flex;gap:8px;align-items:center;padding:4px 0"><input type="checkbox" data-chk="s${i}"${st.chk["s" + i] ? " checked" : ""}> <span class="de">${esc(c)}</span></label>`).join("")}` : ""}</div>`;
      const tabs = modsOf.map((x) => `<button type="button" class="btn sm ${x === m ? "gold" : "soft"}" data-mmod="${x}">${x === "Lesen" ? "📖" : x === "Hören" ? "🎧" : x === "Schreiben" ? "✍️" : "🎙️"} <span class="de">${x}</span>${/Lesen|Hören/.test(x) && open(x) ? ` <small>(${open(x)})</small>` : ""}</button>`).join("");
      const i = modsOf.indexOf(m);
      V.innerHTML = top(MX.t + ` <span class="de">${lv}</span> · ${esc(MX.n(no))}`, `<span class="clockw" style="font:700 18px var(--fl)" title="${esc(MX.left)}">⏱ <b id="mkClk">${clk(st.end[m] - Date.now())}</b></span>`) +
        `<div class="card" style="margin-bottom:12px;display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:0;z-index:5">${tabs}</div>` +
        `<p class="small muted">${esc(MX.mods[m])} · ${MIN[m]} ${MX.min}${official[m] ? ` · ${MX.short}: ${official[m]} ${MX.min}` : ""}</p>` + (over() ? `<p class="msg err">${MX.timeUp}</p>` : "") +
        `<div style="max-width:860px">${body}</div>` +
        `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-top:14px;max-width:860px">${i > 0 ? `<button type="button" class="btn soft" data-mmod="${modsOf[i - 1]}">${MX.prev}</button>` : "<span></span>"}${i < modsOf.length - 1 ? `<button type="button" class="btn navy" data-mmod="${modsOf[i + 1]}">${MX.next} ${lang === "ar" ? "←" : "→"}</button>` : ""}<button type="button" class="btn gold" id="mkDone">${MX.submit}</button></div><div id="mkConf" class="card" role="alertdialog" hidden style="max-width:860px;margin-top:10px;border:2px solid var(--gold)"><p class="mt0" id="mkConfT"></p><button type="button" class="btn gold" id="mkYes">${MX.yes}</button> <button type="button" class="btn soft" id="mkNo">${MX.no}</button></div>`;
      iv = setInterval(() => { const c = $("#mkClk"); if (!c) return stopClock(); const left = st.end[m] - Date.now(); c.textContent = clk(left); if (left <= 0) { stopClock(); hush(); const ni = modsOf.indexOf(m); if (ni < modsOf.length - 1) { st.mod = modsOf[ni + 1]; keep(); render(); } else render(); } }, 1000);
      V.querySelectorAll("[data-chk]").forEach((c) => (c.onchange = () => { st.chk[c.dataset.chk] = c.checked; keep(); }));
      const ta = $("#mkW"); if (ta) ta.oninput = () => { st.text = ta.value; keep(); $("#mkWc").textContent = MX.words((ta.value.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length, WT.words[0], WT.words[1]); };
      if ($("#mkRec")) { const Rr = DRec((s2, t2, url) => { const b = $("#mkRec"); if (!b) return; if (s2 === "rec") { b.textContent = MX.recStop; $("#mkRt").textContent = clk(t2 * 1000); } else { b.textContent = MX.rec; if (url) { const a = $("#mkAu"); a.src = url; a.style.display = "block"; } } });
        $("#mkRec").onclick = () => { hush(); Rr.toggle().catch(() => { $("#mkRt").textContent = MX.noRec; }); }; }
      V.onclick = (e) => {
        const o = e.target.closest("[data-mo]"); if (o && !o.disabled) { st.ans[o.dataset.mo] = +o.dataset.i; keep(); o.parentElement.querySelectorAll(".o").forEach((b) => b.classList.toggle("sel", b === o)); return; }
        const pb = e.target.closest("[data-mplay]"); if (pb && !pb.disabled) { const t = HT.find((x) => x.id === pb.dataset.mplay); st.plays[t.id] = +(st.plays[t.id] || 0) + 1; keep(); const pl = st.plays[t.id];
          V.querySelectorAll("[data-mplay]").forEach((b) => (b.disabled = true)); $(`[data-mpl="${t.id}"]`).textContent = MX.playing;
          speak(cast(t, lv), lv === "A1" ? 0.85 : lv === "A2" ? 0.92 : 1, { onEnd: () => { const sp = $(`[data-mpl="${t.id}"]`); if (sp) sp.textContent = MX.plays(pl); V.querySelectorAll("[data-mplay]").forEach((b) => { b.disabled = +(st.plays[b.dataset.mplay] || 0) >= 2 || Date.now() >= st.end[m]; }); } }); return; }
        const mb = e.target.closest("[data-mmod]"); if (mb) { st.mod = mb.dataset.mmod; keep(); render(); window.scrollTo(0, 0); return; }
        if (e.target.closest("#mkDone")) { const left = QS.filter((q) => st.ans[q.k] == null).length, c = $("#mkConf"); $("#mkConfT").textContent = MX.sure(left); c.hidden = false; c.scrollIntoView({ block: "center", behavior: "smooth" }); $("#mkYes").focus(); return; }
        if (e.target.closest("#mkYes")) return handIn();
        if (e.target.closest("#mkNo")) { $("#mkConf").hidden = true; return; }
      };
    };
    st.started = true; keep(); return render();
    V.onclick = (e) => { onLv(e); };
  }
  const views = {
    async learn(lv) {
      css(); lv = myLv(lv);
      // a level of the student's plan opens as a course (weeks → lessons); the skill sections follow as the library
      const c = canCourse(lv) ? await DD.on(course(lv, true).catch(() => null)) : null, p = await DD.on(plan(lv)), hwr = c ? await DD.on(api("/api/me/assignments").catch(() => null)) : null; if (c) courseCss();
      const B = await DD.on(bookState(lv).catch(() => null)), bkTop = window.DDMyBooks ? await DD.on(DDMyBooks.hero({ esc, icon, lang, lv, items: (B && B.items) || [], trial: !!(ENT.trial && !ENT.paid && !ENT.all) }).catch(() => "")) : "";
      V.innerHTML = top(L.learn + ` <span class="de">${lv}</span>`) + `<p class="muted">${L.learnX}</p>` + lvBar(lv, "learn") + bkTop + daily() +
        (lv === "A1" ? `<a class="card" href="${lang === "ar" ? "" : "/en"}/aussprache/" target="_blank" rel="noopener" style="display:flex;gap:12px;align-items:center;margin-bottom:14px;text-decoration:none;color:inherit;border-inline-start:4px solid #2F7A27">${icon("microphone")}<span><b>${L.phonT}</b><br><small class="muted">${L.phonX}</small></span><span aria-hidden="true" style="margin-inline-start:auto">↗</span></a>` : "") +
        (c ? courseHtml(c, hwr, B) + `<h2 class="lpH">${CX.lib}</h2><p class="muted mt0">${CX.libX}</p>` : "") +
        `<div class="card" id="lpP" style="margin-bottom:14px"><b>${L.progress}: ${p.pct}%</b>${bar(p.pct)}${p.next && !c ? `<p style="margin:12px 0 6px"><b>${icon("rocket")} ${L.todayX}:</b> ${esc(p.next.st)} – <span class="de">${esc(p.next.t)}</span></p>${goBtn(p.next.go, L.go + (lang === "ar" ? " ←" : " →"))}` : ""}</div>` +
          (p.rec.length ? `<div class="card" style="margin-bottom:14px;border-inline-start:4px solid var(--gold)"><b>${icon("sparkles")} ${L.recT}</b>${p.rec.map((r) => `<p style="margin:10px 0 4px">${esc(r.t)}</p>${goBtn(r.it.go, esc(r.it.t) + (lang === "ar" ? " ←" : " →"), "soft")}`).join("")}</div>` : "") +
      p.steps.map((s, i) => { const d = s.items.length && s.items.every((x) => x.done), cur = !d && s.items.some((x) => !x.done) && p.next && p.next.k === s.k;
          const nd = s.items.filter((x) => x.done).length;
          // one module open at a time (the current one), the others folded with their count – like a course syllabus
          return `<details class="card lw${d ? " ok" : ""}${cur ? " cur" : ""}" style="margin-bottom:10px"${cur || (!p.next && i === 0) ? " open" : ""}><summary><div class="n">${d ? "✓" : i + 1}</div><div class="b"><h3>${icon(s.ic)} ${s.t}${s.items.length ? ` <span class="small muted" style="font-weight:600">· ${nd}/${s.items.length}</span>` : ""}</h3><p class="muted mt0" style="margin-bottom:0">${s.x}</p></div></summary><div class="b">
          <div class="it">${s.link ? `<a class="btn navy sm" href="${esc(s.link)}">${L.open} ${lang === "ar" ? "←" : "→"}</a>` : ""}${s.go ? goBtn(s.go, L.open + (s.n ? ` · ${s.n} ${L.due}` : ""), "navy") : ""}${s.items.map((it) => goBtn(it.go, (it.done ? "✓ " : "") + esc(it.t), it.done ? "soft" : "soft")).join("")}${(s.lock || []).map(lockBtn).join("")}</div>${s.lock && s.lock.length ? `<p class="small" style="margin:10px 0 0"><a href="#shop" data-go="shop">🔒 ${esc(TQ[2](s.lock.length))} – ${esc(TQ[1])} ${lang === "ar" ? "←" : "→"}</a></p>` : ""}</div></details>`; }).join("");
      V.onclick = (e) => { onLv(e); };
    },
    async read(lv, id) {
      css(); await DD.on(ready); lv = myLv(lv); const R = await DD.on(data("reading"));
      if (!CRED && R.texts.some((t) => /^de\//.test(t.img))) CRED = await DD.on(fetch("/learn/img/de/credits.json").then((r) => r.json()).catch(() => ({})));
      if (!id) {
        const T = R.texts.filter((t) => t.lv === lv);
        V.innerHTML = top(L.read) + `<p class="muted">${L.readX}</p>` + lvBar(lv, "read") + `<div class="grid g2">` + T.map((t) => `<div class="card tcard" role="button" tabindex="0" data-lgo='${esc(JSON.stringify(["read", lv, t.id]))}'>${t.img ? `<img src="/learn/img/${esc(t.img)}" alt="" loading="lazy" style="background:#EEF2F8">` : `<div style="height:8px"></div>`}<div class="b"><h3 class="mt0 de">${esc(t.title)}</h3><p class="muted mt0">${esc(lang === "de" ? "" : t[lang] || t.en)}</p><span class="pill">${t.words} ${L.words}</span> <span class="pill">${t.min} ${L.min}</span> <span class="pill">${NN(t, "q")} ${L.qs}</span>${got("read", t.id) ? ` <span class="pill" style="background:#E8F7EE">✓ ${P.read[t.id]}%</span>` : ""}</div></div>`).join("") + `</div>` + myWords(R);
        V.onclick = (e) => { onLv(e); }; return;
      }
      const t = R.texts.find((x) => x.id === id); if (!t) return views.read(lv);
      const W = /[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*/g, sv = P.words || {};
      const wrapW = (p) => esc(p).replace(W, (w) => { const k = R.forms[w] ?? R.forms[w.toLowerCase()]; return k == null ? w : `<w data-k="${k}"${sv[R.lex[k][0]] ? ' class="sv"' : ""}>${w}</w>`; });
      const wrap = (p) => split(p).map((x) => `<span class="sn">${wrapW(x)}</span>`).join(" ");
      V.innerHTML = top(`<span class="de">${esc(t.title)}</span>`, `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["read", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`) + lvid(t, t.vw) +
        `<div class="card" style="max-width:860px">${t.img ? `<img class="rdimg" src="/learn/img/${esc(t.img)}" alt="${esc(t.title)}">${cred(t.img)}` : ""}<p class="muted mt0">${esc(lang === "de" ? "" : t[lang] || t.en)} · <span class="pill de">${t.lv}</span> <span class="pill">${t.words} ${L.words}</span></p>
        <p class="small" style="background:#FFF8E1;border-radius:10px;padding:8px 12px">👆 ${L.tap}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px"><button type="button" class="btn navy sm" id="rdPlay">🔊 ${L.listen}</button><button type="button" class="btn soft sm" id="rdSlow">${L.slow}</button><button type="button" class="btn soft sm" id="rdStop">■ ${L.stop}</button>${goBtn(["dict", lv, t.id], "" + L.dict, "soft")}${goBtn(["speak", lv, t.id], "" + L.speakL, "soft")}</div>
        <div class="rd" lang="de">${t.paras.map((p) => `<p>${wrap(p)}</p>`).join("")}</div></div>
        ${(t.voc || []).length ? `<div class="card" style="max-width:860px;margin-top:12px"><h3 class="mt0">${L.vocT}</h3><p class="mt0">${goBtn(["words", t.lv, "t:" + t.id], "🃏 " + L.vocSet, "soft")}</p><table class="vtab">${t.voc.map((k) => { const e = R.lex[k]; return `<tr><td>${esc(e[0])} <span class="g">${esc(e[1])}</span></td><td>${esc(lang === "ar" ? e[2] : e[3])}</td></tr>`; }).join("")}</table></div>` : ""}
        ${(t.ex || []).length ? `<div class="card" style="max-width:860px;margin-top:12px"><h3 class="mt0">${L.exT}</h3><table class="vtab">${t.ex.map((e) => `<tr><td style="white-space:normal">${esc(e[0])}</td><td>${esc(lang === "ar" ? e[1] : e[2])}</td></tr>`).join("")}</table></div>` : ""}
        ${t.gram ? `<div class="card" style="max-width:860px;margin-top:12px;background:#F1F4FB"><b>📐 ${L.gramT}:</b> <span class="de" style="direction:ltr">${esc(t.gram)}</span></div>` : ""}
        <h3>${icon("checklist")} ${L.questions}</h3><div style="max-width:860px">${quiz(t.id, t.q, t.kx)}</div>`;
      wireQuiz(t.id, (s) => mark("read", t.id, Math.max(s, (P.read || {})[t.id] || 0)), { lv: t.lv, k: "read", id: t.id, version: t.quiz_version });
      const SN = [...V.querySelectorAll(".rd .sn")], cur = (i) => SN.forEach((x, j) => x.classList.toggle("cur", j === i));
      const read = (r) => speak(t.paras.map((p) => ["N", p]), r, { onPart: (i) => { cur(i); const e = SN[i]; if (e && e.getBoundingClientRect().bottom > innerHeight - 80) e.scrollIntoView({ block: "center", behavior: "smooth" }); }, onEnd: () => cur(-1) });
      $("#rdPlay").onclick = () => read(0.95); $("#rdSlow").onclick = () => read(0.7); $("#rdStop").onclick = () => { hush(); cur(-1); };
      V.onclick = (e) => { const w = e.target.closest("w"); if (w) sheet(R, +w.dataset.k, w); };
    },
    async write(lv, id) {
      css(); lv = myLv(lv); const Wd = await DD.on(data("writing")); await DD.on(cState(lv).catch(() => null));
      if (!id) {
        const T = Wd.tasks.filter((t) => t.lv === lv);
        V.innerHTML = top(L.write) + `<p class="muted">${L.writeX}</p><p class="muted" style="font-size:.85em">ⓘ ${L.wNote}</p>` + lvBar(lv, "write") +
          `<div class="card" style="margin-bottom:14px"><b>${L.steps}</b><ol style="margin:8px 0 0">${Wd.steps.map((s) => `<li>${esc(tx(s))}</li>`).join("")}</ol></div>` +
          `<div class="grid g2">` + T.map((t) => `<div class="card pc">${t.img ? `<img class="cpic" src="/learn/img/${esc(t.img)}" alt="" width="768" height="512" loading="lazy" decoding="async">` : pic(t.id)}<span class="pill de">${esc(t.exam)}</span> <span class="pill">${t.words[0]}–${t.words[1]} ${L.wc}</span> <span class="pill">${t.min} ${L.min}</span>${doneU(lv, "write", t.id) ? ` <span class="pill" style="background:#E8F7EE">✓${(P.write || {})[t.id] > 1 ? ` ${L.best}: ${P.write[t.id]}` : ""}</span>` : ""}<p class="de" style="margin:10px 0 6px;direction:ltr;text-align:left">${esc(t.t)}</p>${lang === "de" ? "" : `<p class="muted mt0">${esc(t.ar && lang === "ar" ? t.ar : "")}</p>`}${goBtn(["write", lv, t.id], L.open + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div>`;
        V.onclick = (e) => { onLv(e); }; return;
      }
      const t = Wd.tasks.find((x) => x.id === id); if (!t) return views.write(lv);
      let HW = hwOf(lv, "write", t.id); const open0 = HW && HW.st !== "pass";
      const key = "dd_wr_" + t.id; let txt = ""; try { txt = localStorage.getItem(key) || ""; } catch {}
      V.innerHTML = top(`<span class="de">${esc(t.exam)}</span>`, `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["write", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`) + lvid(t, t.voc, t.red.map((x) => [x])) +
        `<div class="grid g2 wt"><div><div class="card">${t.img ? `<img src="/learn/img/${esc(t.img)}" alt="" width="768" height="512" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 12px">` : ""}<h3 class="mt0">${L.task}</h3><div class="task">${esc(t.t)}</div>${lang === "ar" ? `<p class="muted">${esc(t.ar)}</p>` : ""}<b>${L.points}:</b><ul class="de" style="direction:ltr;text-align:left">${t.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        ${(t.voc || []).length ? `<div class="card" style="margin-top:12px"><h3 class="mt0">${L.wVoc}</h3><table class="vtab">${t.voc.map(([d, a, e]) => `<tr><td class="de" dir="ltr">${esc(d)}</td><td>${esc(lang === "ar" ? a : e)}</td></tr>`).join("")}</table></div>` : ""}<div class="card" style="margin-top:12px"><h3 class="mt0">${L.red}</h3>${t.red.map((r) => `<span class="chip" data-red="${esc(r)}">${esc(r)}</span>`).join("")}</div>
        <div class="card" style="margin-top:12px"><h3 class="mt0">${L.checklist}</h3>${t.check.map((c, i) => `<label style="display:flex;gap:8px;align-items:center;direction:ltr;text-align:left;font-family:var(--fl);margin:4px 0"><input type="checkbox"> ${esc(c)}</label>`).join("")}</div></div>
        <div><div class="card${HW ? " hwin" : ""}">${HW ? `<p class="mt0"><span class="pill chw">${esc(HI.tag)}</span>${open0 ? " " + esc(HI.wrX) : ""}</p>` : ""}<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"><b><span id="wc">0</span> ${L.wc} <span class="muted">(${L.target}: ${t.words[0]}–${t.words[1]})</span></b><button type="button" class="btn soft sm" id="wtT">⏱ ${L.timer} ${t.min}:00</button></div>
        <textarea id="wtx" lang="de" spellcheck="false" placeholder="${L.ownText}">${esc(txt)}</textarea>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn gold" id="wtS">${esc(open0 ? (["todo", "redo"].includes(HW.st) ? HI.wrB : HI.again) : L.send)}</button><button type="button" class="btn soft" id="wtM"${open0 && ["todo", "redo"].includes(HW.st) ? " hidden" : ""}>${L.showModel}</button>${open0 ? "" : `<button type="button" class="btn navy" id="wtTr">${icon("message-circle")} ${L.toTrainer}</button>`}</div><div id="wtR" aria-live="polite">${HW ? hwState(lv, HW) : ""}</div>
        <div class="card" style="margin-top:12px;background:#F8FAFD"><b>${L.selfT}</b><ul id="wtSelf" style="list-style:none;padding:0;margin:8px 0 0"></ul></div>
        <div id="wtMod" style="display:none" class="card"><h3 class="mt0">${L.model}</h3><div class="text" style="white-space:pre-wrap">${esc(t.model)}</div></div></div></div></div>`;
      const mail = /^(Liebe|Lieber|Hallo|Sehr geehrte|Hi)\b/.test(t.model.trim());
      const CONN = /\b(weil|dass|denn|deshalb|deswegen|obwohl|wenn|als|damit|trotzdem|außerdem|aber|sondern|darum|während|nachdem|bevor|ob)\b/gi;
      const self = () => {
        const v = ta.value.trim(), n = (v.match(/[A-Za-zÄÖÜäöüß0-9-]+/g) || []).length, lines = v.split(/\n+/).map((x) => x.trim()).filter(Boolean);
        const conn = new Set((v.match(CONN) || []).map((x) => x.toLowerCase())).size, need = t.lv === "A1" ? 1 : t.lv === "A2" ? 2 : 3;
        const sents = v.split(/(?<=[.!?])\s+/).filter((x) => /[A-Za-zÄÖÜäöüß]/.test(x)), caps = sents.every((x) => /^[„"(]?[A-ZÄÖÜ0-9]/.test(x.trim()));
        const R = [[n >= t.words[0] && n <= t.words[1] * 1.25, `${L.cWords}: \u2066${n} / ${t.words[0]}–${t.words[1]}\u2069`]];
        if (mail) R.push([/^(Liebe|Lieber|Hallo|Sehr geehrte|Guten Tag|Hi)\b/.test(lines[0] || ""), L.cHello], [/(Grüße|Grüßen|Gruß|Bis bald|Dein|Deine|Ihr|Ihre)\b/.test(lines.slice(-3).join(" ")), L.cBye]);
        R.push([conn >= need, `${L.cConn}: ${conn}`], [!!v && caps, L.cCaps]);
        $("#wtSelf").innerHTML = R.map(([ok, x]) => `<li style="margin:4px 0">${ok ? "✓" : "○"} ${esc(x).replace(/\(([^)]*)\)/g, '<bdi dir="ltr" class="de">($1)</bdi>')}</li>`).join("");
      };
      const ta = $("#wtx"), wc = () => { $("#wc").textContent = (ta.value.match(/[A-Za-zÄÖÜäöüß0-9-]+/g) || []).length; self(); try { localStorage.setItem(key, ta.value); } catch {} };
      ta.oninput = wc; wc();
      let tm = null; $("#wtT").onclick = (e) => { if (tm) { clearInterval(tm); tm = null; e.target.textContent = `⏱ ${L.timer} ${t.min}:00`; return; } let s = t.min * 60; tm = setInterval(() => { s--; e.target.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s <= 0) { clearInterval(tm); tm = null; e.target.textContent = "⏱ 0:00 ✓"; } }, 1000); };
      $("#wtM").onclick = () => { $("#wtMod").style.display = "block"; if (!HW && !got("write", t.id)) mark("write", t.id); };
      if ($("#wtTr")) $("#wtTr").onclick = async (e) => {
        if (ta.value.trim().length < 20) { ta.focus(); return; }
        e.target.disabled = true;
        const head = `${L.write}: ${t.exam} (${t.lv})\n${t.t.slice(0, 300)}\n\n`, r = await DD.post("/api/me/messages", { body: (head + ta.value.trim()).slice(0, 2000) }).catch(() => ({}));
        e.target.disabled = false; $("#wtR").innerHTML = r.ok ? `<p class="msg ok">${L.sentT}</p>` : `<p class="msg err">${esc(r.error || "✗")}</p>`; if (r.ok && !got("write", t.id)) mark("write", t.id);
      };
      let job = null;
      $("#wtS").onclick = async (e) => {
        if (ta.value.trim().length < 20) { if (open0) $("#wtR").innerHTML = `<div class="hwres bad" role="alert"><p>${esc(HI.less)}</p></div>`; ta.focus(); return; }
        if (HW && HW.st !== "pass") {   // the homework itself: handed in and marked here
          const b = $("#wtS"), text = ta.value.trim(); if (!job || job.text !== text) job = { text }; b.disabled = true;
          return handIn(lv, "write", HW, job, $("#wtR"), (ok, it) => { if (!b.isConnected) return; b.disabled = false; if (!ok) return; job = null; HW = it; b.textContent = it.st === "pass" ? L.send : HI.again; $("#wtM").hidden = false; });
        }
        if (!C.ai) { $("#wtR").innerHTML = `<p class="muted">${L.noAi}</p>`; return; }
        e.target.disabled = true; e.target.textContent = L.sending;
        const r = await DD.post("/api/ai/homework", { task: t.t + " " + t.points.join(" "), level: t.lv, text: ta.value, ref: t.id }).catch(() => ({}));
        e.target.disabled = false; e.target.textContent = L.send;
        $("#wtR").innerHTML = r.ok && r.ai && r.ai.writing ? DD.aiWriting(r.ai.writing) : `<p class="msg err">${esc(r.error || L.noAi)}</p>`;
        const sc = r.ok && r.ai && r.ai.writing && +r.ai.writing.score; if (!HW) mark("write", t.id, sc ? Math.max(sc, +(P.write || {})[t.id] || 0) : (P.write || {})[t.id] || 1);
      };
      V.onclick = (e) => { const c = e.target.closest("[data-red]"); if (!c) return; const s = ta.selectionStart ?? ta.value.length; ta.value = ta.value.slice(0, s) + (s && !/\s$/.test(ta.value.slice(0, s)) ? " " : "") + c.dataset.red + " " + ta.value.slice(s); wc(); ta.focus(); };
    },
    async prep(lv, testId) {
      css(); lv = myLv(lv); const E = await DD.on(data("exams")), X = (E.levels || {})[lv];
      // a level outside the plan: only the level bar with its lock card (the exam data of that level is not sent)
      if (!X) { V.innerHTML = top(L.prep + ` <span class="de">${lv}</span>`) + `<p class="muted">${L.prepX}</p>` + lvBar(lv, "prep"); V.onclick = (e) => { onLv(e); }; return; }
      // «mock» (older links, the homework plan) opens the exam in progress, else the first one not done yet
      if (testId === "mock") { const sts = Array.from({ length: MOCKS }, (_, i) => mockState(lv, i + 1)); let n = sts.findIndex((x) => x && x.started && !x.done) + 1 || sts.findIndex((x) => !x || !x.done) + 1 || 1; return mockExam(lv, false, n); }
      const mn = /^mock([1-4])$/.exec(testId || ""); if (mn) return mockExam(lv, false, +mn[1]);
      if (testId) {
        const t = (E.tests[lv] || []).find((x) => x.id === testId); if (!t) return views.prep(lv);
        V.innerHTML = top(`<span class="de">${esc(t.t)}</span>`, `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["prep", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`) +
          `<div style="max-width:860px">${t.passage ? `<article class="card" dir="ltr" lang="de" style="font-size:1.1em;line-height:1.8;margin-bottom:18px;border-inline-start:4px solid var(--gold)">${esc(t.passage)}</article>` : ""}${quiz(t.id, t.items.map(([q, o, a, x]) => ({ t: "mc", q, o, a, x })), t.kx)}</div>`;
        wireQuiz(t.id, (s) => mark("test", t.id, Math.max(s, (P.test || {})[t.id] || 0)), { lv, k: "test", id: t.id, version: t.quiz_version });
        V.onclick = null; return;
      }
      V.innerHTML = top(L.prep + ` <span class="de">${lv}</span>`) + `<p class="muted">${L.prepX}</p>` + lvBar(lv, "prep") +
        `<div class="card" id="mockCard" style="margin-bottom:14px;border:2px solid var(--gold);display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div style="flex:1;min-width:220px"><h3 class="mt0">📝 ${MX.t} <span class="de">${lv}</span></h3><p class="muted mt0" style="margin-bottom:0">${MX.x}</p><p class="small" style="margin:6px 0 0">${MODS.map((x) => `<b class="de">${x}</b> ${mockMin(lv)[x]} ${MX.min}`).join(" · ")}</p><p class="small" style="margin:6px 0 0"><b>${MX.four}</b> <span class="muted">${MX.notOff}</span></p></div>
          <div class="mkset" style="flex-basis:100%;display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${Array.from({ length: MOCKS }, (_, i) => { const no = i + 1, m = mockState(lv, no), b = mockBest(lv, no), run = m && m.started && !m.done;
            return `<button type="button" class="btn ${run ? "gold" : b != null ? "soft" : "navy"}" style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:56px" data-mock="${no}" data-lgo='${esc(JSON.stringify(["prep", lv, "mock" + no]))}'><b>${esc(MX.n(no))}</b><small>${run ? MX.resume : b != null ? `${MX.best}: ${b}%` : MX.start}</small></button>`; }).join("")}</div></div>` +
        `<div class="card" style="margin-bottom:14px"><h3 class="mt0 de">${esc(X.exam)}</h3><p class="muted mt0">${esc(tx(X.x))}</p><p class="small muted" style="margin:0">${esc(tx(E.note))}</p></div>` +
        `<h3>${icon("checklist")} ${L.parts}</h3><div class="grid g2">` + X.parts.map((p) => `<div class="card"><h3 class="mt0"><span class="de">${esc(p.m)}</span> <span class="pill">${p.min} ${L.min}</span></h3><ul class="de" style="direction:ltr;text-align:left;padding-inline-start:18px;margin:0 0 8px">${p.teile.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p style="margin:0;background:#FFF8E1;border-radius:10px;padding:8px 10px">${esc(tx(p.tip))}</p></div>`).join("") + `</div>` +
        (X.telc ? `<div class="card" style="margin-top:12px"><b class="de">telc</b>: ${esc(tx(X.telc))}</div>` : "") +
        `<h3>${icon("target")} ${L.tests}</h3><div class="grid g2">` + (E.tests[lv] || []).map((t) => `<div class="card"><h3 class="mt0 de">${esc(t.t)}</h3><p class="muted mt0">${NN(t, "items")} ${L.qs}${got("test", t.id) ? ` · ✓ ${P.test[t.id]}%` : ""}</p>${goBtn(["prep", lv, t.id], L.start + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div>` +
        `<h3>${icon("world")} ${L.official}</h3><div class="card rel">${X.official.map((o) => `<a href="${esc(o.u)}" target="_blank" rel="noopener" class="de" style="display:block;margin:6px 0">${esc(o.t)} ↗</a>`).join("")}</div>` +
        (X.kb ? `<div class="card" style="margin-top:12px"><h3 class="mt0">${icon("book-2")} ${L.kb}</h3><p class="de mt0">${esc(X.kb.t)}</p><a class="btn navy sm" href="${esc(booksTo("/band" + X.kb.band + "/"))}">${L.open} ↗</a></div>` : "") +
        `<h3>${icon("sparkles")} ${L.tips}</h3><div class="card"><ul style="margin:0">${E.general.map((g) => `<li>${esc(tx(g))}</li>`).join("")}</ul></div>`;
      V.onclick = (e) => { onLv(e); };
    },
    async fun(lv, id) {
      const plFor = (F, l) => { const c = (x) => { const [a, b] = (x.range || x.lv).split("–").map((q) => LV.indexOf(q)); return LV.slice(a, (b === undefined ? a : b) + 1); };   // a playlist marked "B2–C1" belongs to both levels
        return (F.playlists || []).filter((x) => l ? c(x).includes(l) : c(x).some(canSee)); };
      css(); const F = await DD.on(data("fun")), S = Object.fromEntries(F.series.map((s) => [s.id, s]));
      if (!id) {
        lv = LV.includes(lv) && canSee(lv) ? lv : "";
        const T = F.items.filter((t) => (!lv || t.lv === lv) && canSee(t.lv));
        V.innerHTML = top(L.fun) + `<p class="muted">${L.funX}</p>` +
          `<div class="card" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">${["", ...LV].map((l) => !l || canSee(l) ? `<button type="button" class="btn sm ${l === lv ? "gold" : "soft"}" data-lv="${l}" data-view="fun">${l || L.all}</button>` : `<button type="button" class="btn sm soft lvlock" disabled aria-disabled="true" title="${KX.lock}">🔒 ${l}</button>`).join("")}${LV.some((l) => !canSee(l)) ? `<a class="small" style="margin-inline-start:auto;align-self:center" href="#shop" data-go="shop">🔒 ${KX.go}</a>` : ""}</div>` +
          `<div class="card" style="margin-bottom:14px"><b>${L.how}:</b> ${esc(tx(F.how))}${(F.playlists || []).length ? `<p style="margin:10px 0 0"><button type="button" class="btn navy sm" id="plJump">▶ ${L.plT} (${plFor(F, lv).length})</button></p>` : ""}</div>` +
          F.series.map((s) => { const its = T.filter((t) => t.s === s.id); if (!its.length) return "";
            return `<h3>${icon("movie")} <span class="de">${esc(s.name)}</span> <span class="muted" style="font-weight:400">· ${esc(tx(s.kind))}</span></h3><p class="muted mt0">${esc(tx(s.x))}</p><div class="grid g2" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">` +
              its.map((t) => `<div class="card tcard" role="button" tabindex="0" data-lgo='${esc(JSON.stringify(["fun", lv, t.id]))}'>${t.yt ? `<img src="https://i.ytimg.com/vi/${esc(t.yt)}/mqdefault.jpg" alt="" loading="lazy">` : `<div aria-hidden="true" style="aspect-ratio:16/9;display:grid;place-items:center;font-size:34px;background:linear-gradient(135deg,#1E2A44,#3A4C75)">🔒</div>`}<div class="b"><b class="de">${esc(t.t)}</b><br><span class="pill de">${t.lv}</span> <span class="pill">${esc(t.len)}</span>${got("fun", t.id) ? ' <span class="pill" style="background:#E8F7EE">✓</span>' : ""}</div></div>`).join("") + `</div>`; }).join("") +
          (plFor(F, lv).length ? `<h3 id="plH">${icon("player-play")} ${L.plT}</h3><p class="muted mt0">${L.plX}</p><div class="grid g2" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">` +
            plFor(F, lv).map((x) => `<div class="card tcard pl" role="button" tabindex="0" data-lgo='${esc(JSON.stringify(["fun", lv, x.id]))}'><img src="https://i.ytimg.com/vi/${esc(x.img)}/mqdefault.jpg" alt="" loading="lazy"><div class="b"><b class="de">${esc(x.t)}</b><br><span class="pill de">${x.range || x.lv}</span> <span class="pill">▶ ${x.vids ? x.vids.length + " " + L.plV : x.pl ? L.plN : "1h"}</span>${got("fun", x.id) ? ' <span class="pill" style="background:#E8F7EE">✓</span>' : ""}<p class="small muted" style="margin:6px 0 0">${esc(tx(x.x))}</p></div></div>`).join("") + `</div>` : "");
        V.onclick = (e) => { onLv(e); }; if ($("#plJump")) $("#plJump").onclick = () => $("#plH").scrollIntoView({ behavior: "smooth" }); return;
      }
      const pl = (F.playlists || []).find((x) => x.id === id);
      if (pl) {
        V.innerHTML = top(`<span class="de">${esc(pl.t)}</span>`, `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["fun", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`) +
          `<div style="max-width:960px">${ytBox(plSrc(pl, 0), pl.t)}${plParts(pl)}
          <p class="muted small"><span class="pill de">${pl.range || pl.lv}</span></p>
          <div class="card"><p class="mt0">${esc(tx(pl.x))}</p><p class="mt0">${L.plTip}</p><button type="button" class="btn ${got("fun", pl.id) ? "soft" : "gold"}" id="plOk">${L.plDone}</button> ${goBtn(["words", lv], "⭐ " + L.vocab, "soft")}</div></div>`;
        $("#plOk").onclick = (e) => { mark("fun", pl.id); tick(); e.target.className = "btn soft"; }; wireCC();
        document.querySelectorAll("[data-plpart]").forEach((b) => (b.onclick = () => { const f = $("#ytF"), n = +b.dataset.plpart; if (f) f.src = plSrc(pl, n) + "&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de&enablejsapi=1&origin=" + encodeURIComponent(location.origin); document.querySelectorAll("[data-plpart]").forEach((x) => (x.className = "btn sm " + (x === b ? "gold" : "soft"))); }));
        V.onclick = null; return;
      }
      const t = F.items.find((x) => x.id === id); if (!t) return views.fun(lv); const s = S[t.s];
      V.innerHTML = top(`<span class="de">${esc(s.name)} · ${esc(t.t)}</span>`, `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["fun", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`) +
        `<div class="grid g2"><div>${ytBox("https://www.youtube-nocookie.com/embed/" + t.yt, t.t)}
        <div class="card"><h3 class="mt0">👀 ${L.watchT}</h3><p class="mt0">${esc(tx(t.task))}</p></div></div>
        <div><div class="card"><h3 class="mt0">${L.wordsT}</h3><p class="mt0"><button type="button" class="btn gold sm" data-saveall="1">${L.saveAll}</button> <span class="small muted" id="saR"></span></p><table class="tb" style="width:100%">${t.words.map(([de, ar, en]) => `<tr><td class="de" style="direction:ltr;text-align:left"><b>${esc(de)}</b> <button type="button" class="btn soft sm" data-say="${esc(de)}" aria-label="${L.say}" style="padding:2px 8px">🔊</button> <button type="button" class="btn soft sm" data-svw='${esc(JSON.stringify([de, ar, en]))}' style="padding:2px 8px">${(P.words || {})[de] ? "★" : "☆"} ${L.saveW}</button></td><td>${esc(lang === "ar" ? ar : en)}</td></tr>`).join("")}</table></div>
        <h3>${L.qT}</h3>${quiz(t.id, t.q.map(([q, o, a]) => ({ t: "mc", q, o, a })), t.kx)}</div></div>`;
      wireQuiz(t.id, () => mark("fun", t.id), { lv: t.lv || lv, k: "fun", id: t.id, version: t.quiz_version }); wireCC();
      V.onclick = (e) => { const b = e.target.closest("[data-say]"); if (b) return speak(b.dataset.say, 0.85);
        if (e.target.closest("[data-saveall]")) { const n = saveAll(t.words); $("#saR").textContent = L.savedAll(n); document.querySelectorAll("[data-svw]").forEach((v) => (v.textContent = "★ " + L.saveW)); return; }
        const v = e.target.closest("[data-svw]"); if (!v) return; const [de, ar, en] = JSON.parse(v.dataset.svw); P.words = P.words || {}; P.words[de] = P.words[de] ? 0 : ["", ar, en]; save(); v.textContent = (P.words[de] ? "★ " : "☆ ") + L.saveW; };
    },
    async words(lv, mode) {
      css(); await DD.on(ready); lv = myLv(lv); const D = deck(), du = D.filter(isDue), learned = D.filter((w) => w.s.b >= 5).length;
      const back = `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["words", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`;
      const mean = (w) => (lang === "ar" ? w.ar || w.en : w.en || w.ar);
      if (!mode) {
        // «add words» buttons only for levels whose word lists this student can load (the data follows the plan): UI-15
        const F0 = await DD.on(data("fun").catch(() => ({}))), SL = LV.filter((l) => ((F0 && F0.items) || []).some((x) => x.lv === l && (x.words || []).length));
        V.innerHTML = top(L.vocab) + `<p class="muted">${L.wordsX}</p>` +
          `<div class="card" style="margin-bottom:14px;display:flex;justify-content:space-around;text-align:center;gap:8px">${[[du.length, L.due], [D.length, L.total], [learned, L.learned]].map(([n, t]) => `<div><b style="font-size:28px;display:block">${n}</b><span class="muted small">${t}</span></div>`).join("")}</div>` +
          (D.length ? `<div class="card" style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">${du.length ? goBtn(["words", lv, "cards"], `${L.review} (${du.length})`) + goBtn(["words", lv, "type"], `${L.typeIt}`, "navy") : `<span>${L.noneDue}</span> ` + goBtn(["words", lv, "all"], L.practiceAll, "navy")}</div>` : `<div class="card" style="margin-bottom:14px"><p class="mt0">${L.emptyW}</p></div>`) +
          (SL.length ? `<div class="card" style="margin-bottom:14px;display:flex;gap:6px;flex-wrap:wrap">${SL.map((l) => `<button type="button" class="btn soft sm" data-starter="${l}">＋ ${L.starter(l)}</button>`).join("")}</div>` : "") +
          (D.length ? `<div class="card" style="margin-bottom:14px"><button type="button" class="btn navy sm" id="wAnki">${L.anki}</button> <span class="small muted">${L.ankiX}</span></div>` : "") +
          (D.length ? `<div class="card"><table class="tb" style="width:100%">${D.sort((a, b) => (a.s.d || 0) - (b.s.d || 0)).map((w) => `<tr><td class="de" style="direction:ltr;text-align:left"><b>${esc(w.de)}</b>${w.g ? `<br><small class="muted">${esc(w.g)}</small>` : ""}</td><td>${esc(mean(w))}</td><td style="white-space:nowrap"><span class="dots" title="${w.s.b}/6">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${w.s.b >= i ? "on" : ""}" style="width:8px;height:8px;margin:0 1px"></i>`).join("")}</span></td></tr>`).join("")}</table></div>` : "");
        if ($("#wAnki")) $("#wAnki").onclick = () => {
          const cl = (x) => String(x || "").replace(/[\t\r\n]+/g, " ").trim();
          const rows = D.map((w) => [cl(w.de), cl([w.ar, w.en].filter(Boolean).join(" – ")), cl(w.g)].join("\t"));
          const txt = "#separator:tab\n#html:false\n#notetype:Basic (and reversed card)\n#deck:dabei Deutsch\n#columns:Deutsch\tBedeutung\tGrammatik\n" + rows.join("\n") + "\n";
          const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" })); a.download = "dabei-deutsch-woerter.txt"; document.body.appendChild(a); a.click(); a.remove();
        };
        V.onclick = async (e) => { const b = e.target.closest("[data-starter]"); if (!b) return; const F = await data("fun"); P.words = P.words || {}; let n = 0;
          for (const it of F.items.filter((x) => x.lv === b.dataset.starter)) for (const [de, ar, en] of it.words) if (!P.words[de] && n < 15) { P.words[de] = ["", ar, en]; n++; }
          if (n) save();
          // say what happened: n words added, or none because they are all in the list already (UI-15)
          await DD.on(views.words(lv)); const c = V.querySelector("[data-starter]"); if (c) c.parentElement.insertAdjacentHTML("afterend", `<p class="small muted" role="status" style="margin:-6px 0 14px">${n ? "＋ " + L.vocAdd(n) : L.starterNone}</p>`); };
        return;
      }
      let Q, vocSet = null;
      if (/^t:/.test(mode)) {   // vocabulary set of one reading text: add its key words to the deck, then flash cards with exactly these words
        const R = await DD.on(data("reading")), t = R.texts.find((x) => x.id === mode.slice(2)); if (!t) return views.words(lv);
        P.words = P.words || {}; let n = 0; const set = new Set();
        for (const k of t.voc || []) { const e = R.lex[k]; if (!e) continue; set.add(e[0]); if (!P.words[e[0]]) { P.words[e[0]] = [e[1], e[2], e[3]]; n++; } }
        save(); vocSet = t.id; mode = "cards";   // the set counts as done only after going through all its cards (audit #79)
        Q = deck().filter((w) => set.has(w.de)).sort(() => Math.random() - 0.5);
        if (n) setTimeout(() => { const h = V.querySelector(".fc"); if (h) h.insertAdjacentHTML("beforebegin", `<p class="small muted" style="text-align:center">＋ ${L.vocAdd(n)}</p>`); }, 0);
      } else Q = (mode === "all" ? D : du).sort(() => Math.random() - 0.5).slice(0, 20);
      let done = 0, right = 0;
      const grade = (w, ok) => { const s = { ...w.s }; s.b = ok ? Math.min(6, (s.b || 0) + 1) : 0; s.d = Date.now() + IV[s.b]; s.t = Date.now(); (P.srs = P.srs || {})[w.de] = s; save(); };
      const norm = (x) => x.trim().replace(/\s+/g, " ").replace(/[.!?]$/, "");
      const card = () => {
        const w = Q[0];
        if (!w) { if (done) tick(); if (vocSet && done && !got("voc", vocSet)) mark("voc", vocSet); /* practice record only: the course counts the set once the server vocabulary quiz is passed */ save(); V.innerHTML = top(L.vocab, back) + `<div class="card fc"><div class="done-ic" aria-hidden="true">✓</div><h3>${L.finished}</h3><p>${L.result(right, done)}</p>${goBtn(["words", lv], L.back, "navy")}</div>`; V.onclick = null; if (vocSet && cOn(lv)) vocCheck(lv, vocSet); return; }
        const prog = `<p class="muted small" style="text-align:center"><bdi dir="ltr">${done + 1} / ${done + Q.length}</bdi></p>`;
        if (mode === "type") {
          V.innerHTML = top(L.typeIt, back) + prog + `<div class="card fc">${wpic(w.de, w.en)}<div class="m">${esc(mean(w))}</div>${w.g ? `<div class="g">${esc(w.g.replace(new RegExp(w.de.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), "…"))}</div>` : ""}<input id="wIn" class="dinp" style="margin-top:14px;text-align:center" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deutsch…"><div id="wFb" style="margin-top:12px;min-height:30px"></div><button type="button" class="btn gold" id="wChk">${L.check}</button></div>`;
          const inp = $("#wIn"); inp.focus();
          const chk = () => { if ($("#wChk").dataset.next) { Q.shift(); done++; return card(); }
            const a = norm(inp.value), art = (w.g.match(/^(der|die|das)\s/) || [])[1], C2 = [w.de, art ? art + " " + w.de : null].filter(Boolean).map(norm), ok = C2.some((x) => x.toLowerCase() === a.toLowerCase());
            const exact = ok && C2.includes(a);
            grade(w, ok); if (ok) right++; else Q.push(Q[0]);
            $("#wFb").innerHTML = (ok ? `<b style="color:#1E7A4F">✓ ${esc(art ? art + " " + w.de : w.de)}</b>` + (!exact ? `<br><small class="muted">${L.wrongCase}</small>` : art && a.toLowerCase() === w.de.toLowerCase() ? `<br><small class="muted">${L.art}: ${esc(art + " " + w.de)}</small>` : "") : `<b style="color:#C62828">✗ ${esc(art ? art + " " + w.de : w.de)}</b>`);
            speak(art ? art + " " + w.de : w.de, 0.85); $("#wChk").textContent = L.cont + (lang === "ar" ? " ←" : " →"); $("#wChk").dataset.next = "1"; };
          $("#wChk").onclick = chk; inp.onkeydown = (e) => { if (e.key === "Enter") chk(); };
        } else {
          V.innerHTML = top(L.review, back) + prog + `<div class="card fc">${wpic(w.de, w.en)}<div class="de1" lang="de">${esc(w.de)}</div>${w.g ? `<div class="g">${esc(w.g)}</div>` : ""}<p><button type="button" class="btn soft sm" id="wSay">🔊 ${L.say}</button></p><p class="small muted" style="margin:0 0 8px">👆 ${L.fcHint}</p><div id="wM" style="display:none"><div class="m">${esc(mean(w))}</div>${lang !== "en" && w.en ? `<div class="g">${esc(w.en)}</div>` : ""}<p style="display:flex;gap:8px;justify-content:center;margin-top:16px"><button type="button" class="btn soft" id="wNo">${L.forgot}</button><button type="button" class="btn gold" id="wOk">${L.knew}</button></p></div><button type="button" class="btn navy" id="wShow">${L.show}</button></div>`;
          speak(w.de, 0.85);
          $("#wSay").onclick = () => speak(w.de, 0.85);
          $("#wShow").onclick = (e) => { $("#wShow").style.display = "none"; const m = $("#wM"); m.style.display = "block"; m.animate && m.animate([{ transform: "rotateX(90deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" }); };
          // flashcard: tap the card or press space to flip; → / 1 = I knew it, ← / 2 = not yet
          V.querySelector(".fc").onclick = (e) => { if (!e.target.closest("button") && $("#wShow").style.display !== "none") $("#wShow").click(); };
          document.onkeydown = (e) => { if (!$("#wShow")) return (document.onkeydown = null); if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
            if (e.key === " " && $("#wShow").style.display !== "none") { e.preventDefault(); $("#wShow").click(); }
            else if ($("#wM").style.display === "block" && (e.key === "ArrowRight" || e.key === "1")) $("#wOk").click();
            else if ($("#wM").style.display === "block" && (e.key === "ArrowLeft" || e.key === "2")) $("#wNo").click(); };
          $("#wOk").onclick = () => { grade(w, true); right++; done++; Q.shift(); card(); };
          $("#wNo").onclick = () => { grade(w, false); done++; Q.push(Q.shift()); if (Q.filter((x) => x === w).length > 1) Q.pop(); card(); };
        }
        V.onclick = null;
      };
      card();
    },
    async gram(lv, id) {
      css(); lv = myLv(lv); const G = await DD.on(data("grammar")), R = await DD.on(data("reading")), PG = P.gram || {};
      const ttl = (g) => lang === "de" ? g.de : `<span class="de">${esc(g.de)}</span> <span class="muted small">· ${esc(g[lang] || g.en)}</span>`;
      if (!id) {
        const T = G.topics.filter((g) => g.lv === lv), weak = T.filter((g) => PG[g.id] > 1 && PG[g.id] < 70);
        V.innerHTML = top(L.gram) + `<p class="muted">${L.gramX}</p>` + lvBar(lv, "gram") + (weak.length ? `<div class="card" style="margin-bottom:12px;border-inline-start:4px solid var(--gold)"><b>${L.gRev}</b><div class="it" style="margin-top:8px">${weak.map((g) => goBtn(["gram", lv, g.id], `${esc(g.de)} · ${PG[g.id]}%`, "soft")).join("")}</div></div>` : "") +
          `<div class="grid g2">` + T.map((g, i) => `<div class="card pc">${pic(g.id)}<span class="pill">${i + 1}</span>${PG[g.id] ? ` <span class="pill" style="background:${PG[g.id] >= 70 ? "#E8F7EE" : "#FFF4E0"}">${PG[g.id] > 1 ? PG[g.id] + "%" : "✓"}</span>` : ""}<h3 style="margin:8px 0 4px">${ttl(g)}</h3><p class="muted mt0 small">${NN(g, "q")} ${L.qs} · ${NN(g, "v")} </p>${goBtn(["gram", lv, g.id], L.open + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div>`;
        V.onclick = (e) => { onLv(e); }; return;
      }
      const g = G.topics.find((x) => x.id === id); if (!g) return views.gram(lv);
      // the rule in a real text, inside the lesson: the passage with the words of the rule marked; the whole text opens under it and closes again to the same place
      const GP = { ar: { x: "الكلمات الملوّنة هي القاعدة نفسها داخل نص حقيقي.", from: "من نص", own: "مثال:", all: "النص كاملًا", hide: "أغلق النص", done: "تمام، قرأته", say: "استمع" }, en: { x: "The coloured words are the rule itself, inside a real text.", from: "From the text", own: "Example:", all: "Whole text", hide: "Close the text", done: "OK, I have read it", say: "Listen" }, de: { x: "Die farbigen Wörter sind die Regel selbst, in einem echten Text.", from: "Aus dem Text", own: "Beispiel:", all: "Ganzer Text", hide: "Text schließen", done: "Fertig gelesen", say: "Anhören" } }[lang];
      const plHtml = (p) => esc(p).replace(/\[\[/g, "<mark>").replace(/\]\]/g, "</mark>"), plIn = (para, m) => { let r = m.replace(/ …$/, ""), k = para.indexOf(r.replace(/\[\[|\]\]/g, "")); if (k < 0) { r = r.replace(/^(\[*)(.)/, (_, a, b) => a + b.toLowerCase()); k = para.indexOf(r.replace(/\[\[|\]\]/g, "")); } if (k < 0) return esc(para); const n = r.replace(/\[\[|\]\]/g, "").length; return esc(para.slice(0, k)) + `<span class="gph">${plHtml(r)}</span>` + esc(para.slice(k + n)); };
      const T = G.topics.filter((x) => x.lv === g.lv), k = T.indexOf(g), nx = T[k + 1];
      const bk = await DD.on(gramBook(g.id, g.lv).catch(() => ""));
      V.innerHTML = top(ttl(g), `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["gram", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`) +
        `<div class="card">${pic(g.id).replace('class="cpic"', 'class="cpic" style="width:100%;height:auto;aspect-ratio:9/5;object-fit:cover;border-radius:14px;margin:0 0 14px"')}<h3 class="mt0">${L.gRule}</h3><p style="font-size:1.05em;line-height:1.8">${esc(lang === "ar" ? g.r.ar : g.r.en)}</p></div>
        <style>.gsay{border:0;background:#EEF2FA;border-radius:10px;min-width:40px;min-height:40px;font-size:17px;cursor:pointer;vertical-align:middle;margin:2px 6px 2px 0}.gpl{border:1px solid var(--line,#DCE3EF);border-radius:14px;padding:12px 14px;margin-top:10px}.gpl p.de{font-size:1.08em;line-height:1.9;margin:0 0 8px;text-align:left}.gpl mark{background:#FFE9A8;color:#3A2A00;border-radius:6px;padding:1px 4px;font-weight:700}.gpf{display:flex;gap:6px 10px;align-items:center;flex-wrap:wrap;margin:0}.gpf span{flex:1 1 140px}.gpa{border-top:1px dashed #C9D3E4;margin-top:12px;padding-top:10px}.gpa h4{margin:0 0 8px;text-align:left}.gph{background:#FFF7DB;border-radius:6px}.gnext .btn,.it .btn{white-space:normal;text-align:start;max-width:100%}@media (max-width:640px){.gtab tr:first-child{display:none}.gtab tr{display:block;border-bottom:1px solid #E6EAF0;padding:4px 0}.gtab,.gtab tbody{display:block;width:100%}.gtab td{display:block;border:0;white-space:normal!important;overflow-wrap:anywhere}.gtab td[data-h]::before{content:attr(data-h);display:block;font-size:.75em;color:var(--muted);font-family:var(--fb)}}</style><div class="card" style="margin-top:12px"><h3 class="mt0">${L.gForms}</h3><div><table class="vtab gtab"><tr><th>${L.gAff}</th><th>${L.gNeg}</th><th>${L.gQ}</th></tr>${g.f.map((r) => `<tr>${r.map((c, j) => `<td class="de" dir="ltr" data-h="${[L.gAff, L.gNeg, L.gQ][j]}">${c === "–" ? "" : `<button type="button" class="gsay" data-say="${esc(c)}">🔊</button> ${esc(c)}`}</td>`).join("")}</tr>`).join("")}</table></div></div>
        <div class="card" style="margin-top:12px"><h3 class="mt0">${L.gMist}</h3>${g.x.map(([w, r, a, e]) => `<div style="margin:8px 0;padding:8px 10px;background:#FBF7F2;border-radius:10px"><span class="de" dir="ltr" style="color:#B42318;text-decoration:line-through">${esc(w)}</span> → <b class="de" dir="ltr" style="color:#1E7A4F">${esc(r)}</b><div class="small muted">${esc(lang === "ar" ? a : e)}</div></div>`).join("")}</div>
        ${g.v.length ? `<div class="card" style="margin-top:12px"><h3 class="mt0">${L.gVid}</h3><div class="grid g2">${g.v.map((v) => `<div><button type="button" class="gvp" data-id="${esc(v.y)}" aria-label="▶ ${esc(v.t)}" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:10px;cursor:pointer;background:#111 url(https://i.ytimg.com/vi/${esc(v.y)}/mqdefault.jpg) center/cover;color:#fff;font-size:30px">▶</button><p class="de small" style="margin:6px 0 0"><b>${esc(v.t)}</b><br><span class="muted">${esc(v.ch)} · ${esc(v.d)}</span></p></div>`).join("")}</div></div>` : ""}
        ${bk}<h3>${L.gEx}</h3>${quiz("g-" + g.id, g.q, g.kx)}
        ${(g.pl || []).length ? `<div class="card" id="gPl" style="margin-top:12px"><h3 class="mt0">${L.gUse}</h3><p class="muted mt0">${GP.x}</p>${g.pl.map((x, i) => { const t = x.id && R.texts.find((y) => y.id === x.id && y.paras && y.paras.length && !y.lock); return `<div class="gpl"><p class="de" lang="de" dir="ltr">${plHtml(x.p)}</p><p class="gpf"><button type="button" class="gsay" data-say="${esc(x.p.replace(/\[\[|\]\]/g, ""))}" aria-label="${GP.say}">🔊</button><span class="muted small">${x.id ? GP.from : GP.own} <bdi class="de">${esc(x.t)}</bdi></span>${t ? `<button type="button" class="btn soft sm" data-pl="${i}" aria-expanded="false">${GP.all}</button>` : ""}</p>${t ? `<div class="gpa" hidden><h4 class="de" dir="ltr">${esc(t.title)}</h4>${t.paras.map((p) => `<p class="de" lang="de" dir="ltr">${plIn(p, x.p)}</p>`).join("")}<button type="button" class="btn gold sm" data-plx="${i}">✓ ${GP.done}</button></div>` : ""}</div>`; }).join("")}</div>` : ""}
        ${nx ? `<p class="gnext" style="margin-top:14px">${goBtn(["gram", lv, nx.id], esc(nx.de) + (lang === "ar" ? " ←" : " →"), "navy")}</p>` : ""}`;
      wireQuiz("g-" + g.id, (sc) => { mark("gram", g.id, Math.max(sc, PG[g.id] || 0)); }, { lv: g.lv, k: "gram", id: g.id, version: g.quiz_version });
      V.onclick = (e) => {
        const b = e.target.closest("[data-say]"); if (b) return speak(b.dataset.say, 0.9);
        const o = e.target.closest("[data-pl],[data-plx]"); if (o) { const c = o.closest(".gpl"), a = c.querySelector(".gpa"), h = c.querySelector("[data-pl]"), on = !!o.dataset.pl && a.hidden; a.hidden = !on; h.setAttribute("aria-expanded", String(on)); h.textContent = on ? GP.hide : GP.all;
          const y = on ? a.querySelector(".gph") || a : c; if (on || c.getBoundingClientRect().top < 70) y.scrollIntoView({ block: on ? "center" : "nearest" }); if (!on) { c.scrollIntoView({ block: "center" }); h.focus({ preventScroll: true }); } return; }
        const v = e.target.closest(".gvp"); if (!v) return;
        const fr = document.createElement("iframe"); fr.className = "ytbox"; fr.src = `https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de`;
        fr.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; fr.allowFullscreen = true; fr.title = v.getAttribute("aria-label"); fr.style.cssText = "display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:10px"; v.replaceWith(fr);
      };
    },
    async speak(lv, id) {
      css(); await DD.on(ready); lv = myLv(lv); const R = await DD.on(data("reading")), SP = await DD.on(data("speaking").catch(() => ({ units: [] }))); await DD.on(cState(lv).catch(() => null));
      if (id && id.startsWith("s-")) return spUnit(lv, SP.units.find((u) => u.id === id));
      if (!id) {
        const T = R.texts.filter((t) => t.lv === lv), U = SP.units.filter((u) => u.lv === lv);
        V.innerHTML = top(L.speakL) + `<p class="muted">${L.spCurX}</p>` + lvBar(lv, "speak") + `<h3>${L.spCur}</h3><div class="grid g2" style="margin-bottom:18px">` + U.map((u) => `<div class="card pc">${u.img ? `<img class="cpic" src="/learn/img/${esc(u.img)}" alt="" width="768" height="512" loading="lazy" decoding="async">` : pic(u.id)}<span class="pill">${esc(L.spKinds[u.kind] || u.kind)}</span>${doneU(lv, "speak", u.id) ? ' <span class="pill" style="background:#E8F7EE">✓</span>' : ""}<h3 class="de" style="margin:8px 0 4px">${esc(u.title)}</h3><p class="muted mt0 small de">${esc(u.exam)}</p>${goBtn(["speak", lv, u.id], "" + L.open + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div><h3>${L.spRep}</h3><p class="muted">${L.speakX}</p><div class="grid g2">` + T.map((t) => t.lock ? lockT(lv, t) : `<div class="card"><h3 class="mt0 de">${esc(t.title)}</h3><p class="muted mt0">${sents(t).length} ${L.sents}${got("speak", t.id) ? ` · ✓ ${P.speak[t.id]}%` : ""}</p>${goBtn(["speak", lv, t.id], "" + L.go + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div>`;
        V.onclick = (e) => { onLv(e); }; return;
      }
      const t = R.texts.find((x) => x.id === id); if (!t) return views.speak(lv); if (t.lock) return lockGo("speak", lv, id);
      const S = sents(t), sc = [], said = [], SR = window.SpeechRecognition || window.webkitSpeechRecognition; let i = 0, rec = null;
      const back = `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["speak", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`;
      const step = () => {
        if (rec) { try { rec.abort(); } catch {} rec = null; }
        if (i >= S.length) { const p = Math.round(sc.reduce((a, b) => a + b, 0) / Math.max(1, sc.length)); mark("speak", t.id, Math.max(p, (P.speak || {})[t.id] || 0)); work("speak", lv, t.id, p, { q: said.filter(Boolean) });
          V.innerHTML = top(`<span class="de">${esc(t.title)}</span>`, back) + `<div class="card fc"><div class="done-ic" aria-hidden="true">✓</div><h3 id="spEnd">${L.speakDone(p)}</h3>${goBtn(["speak", lv, t.id], L.again, "soft")} ${goBtn(["read", lv, t.id], L.read, "navy")}</div>`; V.onclick = null; return; }
        const s = S[i];
        V.innerHTML = top(`${L.speakL} · <span class="de">${esc(t.title)}</span>`, back) + `<div class="card" style="max-width:760px"><p class="muted mt0">${L.sentence(i + 1, S.length)}</p>${bar(Math.round((i / S.length) * 100))}
          <p class="small" style="margin:14px 0 4px">${L.readIt}</p><p id="spS" class="df" lang="de" style="background:#F6F8FC;border-radius:10px;padding:10px 14px;margin:0">${esc(s)}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:14px 0"><button type="button" class="btn soft" id="spP">🔊 ${L.play}</button><button type="button" class="btn soft" id="spSl">${L.slow}</button>${SR ? `<button type="button" class="btn gold" id="spT">${L.talk}</button>` : ""}</div>
          ${SR ? "" : `<p class="small muted">${L.noSR}</p><div style="display:flex;gap:6px;flex-wrap:wrap">${L.selfR.map((x, k) => `<button type="button" class="btn soft sm" data-self="${[100, 60, 30][k]}">${x}</button>`).join("")}</div>`}
          <div id="spR" class="df" style="margin:12px 0"></div><button type="button" class="btn navy" id="spN" style="display:none">${i + 1 < S.length ? L.nextS + (lang === "ar" ? " ←" : " →") : L.done + " ✓"}</button></div>`;
        const done = (p, html, heard) => { sc[i] = p; said[i] = [s, heard || "", p >= 80, s]; $("#spR").innerHTML = html + ` <b style="font-family:var(--fb)">· ${p}%</b>`; $("#spN").style.display = ""; };
        $("#spP").onclick = () => speak(s, 0.85); $("#spSl").onclick = () => speak(s, 0.6); $("#spN").onclick = () => { i++; step(); };
        if (SR) $("#spT").onclick = (e) => {
          hush();
          rec = new SR(); if (window.DRec) DRec.sr = rec; rec.lang = "de-DE"; rec.interimResults = false; rec.maxAlternatives = 1; e.target.disabled = true; e.target.textContent = L.listening;
          rec.onresult = (ev) => { if (!e.target.isConnected) return; const said = ((ev.results[0] || [])[0] || {}).transcript || ""; const r = cmpWords(s, said, true); done(r.p, `<small class="muted">${L.heard}: <bdi dir="ltr" lang="de">„${esc(said)}“</bdi></small><br>` + r.html, said); };
          rec.onerror = () => {}; rec.onend = () => { e.target.disabled = false; e.target.textContent = L.talk; };
          try { rec.start(); } catch { e.target.disabled = false; e.target.textContent = L.talk; }
        };
        V.onclick = (e) => { const b = e.target.closest("[data-self]"); if (b) done(+b.dataset.self, ""); };
      };
      step();
    },
    async hear(lv, id) {
      css(); await DD.on(ready); lv = myLv(lv); const H = await DD.on(data("listening"));
      if (!id) {
        const T = H.items.filter((t) => t.lv === lv);
        V.innerHTML = top(L.hear) + `<p class="muted">${L.hearX}</p>` + lvBar(lv, "hear") + `<div class="card" style="margin-bottom:14px"><b>${L.how}:</b> ${esc(tx(H.how))}</div><div class="grid g2">` +
          T.map((t) => `<div class="card pc">${pic(t.id)}<h3 class="mt0 de">${KIND[t.kind] || ""} ${esc(t.t)}</h3>${t.kind ? `<span class="pill">${esc(L.kinds[t.kind] || t.kind)}</span> ` : ""}<p class="muted mt0">${esc(tx(t.sit))}</p><p class="small muted">${NN(t, "lines")} ${L.linesN} · ${NN(t, "q")} ${L.qs}${got("hear", t.id) ? ` · ✓ ${P.hear[t.id]}%` : ""}</p>${goBtn(["hear", lv, t.id], L.go + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div>`;
        V.onclick = (e) => { onLv(e); }; return;
      }
      const d = H.items.find((x) => x.id === id); if (!d) return views.hear(lv);
      const back = `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["hear", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`;
      const lineOf = d.lines.flatMap(([, t], i) => split(t).map(() => i));
      V.innerHTML = top(`<span class="de">${esc(d.t)}</span>`, back) + lvid(d, d.words) + `<div class="grid g2"><div>
        <div class="card"><p class="mt0">${d.kind ? `<span class="pill">${KIND[d.kind] || ""} ${esc(L.kinds[d.kind] || d.kind)}</span> ` : ""}<b>${L.sitT}:</b> ${esc(tx(d.sit))}</p>${d.pre ? `<div style="background:#FFF8E1;border-radius:10px;padding:8px 12px;margin-bottom:8px"><b>${L.preT}:</b> ${esc(txa(d.pre))}</div>` : ""}<p class="small muted mt0">${L.hearTip}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn navy" id="hP">🔊 ${L.play}</button><button type="button" class="btn soft" id="hS">${L.slow}</button><button type="button" class="btn soft" id="hX">■ ${L.stop}</button><label class="small" style="display:inline-flex;gap:4px;align-items:center">${L.speedT} <select id="hR" class="inp" style="width:auto;padding:4px 6px">${[0.7, 0.85, 1, 1.15].map((r) => `<option value="${r}"${r === 1 ? " selected" : ""}>${r}×</option>`).join("")}</select></label><button type="button" class="btn soft sm" id="hT">${L.trans}</button></div>
          <div id="hTx" class="rd" lang="de" style="display:none;margin-top:12px;font-size:17px">${d.lines.map(([w, t], i) => `<p class="sn" data-l="${i}" style="margin:0 0 8px;padding:2px 6px"><b style="color:${SPC[w] || "var(--navy2)"}">${esc(d.who[w])}:</b> ${esc(t)}</p>`).join("")}</div></div>
        <div class="card"><h3 class="mt0">${L.wordsT}</h3><p class="mt0"><button type="button" class="btn gold sm" data-saveall="1">${L.saveAll}</button> <span class="small muted" id="saR"></span></p>${wgrid(d.words.map(([de, ar, en]) => [de, lang === "ar" ? ar : en]))}</div></div>
        <div><h3 class="mt0">${L.qT}</h3>${quiz(d.id, d.q.map(([q, o, a, x]) => ({ t: "mc", q, o, a, x })), d.kx)}</div></div>`;
      let heard = got("hear", d.id); const unlock = () => { heard = true; const b = $("#hT"); if (b) { b.disabled = false; b.title = ""; } };
      wireQuiz(d.id, (sc) => { unlock(); mark("hear", d.id, Math.max(sc, (P.hear || {})[d.id] || 0)); }, { lv: d.lv, k: "hear", id: d.id, version: d.quiz_version });
      if (!heard) { $("#hT").disabled = true; $("#hT").title = L.trLock; $("#hTx").insertAdjacentHTML("beforebegin", `<p class="small muted" id="hLk">🔒 ${L.trLock}</p>`); }
      const LN = [...V.querySelectorAll("#hTx .sn")], cur = (i) => LN.forEach((x, j) => x.classList.toggle("cur", j === i));
      let started = false; const lk = () => { const e = $("#hLk"); if (e) e.remove(); unlock(); };
      const play = (r) => { started = true; speak(cast(d), r, { onPart: (i) => cur(lineOf[i]), onEnd: () => { cur(-1); lk(); } }); };
      $("#hP").onclick = () => play(+$("#hR").value || 1); $("#hS").onclick = () => play(0.75); $("#hX").onclick = () => { hush(); cur(-1); if (started) lk(); };
      $("#hT").onclick = (e) => { const x = $("#hTx"), on = x.style.display === "none"; x.style.display = on ? "block" : "none"; e.target.textContent = on ? L.hideT : L.trans; };
      V.onclick = (e) => { const b = e.target.closest("[data-say]"); if (b) return speak(b.dataset.say, 0.9); if (e.target.closest("[data-saveall]")) $("#saR").textContent = L.savedAll(saveAll(d.words)); };
    },
    async beruf(f, sub) {
      css(); await DD.on(ready);
      if (!ENT.all && !ENT.paid && !(ENT.sec || []).includes("beruf")) { V.innerHTML = top(L.beruf || "Beruf") + lockCard({ t: KX.lock, x: KX.paidOnly, start: !ENT.trial }); return; }
      const B = await DD.on(data("beruf")), PB = P.beruf || {};
      const nm = (x) => lang === "de" ? x.de : x.t[lang] || x.t.en, mean = (w) => lang === "ar" ? w[1] : w[2];
      const back = (g) => `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(g))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`;
      const doneOf = (F) => [...F.units, ...F.tasks, { id: F.id + ":w" }].filter((u) => PB[u.id]).length, allOf = (F) => F.units.length + F.tasks.length + 1;
      const F = B.fields.find((x) => x.id === f);
      if (!F) {
        V.innerHTML = top(L.beruf) + `<p class="muted">${L.berufX}</p><div class="card" style="margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between"><span>${L.wayT}</span><a class="btn soft sm" href="#germany" data-gogermany="1">${L.wayGo} ${lang === "ar" ? "←" : "→"}</a></div><div class="grid g2">` +
          B.fields.map((x) => { const d = doneOf(x), a = allOf(x); return `<div class="card pc">${pic("bf-" + x.id)}<h3 class="mt0">${icon(x.icon)} ${esc(nm(x))}</h3><p class="muted mt0"><span class="pill de">${esc(x.lv)}</span> <span class="de">${lang === "de" ? "" : esc(x.de)}</span></p><p class="small muted">${x.units.length} ${L.unitsN} · ${x.w.length} ${L.words}${d ? ` · ✓ ${d}/${a}` : ""}</p>${bar(Math.round((d / a) * 100))}<div style="margin-top:10px">${goBtn(["beruf", x.id], L.go + (lang === "ar" ? " ←" : " →"))}</div></div>`; }).join("") + `</div>`;
        V.onclick = (e) => { if (e.target.closest("[data-gogermany]")) { e.preventDefault(); const b = document.querySelector('#nav button[data-v="germany"]'); if (b) b.click(); } };
        return;
      }
      const U = F.units.find((u) => u.id === sub), T = F.tasks.find((t) => t.id === sub);
      if (U) {   // a dialogue from work: two recorded voices, transcript, words, questions (same player as the listening section)
        const lineOf = U.lines.flatMap(([, t], i) => split(t).map(() => i));
        V.innerHTML = top(`${icon(F.icon)} <span class="de">${esc(U.t)}</span>`, back(["beruf", F.id])) + `<div class="grid g2"><div>
          <div class="card"><p class="mt0"><span class="pill de">${esc(U.lv)}</span> <b>${L.sitT}:</b> ${esc(tx(U.sit))}</p><p class="small muted mt0">${L.hearTip}</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn navy" id="hP">🔊 ${L.play}</button><button type="button" class="btn soft" id="hS">${L.slow}</button><button type="button" class="btn soft" id="hX">■ ${L.stop}</button><label class="small" style="display:inline-flex;gap:4px;align-items:center">${L.speedT} <select id="hR" class="inp" style="width:auto;padding:4px 6px">${[0.7, 0.85, 1, 1.15].map((r) => `<option value="${r}"${r === 1 ? " selected" : ""}>${r}×</option>`).join("")}</select></label><button type="button" class="btn soft sm" id="hT">${L.trans}</button></div>
            <div id="hTx" class="rd" lang="de" style="display:none;margin-top:12px;font-size:17px">${U.lines.map(([w, t], i) => `<p class="sn" data-l="${i}" style="margin:0 0 8px;padding:2px 6px"><b style="color:${SPC[w] || "var(--navy2)"}">${esc(U.who[w])}:</b> ${esc(t)}</p>`).join("")}</div></div>
          <div class="card"><h3 class="mt0">${L.wordsT}</h3><p class="mt0"><button type="button" class="btn gold sm" data-saveall="1">${L.saveAll}</button> <span class="small muted" id="saR"></span></p>${wgrid(U.words.map((w) => [w[0], mean(w)]))}</div></div>
          <div><h3 class="mt0">${L.qT}</h3>${quiz(U.id, U.q.map(([q, o, a, x]) => ({ t: "mc", q, o, a, x })))}</div></div>`;
        wireQuiz(U.id, (sc) => { (P.beruf = P.beruf || {}); mark("beruf", U.id, Math.max(sc, PB[U.id] || 0)); }, { k: "beruf", lv: U.lv, id: U.id });
        const LN = [...V.querySelectorAll("#hTx .sn")], cur = (i) => LN.forEach((x, j) => x.classList.toggle("cur", j === i));
        const play = (r) => speak(U.lines, r, { onPart: (i) => cur(lineOf[i]), onEnd: () => cur(-1) });
        $("#hP").onclick = () => play(1); $("#hS").onclick = () => play(0.75); $("#hX").onclick = () => { hush(); cur(-1); };
        $("#hT").onclick = (e) => { const x = $("#hTx"), on = x.style.display === "none"; x.style.display = on ? "block" : "none"; e.target.textContent = on ? L.hideT : L.trans; };
        V.onclick = (e) => { const b = e.target.closest("[data-say]"); if (b) return speak(b.dataset.say, 0.9); if (e.target.closest("[data-saveall]")) $("#saR").textContent = L.savedAll(saveAll(U.words)); };
        return;
      }
      if (T) {   // writing task: the required words light up while you write, then the model text; can go to the trainer
        const key = "dd_beruf_" + T.id, has = (w, x) => x.toLowerCase().includes(w.toLowerCase());
        let own = ""; try { own = localStorage.getItem(key) || ""; } catch {}
        V.innerHTML = top(`<span class="de">${esc(T.t)}</span>`, back(["beruf", F.id])) + `<div class="card" style="max-width:860px"><p class="mt0"><span class="pill de">${esc(T.lv)}</span> <b>${L.task}:</b> ${esc(tx(T.task))}</p>
          <p class="small"><b>${L.needT}:</b> <span id="btN">${T.need.map((w) => `<span class="pill de" data-need="${esc(w)}">${esc(w)}</span>`).join(" ")}</span></p>
          <textarea id="btA" class="f de" lang="de" rows="9" style="width:100%" placeholder="${L.ownText}">${esc(own)}</textarea>
          <p class="small muted" id="btC"></p>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn soft" id="btM">${L.showModel}</button><button type="button" class="btn navy" id="btTr">${icon("message-circle")} ${L.toTrainer}</button></div><div id="btR"></div>
          <div id="btMod" class="card de" lang="de" style="display:none;background:#F6F7FB;margin-top:12px"><b>${L.model}</b><p style="margin-bottom:0">${esc(T.model)}</p></div></div>`;
        const ta = $("#btA"), upd = () => { const x = ta.value, n = toks(x).length, k = T.need.filter((w) => has(w, x)).length;
          V.querySelectorAll("[data-need]").forEach((p) => { const ok = has(p.dataset.need, x); p.style.background = ok ? "#DDF3E4" : ""; p.textContent = (ok ? "✓ " : "") + p.dataset.need; });
          $("#btC").textContent = `${L.cWords}: ${n} · ${k}/${T.need.length} ✓`; try { localStorage.setItem(key, x); } catch {}
          if (k === T.need.length && n >= 40 && !PB[T.id]) { mark("beruf", T.id, 100); PB[T.id] = 100; work("beruf", T.lv, T.id, 100, { task: String(T.t || ""), text: x }); } };
        ta.oninput = upd; upd();
        $("#btM").onclick = () => { $("#btMod").style.display = "block"; };
        $("#btTr").onclick = async (e) => { if (ta.value.trim().length < 20) { ta.focus(); return; } e.target.disabled = true;
          const r = await DD.post("/api/me/messages", { body: (`${L.beruf}: ${T.t} (${T.lv})\n\n` + ta.value.trim()).slice(0, 2000) }).catch(() => ({}));
          e.target.disabled = false; $("#btR").innerHTML = r.ok ? `<p class="msg ok">${L.sentT}</p>` : `<p class="msg err">${esc(r.error || "✗")}</p>`; };
        V.onclick = null; return;
      }
      // one field: facts, videos, words (+ test), phrases, dialogues, writing tasks, official links
      const pool = F.w.map((w) => mean(w)), wq = F.w.map((w, i) => ({ t: "mc", q: w[0], o: [mean(w), pool[(i + 3) % pool.length], pool[(i + 7) % pool.length]], a: 0 })).filter((q) => new Set(q.o).size === 3);
      const pick = shuffle(wq, hash(F.id + new Date().toDateString())).slice(0, 10).map(([q]) => q);
      V.innerHTML = top(`${icon(F.icon)} ${esc(nm(F))}`, back(["beruf"])) + `<div class="fhead"><img src="/learn/img/gen/bf-${esc(F.id)}.webp" alt="" onerror="this.remove()"><p>${esc(tx(F.x))}</p></div>
        <div class="grid g2"><div>
          <div class="card"><h3 class="mt0">${L.facts}</h3><table class="tb" style="width:100%;table-layout:fixed;overflow-wrap:anywhere">${F.facts.map((r) => `<tr><td class="de" style="width:34%"><b>${esc(r[0])}</b></td><td>${esc(lang === "de" ? r[1] : lang === "ar" ? r[2] : r[3])}</td></tr>`).join("")}</table><p class="small muted" style="margin-bottom:0">${L.factsNote}</p>
            ${F.id === "pflege" ? `<p style="margin-bottom:0"><a class="btn soft sm" style="white-space:normal;text-align:start;height:auto" href="${esc(ctx.booksTo("/band109/"))}">${icon("notebook")} ${L.kbBook} ↗</a></p>` : ""}</div>
          ${F.units.length ? `<div class="card"><h3 class="mt0">${L.dlgT}</h3>${F.units.map((u) => `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid #EEF0F5"><img class="cthumb" src="/learn/img/gen/${esc(u.id)}.webp" alt="" loading="lazy" onerror="this.remove()"><span style="flex:1;min-width:160px"><span class="pill de">${esc(u.lv)}</span> <b class="de">${esc(u.t)}</b><br><small class="muted">${esc(tx(u.sit))}</small></span><span>${PB[u.id] ? `✓ ${PB[u.id]}% ` : ""}${goBtn(["beruf", F.id, u.id], L.go + (lang === "ar" ? " ←" : " →"), PB[u.id] ? "soft" : "gold")}</span></div>`).join("")}</div>` : ""}
          ${F.tasks.length ? `<div class="card"><h3 class="mt0">${L.tasksT}</h3>${F.tasks.map((t) => `<p style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:6px 0"><span><span class="pill de">${esc(t.lv)}</span> <b class="de">${esc(t.t)}</b></span>${PB[t.id] ? "✓ " : ""}${goBtn(["beruf", F.id, t.id], L.go + (lang === "ar" ? " ←" : " →"), PB[t.id] ? "soft" : "gold")}</p>`).join("")}</div>` : ""}
          ${F.vids.length ? `<div class="card"><h3 class="mt0">${icon("movie")} ${L.vidsT}</h3><div class="grid g2">${F.vids.map(([id, t, c]) => `<div><button type="button" class="gvp" data-id="${esc(id)}" aria-label="▶ ${esc(t)}" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:10px;cursor:pointer;background:#111 url(https://i.ytimg.com/vi/${esc(id)}/mqdefault.jpg) center/cover;color:#fff;font-size:30px">▶</button><p class="de small" style="margin:6px 0 0"><b>${esc(t)}</b><br><span class="muted">${esc(c)}</span></p></div>`).join("")}</div></div>` : ""}
        </div><div>
          <div class="card"><h3 class="mt0">${L.wordsT}</h3><p class="mt0"><button type="button" class="btn gold sm" data-saveall="1">${L.saveAll}</button> <span class="small muted" id="saR"></span></p>${wgrid(F.w.map((w) => [w[0], mean(w)]))}</div>
          ${F.p.length ? `<div class="card"><h3 class="mt0">${L.phr}</h3>${F.p.map((w) => `<p style="margin:8px 0"><button type="button" class="btn soft sm" data-say="${esc(w[0])}" aria-label="${L.say}">🔊</button> <b class="de" lang="de">${esc(w[0])}</b><br><small class="muted">${esc(lang === "de" ? "" : mean(w))}</small></p>`).join("")}</div>` : ""}
          <div class="card"><h3 class="mt0">${L.linksT}</h3>${F.links.map(([n, u]) => `<a class="pill de" style="margin:4px;white-space:normal;overflow-wrap:anywhere" target="_blank" rel="noopener" href="${esc(u)}">${esc(n)} ↗</a>`).join("")}</div>
        </div></div>
        <div class="card qgrid" style="margin-top:14px"><h3 class="mt0">${L.wtest}${PB[F.id + ":w"] ? ` · ✓ ${PB[F.id + ":w"]}%` : ""}</h3>${quiz(F.id + "-w", pick)}</div>`;
      wireQuiz(F.id + "-w", (sc) => mark("beruf", F.id + ":w", Math.max(sc, PB[F.id + ":w"] || 0)), { k: "beruf", id: F.id + ":w" });
      V.onclick = (e) => {
        const b = e.target.closest("[data-say]"); if (b) return speak(b.dataset.say, 0.9);
        if (e.target.closest("[data-saveall]")) return ($("#saR").textContent = L.savedAll(saveAll(F.w)));
        const v = e.target.closest(".gvp"); if (!v) return;
        const fr = document.createElement("iframe"); fr.className = "ytbox"; fr.src = `https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de`;
        fr.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; fr.allowFullscreen = true; fr.title = v.getAttribute("aria-label"); fr.style.cssText = "display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:10px"; v.replaceWith(fr);
      };
    },
    async dict(lv, id) {
      css(); await DD.on(ready); lv = myLv(lv); const R = await DD.on(data("reading"));
      if (!id) {
        const T = R.texts.filter((t) => t.lv === lv);
        V.innerHTML = top(L.dict) + `<p class="muted">${L.dictX}</p>` + lvBar(lv, "dict") + `<div class="grid g2">` + T.map((t) => t.lock ? lockT(lv, t) : `<div class="card"><h3 class="mt0 de">${esc(t.title)}</h3><p class="muted mt0">${sents(t).length} ${L.sents}${got("dict", t.id) ? ` · ✓ ${P.dict[t.id]}%` : ""}</p>${goBtn(["dict", lv, t.id], "" + L.go + (lang === "ar" ? " ←" : " →"))}</div>`).join("") + `</div>`;
        V.onclick = (e) => { onLv(e); }; return;
      }
      const t = R.texts.find((x) => x.id === id); if (!t) return views.dict(lv); if (t.lock) return lockGo("dict", lv, id);
      const S = sents(t), sc = [], said = []; let i = 0;
      const diff = (want, got) => cmpWords(want, got);
      const back = `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["dict", lv]))}'>${icon(lang === "ar" ? "arrow-right" : "arrow-left")} ${L.back}</button>`;
      const step = () => {
        if (i >= S.length) { const p = Math.round(sc.reduce((a, b) => a + b, 0) / Math.max(1, sc.length)); mark("dict", t.id, Math.max(p, (P.dict || {})[t.id] || 0)); work("dict", lv, t.id, p, { q: said.filter(Boolean) });
          V.innerHTML = top(`<span class="de">${esc(t.title)}</span>`, back) + `<div class="card fc"><div class="done-ic" aria-hidden="true">✓</div><h3>${L.dictDone(p)}</h3>${goBtn(["dict", lv, t.id], L.again, "soft")} ${goBtn(["read", lv, t.id], L.read, "navy")}</div>`; V.onclick = null; return; }
        const s = S[i];
        V.innerHTML = top(`${L.dict} · <span class="de">${esc(t.title)}</span>`, back) + `<div class="card" style="max-width:760px"><p class="muted mt0">${L.sentence(i + 1, S.length)}</p>${bar(Math.round((i / S.length) * 100))}
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:14px 0"><button type="button" class="btn navy" id="dP">🔊 ${L.play}</button><button type="button" class="btn soft" id="dS">${L.slow}</button><button type="button" class="btn soft sm" id="dV">👁 ${L.showS}</button></div>
          <p id="dNv" class="small muted" style="display:none">${L.noVoice}</p><p id="dT" class="de" style="display:none;direction:ltr;text-align:left;background:#F6F8FC;border-radius:10px;padding:8px 12px">${esc(s)}</p>
          <textarea id="dIn" class="dinp" rows="2" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L.yourA}"></textarea>
          <div id="dR" class="df" style="margin:12px 0"></div><button type="button" class="btn gold" id="dC">${L.check}</button></div>`;
        const play = (r) => speak(s, r); setTimeout(() => play(0.85), 250);
        $("#dP").onclick = () => play(0.85); $("#dS").onclick = () => play(0.6); $("#dV").onclick = () => { $("#dT").style.display = "block"; };
        setTimeout(() => { const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; if (!(window.DSpeak && DSpeak.has(s)) && !vs.some((v) => /^de/i.test(v.lang)) && $("#dNv")) $("#dNv").style.display = "block"; }, 1200);
        $("#dC").onclick = (e) => { if (e.target.dataset.next) { i++; return step(); } const r = diff(s, $("#dIn").value); sc.push(r.p); said[i] = [s, $("#dIn").value, r.p === 100, s]; $("#dR").innerHTML = r.html + ` <b style="font-family:var(--fb)">· ${r.p}%</b>`; e.target.textContent = i + 1 < S.length ? L.nextS + (lang === "ar" ? " ←" : " →") : L.done + " ✓"; e.target.dataset.next = "1"; };
        V.onclick = null;
      };
      step();
    },
  };
  const $ = (q) => V.querySelector(q) || document.querySelector(q);
  // streak and goal of the day (shown on the learning path and the home card)
  function daily() {
    const g = P.goal || 3, n = Math.min(g, (P.days || {})[today()] || 0), st = streak(), du = deck().filter(isDue).length;
    return `<div class="card" style="margin-bottom:14px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between"><div><b>🔥 ${st}</b> ${st === 1 ? L.streak1 : L.streak}</div><div><b>${L.goal}:</b> <span class="dots">${Array.from({ length: g }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span> <small class="muted">${L.goalX(n, g)}</small></div>${du ? `<button type="button" class="btn soft sm" data-lgo='["words"]'>${du} ${L.due}</button>` : ""}</div><p class="small muted" style="margin:-6px 0 12px">☁️ ${L.sync}</p>`;
  }
  // word sheet: lemma, grammar, Arabic/English, listen, save
  function sheet(R, k, el) {
    document.querySelectorAll(".rd w.on").forEach((x) => x.classList.remove("on")); el.classList.add("on");
    const [lemma, gram, ar, en] = R.lex[k], sv = (P.words || {})[lemma];
    let s = document.getElementById("wsheet"); if (!s) { s = document.createElement("div"); s.id = "wsheet"; s.className = "wsheet"; s.setAttribute("role", "dialog"); document.body.appendChild(s); }
    s.innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><div class="lm">${esc(lemma)}</div><div class="gr">${esc(gram)}</div></div><button type="button" class="btn soft sm" id="wsX" aria-label="✕">✕</button></div>${wpic(lemma, en)}
      ${lang !== "en" ? `<p style="font-size:19px;margin:10px 0 4px" dir="rtl">${esc(ar)}</p>` : ""}<p class="de" style="margin:4px 0 10px;direction:ltr;text-align:left;color:var(--navy2)">${esc(en)}</p>
      <p class="small muted de" style="direction:ltr;text-align:left;margin:0 0 10px">„${esc(el.textContent)}“</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn navy sm" id="wsS">🔊 ${L.say}</button><button type="button" class="btn ${sv ? "soft" : "gold"} sm" id="wsV">${sv ? L.saved : L.save}</button></div>`;
    s.querySelector("#wsX").onclick = () => { s.remove(); el.classList.remove("on"); };
    s.querySelector("#wsS").onclick = () => { const b = withArt(lemma, gram); speak(el.textContent === lemma || el.textContent === b ? [["N", b]] : [["N", el.textContent], ["N", b]], 0.9); };
    s.querySelector("#wsV").onclick = (e) => { P.words = P.words || {}; P.words[lemma] = P.words[lemma] ? 0 : [gram, ar, en]; save(); e.target.textContent = P.words[lemma] ? L.saved : L.save; document.querySelectorAll(".rd w").forEach((w) => { if (R.lex[+w.dataset.k][0] === lemma) w.classList.toggle("sv", !!P.words[lemma]); }); };
  }
  function myWords() {
    const W = Object.entries(P.words || {}).filter(([, v]) => v); if (!W.length) return "";
    return `<details class="card" style="margin-top:14px"><summary><b>★ ${L.myWords} (${W.length})</b> <button type="button" class="btn gold sm" data-lgo='["words"]' style="margin-inline-start:8px">${L.review}</button></summary><table class="tb" style="width:100%;margin-top:8px">${W.map(([l, [g, ar, en]]) => `<tr><td class="de" style="direction:ltr;text-align:left"><b>${esc(l)}</b><br><small class="muted">${esc(g)}</small></td><td>${esc(lang === "ar" ? ar : en)}</td></tr>`).join("")}</table></details>`;
  }
  // the free taster is finished: the packages, once as a message right after the last open lesson, then on the home page
  const KT = { ar: ["أنهيت التجربة المجانية 🎉", "أحسنت! جرّبت الآن طريقتنا: درس، تمرين، تصحيح فوري. باقي A1 وكل المستويات، المدرّب، جلسات الكلام والامتحانات بانتظارك في الباقات.", "شاهد الباقات", "لاحقًا"],
    en: ["You finished the free taster 🎉", "Well done! You've tried how we teach: lesson, practice, instant correction. The rest of A1 and every level, your trainer, speaking sessions and exams are waiting in the packages.", "See the packages", "Later"],
    de: ["Du hast die Gratis-Kostprobe geschafft 🎉", "Super! Du hast unsere Methode getestet: Lektion, Übung, Sofortkorrektur. Der Rest von A1 und alle Niveaus, dein Trainer, Sprech-Sessions und Prüfungen warten in den Paketen.", "Pakete ansehen", "Später"] }[lang] || [];
  const tasterCard = () => `<div class="card" id="tasterUp" style="border:2px solid var(--gold);background:linear-gradient(135deg,#FFF4CC,#fff)"><h3 class="mt0">${KT[0]}</h3><p>${KT[1]}</p><a class="btn gold" href="#shop" data-go="shop">${KT[2]} ${lang === "ar" ? "←" : "→"}</a></div>`;
  const tasterDone = async () => { const p = await plan("A1"); const open = p.steps.flatMap((x) => x.items); return open.length > 0 && !p.next; };
  async function tasterCheck() {
    const K = "dd_taster_done_" + (ctx.uid || ""); try { if (localStorage.getItem(K)) return; } catch {}
    if (!(await tasterDone())) return; try { localStorage.setItem(K, "1"); } catch {}
    const d = document.createElement("div"); d.id = "tasterDlg"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.style.cssText = "position:fixed;inset:0;z-index:2100;background:rgba(11,18,34,.6);display:grid;place-items:center;padding:14px";
    d.innerHTML = `<div class="card" style="max-width:440px;text-align:center"><h3 class="mt0">${KT[0]}</h3><p>${KT[1]}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn gold" href="#shop" data-go="shop" data-tclose>${KT[2]} ${lang === "ar" ? "←" : "→"}</a><button type="button" class="btn soft" data-tclose>${KT[3]}</button></div></div>`;
    document.body.appendChild(d); d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-tclose]")) d.remove(); }); d.querySelector("a").focus();
  }
  // card for the home page: next step of the learning path
  async function todayCard(lv) {
    if (ENT.trial && !ENT.paid && !ENT.all && (await tasterDone().catch(() => false))) return tasterCard();
    lv = myLv(lv);
    // a course level: today's step is the next lesson of the course (week, kind, title) and the course progress
    const gated = canCourse(lv);
    const c = gated ? await DD.on(course(lv, true)) : null;
    const p = c ? {} : await DD.on(plan(lv));
    if (c) { p.pct = c.pct; p.next = c.next ? { st: CX.wk(c.next.w) + " · " + (CX.k[c.next.k] || CL.hwK), t: c.next.t, go: c.next.k === "hw" ? ["learn", lv] : c.next.go }
      : c.waiting ? { st: CX.wk(c.waiting.w), t: CL.waiting(c.waiting.w), go: ["learn", lv] } : null; }
    return `<div class="card" id="todayC" style="border:2px solid var(--gold);background:linear-gradient(135deg,#FFF9E6,#fff)"><h3 class="mt0">${icon("rocket")} ${L.today}: ${L.todayX}</h3>${p.next ? `<p class="mt0"><b>${esc(p.next.st)}</b> – <span class="de">${esc(p.next.t)}</span></p>` : ""}<div style="margin:8px 0 10px">${bar(p.pct)}<small class="muted">${L.progress} ${lv}: ${p.pct}%</small></div><p class="small" style="margin:0 0 10px">🔥 <b>${streak()}</b> ${streak() === 1 ? L.streak1 : L.streak} · ${L.goal}: <span class="dots">${Array.from({ length: P.goal || 3 }, (_, i) => `<i class="${i < Math.min(P.goal || 3, (P.days || {})[today()] || 0) ? "on" : ""}" style="width:10px;height:10px"></i>`).join("")}</span>${deck().filter(isDue).length ? ` · <button type="button" class="btn soft sm" data-lgo='["words"]'>${deck().filter(isDue).length} ${L.due}</button>` : ""}</p>${p.next ? goBtn(p.next.go, L.go + (lang === "ar" ? " ←" : " →")) + " " : ""}<button type="button" class="btn soft sm" data-go="learn">${L.learn}</button></div>`;
  }
  // every lesson of a course level shows where it sits in the course, with previous / next (courseNav above)
  for (const v of ["gram", "words", "read", "hear", "dict", "fun", "speak", "write", "prep"]) {
    const f = views[v]; if (!f) continue; views[v] = async function (lv, id) {
      const l = myLv(lv);
      if (id != null && cOn(l)) { const S = await DD.on(cState(l, true).catch(() => null)), x = S && cLock([v, l, id]);
        if (x) { courseCss(); V.innerHTML = top(CL.lockT, goBtn(["learn", l], icon(lang === "ar" ? "arrow-right" : "arrow-left") + " " + CX.outline, "soft")) + `<div class="card lockc" id="cLockV" style="border:2px solid var(--gold);background:#FFFBEA"><h3 class="mt0">🔒 <span class="de">${esc(x.it.t)}</span></h3><p>${esc(lockText(x.it.lock))}</p>${x.it.lock.r === "week" ? missHtml(S, x.it.lock.w) : ""}${S.waiting ? `<p class="small muted">${esc(CL.waiting(S.waiting.w))}</p>` : ""}<p style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:0">${nextBtn(S)}${goBtn(["learn", l], CX.outline, "soft")}</p></div>`; V.onclick = null; return; } }
      const r = await f.apply(this, arguments); await courseNav(v, l, id).catch(() => {}); return r; };
  }
  // list pages of the trial: the locked rest of A1 below the open items
  for (const [v, k] of [["read", "read"], ["hear", "hear"], ["write", "write"], ["speak", "speak"], ["gram", "gram"], ["fun", "fun"], ["dict", "dict"], ["prep", "test"]]) {
    const f = views[v]; views[v] = async function (lv, id) { const r = await f.apply(this, arguments);
      if (id == null && trialA1(myLv(lv)) && !V.querySelector(".paycard")) { const T = await teaser(); V.insertAdjacentHTML("beforeend", teaseCard(T[k])); } return r; };
  }
  // the helpers Train to Hire (hire.js) builds on: same quizzes, voices, word check and progress store
  // what the assistant (site.js coach) tells the student: the next lesson, the weak point and the words that are due
  const guide = async () => {
    const lv = myLv(), p = await plan(lv), c = canCourse(lv) ? await course(lv).catch(() => null) : null;
    const n = c ? (c.next ? { st: CX.wk(c.next.w) + " · " + (CX.k[c.next.k] || CL.hwK), t: c.next.t, go: c.next.k === "hw" ? ["hw"] : c.next.go } : null) : p.next && { st: p.next.st, t: p.next.t, go: p.next.go };
    return { lv, pct: c ? c.pct : p.pct, next: n, wait: c && c.waiting ? CL.waiting(c.waiting.w) : "", rec: p.rec.filter((x) => x.it).map((x) => ({ t: x.t, l: x.it.t, go: x.it.go })), due: deck().filter(isDue).length };
  };
  return { views, labels: L, todayCard, guide, kit: { quiz, wireQuiz, cmpWords, speak, hush, split, P, save, flush, tick, saveAll, wgrid, shuffle, hash, css, ready, work, cast, courseOf: (lv) => (canCourse(lv) ? cState(lv).catch(() => null) : Promise.resolve(null)), synced } };
};
