// dabei Deutsch – student dashboard (ar / en / de)
(async () => {
  const { $, $$, esc, icon, post, lang, wa, L, fmt } = DD;
  const X = {
    ar: { tipsT: "نصائح منا (ليست شروطًا رسمية)", photo: "صورة", toBeruf: "تمرّن على مفردات المهنة", stepsN: (n, d) => `${d}/${n} خطوة أنهيت`, wordsT: "كلماتي", wordsX: (t, d, l) => `${t} كلمة محفوظة · ${l} حُفظت · <b>${d}</b> عليك تراجعها اليوم`, wordsNone: "احفظ الكلمات التي تريد أن تحفظها في الكتب (☆ في تبويب الكلمات) – وهنا ستجد مراجعتها في الوقت المناسب.", wordsGo: "راجع الآن", germany: "ألمانيا خطوة بخطوة", watch: "شاهد وتعلّم", cont: "أكمل من مكانك", contGo: "أكمل", contNone: "افتح أي كتاب وابدأ – وهنا سيظهر لك آخر فصل وقفت عنده.", chap: "فصل", doneCh: (n) => `الفصول المنتهية: ${n}`, kompass: "بوصلة القواعد", kompassX: "كل قواعد المستوى بترتيب الامتحان، بالإنجليزي أو العربي أو الألماني، مع فيديوهات مدرسين ألمان، ومربوطة بفصول كتبك.", gv: "فيديوهات القواعد مع مدرسين ألمان", gvX: "لكل قاعدة فيديو من مدرس لغته الأم ألماني. يعمل هنا بالترجمة الألماني. في الكتب أيضًا يمكنك أن تُبطئ وتكرّر جملة وتسجّل صوتك وتقارنه.", deX: "رحلتك كلها على 3 مراحل: قبل السفر، وبعد الوصول، والمستقبل (الإقامة الدائمة والجنسية). في كل خطوة الكلمات والحوارات وقائمة مهام، وروابط للمصادر الرسمية، ونصايحنا متعلّمة تلقائيًا.", reviewed: "آخر مراجعة", words: "كلمات مهمة", dialog: "حوار تتمرّن عليه", checklist: "قائمة المهام", official: "مصادر رسمية", note: "هذه المعلومات للتوجيه فقط وتتغيّر؛ المرجع الرسمي هو السفارة والهيئات الألمانية.", practise: "تمرّن على هذا الحوار مع المدرّب في جلسة المحادثة.", watchX: "مصادر رسمية ومجانية تشاهدها حسب مستواك. افتحها على موقعها الأصلي.", open: "افتح", home: "الرئيسية", hw: "الواجبات", exam: "امتحان المستوى", sess: "الحصص المباشرة", msgs: "مدرّبي", files: "ملفات PDF", certs: "شهاداتي", rank: "الترتيب", acct: "حسابي", out: "خروج", books: "افتح كتبي",
      hi: (n) => `أهلاً ${n}`, level: "مستواك الحالي", pts: "نقطك", streak: "أيام متتالية", rankM: "ترتيبك هذا الشهر", next: "الجلسة القادمة", none: "لا يوجد", progress: "واجبات امتحان المستوى", hwDone: (a, b) => `أنهيت ${a} من ${b} واجب مطلوب للامتحان. الواجبات التدريبية زيادة ولا تُحسب هنا.`,
      key: "كود كتبك", keyHow: "زر «افتح الكتب» يدخّلك فورًا بدون كود. هذا الكود تحتاجه فقط لو فتحت موقع الكتب من خارج حسابك (حد أقصى 3 أجهزة).", openBooks: "افتح الكتب", copy: "نسخ", copied: "نُسخ ✓",
      pending: "حسابك أُنشئ ✓ وينتظر التفعيل", pendingX: "فور أن تشترك، فريقنا يفعّل حسابك ويفتح لك كتبك وواجباتك ومدرّبك. لو لم تشترك بعد، اختر باقتك أو تواصل معنا.", buy: "اشترك على واتساب", seePk: "شاهد الباقات", test: "خذ اختبار المستوى",
      due: "التسليم", status: { open: "مطلوب", late: "متأخر", submitted: "سُلّم – ينتظر المدرّب", reviewed: "صُحّح ✓" }, write: "اكتب إجابتك بالألماني…", rec: "سجّل", stop: "⏹ وقف", again: "سجّل مرة أخرى", send: "سلّم واطلب التصحيح", sending: "يُصحَّح…", resend: "سلّم مرة أخرى", trainerSays: "تصحيح المدرّب", grade: "الدرجة", gotPts: (n) => `+${n} نقطة `,
      lateWarn: (n) => `الواجبات المتأخرة: ${n}. أنهِها حتى يمكنك دخول امتحان المستوى.`,
      exLocked: (n) => `🔒 الامتحان سيُفتح عندما تنهي كل واجبات المستوى (باقٍ <bdi>${n}</bdi>).`, exWait: (h) => `⏳ يمكنك أن تعيد الامتحان بعد ${h} ساعة. راجع النقط التي تحتاجها مع المدرّب.`, exPassed: "✓ نجحت في امتحان هذا المستوى! شهادتك في «شهاداتي».", exPending: "امتحانك سُلّم. المدرّب يصحح الكتابة والكلام، والنتيجة ستصلك في الرسائل وهنا.", recFail: "لم يُرفع التسجيل. تأكّد من الإنترنت واضغط «سلّم» مرة أخرى (إجاباتك ما زالت محفوظة).", exReady: "جاهز؟ الامتحان بنفس نظام جوته وtelc: قواعد، قراءة، استماع (مرتين فقط)، كتابة، وكلام. النجاح من 60%.", exStart: "ابدأ الامتحان", exSubmit: "سلّم الامتحان", exGrading: "نصحح الامتحان…",
      passed: "مبروك! نجحت", failed: "المرة القادمة ستجتاز", score: "الدرجة", viewCert: "شاهد الشهادة", play: "▶ استمع", left2: "مرتين", left1: "مرة واحدة", left0: "أنهيت",
      sessTitle: "جلسة المحادثة", sessUsed: (a, b) => `استخدمت ${a} من ${b} جلسة`, book: "احجز", cancel: "إلغاء", mine: "جلسات محجوزة", openS: "مواعيد متاحة", join: "ادخل الجلسة", attended: "حضرت ✓", seats: (n) => `${n} أماكن`,
      msgPh: "اكتب رسالتك للمدرّب…", sendM: "أرسل", noMsgs: "ابدأ المحادثة مع المدرّب. يرد عادة خلال يوم.", wTrainer: "كلّم المدرّب على واتساب",
      noFiles: "الملفات ستظهر هنا فور أن تُضاف لمستواك، وكتب الـPDF الذي تشتريها تظهر هنا أيضًا بعد مراجعة الطلب.", myOrders: "طلباتي", dl: "تحميل", dlLeft: (n) => `${n} تحميل متبقي`, noCerts: "شهاداتك ستظهر هنا: شهادة اختبار المستوى بعد أن يعتمدها المدرّب، وشهادة كل مستوى بعد أن تنجح في امتحانه.", verify: "رابط التحقق", printC: "اطبع / PDF",
      pl: "نتيجة الاختبار", plNone: "لم تأخذ بعد اختبار المستوى. خذه الآن (بحد أقصى 55 دقيقة، كل جزء له وقته) حتى نعرف من أين تبدأ.", plStart: "ابدأ اختبار المستوى", plSkip: "لاحقًا", plPending: "⏳ نتيجتك عند المدرّب المعتمد يراجعها (تسجيلك وكتابتك). ستصلك هنا وعلى واتساب خلال 24 ساعة.", plLevel: "مستواك المعتمد", plFrom: "تبدأ من", plPts: "النقط", plTotal: "المجموع", plNote: "ملاحظة المدرّب", plCert: "شهادة اختبار المستوى",
      cpT: "أكمل بياناتك", cpX: "هذه البيانات ستُكتب على شهاداتك بالضبط، ونحتاجها حتى نتواصل معك.", first: "الاسم الأول", last: "اسم العائلة", country: "الدولة", city: "المدينة", bdate: "تاريخ الميلاد", bplace: "مكان الميلاد", cpSave: "حفظ ومتابعة",
      lbTitle: "أبطال الشهر", lbX: "النقط: واجب 10 + 5 لو في موعده · جلسة 10 · امتحان 50 · واجب ممتاز 10.", phone: "رقم الهاتف", newPw: "كلمة مرور جديدة (اختياري)", save: "حفظ", saved: "حُفظ ✓", ui: "لغة الموقع" },
    en: { tipsT: "Our tips (not official requirements)", photo: "Photo", toBeruf: "Practise the language of your job", stepsN: (n, d) => `${d}/${n} steps done`, wordsT: "My words", wordsX: (t, d, l) => `${t} saved words · ${l} learned · <b>${d}</b> due today`, wordsNone: "Save the words you want to learn in the books (☆ in the Words tab) – your reviews show up here at the right time.", wordsGo: "Review now", germany: "Germany step by step", watch: "Watch & learn", cont: "Continue where you left off", contGo: "Continue", contNone: "Open any book and start – your last chapter will show up here.", chap: "Chapter", doneCh: (n) => `${n} chapters done`, kompass: "Grammar Compass", kompassX: "All the grammar of your level in exam order, in English, Arabic or German, with videos by native German teachers, linked to the chapters of your books.", gv: "Grammar videos by native German teachers", gvX: "A video for every grammar topic, by a teacher whose mother tongue is German. It plays here with German subtitles. In the books you can also slow it down, repeat a sentence, record yourself and compare.", deX: "Your whole journey in 3 phases: before you travel, after you arrive, and the long term (permanent residence and citizenship). Every step has the words, dialogues, a checklist and links to the official sources; our own tips are marked separately.", reviewed: "Last reviewed", words: "Key words", dialog: "Practice dialogue", checklist: "Checklist", official: "Official sources", note: "This information is for orientation only and changes; the embassy and German authorities are the official source.", practise: "Practise this dialogue with your trainer in a speaking session.", watchX: "Official, free sources to watch at your level. They open on their own websites.", open: "Open", home: "Home", hw: "Homework", exam: "Level exam", sess: "Live lessons", msgs: "Trainer", files: "PDF files", certs: "Certificates", rank: "Leaderboard", acct: "Account", out: "Log out", books: "Open my books",
      hi: (n) => `Hi ${n}`, level: "Current level", pts: "Points", streak: "Day streak", rankM: "Your rank this month", next: "Next session", none: "None", progress: "Homework for the level exam", hwDone: (a, b) => `${a} of ${b} required homework done. Practice homework is extra and not counted here.`,
      key: "Your book key", keyHow: "The «Open books» button signs you in directly, no key needed. You only need this key if you open the book site outside your account (up to 3 devices).", openBooks: "Open books", copy: "Copy", copied: "Copied ✓",
      pending: "Your account is created ✓ and waiting for activation", pendingX: "As soon as you subscribe, our team activates your books, homework and trainer. Not subscribed yet? Pick a package or message us.", buy: "Subscribe on WhatsApp", seePk: "See packages", test: "Take the placement test",
      due: "Due", status: { open: "To do", late: "Late", submitted: "Submitted – awaiting trainer", reviewed: "Reviewed ✓" }, write: "Write your answer in German…", rec: "Record", stop: "⏹ Stop", again: "Record again", send: "Submit & get feedback", sending: "Correcting…", resend: "Submit again", trainerSays: "Trainer feedback", grade: "Grade", gotPts: (n) => `+${n} points `,
      lateWarn: (n) => `You have ${n} late homework. Finish it to unlock the level exam.`,
      exLocked: (n) => `🔒 The exam unlocks when all homework for this level is done (<bdi>${n}</bdi> left).`, exWait: (h) => `⏳ You can retake the exam in ${h} hours. Review with your trainer first.`, exPassed: "✓ You passed this level! Your certificate is under “Certificates”.", exPending: "Your exam was handed in. Your trainer is marking the writing and speaking; the result will appear here and in your messages.", recFail: "The recording did not upload. Check your connection and press submit again (your answers are kept).", exReady: "Ready? Goethe/telc format: grammar, reading, listening (twice only), writing and speaking. Pass mark 60%.", exStart: "Start the exam", exSubmit: "Submit exam", exGrading: "Grading your exam…",
      passed: "Congratulations – you passed!", failed: "You'll make it next time", score: "Score", viewCert: "View certificate", play: "▶ Play", left2: "2 plays", left1: "1 play", left0: "done",
      sessTitle: "Speaking sessions", sessUsed: (a, b) => `Used ${a} of ${b} sessions`, book: "Book", cancel: "Cancel", mine: "Booked sessions", openS: "Available times", join: "Join session", attended: "Attended ✓", seats: (n) => `${n} seats`,
      msgPh: "Write to your trainer…", sendM: "Send", noMsgs: "Start the conversation – your trainer usually replies within a day.", wTrainer: "WhatsApp your trainer",
      noFiles: "Files appear here once they are added for your level. PDF books you buy appear here too once the order is approved.", myOrders: "My orders", dl: "Download", dlLeft: (n) => `${n} downloads left`, noCerts: "Your certificates appear here: the placement certificate once your trainer approves it, and a certificate for each level after you pass its exam.", verify: "Verification link", printC: "Print / PDF",
      pl: "Placement result", plNone: "You haven't taken the placement test yet. Take it now (55 min at most, each part has its own time) to know where to start.", plStart: "Start the placement test", plSkip: "Later", plPending: "⏳ A certified trainer is reviewing your result (recording and writing). It will appear here and on WhatsApp within 24 hours.", plLevel: "Certified level", plFrom: "Start with", plPts: "Points", plTotal: "Total", plNote: "Trainer note", plCert: "Placement certificate",
      cpT: "Complete your profile", cpX: "These details are printed on your certificates exactly as entered, and we need them to contact you.", first: "First name", last: "Last name", country: "Country", city: "City", bdate: "Date of birth", bplace: "Place of birth", cpSave: "Save & continue",
      lbTitle: "Champions of the month", lbX: "Points: homework 10 + 5 on time · session 10 · exam 50 · excellent homework 10.", phone: "Mobile number", newPw: "New password (optional)", save: "Save", saved: "Saved ✓", ui: "Site language" },
    de: { tipsT: "Unsere Tipps (keine offiziellen Vorgaben)", photo: "Foto", toBeruf: "Sprache für deinen Beruf üben", stepsN: (n, d) => `${d}/${n} Schritte erledigt`, wordsT: "Meine Wörter", wordsX: (t, d, l) => `${t} gemerkte Wörter · ${l} gelernt · <b>${d}</b> heute fällig`, wordsNone: "Merke dir Wörter in den Büchern (☆ im Tab Wortschatz) – die Wiederholung erscheint hier zur richtigen Zeit.", wordsGo: "Jetzt wiederholen", germany: "Deutschland Schritt für Schritt", watch: "Schauen & lernen", cont: "Weiterlernen", contGo: "Weiter", contNone: "Öffne ein Buch und fang an – hier erscheint dann dein letztes Kapitel.", chap: "Kapitel", doneCh: (n) => `${n} Kapitel fertig`, kompass: "Grammatik-Kompass", kompassX: "Die ganze Grammatik deines Niveaus in Prüfungsreihenfolge, auf Englisch, Arabisch oder Deutsch, mit Videos von deutschen Lehrkräften, verknüpft mit deinen Kapiteln.", gv: "Grammatik-Videos von deutschen Lehrkräften", gvX: "Zu jedem Grammatikthema ein Video von einer Lehrkraft mit Deutsch als Muttersprache. Es läuft hier mit deutschen Untertiteln. In den Büchern kannst du es auch langsamer stellen, einen Satz wiederholen, dich aufnehmen und vergleichen.", deX: "Dein ganzer Weg in 3 Phasen: vor der Reise, nach der Ankunft und die Zukunft (Niederlassungserlaubnis und Einbürgerung). Jeder Schritt mit Wörtern, Dialogen, Checkliste und Links zu den offiziellen Quellen; unsere Tipps sind extra markiert.", reviewed: "Zuletzt geprüft", words: "Wichtige Wörter", dialog: "Übungsdialog", checklist: "Checkliste", official: "Offizielle Quellen", note: "Diese Informationen dienen nur zur Orientierung und ändern sich; verbindlich sind die Botschaft und die deutschen Behörden.", practise: "Übe diesen Dialog mit deinem Trainer in einer Sprechstunde.", watchX: "Offizielle, kostenlose Quellen für dein Niveau. Sie öffnen sich auf ihrer eigenen Website.", open: "Öffnen", home: "Start", hw: "Hausaufgaben", exam: "Niveau-Prüfung", sess: "Live-Unterricht", msgs: "Trainer", files: "PDF-Dateien", certs: "Zertifikate", rank: "Rangliste", acct: "Konto", out: "Abmelden", books: "Meine Bücher",
      hi: (n) => `Hallo ${n}`, level: "Aktuelles Niveau", pts: "Punkte", streak: "Tage in Folge", rankM: "Dein Rang diesen Monat", next: "Nächste Sitzung", none: "Keine", progress: "Hausaufgaben für die Niveauprüfung", hwDone: (a, b) => `${a} von ${b} Pflicht-Hausaufgaben erledigt. Übungsaufgaben sind extra und zählen hier nicht.`,
      key: "Dein Bücher-Schlüssel", keyHow: "Der Button «Bücher öffnen» meldet dich direkt an, ohne Schlüssel. Den Schlüssel brauchst du nur, wenn du die Bücherseite außerhalb deines Kontos öffnest (bis zu 3 Geräte).", openBooks: "Bücher öffnen", copy: "Kopieren", copied: "Kopiert ✓",
      pending: "Konto erstellt ✓ – wartet auf Freischaltung", pendingX: "Sobald du gebucht hast, schaltet unser Team Bücher, Hausaufgaben und Trainer frei. Noch nicht gebucht? Paket wählen oder schreib uns.", buy: "Per WhatsApp buchen", seePk: "Pakete ansehen", test: "Einstufungstest machen",
      due: "Abgabe", status: { open: "Offen", late: "Verspätet", submitted: "Abgegeben – Trainer prüft", reviewed: "Korrigiert ✓" }, write: "Schreib deine Antwort auf Deutsch…", rec: "Aufnehmen", stop: "⏹ Stopp", again: "Neu aufnehmen", send: "Abgeben & Feedback", sending: "Wird korrigiert…", resend: "Erneut abgeben", trainerSays: "Feedback vom Trainer", grade: "Note", gotPts: (n) => `+${n} Punkte `,
      lateWarn: (n) => `${n} Hausaufgaben sind überfällig. Erledige sie, um die Prüfung freizuschalten.`,
      exLocked: (n) => `🔒 Die Prüfung wird freigeschaltet, wenn alle Hausaufgaben erledigt sind (noch <bdi>${n}</bdi>).`, exWait: (h) => `⏳ Wiederholung in ${h} Stunden möglich. Übe vorher mit deinem Trainer.`, exPassed: "✓ Bestanden! Dein Zertifikat findest du unter „Zertifikate“.", exPending: "Deine Prüfung ist abgegeben. Dein Trainer korrigiert Schreiben und Sprechen; das Ergebnis erscheint hier und in deinen Nachrichten.", recFail: "Die Aufnahme wurde nicht hochgeladen. Prüfe deine Verbindung und gib noch einmal ab (deine Antworten bleiben).", exReady: "Bereit? Format wie Goethe/telc: Grammatik, Lesen, Hören (nur zweimal), Schreiben, Sprechen. Bestehensgrenze 60 %.", exStart: "Prüfung starten", exSubmit: "Prüfung abgeben", exGrading: "Prüfung wird bewertet…",
      passed: "Glückwunsch – bestanden!", failed: "Beim nächsten Mal klappt's", score: "Ergebnis", viewCert: "Zertifikat ansehen", play: "▶ Abspielen", left2: "2×", left1: "1×", left0: "fertig",
      sessTitle: "Sprechstunden", sessUsed: (a, b) => `${a} von ${b} Sitzungen genutzt`, book: "Buchen", cancel: "Absagen", mine: "Gebuchte Sitzungen", openS: "Freie Termine", join: "Teilnehmen", attended: "Teilgenommen ✓", seats: (n) => `${n} Plätze`,
      msgPh: "Nachricht an deinen Trainer…", sendM: "Senden", noMsgs: "Starte das Gespräch – meist antwortet dein Trainer innerhalb eines Tages.", wTrainer: "Trainer per WhatsApp",
      noFiles: "Dateien erscheinen hier, sobald sie für dein Niveau hochgeladen sind. Gekaufte PDF-Bücher erscheinen hier, sobald die Bestellung bestätigt ist.", myOrders: "Meine Bestellungen", dl: "Herunterladen", dlLeft: (n) => `noch ${n} Downloads`, noCerts: "Hier erscheinen deine Zertifikate: das Einstufungszertifikat nach der Freigabe durch die Trainerin und ein Zertifikat für jedes bestandene Niveau.", verify: "Prüf-Link", printC: "Drucken / PDF",
      pl: "Einstufung", plNone: "Du hast den Einstufungstest noch nicht gemacht. Jetzt starten (höchstens 55 Min., jeder Teil hat seine Zeit), damit du weißt, wo du anfängst.", plStart: "Einstufungstest starten", plSkip: "Später", plPending: "⏳ Eine zertifizierte Trainerin prüft dein Ergebnis (Aufnahme und Text). Es erscheint hier und per WhatsApp innerhalb von 24 Stunden.", plLevel: "Bestätigtes Niveau", plFrom: "Start mit", plPts: "Punkte", plTotal: "Gesamt", plNote: "Hinweis der Trainerin", plCert: "Einstufungszertifikat",
      cpT: "Profil vervollständigen", cpX: "Diese Angaben stehen genau so auf deinen Zertifikaten, und wir brauchen sie für den Kontakt.", first: "Vorname", last: "Nachname", country: "Land", city: "Stadt", bdate: "Geburtsdatum", bplace: "Geburtsort", cpSave: "Speichern & weiter",
      lbTitle: "Champions des Monats", lbX: "Punkte: Hausaufgabe 10 + 5 pünktlich · Sitzung 10 · Prüfung 50 · sehr gute Hausaufgabe 10.", phone: "Handynummer", newPw: "Neues Passwort (optional)", save: "Speichern", saved: "Gespeichert ✓", ui: "Sprache" },
  }[lang];
  const hwTask = (t) => (lang === "ar" ? String(t || "") : String(t || "").replace(/\s*\/\s*[^/]*[\u0600-\u06FF][^/]*$/, ""));   // the plan's Arabic help line only in the Arabic interface
  const EXP = { ar: ["⏳ اشتراكك انتهى", (d, l) => `اشتراكك في ${l} انتهى يوم ${d}. حسابك وتقدّمك وواجباتك وشهاداتك محفوظة كما هي. جدّد الباقة ويُفتح كل شيء من نفس المكان.`, "جدّد الاشتراك"],
    en: ["⏳ Your subscription has ended", (d, l) => `Your ${l} subscription ended on ${d}. Your account, progress, homework and certificates are all kept. Renew and everything opens again where you left off.`, "Renew"],
    de: ["⏳ Dein Abo ist abgelaufen", (d, l) => `Dein Abo für ${l} ist am ${d} abgelaufen. Konto, Fortschritt, Hausaufgaben und Zertifikate bleiben gespeichert. Verlängere, dann geht alles dort weiter, wo du aufgehört hast.`, "Verlängern"] }[lang];
  // subscription past its end date, still open for the grace days: say so on top of the home page, with the renew step
  const GR = { ar: (a, b) => [`اشتراكك انتهى يوم ${a}`, `ما زال مفتوحًا لك حتى ${b} حتى لا تنقطع. جدّد قبلها حتى يبقى كل شيء مفتوحًا وتقدّمك محفوظًا.`, "جدّد الاشتراك"],
    en: (a, b) => [`Your subscription ended on ${a}`, `It stays open until ${b} so you are not cut off. Renew before then to keep everything open; your progress is kept.`, "Renew subscription"],
    de: (a, b) => [`Dein Abo ist am ${a} abgelaufen`, `Es bleibt bis ${b} offen, damit du nicht abgeschnitten wirst. Verlängere vorher, dann bleibt alles offen; dein Fortschritt bleibt gespeichert.`, "Abo verlängern"] }[lang];
  const graceCard = () => { const E = ME.ent || {}; if (!E.grace || !E.until) return ""; const f = (d) => new Date(d).toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : lang, { day: "numeric", month: "long", year: "numeric" }), g = GR(f(E.until), f(E.grace));
    return `<div class="card" id="graceC" role="alert" style="margin-bottom:14px;border:2px solid var(--red);background:#FFF5F5"><h3 class="mt0">⏳ ${g[0]}</h3><p class="muted">${g[1]}</p><a class="btn gold" href="#shop" data-go="shop">${g[2]} ${lang === "ar" ? "←" : "→"}</a></div>`; };
  const trialCard = () => { const E = ME.ent || {}, u = E.trial ? E.until : ME.trial, n = Date.now();
    if (E.expired) return `<div class="card" id="expC" style="margin-bottom:14px;border:2px solid var(--gold)"><h3 class="mt0">${EXP[0]}</h3><p class="muted">${EXP[1](new Date(E.expired).toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : lang, { day: "numeric", month: "long", year: "numeric" }), esc((E.was || []).join(" + ")))}</p><a class="btn gold" href="#shop" data-go="shop">${EXP[2]}</a></div>`;
    if (u && u <= n || E.used) return `<div class="card" style="margin-bottom:14px;background:#F6F7FB"><h3 class="mt0">${TRX[6]}</h3><p class="muted">${TRX[7]}</p><a class="btn gold sm" href="#shop" data-go="shop">${TRX[9]}</a></div>`;
    if (E.trial) { const h = Math.max(1, Math.round((u - n) / 36e5)), left = h >= 48 ? Math.round(h / 24) + (lang === "ar" ? " يوم" : lang === "de" ? " Tage" : " days") : h + " h";
      return `<div class="card" id="trialC" style="margin-bottom:14px;border:2px solid var(--gold);background:linear-gradient(135deg,#FFF9E6,#fff)"><h3 class="mt0">${TRX[3]}</h3><p class="muted">${TRX[4]}: <b class="de">${left}</b></p><div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn gold" href="#learn">${icon("player-play")} ${TRX[5]}</a><a class="btn navy" href="/api/me/books?to=${encodeURIComponent("/band1/")}">${icon("book-2")} ${TRX[8]}</a><a class="btn soft" href="#shop" data-go="shop">${TRX[9]}</a></div></div>`; }
    return `<div class="card" id="trialC" style="margin-bottom:14px;border:2px solid var(--gold);background:linear-gradient(135deg,#FFF9E6,#fff)"><h3 class="mt0">${TRX[0]}</h3><p class="muted">${TRX[1]}</p><button type="button" class="btn gold" data-trialstart>${icon("player-play")} ${TRX[2]}</button></div>`; };
  const loc = lang === "ar" ? "ar-EG-u-nu-latn" : lang === "de" ? "de-DE" : "en-GB";
  const dt = (s, o = { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) => new Date(s).toLocaleString(loc, o);   // the time of the device, as the live page says
  // set while signing out: a request still in flight then gets 401 and must not send the page to /account/ instead
  let leaving = false;
  // a page that was left never writes over the next one. DD.on(answer): waits for an answer the page needs; when the student
  // opens another page meanwhile, the old page ends there at once (LEFT, reported nowhere) and the new one does not have to
  // wait for it. DD.here(): «is this page still the open one?»
  const LEFT = new Error("page left"), WAITS = new Set(); DD.page = 0;
  DD.leave = () => { DD.page++; const w = [...WAITS]; WAITS.clear(); w.forEach((f) => f()); }; DD.here = () => { const n = DD.page; return () => n === DD.page; };
  DD.on = (q) => new Promise((ok, no) => { const out = () => no(LEFT); WAITS.add(out); Promise.resolve(q).then((r) => WAITS.delete(out) && ok(r), (e) => WAITS.delete(out) && no(e)); });
  addEventListener("unhandledrejection", (e) => { if (e.reason === LEFT) e.preventDefault(); });
  // a few student reads are asked by several parts of one screen (continue, weekly plan, words): one answer is shared
  // for 30 s, and dropped at once after any write (DD.post fires «dd:write»; learn.js calls api.drop()).
  const MEMO = new Map(), MEMO_P = new Set(["/api/me/continue", "/api/me/assignments", "/api/me/words", "/api/me/day?l=" + lang]);
  const api0 = (p, q) => (q || fetch(p, window.AbortSignal && AbortSignal.timeout ? { signal: AbortSignal.timeout(25000) } : {})).then((r) => (r.status === 401 ? (leaving || location.replace("/account/"), {}) : r.json())).catch((e) => { throw Object.assign(new Error(lang === "ar" ? "لا يوجد اتصال، جرّب مرة أخرى." : lang === "de" ? "Keine Verbindung, bitte erneut versuchen." : "No connection, please try again."), { offline: true }); });
  const api = (p) => { if (!MEMO_P.has(p)) return api0(p); const m = MEMO.get(p); if (m && Date.now() - m.at < 30e3) return m.q;
    const q = api0(p); MEMO.set(p, { at: Date.now(), q }); q.catch(() => MEMO.delete(p)); return q; };
  api.drop = () => MEMO.clear(); addEventListener("dd:write", api.drop);
  // The server does not answer (daily request limit reached, outage): the page then works with the last known account data
  // of this browser (kept at most 7 days, without phone, e-mail and birth data), so the lessons still open; progress stays
  // here and is sent later. The content files keep their own check on the server.
  // before signing out: what is not saved yet goes to this account (3 s at most)
  let LEARN = null; const bye = () => (LEARN ? Promise.race([LEARN.kit.flush(), new Promise((r) => setTimeout(r, 3000))]).catch(() => {}) : Promise.resolve());
  const MEK = "dd_me", forget = () => { try { localStorage.removeItem(MEK); } catch {} };
  const early = window.__me && window.__me.l === lang ? window.__me.q : null; window.__me = null;   // asked for by the page head already
  let ME = await api0("/api/me?pre=1&l=" + lang, early).catch(() => ({ down: true }));
  const PRE = ME.pre || {}; delete ME.pre; for (const k of MEMO_P) if (PRE[k]) MEMO.set(k, { at: Date.now(), q: Promise.resolve(PRE[k]) });   // came along with the account
  if (ME.ok) try { const { phone, email, birth_date, birth_place, city, lic_key, ...user } = ME.user; localStorage.setItem(MEK, JSON.stringify({ at: Date.now(), me: { ...ME, user, next_session: null } })); } catch {}
  else if (ME.down) { let K = null; try { K = JSON.parse(localStorage.getItem(MEK) || "null"); } catch {}
    if (K && Date.now() - K.at < 7 * 864e5) ME = { ...K.me, down: true };
    else { const m = { ar: ["الخدمة مشغولة الآن", "حسابك وتقدّمك محفوظان. جرّب مرة أخرى بعد قليل.", "جرّب مرة أخرى"], en: ["The service is busy right now", "Your account and progress are safe. Please try again in a little while.", "Try again"], de: ["Der Dienst ist gerade ausgelastet", "Dein Konto und dein Fortschritt sind sicher. Bitte versuche es gleich noch einmal.", "Erneut versuchen"] }[lang];
      document.body.innerHTML = `<main class="wrap" id="downP" style="max-width:520px;margin:12vh auto;padding:0 16px"><div class="card"><h2 class="mt0">${m[0]}</h2><p>${m[1]}</p><button type="button" class="btn gold" onclick="location.reload()">${m[2]}</button></div></main>`; return; } }
  // links from the milestone files, e.g. /app/#read/A1/a1-tag: the target is kept while the student signs in
  if (!ME.ok) { forget(); try { if (/^#[a-z]+(\/|$)/.test(location.hash) && location.hash !== "#home") sessionStorage.setItem("dd_go", location.hash); } catch {} return location.replace("/account/"); }
  try { const h = sessionStorage.getItem("dd_go"); sessionStorage.removeItem("dd_go"); if (h && !location.hash && !location.search) history.replaceState(null, "", "/app/" + h); } catch {}
  const C = await DD.config();
  // the free trial = the A1.1 sample (content/learn/trial.json) + book A1.1, for the hours set in the admin (settings «trial»)
  const TH = +((C.trial || {}).hours || 24), THT = TH % 24 ? TH + " h" : (TH / 24) + (lang === "ar" ? (TH === 24 ? " يوم" : " أيام") : lang === "de" ? (TH === 24 ? " Tag" : " Tage") : (TH === 24 ? " day" : " days"));
  const TRX = { ar: ["جرّب A1.1 مجانًا", `${THT} تتذوّق فيها A1: قاعدتان من قواعد اللغة، وقليل من القراءة والاستماع والكتابة، ٣ فيديوهات، وكتاب A1.1 التفاعلي بالصوت والتمارين. باقي الدروس ستراها مغلقة 🔒 وتُفتح بالاشتراك. الوقت يبدأ عندما تضغط «ابدأ».`, "ابدأ التجربة المجانية", "⏳ تجربتك المجانية تعمل", "متبقٍّ لك", "أكمل التعلّم", "انتهت التجربة المجانية", "هل أعجبك؟ اختر باقة وأكمل كل A1 والمستويات التي بعدها مع مدرّب وجلسات كلام.", "افتح كتاب A1.1", "شاهد الباقات"],
    en: ["Try A1.1 for free", `${THT} for a taste of A1: 2 grammar rules, some reading, listening and writing, 3 videos and the interactive book A1.1 with audio and exercises. The other lessons are shown locked 🔒 and open with a subscription. The clock starts when you press «Start».`, "Start the free trial", "⏳ Your free trial is running", "Time left", "Continue learning", "Free trial ended", "Liked it? Choose a package and continue all of A1 and the next levels with a trainer and speaking sessions.", "Open book A1.1", "See packages"],
    de: ["A1.1 kostenlos testen", `${THT}, für eine A1-Kostprobe: 2 Grammatikregeln, etwas Lesen, Hören und Schreiben, 3 Videos und das interaktive Buch A1.1 mit Audio und Übungen. Die anderen Lektionen siehst du gesperrt 🔒, sie öffnen sich mit einem Abo. Die Zeit läuft ab «Starten».`, "Kostenlos starten", "⏳ Dein kostenloser Test läuft", "Noch", "Weiterlernen", "Kostenloser Test beendet", "Gefallen? Wähle ein Paket und lerne ganz A1 und die nächsten Niveaus mit Trainer und Sprechstunden.", "Buch A1.1 öffnen", "Pakete ansehen"] }[lang];
  const BOOKS = (C.links && C.links.books) || "https://books.dabeideutsch.com/";
  // a subscriber opens the books with one click (signed link, no key typing); others go to the books site itself
  const BOOKS_GO = ME.user.lic_key || (ME.ent && ME.ent.trial) ? "/api/me/books" : BOOKS;
  // WhatsApp text when the student has not picked a package yet: ask sales to recommend one (level only from the trainer-approved result)
  const VX = {"ar": ["📧 أكّد بريدك الإلكتروني", "أرسلنا لك رابط تأكيد على {e}. التأكيد يتيح لك استرجاع كلمة المرور بنفسك إذا نسيتها.", "أرسل الرابط مرة أخرى", "أُرسل ✓ راجع بريدك الإلكتروني (والـ Spam).", "بريدك الإلكتروني تأكّد ✓"], "en": ["📧 Confirm your email", "We sent a confirmation link to {e}. Confirming lets you reset your password yourself if you forget it.", "Send the link again", "Sent ✓ Check your inbox (and spam).", "Your email is confirmed ✓"], "de": ["📧 Bestätige deine E-Mail", "Wir haben einen Bestätigungslink an {e} geschickt. Damit kannst du dein Passwort selbst zurücksetzen.", "Link nochmal senden", "Gesendet ✓ Schau in dein Postfach (und Spam).", "Deine E-Mail ist bestätigt ✓"]}[lang];
  const emailCard = () => (C.mail && ME.user.email && !ME.user.email_verified) ? `<div class="card" style="margin-bottom:14px;border-color:#C9D3F0;background:#F4F6FD"><h3 class="mt0">${VX[0]}</h3><p class="muted">${esc(VX[1]).replace("{e}", `<b class="de" style="overflow-wrap:anywhere">${esc(ME.user.email)}</b>`)}</p><button class="btn soft sm" id="veR">${VX[2]}</button> <span class="small muted" id="veM"></span></div>` : "";
  // certificate details are optional at sign-up; enrolled students are reminded here, with the reason (not a blocking form)
  const certCard = () => (ME.enrollment && ME.user.role !== "preview" && !ME.user.complete) ? `<div class="card" style="margin-bottom:14px;border-color:#F2D98A;background:#FFFBEA"><h3 class="mt0">${{ ar: "أكمل بيانات شهادتك", en: "Add your certificate details", de: "Angaben für dein Zertifikat ergänzen" }[lang]}</h3><p class="muted">${{ ar: "تاريخ ومكان الميلاد والبلد تُكتب على شهادة المستوى. دقيقة واحدة، ويمكنك أن تعملها أي وقت قبل الامتحان.", en: "Your birth date, birth place and country are printed on your level certificate. It takes a minute – any time before your exam.", de: "Geburtsdatum, Geburtsort und Land stehen auf deinem Niveau-Zertifikat. Dauert eine Minute – jederzeit vor der Prüfung." }[lang]}</p><button class="btn soft sm" data-go="profile">${{ ar: "أكمل البيانات", en: "Add details", de: "Angaben ergänzen" }[lang]}</button></div>` : "";
  document.addEventListener("click", async (e) => { if (e.target.id !== "veR") return; e.target.disabled = true; const r = await post("/api/me/verify-email", {}); const m = $("#veM"); if (m) m.textContent = r.ok ? VX[3] : (r.error || "…"); });   // the student may have left the view while the request ran
  const subMsg = () => { const pl = ME.placement, lv = pl && pl.level ? pl.level + (pl.final && pl.final.start ? " · " + pl.final.start : "") : "";
    return { ar: `أهلاً، أنا ${ME.user.name} وأريد أن أشترك في dabei Deutsch.${lv ? ` نتيجة اختبار المستوى: ${lv}.` : ""} هل يمكنك أن ترشّح لي الباقة المناسبة وطرق الدفع؟`,
      en: `Hi, I'm ${ME.user.name} and I'd like to subscribe to dabei Deutsch.${lv ? ` My placement result: ${lv}.` : ""} Could you recommend the right package and payment options?`,
      de: `Hallo, ich bin ${ME.user.name} und möchte bei dabei Deutsch starten.${lv ? ` Mein Einstufungsergebnis: ${lv}.` : ""} Welches Paket passt zu mir und wie kann ich zahlen?` }[lang] + subInfo(); };
  // the account details sales needs to find the student at once (email, account number, current plan)
  const subInfo = () => { const u = ME.user || {}, lab = { ar: ["البريد الإلكتروني", "رقم الحساب", "الاشتراك الحالي"], en: ["Email", "Account", "Current plan"], de: ["E-Mail", "Konto", "Aktuelles Paket"] }[lang] || ["Email", "Account", "Plan"];
    const plan = ME.enrollment ? [ME.enrollment.package || ME.enrollment.title || "", (ME.ent || {}).expired ? "(expired)" : ""].join(" ").trim() : "";
    return "\n\n" + [u.email ? `${lab[0]}: ${u.email}` : "", u.id ? `${lab[1]}: #${u.id}` : "", plan ? `${lab[2]}: ${plan}` : ""].filter(Boolean).join("\n"); };
  const active = ME.user.status === "active" && ME.enrollment && !(ME.ent || {}).expired;   // a subscription that ran out shows the renew card
  // the learning sections: subscribers (their levels), the free trial (A1.1 sample), staff preview (everything);
  // the server refuses every other file (entitlements() in _worker.js)
  const ENT = ME.ent || {}, onTrial = !!ENT.trial;
  const canLearn = !!active || ME.user.role === "preview" || onTrial;
  const LOCKED = ["learn", "gram", "read", "hear", "words", "write", "speak", "watch", "fun", "prep", "beruf", "interview", "hire"];
  const SX = { ar: { secT: "هذا القسم ليس في باقتك", secX: "باقات أخرى تفتحه. شاهدها بالأسفل، أو راسلنا على واتساب ونرقّي لك الباقة.", upg: "رقّي باقتي", shop: "الكتب والأسعار", after: "بعد الاشتراك", lockT: "هذا القسم يُفتح بعد الاشتراك", lockX: "اشترك في باقة وفريقنا سيفعّل حسابك، وعندها تُفتح كل الأقسام.", pk: "باقات الاشتراك في الكورس (دروس + مدرّب + جلسات)", inst: "بدل", pick: "اشترك في هذه الباقة", free: "جرّب الفصل المجاني", pdfT: "كتب PDF", pdfX: "كتبنا بصيغة PDF تحمّلها وتذاكر منها في أي مكان.", book: "الكتاب الواحد", bundles: "باقات كتب PDF (شراء مرة واحدة، منفصلة عن الاشتراك)", save: "وفّر", add: "أضف للسلة", inCart: "في السلة ✓", own: "عندك ✓", cart: "السلة", toShop: "أكمل الطلب في المتجر", empty: "السلة فارغة", books: "كتب", soon: "قريبًا" },
    en: { secT: "This section is not in your package", secX: "Other packages include it. See them below, or message us on WhatsApp and we upgrade your package.", upg: "Upgrade my package", shop: "Books & prices", after: "After subscribing", lockT: "This section opens once you subscribe", lockX: "Pick a package and our team activates your account – then every section opens.", pk: "Course subscriptions (lessons + trainer + sessions)", inst: "instead of", pick: "Subscribe to this package", free: "Try the free chapter", pdfT: "PDF books", pdfX: "Our books as PDF to download and study anywhere.", book: "One book", bundles: "PDF book bundles (one-time purchase, separate from the subscription)", save: "Save", add: "Add to cart", inCart: "In cart ✓", own: "Owned ✓", cart: "Cart", toShop: "Check out in the shop", empty: "Your cart is empty", books: "books", soon: "Soon" },
    de: { secT: "Dieser Bereich ist nicht in deinem Paket", secX: "Andere Pakete enthalten ihn. Sieh sie dir unten an oder schreib uns auf WhatsApp, dann stufen wir dein Paket hoch.", upg: "Paket hochstufen", shop: "Bücher & Preise", after: "Nach der Buchung", lockT: "Dieser Bereich öffnet sich nach der Buchung", lockX: "Paket wählen – unser Team schaltet dein Konto frei, dann sind alle Bereiche offen.", pk: "Kurs-Abos (Lektionen + Trainer + Sessions)", inst: "statt", pick: "Dieses Paket buchen", free: "Gratis-Kapitel testen", pdfT: "PDF-Bücher", pdfX: "Unsere Bücher als PDF zum Herunterladen.", book: "Ein Buch", bundles: "PDF-Bücherpakete (einmaliger Kauf, getrennt vom Abo)", save: "Spare", add: "In den Warenkorb", inCart: "Im Warenkorb ✓", own: "Gekauft ✓", cart: "Warenkorb", toShop: "Im Shop bestellen", empty: "Warenkorb leer", books: "Bücher", soon: "Bald" } }[lang];
  const V = $("#view");
  // «عرض المنصة» from the admin panel: a hidden account subscribed to everything
  if (ME.user.role === "preview") {
    const cur = ME.enrollment && ME.enrollment.current_level;
    const W = document.createElement("div"); V.before(W); W.append(V);   // keep the page in its grid column
    W.insertAdjacentHTML("afterbegin", `<div class="card" id="pvBar" style="margin:16px clamp(14px,2vw,26px) 0;max-width:1098px;border:2px dashed var(--gold);background:#FFFBEA;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between">
      <span>👀 <b>وضع المعاينة</b><span class="pvx">: أنت ترى المنصة مثل طالب مشترك في كل المستويات والكتب. ما تنجزه هنا لا يظهر للمدرّبين ولا في الإحصائيات، ولا يوجد شهادات ولا حجز حقيقي.</span></span>
      <span style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><label class="small pvx" for="pvLv">المستوى</label><select class="f small" id="pvLv" aria-label="المستوى" style="width:auto">${["A1", "A2", "B1", "B2", "C1"].map((l) => `<option${l === cur ? " selected" : ""}>${l}</option>`).join("")}</select><a class="btn navy sm" href="/admin/" aria-label="لوحة التحكم">↩<span class="pvx"> لوحة التحكم</span></a><button type="button" class="btn soft sm" id="pvExit" aria-label="خروج من المعاينة">✕<span class="pvx"> خروج من المعاينة</span></button></span></div>`);
    // leave the preview: the student session of the preview account ends, the admin session stays (audit #23)
    $("#pvExit").onclick = async () => { leaving = true; forget(); await bye(); await post("/api/auth/logout", {}); location.replace("/admin/"); };
    $("#pvLv").onchange = async (e) => { e.target.disabled = true; const r = await post("/api/me/preview-level", { level: e.target.value }); if (r.ok) location.reload(); else { e.target.disabled = false; alert("لم يتغيّر المستوى، جرّب مرة أخرى."); } };
  }
  // a trainer looks at the platform as this student sees it (admin: «شوف منصته»): reading only, with the way back
  if (ME.view) { const b = document.createElement("div"); b.id = "vwBar"; b.dir = "rtl"; b.setAttribute("role", "status"); b.style.cssText = "background:#F2B705;color:#1D1400;padding:8px 16px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;font-weight:700;text-align:center";
    b.innerHTML = `<span>👀 أنت تعرض منصة ${esc(ME.user.name)} كما يراها الطالب. للقراءة فقط، ولا يتغير شيء لديه.</span><button type="button" class="btn navy sm">ارجع إلى صفحة الطالب</button>`; document.body.prepend(b);
    b.querySelector("button").onclick = async () => { await fetch("/api/admin/viewas", { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"off":1}' }).catch(() => {}); location.href = "/admin/#st/" + ME.user.id; }; }
  // the learning area (learn.js): path, reading, writing, exam training, videos – static content, open to every student
  const DL = window.DDLearn({ V, lang, esc, icon, api, top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>`, booksTo: (to) => "/api/me/books?to=" + encodeURIComponent(to), C, ent: ME.ent, pre: PRE, uid: ME.user.id, level: ME.level || (ME.placement && ME.placement.level) || "" });
  // daily reading (reading.js): only when the server says this account may read (settings.reading)
  const DR = ME.reading && window.DDReading ? window.DDReading({ V, lang, esc, icon, api, post, level: String(ME.level || (ME.placement && ME.placement.level) || "").slice(0, 2), top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>` }) : null;
  LEARN = DL;
  const DI = window.DDInterview({ V, lang, esc, icon, top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>`, uid: ME.user.id });
  DL.labels.interview = DI.label; DL.labels.interviewX = DI.labelX;
  const DH = window.DDHire({ V, lang, esc, icon, top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>`, kit: DL.kit, ent: ME.ent });
  DL.labels.hire = DH.label; DL.labels.hireX = DH.labelX;
  const DK = window.DDKids({ V, lang, esc, icon, post, name: ME.user.name, top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>`, kit: DL.kit, ent: ME.ent });
  const DC = window.DDC1Book({ V, lang, esc, icon, uid: ME.user.id, top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>`, kit: DL.kit, ent: ME.ent });
  DDMyBooks.extra = () => { const it = DC.item(); return it ? [it] : []; };
  DL.labels.kids = DK.label; DL.labels.kidsX = DK.labelX;
  const FAMILY = ME.family || {}, CHILD = FAMILY.kind === "child", KIDS_OF = FAMILY.children || [];   // an account a parent made for a child; the children of a parent
  const KID = !ENT.all && (active ? /^kids(_|$)/i.test(ENT.pkg || "") : CHILD);   // a child's account: the kids course, the trainer and the account only
  const GL = { ar: ["تعلّم", "الكورس", "أكثر"], en: ["Learn", "Course", "More"], de: ["Lernen", "Kurs", "Mehr"] }[lang];
  // tabs in three groups (a "-" entry starts a group): learning first, then the course with the trainer, then the rest
  const tabs = onTrial && !active ? [["-", GL[0]], ["home", "chart-line"], ["shop", "shopping-cart"], ["learn", "rocket"], ["gram", "language"], ["read", "cards"], ["hear", "headset"], ["words", "star"], ["write", "notebook"], ["speak", "microphone"], ["watch", "player-play"], ["fun", "movie"], ["prep", "shield-check"], ["-", GL[2]], ["placement", "school"], ["msgs", "message-circle"], ["germany", "plane"], ["acct", "user-check"], ["-", SX.after], ["beruf", "briefcase", 1], ["interview", "video", 1]]
    : active ? [["-", GL[0]], ["home", "chart-line"], ["learn", "rocket"], ["gram", "language"], ["read", "cards"], ["hear", "headset"], ["words", "star"], ["write", "notebook"], ["speak", "microphone"], ["watch", "player-play"], ["fun", "movie"], ["prep", "shield-check"], ["beruf", "briefcase"], ["interview", "video"], ["hire", "phone"], ["-", GL[1]], ["sess", "video"], ["hw", "checklist"], ["exam", "target"], ["msgs", "message-circle"], ["files", "notebook"], ["-", GL[2]], ["certs", "certificate"], ["rank", "award"], ["germany", "plane"], ["placement", "school"], ["acct", "user-check"]]
    : [["-", GL[0]], ["home", "chart-line"], ["shop", "shopping-cart"], ["placement", "school"], ["msgs", "message-circle"], ["germany", "plane"], ["acct", "user-check"], ["-", SX.after], ...[["learn", "rocket"], ["gram", "language"], ["read", "cards"], ["hear", "headset"], ["words", "star"], ["write", "notebook"], ["speak", "microphone"], ["watch", "player-play"], ["fun", "movie"], ["prep", "shield-check"], ["beruf", "briefcase"], ["interview", "video"], ["hire", "phone"]].map(([k, ic]) => [k, ic, 1])];
  if (active) tabs.splice(tabs.findIndex((t) => t[0] === "certs"), 0, ["shop", "shopping-cart"]);
  if (canLearn) tabs.splice(tabs.findIndex((t) => t[0] === "home") + 1, 0, ["mybooks", "book-2"]);   // the interactive books come first
  // sections outside this account's plan (server: plan_access): the tab stays visible with a lock and opens the packages
  const SECK = ["gram", "read", "hear", "write", "speak", "watch", "fun", "prep", "beruf", "interview", "hire"];
  const secOff = (k) => canLearn && !ENT.all && SECK.includes(k) && Array.isArray(ENT.sec) && !ENT.sec.includes(k);
  // in the package, but made for a later level: the tab says from which level it opens (server: secByLevel)
  const lvOff = (k) => (ENT.secAt && ENT.secAt[k]) || "";
  if (DR) { const i = tabs.findIndex((t) => t[0] === "words"); tabs.splice(i >= 0 ? i + 1 : tabs.length, 0, ["mag", "sparkles"]); }
  tabs.forEach((t) => { if (secOff(t[0])) t[2] = 1; });
  // Train to Hire is a separate course (its own package): a subscriber or a free-trial student without it gets no locked
  // tab in the menu (the trial lists it nowhere); the shop and the «after subscribing» group of a new account show it
  if (KID) tabs.splice(0, tabs.length, ["-", GL[0]], ["kids", "star"], ["mybooks", "book-2"], ["sess", "users"], ["msgs", "message-circle"], ["shop", "shopping-cart"], ["acct", "user-check"]);
  if (CHILD) { const drop = active ? ["shop"] : ["shop", "sess", "mybooks", "msgs"]; for (const k of drop) { const i = tabs.findIndex((t) => t[0] === k); if (i >= 0) tabs.splice(i, 1); } }   // a child never sees prices: the parent subscribes
  const DP = window.DDPlan({ V, lang, esc, icon, api, kit: DL.kit, vols: ME.daily || [], level: ME.level, start: ME.enrollment && ME.enrollment.start, books: (to) => "/api/me/books?to=" + encodeURIComponent(to) + "&lang=" + lang, srv: active && !KID ? async (v, n) => { const r = await api(`/api/me/day?l=${lang}` + (v ? `&v=${v}&n=${+n || 0}` : "")); return r && r.ok ? r : null; } : null, top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>` });   // the daily plan of the package (daily.js)
  if (DP.on) tabs.splice(KID ? 1 : tabs.findIndex((t) => t[0] === "home") + 1, 0, ["plan", "calendar"]);
  if (!KID) { const i = tabs.findIndex((t) => t[0] === "germany"); tabs.splice(i >= 0 ? i : tabs.length, 0, ["kids", "star"]); }
  // an account with a daily plan has one start page («My day») and a short menu: the five places of every day first, the rest folded
  const DAY = active && !KID && !CHILD && DP.on, GN = { ar: ["تدريب إضافي", "خطتي وامتحاناتي", "حسابي والباقي", "تقدّمي واشتراكي", "مدرّبي"], en: ["Extra practice", "My plan and exams", "My account and more", "My progress and plan", "My trainer"], de: ["Extra üben", "Mein Plan und Prüfungen", "Mein Konto und mehr", "Fortschritt und Abo", "Mein Trainer"] }[lang];
  if (active && !KID) tabs.splice(tabs.findIndex((t) => t[0] === "home") + 1, 0, ["stats", "chart-line"]);
  if (active && !KID && secOff("hire") && !lvOff("hire")) tabs.splice(tabs.findIndex((t) => t[0] === "hire"), 1);
  const FN = { ar: ["المراجعة: كلمات وقواعد", "القراءة والاستماع والكلام", "العمل ومقابلة التوظيف"], en: ["Review: words and grammar", "Read, listen and speak", "Work and job interview"], de: ["Wiederholen: Wörter und Grammatik", "Lesen, Hören, Sprechen", "Beruf und Vorstellungsgespräch"] }[lang];
  let ALLG = [];
  if (DAY) { const T0 = Object.fromEntries(tabs.map((t) => [t[0], t])), pick = (l) => l.map((k) => { const t = T0[k]; delete T0[k]; return t; }).filter((t) => t && (!t[2] || lvOff(t[0])));   // a section outside the plan is not in the daily menu (the shop shows it)
    delete T0["-"]; T0.home[1] = "calendar";
    const F0 = pick(["home", "mybooks", "hw", "sess", "msgs"]), G = [["words", "gram", "learn"], ["mag", "read", "hear", "speak", "write", "watch", "fun"], ["hire", "interview", "beruf"], ["plan", "prep", "exam", "stats", "certs", "files", "rank"]].map((l) => pick(l)); ALLG = [...G.map((l, i) => [[...FN, GN[1]][i], l]), [GN[2], Object.values(T0)]].filter((x) => x[1].length);
    tabs.splice(0, tabs.length, ...F0, ...ALLG.flatMap(([h, l]) => [["-", h, 1], ...l])); }
  // pages that belong together stand in one group of the menu and have one row of tabs at the top of the page
  const FAMS = DAY ? [["words", "gram", "learn"], ["mag", "read", "hear", "speak", "write", "watch", "fun"], ["hire", "interview", "beruf"]].map((l) => l.filter((k) => tabs.some((t) => t[0] === k))).filter((l) => l.length > 1) : [];
  const famOf = (k) => FAMS.find((l) => l.includes(k)), famName = (l) => FN[l.includes("words") || l.includes("gram") ? 0 : l.includes("mag") || l.includes("hear") ? 1 : 2];
  // phones (<= 900 px): at most five destinations in a bottom bar, everything else in one grouped menu sheet (PQ-01);
  // the side menu on wider screens is unchanged. Bottom bar per account: active course, free trial, no plan yet.
  const lab = (k) => (k === "home" && DAY ? { ar: "يومي", en: "My day", de: "Mein Tag" }[lang] : k === "msgs" && DAY && ME.trainer ? GN[4] : k === "stats" ? GN[3] : k === "mybooks" ? DDMyBooks.T[lang].t : k === "plan" ? DP.label : k === "mag" && DR ? DR.labels.mag : k === "shop" ? SX.shop : k === "placement" ? X.pl : k === "words" ? DL.labels.vocab : ["learn", "read", "write", "prep", "fun", "hear", "beruf", "gram", "interview", "hire", "kids"].includes(k) ? DL.labels[k] : k === "speak" ? DL.labels.speakL : ["x"].includes(k) ? DL.labels[k] : X[k]);
  const MN = { ar: { menu: "القائمة", close: "إغلاق", main: "التنقل الرئيسي" }, en: { menu: "Menu", close: "Close", main: "Main navigation" }, de: { menu: "Menü", close: "Schließen", main: "Hauptnavigation" } }[lang];
  const BK = (KID ? ["kids", "mybooks", "sess", "msgs"] : DAY ? ["home", "mybooks", "hw", "msgs"] : active ? ["home", "mybooks", "learn", "hw"] : onTrial ? ["home", "mybooks", "learn", "shop"] : ["home", "shop", "placement", "msgs"]).filter((k) => tabs.some((t) => t[0] === k));
  const plChip = (() => { const pkN = (v) => (typeof v === "string" ? v : (v && (v[lang] || v.en || v.ar || v.de)) || ""), pk = active && ME.enrollment ? (C.packages || []).find((p) => p.id === ME.enrollment.package) : null;
    const top = pk && (pk.id === "komplett" || pk.id === "ziel"), t = pk ? (top ? "👑 " : "⭐ ") + pkN(pk.name) : active ? "⭐ " + ({ ar: "مشترك", en: "Subscribed", de: "Abonniert" }[lang]) : onTrial ? ({ ar: "تجربة مجانية", en: "Free trial", de: "Gratis-Test" }[lang]) : ({ ar: "الخطة المجانية", en: "Free plan", de: "Gratis" }[lang]);
    return `<button type="button" id="plChip" data-bv="${KID ? "home" : active ? "stats" : "shop"}" title="${esc(t)}" dir="auto" style="min-height:32px;border:0;cursor:pointer;border-radius:20px;padding:5px 12px;font:700 13px var(--fl);white-space:nowrap;max-width:46vw;overflow:hidden;text-overflow:ellipsis;${active ? (top ? "background:linear-gradient(135deg,#f6c453,#e09b16);color:#1d1400" : "background:#1B7353;color:#fff") : "background:#EEF1F6;color:#33405c"}">${(() => { const m = String(t).match(/^(\S+\s+\S+)(\s.*)$/); return m && pk ? `${esc(m[1])}<span class="plr">${esc(m[2])}</span>` : esc(t); })()}</button>`; })();
  // the bell, the page of notifications and the trainer's corrections on the exact place (notes.js)
  const when = (q, fn, n = 40) => { const el = $(q); if (el) return fn(el); if (n) setTimeout(() => when(q, fn, n - 1), 150); };
  const NFX = window.DDFix({ V, lang, esc, icon, api, post, dt, when, hwTask: (t) => hwTask(t), notices: ME.notices || [], top: (t, x = "") => `<div class="topline"><h2>${t}</h2>${x}</div>`, go: (v) => go(v), lgo: (...a) => lgo(...a), today: (el) => DAY ? null : DP.today(el), ask: (x) => { ASK = x; go("msgs"); }, has: (k) => k === "plan" ? DP.on : (tabs.some((t) => t[0] === k && !t[2]) || (k === "book" && canLearn && !KID)) });
  $("#nav").innerHTML = `<a href="/" aria-label="dabei Deutsch"><img src="/assets/logo-dark.svg" alt="dabei Deutsch"></a>${plChip}${ME.user.role === "preview" ? "" : NFX.badgeHtml}<div class="lsw" role="group" aria-label="Language">${[["ar", "ع"], ["en", "EN"], ["de", "DE"]].map(([k, n]) => `<button type="button" data-l="${k}" class="${lang === k ? "on" : ""}" aria-pressed="${lang === k}" lang="${k}">${n}</button>`).join("")}</div><div class="navtabs" id="navSheet" aria-label="${MN.menu}"><div class="mhead"><b>${MN.menu}<small>${(plChip.match(/title="([^"]*)"/) || [])[1] || ""}</small></b><button type="button" class="mx" data-mclose aria-label="${MN.close}">${icon("x")}</button></div>${tabs.map(([k, ic, lk], i) => k === "-" ? (lk ? `${tabs.slice(0, i).some((t) => t[0] === "-" && t[2]) ? "</div></details>" : ""}<details class="ngd"><summary>${ic}</summary><div class="ngi">` : `<div class="ng">${ic}</div>`) : `<button data-v="${k}"${lk ? ' class="lk"' : ""}>${icon(ic)} ${lab(k)}${k === "msgs" ? ` <span class="b" id="unread">${ME.unread || ""}</span>` : ""}${lk ? `${lvOff(k) ? ` <bdi class="lvl">${lvOff(k)}</bdi>` : ""}<svg class="ic lki" aria-hidden="true"><use href="/assets/icons.svg#i-lock"/></svg>` : ""}</button>`).join("")}${DAY ? "</div></details>" : ""}<button type="button" class="mout" data-logout>${icon("logout")} ${X.out}</button></div>
    <div class="foot"><span class="un">${esc(ME.user.name)}</span><br><a href="#" id="logout" style="color:#AEB8D0">${X.out}</a></div>
    <div class="nscrim" data-mclose></div><nav class="bnav" id="bnav" aria-label="${MN.main}">${BK.map((k) => `<button type="button" data-bv="${k}">${icon(tabs.find((t) => t[0] === k)[1])}<span>${lab(k)}</span>${k === "msgs" ? `<span class="b" id="unreadB">${ME.unread || ""}</span>` : ""}</button>`).join("")}<button type="button" data-menu aria-controls="navSheet" aria-expanded="false">${icon("menu-2")}<span>${MN.menu}</span>${BK.includes("msgs") ? "" : `<span class="b" id="unreadB">${ME.unread || ""}</span>`}</button></nav>`;
  document.documentElement.classList.add("has-bnav"); NFX.badge(); if ($("#bell")) $("#bell").onclick = () => go("alerts");
  $("#logout").onclick = async (e) => { e.preventDefault(); leaving = true; forget(); await bye(); await post("/api/auth/logout", {}); location.replace("/"); };
  // Dabei Arcade: the link appears only when the server opens it for this account (switched off = nothing shown)
  if (ME.arcade_open && !$("#arcLink")) {   // comes with /api/me (no request of its own)
    const a = document.createElement("a"); a.id = "arcLink"; a.href = "/arcade/"; a.className = "arcl";
    a.innerHTML = `<span aria-hidden="true">🎮</span> ${esc({ ar: "ألعاب بالألماني", en: "Games in German", de: "Spiele auf Deutsch" }[lang])}`;
    const nt = $("#nav .navtabs"); (nt || $("#nav")).append(a);
  }
  if (ME.down) { const m = document.createElement("div"); m.id = "downB"; m.setAttribute("role", "status"); m.style.cssText = "background:#FFF7DB;border-bottom:1px solid #E7C65A;padding:10px 16px;text-align:center;font-weight:600";
    m.textContent = { ar: "الدروس والكتب تعمل. الرسائل والحجز والتصحيح تعود بعد قليل، وتقدّمك محفوظ على هذا الجهاز ويُرسل تلقائيًا.", en: "Lessons and books work. Messages, booking and corrections will be back shortly; your progress is saved on this device and sent automatically.", de: "Lektionen und Bücher funktionieren. Nachrichten, Buchung und Korrektur sind bald zurück; dein Fortschritt ist auf diesem Gerät gespeichert und wird automatisch gesendet." }[lang]; document.body.prepend(m); }
  // the assistant knows the sections this account may open and can start the next lesson (its answers carry buttons)
  if (C.ai && active) { DD.coach({ guide: DL.guide, sec: Object.fromEntries(tabs.filter((t) => t[0] !== "-" && !t[2]).map(([k]) => [k, String(lab(k)).replace(/<[^>]*>/g, "")])) }); const cb = $("#coachBtn"), f = $("#nav .foot"); if (cb && f) $("#nav").insertBefore(cb, f); }   // part of the menu, never over the page (PQ-02)
  const top = (title, extra = "") => `<div class="topline"><h2>${title}</h2>${extra}</div>`;
  const plCard = () => {
    const p = ME.placement; if (ME.user.role === "preview") return "";
    if (p && p.review === "released") return "";
    let skip = false; try { skip = !p && +localStorage.getItem("dd_test_skip") > Date.now() - 3 * 864e5; } catch {}
    if (skip) return "";
    return `<div class="card" style="margin-bottom:14px;border:2px solid ${p ? "var(--line)" : "var(--gold)"}">${p ? X.plPending : `<b>${icon("target")} ${X.plNone}</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><a class="btn gold sm" href="/test/">${X.plStart}</a><button class="btn soft sm" id="plSkip">${X.plSkip}</button></div>`}</div>`;
  };
  document.addEventListener("click", (e) => { if (e.target.id === "plSkip") { try { localStorage.setItem("dd_test_skip", String(Date.now())); } catch {} e.target.closest(".card").remove(); } });
  // «continue where you left off» + Grammar Compass (progress comes from the books, saved per licence key)
  const booksTo = (to) => "/api/me/books?to=" + encodeURIComponent(to);
  const lvNow = () => String(ME.level || (ENT.levels || [])[0] || "A1").slice(0, 2).toUpperCase();
  // the student's interactive book, first on Home (mybooks.js hero)
  const bookHero = async () => { const box = $("#bookHero"); if (!box) return; const r = active ? (await Promise.all([api("/api/me/continue").catch(() => ({})), DL.kit.ready]))[0] : {};
    const h = await DDMyBooks.hero({ esc, icon, lang, lv: active ? lvNow() : "A1", items: (r && r.items) || [], trial: !active, strip: active }).catch(() => ""); if (box.isConnected) { box.innerHTML = h; box.removeAttribute("aria-busy"); box.style.minHeight = ""; } return r; };
  const contCard = async (lv, r0) => {
    const box = document.createElement("div"); box.className = "grid g2"; box.style.marginTop = "14px"; box.id = "contBox";
    box.innerHTML = /^(A1|A2|B1|B2)$/.test(lv) ? `<div class="card"><h3 class="mt0">${X.kompass} <span class="de">${lv}</span></h3><p class="muted mt0">${X.kompassX}</p><a class="btn navy sm" href="${booksTo("/kompass/" + lv.toLowerCase())}">${X.open}</a></div>` : "";
    const anchor = V.querySelector(".grid.g2"); if (anchor) anchor.after(box); else V.append(box);
    const r = (await r0) || {};
    api("/api/me/words").then((w) => {
      if (!w || !$("#contBox")) return; const c = document.createElement("div"); c.className = "card"; c.id = "wordsC";
      const b = w.band || ((r.items || []).find((x) => x.band < 100) || {}).band || 1;
      c.innerHTML = `<h3 class="mt0">${X.wordsT}</h3><p class="muted mt0">${w.total ? X.wordsX(w.total, w.due, w.learned) : X.wordsNone}</p>` + (w.total ? `<a class="btn ${w.due ? "gold" : "navy"} sm" href="${booksTo("/band" + b + "/?review=1")}">${X.wordsGo}${w.due ? " (" + w.due + ")" : ""} ${lang === "ar" ? "←" : "→"}</a>` : "");
      $("#contBox").append(c);
    }).catch(() => {});
  };
  let GDATA = null;
  const gdata = async () => GDATA || (GDATA = await fetch("/app/germany.json").then((r) => r.json()));
  const tx = (o) => (o ? o[lang] || o.en || "" : "");
  // a package name is a plain string, or {ar} / {ar,en,de} after an edit in the admin: never print «[object Object]»
  const pkName = (v) => (typeof v === "string" ? v : (v && (v[lang] || v.en || v.ar || v.de)) || "");
  const txs = (o) => (o ? o[lang === "de" ? "en" : lang] || o.en || [] : []);
  // «this week» on the dashboard: course, week N of M, this week's homework as a checklist with deadlines, the next step;
  // in the first week also a short «how it works» guide (can be closed). Data: /api/me/assignments (the weekly plan).
  const WX = {
    ar: { t: "هذا الأسبوع", of: (w, n) => `الأسبوع ${w} من ${n}`, course: "كورسك", ends: "اشتراكك حتى", todo: "واجبات الأسبوع", next: "الخطوة القادمة", all: "كل الواجبات", none: "أنهيت واجبات الأسبوع ✓ أكمل في مسار التعلّم أو ابدأ امتحانًا تجريبيًا.", late: (n) => `الواجبات المتأخرة: ${n}`, due: "آخر موعد", mock: "امتحان تجريبي", mockGo: "أنجزه", onT: "كيف تذاكر معنا", onX: ["ابدأ بكتابك التفاعلي: كل يوم فصل أو جزء منه (شاهد، اقرأ، حلّ التمارين).", "بعد الكتاب: افتح «اليوم» وأنهِ الدرس الذي حان دوره (15–30 دقيقة). درس القواعد يفتح لك فصله في الكتاب.", "كل أسبوع: سلّم واجبات الأسبوع – القراءة والاستماع تمرين، والكتابة والكلام يصحّحهما المدرّب.", "احجز جلسة المحادثة مع المدرّب من «جلسات المحادثة».", "قبل آخر المستوى: خذ الامتحان التجريبي، وبعدها امتحان المستوى والشهادة."], ok: "فهمت" },
    en: { t: "This week", of: (w, n) => `Week ${w} of ${n}`, course: "Your course", ends: "Subscription until", todo: "This week's homework", next: "Next step", all: "All homework", none: "This week's homework is done ✓ Go on with the learning path or try a mock exam.", late: (n) => `${n} homework late`, due: "Due", mock: "Mock exam", mockGo: "Start", onT: "How learning works here", onX: ["Start with your interactive book: a chapter or part of one every day (watch, read, do the exercises).", "After the book: open «Today» and finish the next lesson (15–30 min). A grammar lesson links to its chapter in the book.", "Every week: hand in the week's homework – reading and listening are practice, writing and speaking are marked by your trainer.", "Book your speaking session with your trainer under «Speaking sessions».", "Before the end of the level: take the mock exam, then the level exam and your certificate."], ok: "Got it" },
    de: { t: "Diese Woche", of: (w, n) => `Woche ${w} von ${n}`, course: "Dein Kurs", ends: "Abo bis", todo: "Hausaufgaben der Woche", next: "Nächster Schritt", all: "Alle Hausaufgaben", none: "Die Hausaufgaben dieser Woche sind erledigt ✓ Weiter im Lernpfad oder mach eine Probeprüfung.", late: (n) => `${n} Hausaufgaben verspätet`, due: "Fällig", mock: "Probeprüfung", mockGo: "Starten", onT: "So lernst du hier", onX: ["Beginne mit deinem interaktiven Buch: jeden Tag ein Kapitel oder ein Teil davon (ansehen, lesen, üben).", "Nach dem Buch: «Heute» öffnen und die nächste Lektion machen (15–30 Min.). Jede Grammatiklektion führt zu ihrem Kapitel im Buch.", "Jede Woche: die Hausaufgaben der Woche abgeben – Lesen und Hören sind Übung, Schreiben und Sprechen korrigiert dein Trainer.", "Buche deine Sprechstunde mit dem Trainer unter «Sprechstunden».", "Vor dem Ende des Niveaus: Probeprüfung, dann Niveauprüfung und Zertifikat."], ok: "Verstanden" },
  }[lang];
  const weekCard = async (e) => {
    const box = $("#weekC"); if (!box) return;
    const r = await api("/api/me/assignments").catch(() => null); if (!r || !r.ok || !$("#weekC")) return;
    const weeks = Math.max(1, ...r.items.map((a) => a.week || 1)), w = Math.min(r.week || 1, weeks), its = r.items.filter((a) => (a.week || 1) === w);
    const doneSt = (a) => ["submitted", "reviewed", "done"].includes(a.status), late = r.items.filter((a) => a.required && a.status === "late").length;
    const SK = { lesen: "📖", hoeren: "🎧", schreiben: "✍️", sprechen: "🎙️", pruefung: "📝" };
    const nextA = r.items.find((a) => a.status === "redo") || r.items.find((a) => a.required && a.status === "late") || its.find((a) => !doneSt(a));
    let mk = null; try { mk = (JSON.parse(localStorage.getItem("dd_learn_u" + ME.user.id) || "{}").mock || {})[r.level]; } catch {}
    const lv = String(r.level || "").slice(0, 2).toUpperCase();
    box.innerHTML = `<div class="card" id="weekCard" style="margin-top:14px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><h3 class="mt0" style="margin-bottom:4px">${icon("calendar")} ${WX.t} · ${WX.of(w, weeks)}</h3><small class="muted">${WX.course}: <b class="de">${esc((e.levels || []).join(" → "))}</b>${e.end ? ` · ${WX.ends} ${dt(e.end, { day: "numeric", month: "long" })}` : ""}</small></div>
      <div style="height:8px;border-radius:8px;background:#eee;overflow:hidden;margin:6px 0 10px"><i style="display:block;height:100%;width:${Math.round((w / weeks) * 100)}%;background:var(--gold)"></i></div>
      ${late ? `<p class="msg err" style="margin:0 0 8px">${WX.late(late)}</p>` : ""}
      <b>${WX.todo}</b>${its.length ? `<ul style="list-style:none;padding:0;margin:6px 0">${its.map((a) => `<li style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:5px 0;border-bottom:1px dashed var(--line)"><span aria-hidden="true">${doneSt(a) ? "✅" : a.status === "redo" ? "🔁" : a.status === "late" ? "⏰" : "⬜"}</span><span style="flex:1;min-width:0"><span>${SK[a.skill] || ""}</span> <span class="de">${esc(a.title)}</span></span><small class="muted">${WX.due} ${dt(a.due, { day: "numeric", month: "short" })}</small></li>`).join("")}</ul>` : ""}
      ${nextA ? `<p style="margin:10px 0 0"><b>${WX.next}:</b> <span class="de">${esc(nextA.title)}</span></p>` : `<p class="muted" style="margin:10px 0 0">${WX.none}</p>`}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn navy sm" data-go="hw">${WX.all}</button>${["A1", "A2", "B1", "B2", "C1"].includes(lv) ? `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["prep", lv, "mock"]))}'>📝 ${WX.mock}${mk != null ? ` · ${mk}%` : ""}</button>` : ""}</div></div>`;
    let seen = false; try { seen = !!localStorage.getItem("dd_onb"); } catch {}
    if (w <= 1 && !seen && $("#onbC")) {
      $("#onbC").innerHTML = `<div class="card" id="onbCard" style="margin-top:14px;border:2px solid var(--gold)"><h3 class="mt0">👋 ${WX.onT}</h3><ol style="margin:0 0 10px;padding-inline-start:20px">${WX.onX.map((x) => `<li style="margin:4px 0">${esc(x)}</li>`).join("")}</ol><button type="button" class="btn gold sm" id="onbOk">${WX.ok}</button></div>`;
      $("#onbOk").onclick = () => { try { localStorage.setItem("dd_onb", "1"); } catch {} $("#onbC").innerHTML = ""; };
    }
  };
  const views = {
    async placement() {
      const r = await DD.on(api("/api/me/placement")), p = r.placement;
      if (!p) { V.innerHTML = top(X.pl) + `<div class="card"><p>${X.plNone}</p><a class="btn gold" href="/test/">${X.plStart}</a></div>`; return; }
      if (p.review !== "released") { V.innerHTML = top(X.pl) + `<div class="card">${X.plPending}</div><div style="filter:blur(6px);pointer-events:none;user-select:none;margin-top:14px" class="card"><h3 class="de">Einstufungstest · ██</h3><p class="de">Hören ██ / 25 · Lesen ██ / 25 · Schreiben ██ / 25 · Sprechen ██ / 25</p></div>`; return; }
      const f = p.final || {}, pts = f.points || {};
      V.innerHTML = top(X.pl, p.cert_id ? `<a class="btn gold" href="/cert/?id=${encodeURIComponent(p.cert_id)}" target="_blank">${icon("certificate")} ${X.plCert}</a>` : "") +
        `<div class="kp"><div class="card"><small>${X.plLevel}</small><b class="de">${esc(f.level || p.level)}</b></div><div class="card"><small>${X.plFrom}</small><b class="de">${esc(f.start || "")}</b></div><div class="card"><small>${X.plTotal}</small><b>${f.total ?? "-"}/100</b></div><div class="card"><small>${dt(p.created, { day: "numeric", month: "short" })}</small><b>✓</b></div></div>
        <div class="card" style="margin-top:14px"><h3 class="mt0">${X.plPts}</h3><table class="tb" style="width:100%">${Object.entries(pts).map(([k, v]) => `<tr><td class="de"><b>${k}</b></td><td style="width:60%"><div class="skb" style="height:10px;background:#E9ECF4;border-radius:10px;overflow:hidden"><i style="display:block;height:100%;width:${(v / 25) * 100}%;background:var(--gold)"></i></div></td><td class="de">${String(v).replace(".", ",")} / 25</td></tr>`).join("")}</table>
        ${f.note ? `<div class="aibox" style="border-color:#BFE6D0;background:#F3FBF6"><div class="h" style="color:var(--ok)">${icon("school")} ${X.plNote}</div>${esc(f.note)}</div>` : ""}${p.ai ? DD.aiWriting(p.ai.writing) + DD.aiSpeaking(p.ai.speaking) : ""}</div>`;
    },
    async germany() {
      const [G, CR] = await DD.on(Promise.all([gdata(), fetch("/learn/img/de/credits.json").then((r) => r.json()).catch(() => ({}))]));
      let ck = {}; try { ck = JSON.parse(localStorage.getItem("dd_de_ck") || "{}"); } catch {}
      const phases = G.phases || [{ id: "before", t: { ar: "", en: "", de: "" } }];
      let ph = sessionStorage.getItem("dd_de_ph") || phases[0].id; if (!phases.some((p) => p.id === ph)) ph = phases[0].id;
      const done = (st) => { const cl = txs(st.check); return cl.length && cl.every((_, i) => ck[st.id + i]); };
      const cnt = (st) => { const cl = txs(st.check); return `${st.level} · ${cl.filter((_, i) => ck[st.id + i]).length}/${cl.length} ✓`; };
      const pic = (k, h) => { const c = CR[k]; if (!c) return ""; return `<figure style="margin:0 0 10px"><img src="/learn/img/de/${k}.webp" alt="" loading="lazy" style="width:100%;height:${h}px;object-fit:cover;border-radius:12px;display:block"><figcaption class="small muted" style="margin-top:4px;overflow-wrap:anywhere">${X.photo}: ${esc(c.author)} · <a href="${esc(c.licence_url || c.page)}" target="_blank" rel="noopener">${esc(c.licence)}</a> · <a href="${esc(c.page)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`; };
      const card = (st, open) => { const cl = txs(st.check), tips = txs(st.tips);
        return `<details class="card" style="margin-bottom:12px;min-width:0;max-width:100%;overflow-wrap:anywhere" id="de-${st.id}"${open ? " open" : ""}><summary style="cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:space-between"><b style="font-size:18px">${done(st) ? "✓" : icon(st.icon)} ${esc(tx(st.t))}</b><span class="pill de">${esc(cnt(st))}</span></summary>
          <div style="margin-top:12px">${st.img ? pic(st.img, 180) : ""}</div>
          <p>${esc(tx(st.x))}</p>
          ${st.table ? `<div style="overflow-x:auto;max-width:100%"><table class="tb" style="width:100%;table-layout:fixed;overflow-wrap:anywhere;font-size:14px"><thead><tr><th scope="col" class="de" style="text-align:start">${esc(st.table.head[0])}</th><th scope="col" style="text-align:start">${{ ar: "ما معنى", en: "What it means", de: "Bedeutung" }[lang]}</th><th scope="col" class="de" style="text-align:start">${esc(st.table.head[3])}</th></tr></thead><tbody>${st.table.rows.map((r) => `<tr><td class="de"><b>${esc(r[0])}</b></td><td>${esc(lang === "ar" ? r[1] : r[2])}</td><td class="de">${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>` : ""}
          <h4>${X.words}</h4><div style="display:flex;flex-wrap:wrap;gap:6px">${st.words.map((w) => `<span class="pill" style="white-space:normal;overflow-wrap:anywhere"><b class="de" lang="de">${esc(w[0])}</b>&nbsp;· ${esc(lang === "ar" ? w[1] : w[2])}</span>`).join("")}</div>
          ${st.dialog ? `<h4>${X.dialog}</h4><div class="card" style="background:#F6F7FB">${st.dialog.map((l) => `<p style="margin:6px 0"><b class="de">${esc(l[0])}:</b> <span class="de" lang="de">${esc(l[1])}</span>${lang === "ar" ? `<br><small class="muted">${esc(l[2])}</small>` : ""}</p>`).join("")}<p class="small muted" style="margin-bottom:0">${X.practise}</p></div>` : ""}
          <h4>${X.checklist}</h4>${cl.map((c, i) => `<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="checkbox" data-ck="${st.id + i}"${ck[st.id + i] ? " checked" : ""}> <span>${esc(c)}</span></label>`).join("")}
          ${tips.length ? `<div class="card" style="background:#FFF8E6;border-color:#F3DFA8;margin-top:12px"><b>${X.tipsT}</b><ul style="margin:6px 0 0;padding-inline-start:20px">${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
          ${st.beruf ? `<p><a class="btn soft sm" href="#beruf" data-gov="beruf">💼 ${X.toBeruf} ${lang === "ar" ? "←" : "→"}</a></p>` : ""}
          ${st.links ? `<h4>${X.official}</h4>${st.links.map((l) => `<a class="pill de" style="margin:4px;white-space:normal;overflow-wrap:anywhere" target="_blank" rel="noopener" href="${esc(l[1])}">${esc(l[0])} ↗</a>`).join("")}` : ""}</details>`; };
      const draw = () => {
        const steps = G.steps.filter((s) => (s.phase || phases[0].id) === ph), P = phases.find((p) => p.id === ph);
        V.innerHTML = top(X.germany, `<span class="pill">${X.reviewed}: ${dt(G.reviewed, { day: "numeric", month: "long", year: "numeric" })}</span>`) + `<p class="muted">${X.deX}</p>` +
          `<div class="grid g3" role="tablist" style="margin-bottom:14px">${phases.map((p, i) => { const s = G.steps.filter((x) => (x.phase || phases[0].id) === p.id), d = s.filter(done).length;
            return `<button class="card" role="tab" aria-selected="${p.id === ph}" data-ph="${p.id}" style="text-align:start;cursor:pointer;border:2px solid ${p.id === ph ? "var(--gold)" : "transparent"};padding:12px"><b style="font-size:17px">${i + 1}. ${esc(tx(p.t))}</b><br><small class="muted">${X.stepsN(s.length, d)}</small><div style="height:6px;background:#E9ECF4;border-radius:6px;margin-top:6px;overflow:hidden"><i style="display:block;height:100%;width:${s.length ? (d / s.length) * 100 : 0}%;background:var(--gold)"></i></div></button>`; }).join("")}</div>` +
          (P && P.img ? pic(P.img, 220) : "") + (P && P.x ? `<p><b>${esc(tx(P.x))}</b></p>` : "") +
          steps.map((st, i) => card(st, false)).join("") + `<p class="small muted">${X.note}</p>`;
      };
      draw();
      V.onclick = (e) => { const b = e.target.closest("[data-ph]"); if (b) { ph = b.dataset.ph; try { sessionStorage.setItem("dd_de_ph", ph); } catch {} draw(); window.scrollTo(0, 0); return; }
        const g = e.target.closest("[data-gov]"); if (g) { e.preventDefault(); const n = document.querySelector(`#nav button[data-v="${g.dataset.gov}"]`); if (n) n.click(); } };
      V.onchange = (e) => { const k = e.target.dataset.ck; if (!k) return; ck[k] = e.target.checked; try { localStorage.setItem("dd_de_ck", JSON.stringify(ck)); } catch {}
        const d = e.target.closest("details"), st = G.steps.find((x) => "de-" + x.id === d.id); d.querySelector("summary .pill").textContent = cnt(st); };
    },
    async watch(lv) {
      const [G, VD] = await DD.on(Promise.all([gdata(), api("/api/me/videos").catch(() => ({ topics: [] }))]));
      const LV = ["A1", "A2", "B1", "B2", "C1"], mine = String(ME.level || "A1").slice(0, 2).toUpperCase();
      const E0 = ME.ent || {}, seeLv = (l) => E0.all || (E0.levels || []).includes(l) || (E0.trial && l === "A1");
      lv = LV.includes(lv) && seeLv(lv) ? lv : seeLv(mine) ? mine : LV.find(seeLv) || "A1";
      const T = (VD.topics || []).filter((t) => t.level === lv && t.vids && t.vids.length);
      const LKT = { ar: "غير متاح في اشتراكك – اشترك حتى يُفتح", en: "Not in your subscription – subscribe to open it", de: "Nicht in deinem Abo – abonnieren zum Öffnen" }[lang], UPG = { ar: "افتح المستويات الأخرى", en: "Unlock the other levels", de: "Weitere Niveaus freischalten" }[lang];
      V.innerHTML = top(X.watch) + `<div class="card gvl"><div class="gvh"><div><h3 class="mt0">${icon("player-play")} ${X.gv}</h3><p class="muted mt0">${X.gvX}</p></div><div class="seg" role="group">${LV.map((l) => seeLv(l) ? `<button type="button" class="${l === lv ? "on" : ""}" data-glv="${l}" aria-pressed="${l === lv}">${l}</button>` : `<button type="button" class="lvlock" disabled aria-disabled="true" title="${LKT}">🔒 ${l}</button>`).join("")}</div>${LV.some((l) => !seeLv(l)) ? `<a class="small" href="#shop" data-go="shop" id="gvUp">🔒 ${UPG} ${lang === "ar" ? "←" : "→"}</a>` : ""}</div>` +
        T.map((t, n) => `<details class="gvt" id="gv-${esc(t.id)}"><summary><span class="gn">${n + 1}</span><span class="gtt"><b class="de">${esc(t.de)}</b>${lang === "de" ? "" : `<span class="muted">${esc(t[lang] || t.en)}</span>`}</span><span class="pill">${icon("movie")} ${t.vids.length}</span></summary><div class="grid g2" style="margin-top:10px">${t.vids.map((v) => `<div><button type="button" class="gvp" data-id="${esc(v.id)}" aria-label="▶ ${esc(v.t)}" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:10px;cursor:pointer;background:#111 url(https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg) center/cover;color:#fff;font-size:30px">▶</button><p class="de" style="margin:6px 0 0;overflow-wrap:anywhere"><b>${esc(v.t)}</b><br><span class="muted">${esc(v.c)}${v.d ? " · " + esc(v.d) : ""}</span></p></div>`).join("")}</div></details>`).join("") +
        `</div>`;   // owner: everything stays inside the platform – the list of outside sites was removed
      V.onclick = (e) => {
        const l = e.target.closest("[data-glv]"); if (l && !l.disabled) return views.watch(l.dataset.glv);
        const b = e.target.closest(".gvp"); if (!b) return;
        const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de`;
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.title = b.getAttribute("aria-label"); f.style.cssText = "display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:10px"; b.replaceWith(f);
      };
    },
    async stats() {
      const BOOKSLOT = '<div id="bookHero" aria-busy="true" style="min-height:300px"><span class="skel"></span></div>';
      const todaySlot = '<div id="todaySlot" aria-busy="true" style="margin-block:14px"><span class="skel"></span></div>';
      const todayCard = async () => {
        const slot = $("#todaySlot");
        if (!slot) return;
        try {
          const card = await DD.on(DL.todayCard());
          if (slot.isConnected) slot.innerHTML = card;
        } catch {
          if (slot.isConnected) slot.innerHTML = `<button type="button" class="btn navy" data-go="learn">${DL.labels.learn}</button>`;
        } finally { slot.removeAttribute("aria-busy"); }
      };
      if (!active) {
        const num = DD.salesNumber(C);
        V.innerHTML = top(X.hi(esc(ME.user.name.split(" ")[0]))) + graceCard() + emailCard() + certCard() + plCard() + trialCard() + ((ME.ent || {}).expired ? "" : `<div class="card" style="border:2px solid var(--gold)"><h3>${icon("clock")} ${X.pending}</h3><p class="muted">${X.pendingX}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn wa" target="_blank" rel="noopener" href="${wa(num, subMsg())}">${icon("brand-whatsapp")} ${X.buy}</a><a class="btn navy" href="/#packages">${X.seePk}</a><a class="btn soft" href="/test/">${X.test}</a></div></div>`) + `<div class="card" style="margin-top:14px">${pkCards()}</div><div class="card" style="margin-top:14px" id="homeShop"></div>`;
        shopBlock(false).then((h) => { const b = $("#homeShop"); if (b) { if (h) b.innerHTML = h; else b.remove(); } });
        if (canLearn) {
          (V.querySelector("#trialC") || V.querySelector(".topline")).insertAdjacentHTML("afterend", (ME.ent && ME.ent.trial ? BOOKSLOT : "") + todaySlot); bookHero();
          todayCard();
        }
        return;
      }
      const e = ME.enrollment, ex = ME.exam || {}, pr = ex.total ? Math.round(((ex.total - ex.open) / ex.total) * 100) : 0;
      const ns = ME.next_session;
      V.innerHTML = top(DAY ? GN[3] : X.hi(esc(ME.user.name.split(" ")[0]))) +
        (DAY ? "" : `<div id="liveC"></div>${BOOKSLOT}<div id="dpHome"></div>`) + badge() + graceCard() + emailCard() + certCard() + plCard() + `<div class="kp"><div class="card"><small>${X.level}</small><b class="de">${esc(ME.level)}</b><small class="de">${e.levels.join(" → ")}</small></div><div class="card"><small>${X.pts}</small><b>${fmt(ME.points)}</b></div><div class="card"><small>${X.streak}</small><b>🔥 ${ME.streak}</b></div><div class="card"><small>${X.rankM}</small><b>${ME.points > 0 ? "#" + ME.rank : "—"}</b></div></div>
        ${DR ? `<button class="btn soft" data-go="mag" style="margin:12px 0">${icon("sparkles")} ${esc(lab("mag"))} · XP</button>` : ""}${DAY ? "" : `<div id="onbC"></div><div id="weekC"></div>`}${planCard()}
        <div class="grid g2" style="margin-top:14px"><div class="card" style="display:flex;flex-wrap:wrap;gap:18px;align-items:center"><div class="lvl-ring" style="--p:${pr}"><div>${ex.total - ex.open}/${ex.total}<small>${X.progress}</small></div></div><div><h3 class="mt0">${X.progress} <span class="de">${esc(ME.level)}</span></h3><p class="muted mt0">${X.hwDone(ex.total - ex.open, ex.total)}</p>
          <button class="btn navy sm" data-go="${ex.open ? "hw" : "exam"}">${ex.open ? X.hw : X.exam}</button></div></div>
          <div class="card"><h3 class="mt0">${icon("calendar")} ${X.next}</h3>${ns ? `<p><b>${dt(ns.starts_at)}</b><br><span class="muted">${esc(ns.title || "")}</span></p>` : `<p class="muted">${X.none}</p>`}<p class="muted mt0">${X.sessUsed(e.sessions_used, e.sessions_total)}</p><button class="btn soft sm" data-go="sess">${X.sess}</button></div></div>
        ${ME.certificates.length ? `<div class="card" style="margin-top:14px"><h3 class="mt0">${icon("certificate")} ${X.certs}</h3>${ME.certificates.map((c) => `<a class="pill de" style="margin:4px" href="/cert/?id=${encodeURIComponent(c.id)}" target="_blank">${esc(c.level)} · ${c.score}%</a>`).join("")}</div>` : ""}`;
      if (DAY) { if (ME.user.lic_key) contCard(lvNow(), null); return; }
      DDLive.home($("#liveC"), ns, { post, esc, icon, lang, dt });
      const r0 = bookHero(); if (ME.user.lic_key) contCard(lvNow(), r0);
      V.querySelector(".kp").insertAdjacentHTML("afterend", todaySlot);
      todayCard(); weekCard(e); DP.today($("#dpHome"));
    },
    async hw(want) {
      const [r, dy] = await DD.on(Promise.all([api("/api/me/assignments"), DAY ? Promise.race([api("/api/me/day?l=" + lang).catch(() => null), new Promise((k) => setTimeout(k, 3000, null))]) : null]));   // a slow answer about the day does not hold up the homework
      const HG = { ar: { now: "مطلوب منك الآن", nowX: "سلّم من الأعلى إلى الأسفل. اضغط على الواجب ليفتح هنا.", none: "لا يوجد واجب مطلوب منك الآن 🎉", wait: "عند مدرّبك", waitX: "وصلت كلها. لا تحتاج أن ترسلها مرة أخرى، وسيصلك إشعار عند التصحيح.", done: "تم تصحيحه أو إنجازه", next: "واجبات الأسابيع القادمة", extra: "تدريب إضافي لمن يريد", ok: "✓ وصل لمدرّبك", okX: "لا تحتاج أن ترسله مرة أخرى. سيصلك إشعار عند التصحيح.", swap: "أرسلت شيئًا بالخطأ؟ استبدل ما أرسلته", better: "تمرّن أكثر: سلّم نسخة أفضل (اختياري)", task: "المطلوب", wk: "الأسبوع", from: "من مدرّبك", open: "افتح", did: "أنهيته ✓", day: "اليوم", sent: "إجابتك" },
        en: { now: "To hand in now", nowX: "Work from top to bottom. Tap a homework to open it here.", none: "No homework to hand in right now 🎉", wait: "With your trainer", waitX: "All of it has arrived. You do not need to send it again; you get a notification when it is marked.", done: "Marked or done", next: "Homework of the coming weeks", extra: "Extra practice, if you like", ok: "✓ Your trainer has it", okX: "You do not need to send it again. You get a notification when it is marked.", swap: "Sent the wrong thing? Replace it", better: "Practise more: hand in a better version (optional)", task: "The task", wk: "Week", from: "From your trainer", open: "Open", did: "Done ✓", day: "Day", sent: "Your answer" },
        de: { now: "Jetzt abzugeben", nowX: "Von oben nach unten. Tippe auf eine Hausaufgabe, sie öffnet sich hier.", none: "Im Moment ist nichts abzugeben 🎉", wait: "Bei deinem Trainer", waitX: "Alles ist angekommen. Du musst nichts noch einmal schicken und bekommst eine Mitteilung, wenn es korrigiert ist.", done: "Korrigiert oder erledigt", next: "Hausaufgaben der nächsten Wochen", extra: "Extra üben, wenn du möchtest", ok: "✓ Liegt bei deinem Trainer", okX: "Du musst sie nicht noch einmal schicken. Du bekommst eine Mitteilung, wenn sie korrigiert ist.", swap: "Etwas Falsches geschickt? Ersetzen", better: "Mehr üben: eine bessere Version abgeben (freiwillig)", task: "Aufgabe", wk: "Woche", from: "Von deinem Trainer", open: "Öffnen", did: "Erledigt ✓", day: "Tag", sent: "Deine Antwort" } }[lang];
      const HX = {
        ar: { wk: "الأسبوع", now: "هذا الأسبوع", all: "الكل", sk: { lesen: "📖 قراءة", hoeren: "🎧 استماع", schreiben: "✍️ كتابة", sprechen: "🎙️ كلام", pruefung: "📝 امتحان تجريبي" }, st: { redo: "مطلوب تعديل", done: "أنهيت ✓" }, req: "مطلوب للامتحان", prac: "تمرين", open: "افتح التمرين", model: "نموذج الإجابة", modelAfter: "نموذج الإجابة يظهر بعد أن تسلّم.", hist: (n) => `تسليماتك التي من قبل (${n})`, redoT: "المدرّب طالب تعديل", week: (d, n) => `${d} من ${n} مكتملة`, plan: "واجبات المستوى أسبوع بأسبوع: كل أسبوع قراءة واستماع (تمرين) وكتابة وكلام (المدرّب يصحّحهما وهما مطلوبان لامتحان المستوى).", none: "لا يوجد واجبات هنا." },
        en: { wk: "Week", now: "This week", all: "All", sk: { lesen: "📖 Reading", hoeren: "🎧 Listening", schreiben: "✍️ Writing", sprechen: "🎙️ Speaking", pruefung: "📝 Mock exam" }, st: { redo: "Please revise", done: "Done ✓" }, req: "Required for the exam", prac: "Practice", open: "Open the exercise", model: "Model answer", modelAfter: "The model answer appears after you hand in.", hist: (n) => `Your earlier versions (${n})`, redoT: "Your trainer asks for a new version", week: (d, n) => `${d} of ${n} done`, plan: "Your level's homework week by week: reading and listening (practice) plus writing and speaking (marked by your trainer, required for the level exam).", none: "No homework here." },
        de: { wk: "Woche", now: "Diese Woche", all: "Alle", sk: { lesen: "📖 Lesen", hoeren: "🎧 Hören", schreiben: "✍️ Schreiben", sprechen: "🎙️ Sprechen", pruefung: "📝 Probeprüfung" }, st: { redo: "Bitte überarbeiten", done: "Erledigt ✓" }, req: "Pflicht für die Prüfung", prac: "Übung", open: "Übung öffnen", model: "Musterlösung", modelAfter: "Die Musterlösung siehst du nach der Abgabe.", hist: (n) => `Deine früheren Versionen (${n})`, redoT: "Dein Trainer möchte eine neue Version", week: (d, n) => `${d} von ${n} erledigt`, plan: "Hausaufgaben deines Niveaus Woche für Woche: Lesen und Hören (Übung) sowie Schreiben und Sprechen (vom Trainer korrigiert, Pflicht für die Niveauprüfung).", none: "Hier gibt es keine Hausaufgaben." },
      }[lang];
      const ST = { ...X.status, ...HX.st }, doneSt = (a) => ["submitted", "reviewed", "done"].includes(a.status);
      // the mastery course: homework of a week that is not open yet is locked; the mark (AI at once, the trainer's grade
      // replaces it) must be 80 % or more for the next week to open
      const HM = { ar: { lock: (w) => `🔒 هذا الواجب يُفتح عندما تنهي الأسبوع ${w} كله.`, lockP: (t) => `🔒 أنهِ أولًا درس «${t}» في الكورس.`, need: "", pass: (g, by) => `✓ ${g != null ? g + "% · " : ""}${by === "ai" ? "تصحيح مبدئي بالذكاء الاصطناعي – ويمكن للمدرّب أن يغيّره" : by === "staff" ? "معتمد من الإدارة" : "اتحسب"}`, low: (g) => `✓ محسوب · الدرجة ${g}%`, wait: "", redo: "المدرّب طلب تعديل: سلّم نسخة جديدة." },
        en: { lock: (w) => `🔒 This homework opens when week ${w} is complete.`, lockP: (t) => `🔒 First finish the lesson “${t}” in the course.`, need: "", pass: (g, by) => `✓ ${g != null ? g + "% · " : ""}${by === "ai" ? "provisional AI mark – your trainer may change it" : by === "staff" ? "approved by the school" : "counted"}`, low: (g) => `✓ Counted · grade ${g}%`, wait: "", redo: "Your trainer asked for corrections: hand in a new version." },
        de: { lock: (w) => `🔒 Diese Hausaufgabe öffnet sich, wenn Woche ${w} abgeschlossen ist.`, lockP: (t) => `🔒 Schließe zuerst die Lektion „${t}“ im Kurs ab.`, need: "", pass: (g, by) => `✓ ${g != null ? g + " % · " : ""}${by === "ai" ? "vorläufige KI-Bewertung – dein Trainer kann sie ändern" : by === "staff" ? "von der Schule bestätigt" : "gezählt"}`, low: (g) => `✓ Gezählt · Note ${g} %`, wait: "", redo: "Dein Trainer möchte eine Korrektur: gib eine neue Version ab." } }[lang];
      const hmark = (a) => { if (a.lock) return `<p class="msg err hwlock" style="margin:8px 0">${esc(a.lock.r === "prev" ? HM.lockP(a.lock.t) : HM.lock(a.lock.w))}</p>`; const m = a.mark; if (!m || !a.required || !r.course || !r.course.gate) return "";
        const t = m.st === "pass" ? HM.pass(m.g, m.by) : m.st === "low" ? HM.low(m.g) : m.st === "wait" ? HM.wait : m.st === "redo" ? HM.redo : HM.need;
        return !t ? "" : `<p class="small hwmark ${m.st}" style="margin:8px 0;font-weight:600;color:${["pass", "low"].includes(m.st) ? "var(--ok,#1F7A4D)" : m.st === "todo" ? "inherit" : "#B42318"}">${esc(t)}</p>`; };
      const cur = Math.max(r.week || 1, (r.course && r.course.cur) || 1), it0 = r.items.find((a) => String(a.id) === String(want));
      const sent = (a) => a.submission && a.submission.status === "submitted", graded = (a) => doneSt(a) && !sent(a);
      const G = { now: r.items.filter((a) => !a.lock && (a.status === "redo" || (a.required && !doneSt(a) && (a.week || 1) <= cur))).sort((x, y) => (y.status === "redo") - (x.status === "redo") || (x.week || 1) - (y.week || 1)), wait: r.items.filter(sent), done: r.items.filter(graded) };
      const inn = new Set([...G.now, ...G.wait, ...G.done]); G.extra = r.items.filter((a) => !inn.has(a) && !a.required && !a.lock && (a.week || 1) <= cur); G.next = r.items.filter((a) => !inn.has(a) && !G.extra.includes(a));
      const tasks = ((dy && dy.tasks) || []).filter((t) => !t.done), SK1 = { lesen: "📖", hoeren: "🎧", schreiben: "✍️", sprechen: "🎙️", pruefung: "📝" };
      const card = (a) => { const s = a.submission, ai = s && s.ai, txt = a.kind !== "audio", aud = a.kind !== "text";
        return `<details class="hw hwr ${a.status}" id="a${a.id}" name="hwr"${it0 === a ? " open" : ""}><summary><span class="ic" aria-hidden="true">${a.lock ? "🔒" : a.status === "redo" ? "🔁" : sent(a) ? "📨" : doneSt(a) ? "✅" : SK1[a.skill] || "📝"}</span><span class="tt"><b class="de" dir="auto">${esc(a.title)}</b><small class="muted">${HG.wk} ${a.week || 1}${doneSt(a) ? "" : ` · ${X.due}: ${dt(a.due, { day: "numeric", month: "long" })}`}</small></span><span class="st ${a.status}">${sent(a) ? HG.ok : a.status === "reviewed" && s && s.grade != null ? `${s.grade}/100` : ST[a.status] || a.status}</span></summary><div class="hwb">
          ${sent(a) ? `<p class="msg ok" style="margin:0 0 10px">${HG.ok}. ${HG.okX}</p>` : ""}<div class="task" style="white-space:pre-wrap">${esc(hwTask(a.task))}</div>
          ${hmark(a)}${a.ref ? `<p style="margin:8px 0"><button type="button" class="btn navy sm" data-lgo='${esc(JSON.stringify(a.ref))}'>${icon("player-play")} ${HX.open}</button></p>` : ""}
          ${s && s.status === "redo" ? `<div class="aibox" style="border-color:#F5C2C9;background:#FFF5F6"><div class="h" style="color:var(--red)">🔁 ${HX.redoT}${s.grade != null ? ` · ${X.grade} ${s.grade}/100` : ""}</div>${esc(s.feedback || "")}</div>` : ""}
          ${s && s.status === "reviewed" ? `<div class="aibox" style="border-color:#BFE6D0;background:#F3FBF6"><div class="h" style="color:var(--ok)">${icon("school")} ${X.trainerSays} · ${X.grade} ${s.grade}/100</div>${esc(s.feedback || "")}</div>` : ""}
          ${s && s.notes ? `<p style="margin:8px 0"><button type="button" class="btn gold sm" data-lgo='${esc(JSON.stringify(["fix", "sub", String(s.id)]))}'>✏️ ${esc(NFX.T.hw(s.notes))}</button></p>` : ""}
          ${ai ? DD.aiWriting(ai.writing) + DD.aiSpeaking(ai.speaking) : ""}
          ${a.model ? `<details class="mdl" style="margin-top:8px"><summary style="cursor:pointer">${icon("bulb")} ${HX.model}</summary><div class="de" dir="ltr" style="text-align:left;white-space:pre-wrap;margin-top:6px">${esc(a.model)}</div></details>` : a.has_model ? `<p class="small muted" style="margin:6px 0">🔒 ${HX.modelAfter}</p>` : ""}
          ${(a.history || []).length ? `<details style="margin-top:8px"><summary class="muted" style="cursor:pointer">${HX.hist(a.history.length)}</summary>${a.history.map((h) => `<div style="border-top:1px solid #eee;padding:6px 0"><small class="muted">${dt(h.created, { day: "numeric", month: "short" })} · <span class="st ${h.status}">${ST[h.status] || h.status}</span>${h.grade != null ? ` · ${h.grade}/100` : ""}</small>${h.text ? `<div class="de" dir="ltr" style="text-align:left;white-space:pre-wrap">${esc(h.text)}</div>` : ""}${h.feedback ? `<div class="small"><b>${X.trainerSays}:</b> ${esc(h.feedback)}</div>` : ""}${h.notes ? `<button type="button" class="btn soft sm" data-lgo='${esc(JSON.stringify(["fix", "sub", String(h.id)]))}'>✏️ ${esc(NFX.T.hw(h.notes))}</button>` : ""}</div>`).join("")}</details>` : ""}
          ${s && (s.text || s.audio_key) && s.status !== "redo" ? `<details style="margin-top:8px"><summary class="muted" style="cursor:pointer">${HG.sent}</summary>${s.text ? `<div class="de" dir="ltr" style="text-align:left;white-space:pre-wrap">${esc(s.text)}</div>` : ""}${s.audio_key ? `<audio controls preload="none" src="/api/me/note-audio?src=sub&sid=${s.id}" style="width:100%"></audio>` : ""}</details>` : ""}
          ${a.lock ? "" : `<details class="hwsend"${s && s.status !== "redo" ? "" : " open"}><summary class="muted" style="cursor:pointer;margin-top:8px">${s && s.status !== "redo" ? (sent(a) ? HG.swap : HG.better) : X.send}</summary>${txt ? `<textarea class="f de" rows="6" data-t="${a.id}" dir="ltr" style="text-align:left;margin-top:8px" placeholder="${esc(X.write)}"></textarea>` : `<input type="hidden" data-t="${a.id}" value="">`}
          ${aud ? `<div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap"><button class="btn soft sm" data-rec="${a.id}">${X.rec}</button><span class="muted" data-rs="${a.id}"></span><audio data-pb="${a.id}" controls class="hide"></audio></div>` : ""}
          <button class="btn gold" data-send="${a.id}" style="margin-top:10px">${X.send}</button> <span class="msg" data-m="${a.id}"></span></details>`}</div></details>`; };
      const grp = (k, L, o) => !L.length ? "" : o ? `<section class="hwg" id="hw-${k}"><h3>${HG[k]} <span class="pill">${L.length}</span></h3>${HG[k + "X"] ? `<p class="muted small mt0">${HG[k + "X"]}</p>` : ""}${L.map(card).join("")}</section>` : `<details class="hwg fold" id="hw-${k}"${it0 && L.includes(it0) ? " open" : ""}><summary><b>${HG[k]}</b> <span class="pill">${L.length}</span></summary>${L.map(card).join("")}</details>`;
      // handed in from the interactive books: the status, the answer, and the way back to the same place in the book
      const HB = { ar: ["من الكتب التفاعلية", "افتح المكان في الكتاب"], en: ["From the interactive books", "Open the place in the book"], de: ["Aus den interaktiven Büchern", "Stelle im Buch öffnen"] }[lang];
      const bks = () => !(r.books || []).length ? "" : `<section class="hwg" id="hw-books"><h3>📚 ${HB[0]} <span class="pill">${r.books.length}</span></h3>${r.books.map((x) => `<details class="hw hwr ${x.status}" name="hwr"><summary><span class="ic" aria-hidden="true">${x.status === "redo" ? "🔁" : x.status === "submitted" ? "📨" : "✅"}</span><span class="tt"><b class="de" dir="auto">${esc(x.title)}</b><small class="muted">${dt(x.created, { day: "numeric", month: "long" })}</small></span><span class="st ${x.status}">${x.status === "submitted" ? HG.ok : x.status === "reviewed" && x.grade != null ? `${x.grade}/100` : ST[x.status] || x.status}</span></summary><div class="hwb">${x.feedback ? `<div class="aibox"><div class="h">${icon("school")} ${X.trainerSays}</div>${esc(x.feedback)}</div>` : ""}<p style="display:flex;gap:8px;flex-wrap:wrap">${x.notes ? `<button type="button" class="btn gold sm" data-lgo='${esc(JSON.stringify(["fix", "sub", String(x.id)]))}'>✏️ ${esc(NFX.T.hw(x.notes))}</button>` : ""}<button type="button" class="btn navy sm" data-pl="${esc(x.to)}">${HB[1]}</button></p><details><summary class="muted" style="cursor:pointer">${HG.sent}</summary><div class="de" dir="ltr" style="text-align:left;white-space:pre-wrap">${esc(x.text || "")}</div></details></div></details>`).join("")}</section>`;
      V.innerHTML = top(`${X.hw} · <span class="de">${esc(r.level)}</span>`) +
        (r.before ? `<p class="msg ok" id="hwAgain" style="margin:0 0 12px">🔁 ${{ ar: (d) => `بدأت هذا المستوى من جديد يوم ${d}. عملك السابق محفوظ: افتح أي واجب لترى نسخك القديمة ودرجاتها.`, en: (d) => `You started this level again on ${d}. Your earlier work is kept: open a homework to see your old versions and their grades.`, de: (d) => `Du hast dieses Niveau am ${d} neu begonnen. Deine frühere Arbeit ist gespeichert: Öffne eine Hausaufgabe, dann siehst du alte Versionen und Noten.` }[lang](dt(r.before.since, { day: "numeric", month: "long" }))}</p>` : "") +
        (G.now.length || tasks.length ? `<section class="hwg" id="hw-now"><h3>📌 ${HG.now} <span class="pill">${G.now.length + tasks.length}</span></h3><p class="muted small mt0">${HG.nowX}</p>${tasks.map((t) => `<div class="hw hwr open tk" data-task="${t.id}"><div class="tkr"><span class="ic" aria-hidden="true">📝</span><span class="tt"><b>${esc(t.title)}</b><small class="muted">${HG.from}${t.due ? ` · ${X.due}: ${dt(t.due + "T12:00:00", { day: "numeric", month: "long" })}` : ""}</small>${t.note ? `<span style="white-space:pre-wrap">${esc(t.note)}</span>` : ""}</span>${t.go ? `<button type="button" class="btn navy sm" data-pl="${esc(t.go)}">${HG.open}</button>` : ""}<button type="button" class="btn soft sm" data-tdone="${t.id}">${HG.did}</button></div></div>`).join("")}${G.now.map(card).join("")}</section>` : (r.books || []).some((x) => x.status === "redo") ? "" : `<div class="card" id="hw-now" style="text-align:center;margin-bottom:14px"><b>${HG.none}</b></div>`) +
        bks() + grp("wait", G.wait, 1) + grp("done", G.done) + grp("extra", G.extra) + grp("next", G.next) + (r.items.length ? "" : `<div class="card">${HX.none}</div>`) +
        `<p class="small muted" id="hwSum">${{ ar: (q, d) => `المطلوب لامتحان المستوى: ${q} واجبًا، أنهيت منها ${d}.`, en: (q, d) => `Required for the level exam: ${q} homework tasks, ${d} done.`, de: (q, d) => `Pflicht für die Niveauprüfung: ${q} Hausaufgaben, ${d} erledigt.` }[lang](r.items.filter((a) => a.required).length, r.items.filter((a) => a.required && doneSt(a)).length)}</p>`;
      if (it0) requestAnimationFrame(() => { const c = $(`#a${it0.id}`); if (c) c.scrollIntoView({ block: "start" }); });
      // recordings sent from the interactive books (shadowing): status and the trainer's answer
      api("/api/me/shadow").then((sr) => {
        if (!sr || !sr.ok || !sr.items.length || !$("#hwSum") || $("#shdC")) return;
        const SH = { ar: { t: "تسجيلاتك من الكتب (شادوينج)", sub: "أُرسل للمدرّب", rev: "المدرّب رد", redo: "مطلوب تعديل" }, en: { t: "Your recordings from the books (shadowing)", sub: "Sent to the trainer", rev: "Trainer answered", redo: "Please try again" }, de: { t: "Deine Aufnahmen aus den Büchern (Shadowing)", sub: "An den Trainer gesendet", rev: "Trainer hat geantwortet", redo: "Bitte noch einmal" } }[lang];
        V.insertAdjacentHTML("beforeend", `<div class="card" id="shdC" style="margin-top:12px"><h3 class="mt0">${icon("microphone")} ${SH.t}</h3>${sr.items.map((x) => `<div style="border-top:1px solid var(--line,#eee);padding:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span class="small de" dir="ltr">${esc(x.text || "")}</span><span class="st ${x.status === "reviewed" ? "reviewed" : x.status === "redo" ? "redo" : "submitted"}">${x.status === "reviewed" ? SH.rev + (x.grade != null ? ` · ${x.grade}/100` : "") : x.status === "redo" ? SH.redo : SH.sub}</span></div><small class="muted">${dt(x.created, { day: "numeric", month: "short" })}</small>${x.feedback ? `<div class="aibox" style="margin-top:6px">${esc(x.feedback)}</div>` : ""}</div>`).join("")}</div>`);
      }).catch(() => {});
      // Keep text in this tab so a refresh or view change can recover the draft.
      const draftKey = (id) => "dd_hw_draft:" + ME.user.id + ":" + id;
      for (const field of V.querySelectorAll("textarea[data-t]")) {
        try {
          const draft = sessionStorage.getItem(draftKey(field.dataset.t));
          if (draft !== null) field.value = draft;
        } catch {}
        field.addEventListener("input", () => {
          try { sessionStorage.setItem(draftKey(field.dataset.t),field.value); } catch {}
        });
      }
      const recs = HWREC;   // a recording that was cut off by leaving the page is still here when the student comes back
      Object.keys(recs).forEach((id) => { const R = recs[id], a = $(`[data-pb="${id}"]`); if (!R || !R.blob || R.blob === R.postedBlob || !a) return; a.src = R.url; a.classList.remove("hide"); $(`[data-rs="${id}"]`).textContent = "✓ " + { ar: "تسجيلك محفوظ. استمع إليه ثم اضغط إرسال، أو سجّل من جديد.", en: "Your recording is kept. Listen, then send it, or record again.", de: "Deine Aufnahme ist noch da. Hör sie an und sende sie, oder nimm neu auf." }[lang]; $(`[data-rec="${id}"]`).textContent = X.again; for (let d = a.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; });
      V.onclick = async (e) => {
        const t = e.target.closest("button"); if (!t) return;
        if (t.dataset.pl) return place(t.dataset.pl);
        if (t.dataset.tdone) { t.disabled = true; const q = await post("/api/me/task", { id: +t.dataset.tdone, done: true }); if (q.ok) return views.hw(); t.disabled = false; return; }
        if (t.dataset.rec) { const id = t.dataset.rec; recs[id] = recs[id] || DRec((st, s, url) => { const o = $(`[data-rs="${id}"]`), t = $(`[data-rec="${id}"]`); if (!o || !t) return; o.textContent = st === "rec" ? `${s}s…` : "✓"; t.textContent = st === "rec" ? X.stop : X.again; if (url) { const a = $(`[data-pb="${id}"]`); a.src = url; a.classList.remove("hide"); }
          // a spoken homework is handed in as soon as the recording stops: no second button to look for (a counted one only by hand)
          const it = r.items.find((x) => String(x.id) === id), b = $(`[data-send="${id}"]`); if (url && s >= 4 && it && it.kind === "audio" && !(it.mark && it.mark.st === "pass") && b && !b.disabled) b.click(); }); recs[id].keep = true; try { await recs[id].toggle(); } catch (err) { recs[id] = null; if ($(`[data-rs="${id}"]`)) $(`[data-rs="${id}"]`).textContent = { ar: "الميكروفون لا يعمل: اسمح للمتصفح باستخدام الميكروفون (علامة القفل بجانب العنوان) وجرّب مرة أخرى.", en: "Microphone blocked: allow it in the browser (lock icon next to the address) and try again.", de: "Mikrofon blockiert: im Browser erlauben (Schloss neben der Adresse) und erneut versuchen." }[lang]; } }
        if (t.dataset.send) {
          const id = t.dataset.send, m = $(`[data-m="${id}"]`); t.disabled = true; m.className = "msg"; m.textContent = X.sending;
          const field = $(`[data-t="${id}"]`), text = field?.value || "";
          const pendingKey = draftKey(id) + ":request";
          let pending;
          if (r.receipts) {
            try { pending = JSON.parse(sessionStorage.getItem(pendingKey)); } catch {}
            if (pending?.text !== text || recs[id]?.blob && recs[id].blob !== recs[id].postedBlob) pending = null;
          }
          let audio_key = pending?.audio || null;
          try {
            if (!pending && recs[id]) {
              audio_key = await recs[id].upload();
              if (recs[id].blob && !audio_key) throw new Error("upload incomplete");
              recs[id].postedBlob = recs[id].blob;
            }
          } catch {
            m.className = "msg err"; m.textContent = {ar:"لم يُرفع التسجيل، جرّب مرة أخرى.",en:"The recording did not upload. Try again.",de:"Die Aufnahme konnte nicht hochgeladen werden. Versuche es erneut."}[lang];
            t.disabled = false;
            return;
          }
          if (r.receipts && !pending) {
            pending = { id:crypto.randomUUID(), text, audio:audio_key };
            try { sessionStorage.setItem(pendingKey,JSON.stringify(pending)); } catch {}
          }
          let res;
          try {
            res = await post("/api/me/submit", { assignment_id:+id, text, audio_key, request_id:pending?.id });
          } catch {
            res = { error: {ar:"الاتصال انقطع. مسودة الكتابة ما زالت محفوظة.",en:"Connection lost. Your written draft is still here.",de:"Verbindung unterbrochen. Dein Textentwurf ist noch da."}[lang] };
          }
          if (!res.ok) { m.className = "msg err"; m.textContent = res.error || "✗"; t.disabled = false; return; }
          delete recs[id];
          try {
            sessionStorage.removeItem(pendingKey);
            if (!field || field.value === text) sessionStorage.removeItem(draftKey(id));
          } catch {}
          if (!t.isConnected) return;
          if (res.points) m.textContent = X.gotPts(res.points);
          setTimeout(() => { if (t.isConnected) views.hw(id); }, 600);
        }
      };
    },
    async exam() {
      const r = await DD.on(api("/api/me/exam")), s = r.status;
      if (!r.exam && !r.startable) { V.innerHTML = top(`${X.exam} · <span class="de">${esc(ME.level)}</span>`) + `<div class="card"><p class="exst">${s.passed ? X.exPassed : s.pending ? X.exPending : s.wait_ms ? X.exWait(Math.ceil(s.wait_ms / 36e5)) : X.exLocked(s.open)}</p>${s.last_score != null ? `<p class="muted">${X.score}: ${s.last_score}%</p>` : ""}${!s.passed && !s.pending && s.open ? `<button class="btn navy sm" data-go="hw">${X.hw}</button>` : ""}</div>`; return; }
      // the questions come only with a running attempt; the clock is the server's deadline (QA EX-05): the time left is
      // deadline − server time, counted on this device, so changing the device clock does not add time
      let E = r.exam, att = r.attempt;
      const endOf = (a) => (a ? Date.now() + (a.deadline - a.now) : Date.now() + 60 * 60e3);
      // the attempt is kept in this browser (answers, text, plays, end time): a reload, a lost connection or opening another
      // page does not lose it and does not restart the clock or the two plays of each recording (QA EX-01..EX-03)
      const XK = "dd_lexam_u" + ME.user.id + "_" + ME.level, XG = () => { try { return JSON.parse(localStorage.getItem(XK) || "null"); } catch { return null; } };
      const XS0 = XG(), XS = XS0 && (!att || XS0.att === att.id || !XS0.att) ? XS0 : null, xsLive = !!att || (XS && XS.end > Date.now() - 5 * 60e3);
      const resumeT = { ar: "أكمل الامتحان (إجاباتك محفوظة والوقت مستمر)", en: "Continue the exam (your answers are saved, the clock is running)", de: "Prüfung fortsetzen (Antworten gespeichert, die Zeit läuft)" }[lang];
      V.innerHTML = top(`${X.exam} · <span class="de">${esc(ME.level)}</span>`) + `<div class="card"><p>${xsLive ? resumeT : X.exReady}</p>${!ME.user.complete && ME.user.role !== "preview" ? `<p class="msg" style="background:#FFFBEA;border:1px solid #F2D98A;padding:10px 12px;border-radius:10px">${{ ar: "شهادتك ستُطبع بتاريخ ومكان ميلادك وبلدك، وهي ما زالت ناقصة.", en: "Your certificate is printed with your birth date, birth place and country – these are still missing.", de: "Dein Zertifikat enthält Geburtsdatum, Geburtsort und Land – diese Angaben fehlen noch." }[lang]} <a href="#profile" data-go="profile">${{ ar: "أكملها أولًا", en: "Add them first", de: "Zuerst ergänzen" }[lang]}</a></p>` : ""}<button class="btn gold" id="exGo">${xsLive ? "▶ " + resumeT.split(" (")[0] : X.exStart}</button><div class="msg" id="exGoM"></div></div>`;
      $("#exGo").onclick = async () => {
        if (!E) { $("#exGo").disabled = true; const st = await DD.on(post("/api/me/exam", { action: "start" }).catch((e) => ({ ok: false, error: e.message })));
          if (!st.ok) { $("#exGoM").className = "msg err"; $("#exGoM").textContent = st.error || "✗"; $("#exGo").disabled = false; return; }
          E = st.exam; att = st.attempt; }
        const mc = (it, name) => `<div class="mc">${it.o.map((o, i) => `<label class="opt"><input type="radio" name="${name}" value="${i}"><span class="de">${esc(o)}</span></label>`).join("")}</div>`;
        const q = (it, name, n) => `<div class="qq"><div class="qt">${n ? n + ". " : ""}${esc(it.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</div>${mc(it, name)}</div>`;
        const XB = { ar: ["أُجيب", "محفوظ على هذا الجهاز", "الأجزاء", "محفوظ"], en: ["answered", "saved on this device", "Parts", "saved"], de: ["beantwortet", "auf diesem Gerät gespeichert", "Teile", "gespeichert"] }[lang];
        V.innerHTML = top(`${X.exam} · <span class="de">${esc(E.level)}</span>`) + `<div class="exbar" role="region" aria-label="${XB[2]}" style="position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;background:#fff;border:1px solid var(--line,#E3E7EF);border-radius:12px;padding:8px 12px;margin-bottom:12px;box-shadow:0 4px 14px rgba(11,18,34,.08)"><span class="clockw" style="font:700 18px var(--fl)" aria-live="off">⏱ <b id="clk">${(() => { const s2 = Math.max(0, Math.round(((att ? endOf(att) : xsLive && XS ? XS.end : endOf(null)) - Date.now()) / 1000)); return `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, "0")}`; })()}</b></span><span id="exCnt" class="small" style="font-weight:700"></span><span id="exSaved" class="small muted" title="${XB[1]}">✓ ${XB[3]}</span><nav aria-label="${XB[2]}" style="display:flex;gap:4px;margin-inline-start:auto">${[1, 2, 3, 4, 5].map((n) => `<a href="#" data-teil="${n}" class="btn soft sm" style="padding:4px 10px;min-width:36px;text-align:center" aria-label="Teil ${n}">${n}</a>`).join("")}</nav></div>` +
          `<div class="card" id="teil1"><div class="eyebrow">Teil 1 · Sprachbausteine</div>${E.grammar.map((it, i) => q(it, "g" + i, i + 1)).join("")}</div>
          <div class="card" id="teil2" style="margin-top:12px"><div class="eyebrow">Teil 2 · Lesen</div><div class="text">${esc(E.reading.text).replace(/\n/g, "<br>")}</div>${E.reading.items.map((it, i) => q(it, "r" + i, i + 1)).join("")}</div>
          <div class="card" id="teil3" style="margin-top:12px"><div class="eyebrow">Teil 3 · Hören</div>${E.listening.map((c, ci) => `<div style="margin:10px 0"><button class="btn gold sm" data-play="${ci}">${X.play}</button> <span class="muted" data-pl="${ci}">${X.left2}</span></div>${c.items.map((it, i) => q(it, `h${ci}_${i}`, i + 1)).join("")}`).join("")}</div>
          <div class="card" id="teil4" style="margin-top:12px"><div class="eyebrow">Teil 4 · Schreiben</div><div class="text">${esc(E.writing)}</div><textarea class="f de" rows="8" id="exW" dir="ltr" style="text-align:left" aria-label="Schreiben"></textarea></div>
          <div class="card" id="teil5" style="margin-top:12px"><div class="eyebrow">Teil 5 · Sprechen</div><div class="text">${esc(E.speaking)}</div><button class="btn soft sm" id="exRec">${X.rec}</button> <span class="muted" id="exRs"></span><audio id="exPb" controls class="hide" style="width:100%;margin-top:8px"></audio></div>
          <button class="btn navy block" id="exAsk" style="margin-top:14px">${X.exSubmit}</button><div id="exConf" class="card" role="alertdialog" aria-labelledby="exConfT" hidden style="margin-top:10px;border:2px solid var(--gold)"><p class="mt0" id="exConfT"></p><button class="btn gold" id="exSend">${X.exSubmit}</button> <button class="btn soft" id="exBack">${{ ar: "رجوع للامتحان", en: "Back to the exam", de: "Zurück zur Prüfung" }[lang]}</button></div><div class="msg" id="exM"></div>`;
        delete V.dataset.playing;
        const sv = XS && (att || xsLive) ? XS : { ans: {}, w: "", plays: {} }, plays = sv.plays = sv.plays || {}; let rec = null;
        sv.end = att ? endOf(att) : sv.end || endOf(null); if (att) sv.att = att.id;
        const keepX = () => { try { localStorage.setItem(XK, JSON.stringify(sv)); } catch {} }; keepX();
        Object.entries(sv.ans).forEach(([n, v]) => { const x = V.querySelector(`input[type=radio][name="${n}"][value="${v}"]`); if (x) x.checked = true; });
        if ($("#exW")) $("#exW").value = sv.w || "";
        Object.entries(plays).forEach(([ci, n]) => { if (n >= 2) { const b = V.querySelector(`[data-play="${ci}"]`); if (b) b.disabled = true; } const l = $(`[data-pl="${ci}"]`); if (l && n) l.textContent = n >= 2 ? X.left0 : X.left1; });
        const navOff = () => { const nv = $("#nav"); return nv && getComputedStyle(nv).position === "sticky" && nv.offsetWidth >= innerWidth - 2 ? nv.offsetHeight : 0; };
        const placeBar = () => { const xb = $(".exbar"); if (xb) xb.style.top = navOff() + "px"; }; placeBar(); window.addEventListener("resize", placeBar);
        const nQ = new Set([...V.querySelectorAll("input[type=radio]")].map((x) => x.name)).size;
        const cnt = () => { const d = new Set([...V.querySelectorAll("input[type=radio]:checked")].map((x) => x.name)).size, c = $("#exCnt"); if (c) c.textContent = `\u2066${d} / ${nQ}\u2069 ${XB[0]}`; };
        const flash = () => { const e2 = $("#exSaved"); if (!e2) return; e2.style.color = "var(--ok)"; clearTimeout(flash.t); flash.t = setTimeout(() => (e2.style.color = ""), 900); };
        cnt();
        V.onchange = (ev) => { if (ev.target.type === "radio") { sv.ans[ev.target.name] = +ev.target.value; keepX(); cnt(); flash(); } };
        $("#exW").oninput = (ev) => { sv.w = ev.target.value; keepX(); flash(); };
        const end = sv.end, iv = setInterval(() => { const ck = $("#clk"); if (!ck) return clearInterval(iv); const s2 = Math.max(0, Math.round((end - Date.now()) / 1000)); ck.textContent = `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, "0")}`; if (!s2) { clearInterval(iv); $("#exConf").hidden = false; $("#exSend").click(); } }, 1000);
        V.onclick = async (ev) => {
          const tl = ev.target.closest("[data-teil]"); if (tl) { ev.preventDefault(); const el = $("#teil" + tl.dataset.teil); if (el) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navOff() - ($(".exbar") ? $(".exbar").offsetHeight + 12 : 0), behavior: "smooth" }); el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); } return; }
          const t = ev.target.closest("button"); if (!t) return;
          if (t.dataset.play) { const ci = t.dataset.play; if ((plays[ci] || 0) >= 2 || V.dataset.playing) return; plays[ci] = (plays[ci] || 0) + 1; keepX();
            V.querySelectorAll("[data-play]").forEach((b) => (b.disabled = true)); V.dataset.playing = ci;
            DSpeak.speak(E.listening[ci].lines, E.level === "A1" ? 0.85 : E.level === "A2" ? 0.92 : 1, { onEnd: () => { delete V.dataset.playing; V.querySelectorAll("[data-play]").forEach((b) => { b.disabled = (plays[b.dataset.play] || 0) >= 2; }); } });
            $(`[data-pl="${ci}"]`).textContent = plays[ci] >= 2 ? X.left0 : X.left1; }
          if (t.id === "exRec") { rec = rec || DRec((st, s2, url) => { if (!$("#exRs")) return; $("#exRs").textContent = st === "rec" ? `${s2}s…` : "✓"; t.textContent = st === "rec" ? X.stop : X.again; if (url) { $("#exPb").src = url; $("#exPb").classList.remove("hide"); } }); try { await rec.toggle(); } catch {} }
          // hand-in asks first and names the unanswered questions (QA EX-07: one tap used to hand in at once)
          if (t.id === "exAsk") { const all = new Set([...V.querySelectorAll("input[type=radio]")].map((x) => x.name)), done = new Set([...V.querySelectorAll("input[type=radio]:checked")].map((x) => x.name)), left = all.size - done.size;
            $("#exConfT").textContent = left ? { ar: `أسئلة بلا إجابة: ${left}. هل تريد التسليم؟`, en: `${left} questions are still unanswered. Hand in anyway?`, de: `${left} Aufgaben sind noch offen. Trotzdem abgeben?` }[lang] : { ar: "تسلّم الامتحان الآن؟", en: "Hand in the exam now?", de: "Prüfung jetzt abgeben?" }[lang];
            $("#exConfT").textContent += " " + { ar: "بعد التسليم لن يمكنك أن تغيّر أي إجابة.", en: "After handing in you cannot change any answer.", de: "Nach der Abgabe kannst du nichts mehr ändern." }[lang];
            $("#exConf").hidden = false; $("#exConf").scrollIntoView({ block: "center" }); $("#exSend").focus(); return; }
          if (t.id === "exBack") { $("#exConf").hidden = true; $("#exAsk").focus(); return; }
          if (t.id === "exSend") {
            const here = DD.here(); clearInterval(iv); t.disabled = true; $("#exM").textContent = X.exGrading;
            const answers = {}; $$("input[type=radio]:checked").forEach((x) => (answers[x.name] = +x.value));
            let audio_key = null; try { audio_key = rec ? await rec.upload() : null; } catch { $("#exM").className = "msg err"; $("#exM").textContent = X.recFail; t.disabled = false; return; }
            const res = await post("/api/me/exam", { answers, writing: $("#exW").value, audio_key }).catch((e) => ({ ok: false, error: e.message }));
            // already handed in (second tab, double tap) or the attempt is gone: show the current state instead of sending again
            if (!res.ok && (res.error === "duplicate" || res.error === "no_attempt" || res.error === "not eligible")) { try { localStorage.removeItem(XK); } catch {} ME = await api("/api/me"); if (!here()) return; V.onchange = null; return views.exam(); }
            if (!here() && !res.ok) return;
            if (!res.ok) { $("#exM").className = "msg err"; $("#exM").textContent = res.error || "✗"; t.disabled = false; return; }
            try { localStorage.removeItem(XK); } catch {} if (!here()) { ME = await api("/api/me"); return; } V.onchange = null;
            if (res.pending && res.preview) { V.innerHTML = top(`${X.exam} · <span class="de">${esc(E.level)}</span>`) + `<div class="card center"><h2>👀 وضع المعاينة</h2><p class="muted">الطالب الحقيقي هنا يرى «امتحانك سُلّم، المدرّب يصحح الكتابة والكلام». في المعاينة لا شيء يُسجَّل ولا يُرسل للمدرّب.</p></div>`; return; }
            if (res.pending) { ME = await DD.on(api("/api/me")); V.innerHTML = top(`${X.exam} · <span class="de">${esc(E.level)}</span>`) + `<div class="card center"><h2>${X.exPending}</h2></div>`; return; }
            ME = await DD.on(api("/api/me"));
            V.innerHTML = top(`${X.exam} · <span class="de">${esc(E.level)}</span>`) + `<div class="card center">${res.late ? `<p class="msg err">${{ ar: "الوقت انتهى قبل التسليم، فلم تُحسب المحاولة ناجحة.", en: "The time was over before the hand-in, so this attempt counts as not passed.", de: "Die Zeit war vor der Abgabe abgelaufen, daher gilt der Versuch als nicht bestanden." }[lang]}</p>` : ""}<h2>${res.passed ? X.passed : X.failed}</h2><div style="font:900 64px var(--fl);color:${res.passed ? "var(--ok)" : "var(--red)"}">${res.score}%</div>
              <div class="grid g3" style="text-align:start;margin-top:14px">${Object.entries(res.detail).map(([k, v]) => `<div class="card"><small class="de">${k}</small><b style="font:800 24px var(--fl);display:block">${v}%</b></div>`).join("")}</div>
              ${res.cert ? `<a class="btn gold" style="margin-top:14px" href="/cert/?id=${encodeURIComponent(res.cert)}" target="_blank">${icon("certificate")} ${X.viewCert}</a>` : ""}</div>${DD.aiWriting(res.ai?.writing)}${DD.aiSpeaking(res.ai?.speaking)}`;
          }
        };
      };
    },
    async alerts() { await NFX.alerts(); },
    async fix(src, id) { await NFX.fix(src, id); },
    async sess() { await DDLive.view(V, { api, post, esc, icon, lang, top, dt }); },
    async msgs() {
      const r = await DD.on(api("/api/me/messages")); $("#unread") && ($("#unread").textContent = ""); $("#unreadB") && ($("#unreadB").textContent = ""); NFX.msgsSeen(); const BY = Object.fromEntries(r.messages.map((m) => [m.id, m]));
      const tr = ME.trainer;
      // audit #94: say who answers – the assigned trainer by name, or the dabei Deutsch team until one is assigned
      const TM = { ar: ["مدرّبك", "فريق dabei Deutsch", "لم يُحدَّد بعد مدرّب لحسابك – ويرد عليك فريقنا هنا حتى يُحدَّد."], en: ["Your trainer", "dabei Deutsch team", "No trainer is assigned to your account yet – our team answers you here until then."], de: ["Dein Trainer", "dabei Deutsch Team", "Dir ist noch kein Trainer zugeteilt – bis dahin antwortet dir hier unser Team."] }[lang];
      const who = tr && tr.name ? tr.name : TM[1], ask = ASK; ASK = null;
      const MX = { ar: ["بخصوص", "افتح المكان", "حصتك القادمة", "احجز حصتك", "تصحيحات مدرّبك", "اكتب سؤالك عن هذا المكان…", "إلغاء"], en: ["About", "Open this place", "Your next session", "Book a session", "Your trainer's corrections", "Write your question about this…", "Remove"], de: ["Zu", "Stelle öffnen", "Dein nächster Unterricht", "Unterricht buchen", "Korrekturen deines Trainers", "Schreib deine Frage dazu…", "Entfernen"] }[lang];
      // like a forwarded message: what it is about on top, a tap opens exactly that place
      const quote = (m) => m.q || m.go ? `<button type="button" class="mq" data-pl="${esc(m.go || "")}"${m.go ? "" : " disabled"}><small>↪ ${MX[0]}</small><bdi>${esc(m.q || MX[1])}</bdi>${m.go ? `<i>${MX[1]} ${lang === "ar" ? "←" : "→"}</i>` : ""}</button>` : "";
      V.innerHTML = top(X.msgs, tr && tr.phone ? `<a class="btn wa sm" target="_blank" rel="noopener" href="${wa(tr.phone, "")}">${icon("brand-whatsapp")} ${X.wTrainer}</a>` : "") +
        `<div class="card" id="chatWho" style="display:flex;gap:12px;align-items:center;padding:12px 14px;margin-bottom:10px"><span aria-hidden="true" style="flex:none;width:44px;height:44px;border-radius:50%;background:var(--navy,#14213d);color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px">${esc((who.trim()[0] || "d").toUpperCase())}</span><span><span class="small muted">${tr && tr.name ? TM[0] : ""}</span><br><b>${esc(who)}</b>${tr && tr.name ? "" : `<br><span class="small muted">${TM[2]}</span>`}</span></div>` +
        (DAY ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${ME.next_session ? `<button type="button" class="btn navy sm" data-go="sess">🎥 ${MX[2]}: ${dt(ME.next_session.starts_at)}</button>` : ME.enrollment && ME.enrollment.sessions_total ? `<button type="button" class="btn soft sm" data-go="sess">🎥 ${MX[3]}</button>` : ""}<button type="button" class="btn soft sm" data-go="alerts">✏️ ${MX[4]}</button></div>` : "") +
        `<div class="chat" id="chat">${r.messages.map((m) => `<div class="m ${m.sender === "student" ? "me" : "them"}">${m.sender === "student" ? "" : `<b class="small" style="display:block;opacity:.75">${esc(m.sender === "trainer" && tr && tr.name ? tr.name : TM[1])}</b>`}${quote(m)}${m.re && BY[m.re] ? `<span style="display:block;border-inline-start:3px solid var(--gold);padding-inline-start:8px;opacity:.75;font-size:13px;margin-bottom:4px">${esc(BY[m.re].body.slice(0, 140))}</span>` : ""}${esc(m.body)}<small>${dt(m.created)}</small></div>`).join("") || `<div class="empty">${X.noMsgs}</div>`}</div>
        ${ask ? `<div class="mq" id="askQ" style="margin-top:12px"><small>↪ ${MX[0]}</small><bdi>${esc(ask.q)}</bdi><button type="button" class="btn soft sm" id="askX">${MX[6]}</button></div>` : ""}<form method="post" action="#" id="mf" style="display:flex;gap:8px;margin-top:10px"><input class="f" id="mi" maxlength="2000" placeholder="${esc(X.msgPh)}" autocomplete="off"><button class="btn navy">${X.sendM}</button></form>`;
      $("#chat").scrollTop = 1e6; ME.unread = 0; let about = ask; if (ask) { $("#mi").placeholder = MX[5]; if (ask.t) $("#mi").value = ask.t; $("#mi").focus(); $("#askX").onclick = () => { about = null; $("#askQ").remove(); }; }
      V.onclick = (e) => { const b = e.target.closest("[data-pl]"); if (b && b.dataset.pl) place(b.dataset.pl); };
      { const ask = new URLSearchParams(location.search).get("ask"); if (ask && $("#mi")) { $("#mi").value = ask.slice(0, 300); $("#mi").focus(); history.replaceState(null, "", location.pathname + "#msgs"); } }
      $("#mf").onsubmit = async (e) => { e.preventDefault(); const v = $("#mi").value.trim(); if (!v) return $("#mi").focus(); const res = await DD.on(post("/api/me/messages", { body: v, ...(about ? { q: about.q, go: about.go } : {}) })); if (res.ok) views.msgs(); };
    },
    async files() {
      // one place for every file: the level files of the course and the PDF books bought in the shop (pdf_grants)
      const [r, so] = await DD.on(Promise.all([api("/api/me/files"), api("/api/shop/orders").catch(() => ({ books: [], orders: [] }))]));
      const bk = (so.books || []).map((b) => `<div class="slot"><div>${icon("book")} <b class="de">${esc(b.title || b.code)}</b> <span class="pill de">${esc(b.level || "")}</span><br><small class="muted">PDF${b.pages ? " · " + b.pages + " S." : ""}</small></div>${b.ready ? `<a class="btn navy sm" href="/api/shop/pdf?band=${b.band}">${X.dl}</a>` : `<span class="small muted">…</span>`}</div>`).join("");
      const pend = (so.orders || []).filter((o) => ["awaiting_payment", "review", "info"].includes(o.status)).length;
      if (r.files.length || bk) { V.innerHTML = top(X.files, `<a class="btn soft sm" href="/shop/orders/">${icon("receipt")} ${X.myOrders}${pend ? ` (${pend})` : ""}</a>`) + bk + r.files.map((f) => `<div class="slot"><div>${icon("notebook")} <b>${esc(f.title)}</b> <span class="pill de">${f.level}</span><br><small class="muted"><bdi dir="ltr">${(f.size / 1048576).toFixed(1)} MB</bdi> · ${X.dlLeft(Math.max(0, r.max - f.used))}</small></div><a class="btn navy sm" href="/api/me/file?id=${f.id}">${X.dl}</a></div>`).join(""); return; }
      V.innerHTML = top(X.files, `<a class="btn soft sm" href="/shop/orders/">${icon("receipt")} ${X.myOrders}${pend ? ` (${pend})` : ""}</a>`) + (r.files.map((f) => `<div class="slot"><div>${icon("notebook")} <b>${esc(f.title)}</b> <span class="pill de">${f.level}</span><br><small class="muted"><bdi dir="ltr">${(f.size / 1048576).toFixed(1)} MB</bdi> · ${X.dlLeft(Math.max(0, r.max - f.used))}</small></div><a class="btn navy sm" href="/api/me/file?id=${f.id}">${X.dl}</a></div>`).join("") || `<div class="card"><p class="muted mt0">${X.noFiles}</p>${await DD.on(shopBlock(true))}</div>`);
    },
    async certs() {
      V.innerHTML = top(X.certs) + (ME.certificates.map((c) => `<div class="slot"><div>${icon("certificate")} <b class="de">${c.type === "placement" ? "Einstufung" : "Zertifikat"} ${esc(c.level)}</b> · ${c.type === "placement" ? c.score + "/100" : c.score + "%"}<br><small class="muted de">${esc(c.id)} · ${dt(c.issued, { day: "numeric", month: "long", year: "numeric" })}</small></div><div style="display:flex;gap:6px;flex-wrap:wrap"><a class="btn gold sm" href="/cert/?id=${encodeURIComponent(c.id)}" target="_blank">${c.type === "placement" ? X.printC : "📄 " + { ar: "شهادة الامتحان", en: "Exam certificate", de: "Prüfungszertifikat" }[lang]}</a>${c.type === "placement" ? "" : `<a class="btn navy sm" href="/cert/?id=${encodeURIComponent(c.id)}&d=course" target="_blank">🎓 ${{ ar: "شهادة إتمام الكورس", en: "Course certificate", de: "Kursabschluss" }[lang]}</a>`}<button class="btn soft sm" data-copy="${window.DD_SITE || "https://dabeideutsch.com"}/verify/?id=${encodeURIComponent(c.id)}">${X.verify}</button></div></div>`).join("") || `<div class="card empty">${X.noCerts}</div>`);
      V.onclick = (e) => { const b = e.target.closest("[data-copy]"); if (b) DD.copy(b.dataset.copy, b); };
    },
    async rank() {
      const r = await DD.on(api("/api/me/leaderboard"));
      V.innerHTML = top(X.lbTitle) + `<div class="card"><ol class="lb" style="list-style:none;padding:0;margin:0">${r.top.map((x, i) => `<li class="${x.me ? "me" : ""}"><b>${i + 1}. ${esc(x.name)}</b><span>${fmt(x.pts)}</span></li>`).join("") || `<li class="muted" style="display:block">${{ ar: "لا توجد نقاط بعد هذا الشهر. سلّم أول واجب وتظهر هنا أول القائمة.", en: "No points yet this month. Hand in your first homework and you will be the first on this list.", de: "Diesen Monat gibt es noch keine Punkte. Gib deine erste Hausaufgabe ab und du stehst hier ganz oben." }[lang]}</li>`}</ol><p class="muted" style="font-size:14px">${X.lbX}</p></div>`;
    },
    async acct() {
      // audit #80: a real settings page – sign-in email, password (both need the current password), language, profile, sign out
      const ST = { ar: { sign: "بيانات الدخول", email: "البريد الإلكتروني", sec: "الأمان", cur: "كلمة المرور الحالية", curX: "مطلوب فقط لو ستغيّر البريد الإلكتروني أو كلمة المرور.", pref: "التفضيلات", mailNote: "لو غيّرت البريد الإلكتروني سيصلك رابط تأكيد على البريد الإلكتروني الجديد.", unver: "غير متأكد", ver: "متأكد ✓", prof: "البيانات الشخصية (تُكتب على الشهادة)" },
        en: { sign: "Sign-in details", email: "Email", sec: "Security", cur: "Current password", curX: "Needed only to change your email or password.", pref: "Preferences", mailNote: "If you change your email, we send a confirmation link to the new address.", unver: "not confirmed", ver: "confirmed ✓", prof: "Personal details (printed on your certificate)" },
        de: { sign: "Anmeldedaten", email: "E-Mail", sec: "Sicherheit", cur: "Aktuelles Passwort", curX: "Nur nötig, um E-Mail oder Passwort zu ändern.", pref: "Einstellungen", mailNote: "Wenn du die E-Mail änderst, schicken wir einen Bestätigungslink an die neue Adresse.", unver: "nicht bestätigt", ver: "bestätigt ✓", prof: "Persönliche Daten (stehen auf dem Zertifikat)" } }[lang];
      const U = ME.user, h3 = (t) => `<h3 style="margin:18px 0 6px;font-size:17px">${t}</h3>`;
      V.innerHTML = top(X.acct) + `<div class="card" style="max-width:560px"><p><b>${esc(U.name)}</b></p><form method="post" action="#" id="pf">
        ${h3(ST.sign)}<label class="f" for="pfE">${ST.email} ${U.email ? `<span class="small muted">(${U.email_verified ? ST.ver : ST.unver})</span>` : ""}</label><input class="f de" id="pfE" type="email" name="email" value="${esc(U.email || "")}" autocomplete="email">
        <label class="f" for="pfP">${X.phone}</label><input class="f de" id="pfP" name="phone" value="${esc(U.phone || "")}" autocomplete="tel"><p class="small muted" style="margin:4px 0 0">${ST.mailNote}</p>
        ${h3(ST.sec)}<label class="f" for="pfN">${X.newPw}</label><input class="f" id="pfN" type="password" name="password" minlength="8" autocomplete="new-password">
        <label class="f" for="pfC">${ST.cur}</label><input class="f" id="pfC" type="password" name="current" autocomplete="current-password"><p class="small muted" style="margin:4px 0 0">${ST.curX}</p>
        ${h3(ST.pref)}<label class="f" for="pfL">${X.ui}</label><select class="f" id="pfL" name="lang">${[["ar", "العربية"], ["en", "English"], ["de", "Deutsch"]].map(([k, n]) => `<option value="${k}"${lang === k ? " selected" : ""}>${n}</option>`).join("")}</select><button class="btn navy" style="margin-top:12px">${X.save}</button> <span class="msg" id="pm" role="status"></span></form>
        <hr style="border:0;border-top:1px solid #eee;margin:18px 0"><p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><a class="btn soft sm" href="#profile" data-go="profile" style="white-space:normal;max-width:100%">${icon("user-check")} ${ST.prof}</a><button type="button" class="btn soft sm" id="tourAgain">🧭 ${{ ar: "الجولة التعريفية وهدفي", en: "Tour and my goal", de: "Rundgang und mein Ziel" }[lang]}</button><button type="button" class="btn soft sm" id="acctOut" style="color:var(--red)">⎋ ${X.out}</button><button type="button" class="btn soft sm" id="acctOutAll" style="color:var(--red)">⎋ ${{ ar: "خروج من كل الأجهزة", en: "Sign out on all devices", de: "Auf allen Geräten abmelden" }[lang]}</button></p></div>`;
      if (active) V.insertAdjacentHTML("beforeend", DK.parentCard());
      $("#tourAgain").onclick = () => { if (window.__ddWel) window.__ddWel.show(); };
      $("#acctOut").onclick = async () => { leaving = true; forget(); await bye(); await post("/api/auth/logout", {}); location.replace("/"); };
      // SEC-08: ends this account's sessions on every phone and computer, this one included
      $("#acctOutAll").onclick = async () => { leaving = true; await bye(); await post("/api/auth/logout-all", {}); location.replace("/"); };
      $("#pf").onsubmit = async (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
        if (!d.password) delete d.password; if ((d.email || "") === (U.email || "")) delete d.email; if (!d.password && d.email === undefined) delete d.current;
        const res = await post("/api/me/profile", d); const pm = $("#pm"); if (pm) { pm.className = "msg " + (res.ok ? "ok" : "err"); pm.textContent = res.ok ? X.saved : res.error; }
        if (!res.ok && res.code === "current") $("#pfC").focus();
        if (res.ok) { $("#pfN").value = ""; $("#pfC").value = ""; if (d.email !== undefined) { U.email = d.email; U.email_verified = false; } if (d.lang !== lang) I18N.set(d.lang); } };
    },
  };
  Object.assign(views, DL.views); if (DR) Object.assign(views, DR.views);
  if (DP.on) views.plan = (v, n) => DP.view(v, n);
  views.interview = (id) => DI.views.interview(id);
  views.hire = (id, step) => DH.view(id, step);
  views.kids = (id, step) => DK.view(id, step);
  views.book = (n, pg) => DC.view(n, pg);
  views.mybooks = () => DDMyBooks.view(V, { api, esc, icon, lang, top, level: lvNow(), day: DAY });
  const stats = views.stats; views.home = stats;   // accounts without a daily plan (trial, new account, clubs) keep the overview as their start page
  const place = (g) => { if (!g) return; if (g[0] === "/") return void (location.href = booksTo(g) + "&lang=" + lang); const p = g.slice(1).split("/").map((x) => { try { return decodeURIComponent(x); } catch { return x; } }); p.length > 1 ? lgo(p[0], p[1], p.slice(2).join("/") || null) : go(p[0]); };
  let ASK = null;   // the place a question is about: shown over the message box and sent with the message
  const TD = window.DDToday({ V, lang, esc, icon, api, post, dt, ME, kit: DL.kit, on: DD.on, on0: DAY, note: (x) => note(x), place, live: { post, esc, icon, lang, dt }, go: (v) => go(v), lgo: (...a) => lgo(...a), old: () => views.stats(), ask: (x) => { ASK = x; go("msgs"); } });
  window.DDCh = TD.chDays; window.DDNext = TD.nextBtn; window.DDBar = (st) => TD.bar(st);
  if (DAY) views.home = async () => { await TD.home(); if (ME.ent && ME.ent.grace && !$("#graceC")) V.insertAdjacentHTML("afterbegin", graceCard()); };
  if (KID) views.home = () => DK.view();
  if (FAMILY.kind === "parent" || KIDS_OF.length) { const a = document.createElement("a"); a.className = "arcl"; a.href = "/parent/"; a.textContent = { ar: "👪 متابعة أطفالي", en: "👪 My children", de: "👪 Meine Kinder" }[lang]; ($("#nav .navtabs") || $("#nav")).append(a); }
  const FX = { ar: { par: "👪 متابعة أطفالي", parX: "دروس كل طفل اليوم وهذا الأسبوع، وتقدّمه، واشتراكه.", open: "افتح لوحة ولي الأمر", who: "الاشتراك لمن؟", me: "لي أنا", ask: "اطلب من ولي أمرك", askX: "هذا الجزء يفتح بالاشتراك. ولي أمرك يشترك لك من حسابه، ثم تجده مفتوحًا هنا.", back: "ارجع إلى دروسي", t: "ولي الأمر يتابعني", x: "أعطِ هذا الرمز لولي أمرك. يكتبه في حسابه فيرى تقدّمك في الدروس فقط، ولا يرى رسائلك ولا مشترياتك. الرمز صالح ليوم واحد.", b: "أنشئ رمز متابعة", see: "يتابعك الآن:", rm: "إيقاف", add: "هل أنت ولي أمر؟ أنشئ حسابًا لطفلك وتابعه.", login: "اسم الدخول", chg: "لتغيير كلمة المرور اطلب من ولي أمرك." },
    en: { par: "👪 My children", parX: "What each child studied today and this week, progress and subscription.", open: "Open the parent page", who: "Who is the subscription for?", me: "For me", ask: "Ask your parent", askX: "This part opens with a subscription. Your parent subscribes from their account and then it is open here.", back: "Back to my lessons", t: "My parent follows my progress", x: "Give this code to your parent. They enter it in their account and see your learning progress only, not your messages or purchases. The code is valid for one day.", b: "Create a code", see: "Following you now:", rm: "Stop", add: "Are you a parent? Create an account for your child and follow it.", login: "User name", chg: "Ask your parent to change the password." },
    de: { par: "👪 Meine Kinder", parX: "Was jedes Kind heute und diese Woche gelernt hat, Fortschritt und Abo.", open: "Elternseite öffnen", who: "Für wen ist das Abo?", me: "Für mich", ask: "Frag deine Eltern", askX: "Dieser Teil öffnet sich mit einem Abo. Deine Eltern abonnieren in ihrem Konto, dann ist er hier offen.", back: "Zurück zu meinen Lektionen", t: "Meine Eltern verfolgen meinen Fortschritt", x: "Gib diesen Code deinen Eltern. Sie sehen damit nur deinen Lernfortschritt, keine Nachrichten und keine Käufe. Der Code gilt einen Tag.", b: "Code erstellen", see: "Sieht deinen Fortschritt:", rm: "Beenden", add: "Sind Sie Mutter oder Vater? Legen Sie ein Konto für Ihr Kind an.", login: "Benutzername", chg: "Das Passwort ändern deine Eltern für dich." } }[lang];
  const parentHome = () => (FAMILY.kind === "parent" || KIDS_OF.length ? `<div class="card" id="famC" style="margin-bottom:14px;border:2px solid var(--gold);display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:space-between"><div><b>${FX.par}</b><p class="muted" style="margin:2px 0 0">${KIDS_OF.length ? KIDS_OF.map((k) => esc(k.name)).join(" · ") : FX.parX}</p></div><a class="btn gold sm" href="/parent/">${FX.open}</a></div>` : "");
  if (parentHome()) { const h0 = views.home; views.home = async (...a) => { await h0(...a); if (!$("#famC")) V.insertAdjacentHTML("afterbegin", parentHome()); }; }
  { const a0 = views.acct; views.acct = async () => { await a0();
    if (CHILD) { const f = $("#pf"); [...f.children].forEach((e) => { if (!e.matches('label[for="pfL"],#pfL,button,#pm')) e.remove(); }); f.insertAdjacentHTML("afterbegin", `<p>${FX.login}: <b dir="ltr">${esc(FAMILY.login || "")}</b></p><p class="muted small">${FX.chg}</p>`); f.onsubmit = (e) => { e.preventDefault(); I18N.set($("#pfL").value); }; V.querySelectorAll('[data-go="profile"],[data-parent]').forEach((e) => e.remove()); return; }
    if (ME.user.role !== "student") return;
    V.insertAdjacentHTML("beforeend", `<div class="card" id="famA" style="margin-top:14px;max-width:560px"><h3 class="mt0">${FX.t}</h3><p class="muted">${FX.x}</p><p data-fp></p><p data-fo style="margin:0 0 10px"></p><button type="button" class="btn navy sm" data-fc>${FX.b}</button><p style="margin:14px 0 0"><a href="/parent/">${FX.add}</a></p></div>`);
    const box = $("#famA"), list = async () => { const x = await fetch("/api/me/family?lang=" + lang).then((q) => q.json()).catch(() => ({})); if (!box.isConnected) return; box.querySelector("[data-fp]").innerHTML = (x.parents || []).length ? `${FX.see} ` + x.parents.map((q) => `<b>${esc(q.name)}</b> <button type="button" class="btn soft sm" data-fl="${q.id}">${FX.rm}</button>`).join(" ") : ""; }; list();
    box.onclick = async (e) => { if (e.target.closest("[data-fc]")) { const q = await post("/api/me/family?lang=" + lang, { act: "code" }); box.querySelector("[data-fo]").innerHTML = q.ok ? `<b dir="ltr" style="font-size:26px;letter-spacing:3px" data-code>${esc(q.code)}</b>` : esc(q.error || "✗"); } const l = e.target.closest("[data-fl]"); if (l) { await post("/api/me/family?lang=" + lang, { act: "leave", parent: +l.dataset.fl }); list(); } }; }; }
  // packages with their prices (same list as the home page), each with its own WhatsApp button
  const cur = () => tx(C.currency) || "EGP", curCode = () => (C.currency && C.currency.en) || "EGP";
  // packages: what each one opens (levels, months, speaking sessions, trainer) from its entitlement (server PKG_ENT),
  // and «Subscribe» = a request paid with InstaPay: the receipt is uploaded on /shop/, the team approves, the levels open
  const PX = { ar: { lv: "المستويات", pick: "تختار مستوى", mo: (n) => `${n} ${n === 1 ? "شهر" : n === 2 ? "شهرين" : "شهور"} وصول`, ss: (n) => `جلسات المحادثة: ${n}`, tr: "مدرّب خاص", man: "المستوى يُحدَّد معك", which: "ستبدأ بأي مستوى؟", req: "اطلب وادفع InstaPay", wa: "أو اسأل على واتساب", phone: "رقم هاتف/واتساب", busy: "لحظة…", own: "باقتك الحالية" },
    en: { lv: "Levels", pick: "you pick one level", mo: (n) => `${n} month${n === 1 ? "" : "s"} access`, ss: (n) => `${n} speaking sessions`, tr: "Personal trainer", man: "Level set with you", which: "Which level do you start with?", req: "Request & pay with InstaPay", wa: "or ask on WhatsApp", phone: "Mobile / WhatsApp", busy: "One moment…", own: "Your current plan" },
    de: { lv: "Niveaus", pick: "du wählst ein Niveau", mo: (n) => `${n} Monat${n === 1 ? "" : "e"} Zugang`, ss: (n) => `${n} Sprechstunden`, tr: "Persönlicher Trainer", man: "Niveau legen wir gemeinsam fest", which: "Mit welchem Niveau startest du?", req: "Anfragen & mit InstaPay zahlen", wa: "oder per WhatsApp fragen", phone: "Handy / WhatsApp", busy: "Moment…", own: "Dein aktuelles Paket" } }[lang];
  const pkGets = (p) => { const e = p.ent || {}; return [e.manual ? PX.man : e.pick ? `${PX.lv}: ${e.pick.join(" / ")} (${PX.pick})` : e.levels && e.levels.length ? `${PX.lv}: ${e.levels.join(" + ")}` : "", e.months ? PX.mo(e.months) : "", e.sessions ? PX.ss(e.sessions) : "", e.trainer ? PX.tr : ""].filter(Boolean); };
  // «your plan includes»: built only from what the server really grants this account (enrollment levels, end date and
  // grace, sessions, the assigned trainer, the book licence), never from the package's sales text (SUB-04)
  const PLX = {
    ar: { c1b: ["كتاب C1.1 (PDF): الوحدات 1–6 مع الحلول", "كتاب C1.2 (PDF): الوحدات 7–12 مع الحلول"], kid: "كورس الأطفال: 30 وحدة و6 كتب", t: "باقتك فيها", pkg: "باقتك", lv: "المستويات", until: "متاح حتى", grace: (d) => `فترة سماح حتى ${d}`, learn: "كل دروس هذه المستويات: قراءة، استماع، كتابة، كلام، قواعد، وكلمات", books: "الكتب التفاعلية لهذه المستويات بالصوت", mock: "4 امتحانات تجريبية كاملة بوقت + 3 اختبارات قصيرة لكل مستوى", exam: "امتحان المستوى وشهادة dabei عندما تنجح", hw: "واجبات كل أسبوع والمدرّبون يصحّحونها", ai: "تصحيح فوري وتلقائي للكتابة والكلام", beruf: "ألماني العمل حسب مهنتك", sess: (u, t) => `جلسة محادثة: استخدمت ${u} من ${t}`, tr: (n) => `مدرّبك الخاص: ${n} – راسله من هنا أو عبر واتساب`, trSoon: "سيحدّد لك فريقنا مدرّبًا خاصًا قريبًا", open: "افتح" },
    en: { c1b: ["Book C1.1 (PDF): units 1–6 with answers", "Book C1.2 (PDF): units 7–12 with answers"], kid: "The kids' course: 30 units and 6 books", t: "Your plan includes", pkg: "Your plan", lv: "Levels", until: "Access until", grace: (d) => `grace period until ${d}`, learn: "All lessons of these levels: reading, listening, writing, speaking, grammar and words", books: "The interactive course books of these levels, with audio", mock: "4 full timed mock exams + 3 short interim tests per level", exam: "The level exam and a dabei certificate when you pass", hw: "Weekly homework, reviewed by the trainers", ai: "Instant automatic feedback on writing and speaking", beruf: "German for your job", sess: (u, t) => `Speaking sessions: ${u} of ${t} used`, tr: (n) => `Your trainer: ${n}`, trSoon: "The team will assign your personal trainer soon", open: "Open" },
    de: { c1b: ["Buch C1.1 (PDF): Kapitel 1–6 mit Lösungen", "Buch C1.2 (PDF): Kapitel 7–12 mit Lösungen"], kid: "Der Kinderkurs: 30 Einheiten und 6 Hefte", t: "Dein Paket enthält", pkg: "Dein Paket", lv: "Niveaus", until: "Zugang bis", grace: (d) => `Kulanz bis ${d}`, learn: "Alle Lektionen dieser Niveaus: Lesen, Hören, Schreiben, Sprechen, Grammatik und Wörter", books: "Die interaktiven Kursbücher dieser Niveaus mit Audio", mock: "4 komplette Probeprüfungen mit Zeit + 3 kurze Zwischentests pro Niveau", exam: "Die Niveauprüfung und ein dabei-Zertifikat, wenn du bestehst", hw: "Wöchentliche Hausaufgaben, von den Trainern korrigiert", ai: "Sofortiges automatisches Feedback zu Schreiben und Sprechen", beruf: "Deutsch für deinen Beruf", sess: (u, t) => `Sprechstunden: ${u} von ${t} genutzt`, tr: (n) => `Dein Trainer: ${n}`, trSoon: "Das Team teilt dir bald deinen persönlichen Trainer zu", open: "Öffnen" },
  }[lang];
  const badge = () => {
    if (!ENT.paid || ENT.all || !ENT.pkg) return "";
    const pkg = (C.packages||[]).find(p=>p.id===ENT.pkg);
    // a clear «subscribed» banner: plan, levels and the last day of access (SUB: the student must see at once what is active)
    const sub = { ar: "✅ مشترك", en: "✅ Subscribed", de: "✅ Abonniert" }[lang] || "✅", lv = (ENT.levels || []).join(" · "), until = ENT.grace || ENT.until;
    const d = until ? new Date(until).toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : lang, { day: "numeric", month: "short", year: "numeric" }) : "";
    return `<div id="activePlan" role="status" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;border-radius:16px;padding:12px 16px;background:linear-gradient(135deg,#102c4c,#1c4a7a);color:white;margin:6px 0 14px;box-shadow:0 6px 18px rgba(16,44,76,.25);max-width:100%;overflow-wrap:anywhere"><b style="background:#1B7353;border-radius:20px;padding:3px 10px">${sub}</b><b style="font-size:1.08em"><span style="color:#ffcd52">✦</span> <bdi>${esc(pkg ? pkName(pkg.name) : ENT.pkg)}</bdi></b>${lv ? `<span class="de" style="background:rgba(255,255,255,.14);border-radius:12px;padding:2px 10px">${esc(lv)}</span>` : ""}${d ? `<span style="opacity:.9">${esc(PLX.until)} <bdi>${esc(d)}</bdi></span>` : ""}</div>`;
  };
  const planCard = () => {
    const e = ME.enrollment, E = ME.ent || {}; if (!e || !E.paid || E.all) return "";
    const pk = (C.packages || []).find((p) => p.id === e.package), lv = (E.levels && E.levels.length ? E.levels : e.levels || []);
    const day = (d) => new Date(d).toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : lang, { day: "numeric", month: "long", year: "numeric" });
    const li = (ic, t, go) => `<li style="display:flex;gap:10px;align-items:center;min-height:44px;padding:4px 0;border-top:1px solid var(--line,#eee)">${icon(ic)}<span style="flex:1">${t}</span>${go && go.href ? `<a class="btn soft sm" href="${esc(go.href)}">${PLX.open}</a>` : go ? `<button type="button" class="btn soft sm" ${go}>${PLX.open}</button>` : ""}</li>`;   // a destination outside the app is a link, not a button
    const lg = (v) => `data-lgo='${esc(JSON.stringify([v, String(ME.level || lv[0] || "").slice(0, 2).toUpperCase()]))}'`;
    const items = [
      li("school", PLX.learn, lg("learn")),
      ME.user.lic_key ? li("book-2", PLX.books, { href: BOOKS_GO }) : "",
      lv.includes("C1") ? PLX.c1b.map((t, i) => li("book-2", t, { href: `/learn/lv/C1/book-c1-${i + 1}.pdf` })).join("") : "",
      (E.sec || []).includes("kids") ? li("star", PLX.kid, `data-go="kids"`) : "",
      secOff("prep") ? "" : li("target", PLX.mock, lg("prep")),
      li("certificate", PLX.exam, `data-go="exam"`),
      li("checklist", PLX.hw, `data-go="hw"`),
      C.ai ? li("sparkles", PLX.ai, "") : "",
      secOff("interview") ? "" : li("microphone", lab("interview"), `data-go="interview"`),
      DR ? li("sparkles", lab("mag"), `data-go="mag"`) : "",
      secOff("beruf") ? "" : li("briefcase", PLX.beruf, `data-go="beruf"`),
      e.sessions_total > 0 ? li("calendar", PLX.sess(e.sessions_used || 0, e.sessions_total), `data-go="sess"`) : "",
      ME.trainer ? li("user-check", PLX.tr(esc(ME.trainer.name)), `data-go="msgs"`) : pk && pk.ent && pk.ent.trainer ? li("user-check", PLX.trSoon, "") : "",
    ].join("");
    return `<div class="card" id="planC" style="margin-top:14px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><h3 class="mt0" style="margin-bottom:4px">${icon("gift")} ${PLX.t}</h3>${pk ? `<small class="muted">${PLX.pkg}: <b>${esc(pkName(pk.name))}</b></small>` : ""}</div>
      <p class="small mt0" style="margin-bottom:6px"><b>${PLX.lv}:</b> <span class="de">${esc(lv.join(" · "))}</span>${E.until ? ` · <b>${PLX.until}</b> ${day(E.until)}` : ""}${E.grace ? ` <span class="muted">(${PLX.grace(day(E.grace))})</span>` : ""}</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0">${(E.sec||[]).map(k=>`<span class="pill" data-included="${esc(k)}" style="color:#105848;background:#e3f6ef">✓ ${esc(lab(k)||k)}</span>`).join("")}</div>
      <ul style="list-style:none;margin:0;padding:0">${items}</ul></div>`;
  };
  const pkCards = () => { const num = DD.salesNumber(C), P = (C.packages || []).filter((p) => p.active !== 0 && !p.coming_soon), mine = ME.enrollment && ME.enrollment.package;
    if (!P.length) return "";
    return `<div class="pks"><h3 class="mt0">${SX.pk}</h3><div class="pkg">${P.map((p) => `<article class="pk${p.highlight ? " hi" : ""}" data-pk="${esc(p.id)}">${typeof p.badge === "string" ? (p.badge ? `<span class="pkb">${esc(p.badge)}</span>` : "") : tx(p.badge) ? `<span class="pkb">${esc(tx(p.badge))}</span>` : ""}<h4 class="de">${esc(pkName(p.name))}</h4><p class="muted pkt">${esc(tx(p.tagline))}</p>
      <div class="pkp"><b>${(+p.price_new).toLocaleString()} ${esc(cur())}</b>${+p.price_old > +p.price_new ? `<s>${(+p.price_old).toLocaleString("en-US")}</s>` : ""}</div>${tx(p.duration) ? `<p class="small muted mt0">${esc(tx(p.duration))}</p>` : ""}
      <ul class="pkf pkg2">${pkGets(p).map((x) => `<li><b>${esc(x)}</b></li>`).join("")}</ul>
      <ul class="pkf">${txs(p.features).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${mine === p.id && active ? `<span class="pill" style="background:#E8F7EE">✓ ${PX.own}</span> ` : ""}<button type="button" class="btn ${mine === p.id && active ? "soft" : p.highlight ? "gold" : "navy"} sm pkc" data-pkbuy="${esc(p.id)}">${mine === p.id && active ? { ar: "جدّد اشتراكك", en: "Renew", de: "Verlängern" }[lang] : SX.pick}</button>
      <a class="small pkwa" target="_blank" rel="noopener" href="${wa(num, subMsg() + " — " + pkName(p.name))}">${icon("brand-whatsapp")} ${PX.wa}</a></article>`).join("")}</div></div>`; };
  document.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest("[data-pkbuy],[data-pkgo]"); if (!b) return;
    const card = b.closest("[data-pk]"), id = card.dataset.pk, pk = (C.packages || []).find((x) => x.id === id); if (!pk) return;
    if (b.dataset.pkbuy !== undefined) {   // step 1: level (if the package lets the student pick) + phone, then send
      const f = card.querySelector(".pkform"); if (f) return f.remove();
      const e2 = pk.ent || {}, cur0 = String(ME.level || (ME.placement && ME.placement.level) || "").slice(0, 2);
      b.insertAdjacentHTML("afterend", `<div class="pkform" style="display:grid;gap:8px;margin-top:10px">${e2.pick ? `<label class="small">${PX.which}<select class="f" data-pklv>${e2.pick.map((l) => `<option${l === cur0 ? " selected" : ""}>${l}</option>`).join("")}</select></label>` : ""}<label class="small">${PX.phone}<input class="f ltr" data-pkph value="${esc(ME.user.phone || "")}" inputmode="tel"></label>${KIDS_OF.length ? `<label class="small">${FX.who}<select class="f" data-pkch>${(/^kids/.test(id) ? "" : `<option value="">${FX.me}</option>`) + KIDS_OF.map((k) => `<option value="${k.id}"${String(k.id) === new URLSearchParams(location.search).get("child") ? " selected" : ""}>${esc(k.name)}</option>`).join("")}</select></label>` : ""}<button type="button" class="btn gold sm" data-pkgo>${curCode()!=="EGP"?({ar:"عرض طرق الدفع",en:"See how to pay",de:"Zahlungswege anzeigen"})[lang]:PX.req}</button><span class="small" data-pkmsg role="status"></span></div>`);
      return;
    }
    b.disabled = true; const m = card.querySelector("[data-pkmsg]"); m.textContent = PX.busy;
    const lvSel = card.querySelector("[data-pklv]"), ph = card.querySelector("[data-pkph]");
    const r = await post("/api/shop/package?lang=" + lang, { id, level: lvSel ? lvSel.value : "", phone: ph ? ph.value : "", child: (card.querySelector("[data-pkch]") || {}).value || undefined, quote:{currency:curCode(),total:pk.price_new} });
    if (!r.ok) { b.disabled = false; m.textContent = "✗ " + (r.error || "…"); return; }
    location.href = "/shop/orders/?id=" + encodeURIComponent(r.order.id) + "&new=1";
  });
  // the PDF book shop inside the app: prices, bundles and the same cart as /shop/ (localStorage dd_cart_u<user id>)
  let SHOPC = null;
  // the cart belongs to the account (same key as /shop/ uses for a signed-in user), never shared between accounts
  const CART_KEY = "dd_cart_u" + ME.user.id;
  const cartGet = () => { try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; } };
  // the PDF shop of this account: kept 10 minutes in this tab (display only, the checkout checks prices on the server)
  const catalog = async () => { const K = "dd_cat_" + (ME.user || {}).id + lang; try { const x = JSON.parse(sessionStorage.getItem(K) || "null"); if (x && Date.now() - x.at < 600e3) return x.c; } catch {}
    const c = await fetch("/api/shop/catalog").then((r) => r.json()).catch(() => null); if (c && c.ok) try { sessionStorage.setItem(K, JSON.stringify({ at: Date.now(), c })); } catch {} return c; };
  const shopBlock = async (full) => {
    const c = SHOPC || (SHOPC = await catalog());
    if (!c || !c.ok || c.active === false) return "";
    const cart = cartGet(), has = (t, id) => cart.some((x) => x.t === t && String(x.id) === String(id)), own = new Set(c.owned || []), m = esc(tx(c.currency) || cur());
    const minP = Math.min(...c.books.map((b) => b.price)), cnt = cart.length;
    const bundle = (k) => `<article class="sb"><h4>${esc(typeof k.name === "string" ? k.name : tx(k.name))}</h4><p class="small muted mt0">${k.bands.length} ${SX.books}</p><div class="pkp"><b>${k.price} ${m}</b>${k.old > k.price ? `<s>${k.old}</s> <span class="sv">${SX.save} ${k.old - k.price}</span>` : ""}</div>
      ${k.bands.every((n) => own.has(n)) ? `<span class="small" style="color:var(--ok)">${SX.own}</span>` : k.available ? `<button type="button" class="btn ${has("k", k.id) ? "soft" : "gold"} sm" data-cart="k:${esc(k.id)}">${has("k", k.id) ? SX.inCart : SX.add}</button>` : `<span class="small muted">${SX.soon}</span>`}</article>`;
    const book = (b) => `<li><span class="de">${esc(b.code)} · ${esc(typeof b.title === "string" ? b.title : tx(b.title))}</span><b>${b.price} ${m}</b>${own.has(b.band) ? `<span class="small" style="color:var(--ok)">${SX.own}</span>` : b.available ? `<button type="button" class="btn ${has("b", b.band) ? "soft" : "navy"} xs" data-cart="b:${b.band}">${has("b", b.band) ? SX.inCart : SX.add}</button>` : `<span class="small muted">${SX.soon}</span>`}</li>`;
    return `<div class="shopc"><div class="shh"><div><h3 class="mt0">${icon("book-2")} ${SX.pdfT}</h3><p class="muted mt0">${SX.pdfX} ${SX.book}: <b>${minP} ${m}</b></p></div>
      <a class="btn ${cnt ? "gold" : "soft"} sm" href="/shop/${cnt ? "#cart" : ""}">${icon("shopping-cart")} ${SX.cart}${cnt ? ` (${cnt})` : ""} · ${SX.toShop}</a></div>
      <h4>${SX.bundles}</h4><div class="sbg">${c.bundles.map(bundle).join("")}</div>
      ${full ? `<details class="sbl"><summary>${c.books.length} ${SX.books}</summary><ul>${c.books.map(book).join("")}</ul></details>` : ""}</div>`;
  };
  document.addEventListener("click", async (e) => { const b = e.target.closest("[data-cart]"); if (!b) return;
    const [t, id0] = b.dataset.cart.split(":"), id = t === "b" ? +id0 : id0; let cart = cartGet();
    if (cart.some((x) => x.t === t && x.id === id)) cart = cart.filter((x) => !(x.t === t && x.id === id));
    else { if (t === "k") { const k = SHOPC.bundles.find((y) => y.id === id); cart = cart.filter((x) => !(x.t === "b" && k.bands.includes(x.id))); } cart.push({ t, id }); }
    localStorage.setItem(CART_KEY, JSON.stringify(cart)); const box = b.closest(".shopc"); if (box) box.outerHTML = await shopBlock(!!box.querySelector(".sbl")); });
  views.shop = async () => {
    const q=new URLSearchParams(location.search), plan=q.get("plan");
    V.innerHTML=top(SX.shop)+`<div class="card">${pkCards()}</div><div class="card" style="margin-top:14px">${(await DD.on(shopBlock(true)))||"…"}</div>`;
    if(plan) {
      const card=Array.from(V.querySelectorAll("[data-pk]")).find(el=>el.dataset.pk===plan);
      if(card) {
        card.querySelector("[data-pkbuy]")?.click();
        const select=card.querySelector("[data-pklv]");
        if(select && Array.from(select.options).some(o=>o.value===q.get("level"))) select.value=q.get("level");
        const form=q.get("child") && card.querySelector(".pkform");   // a parent chose the child and the plan already: straight to the last step
        (form||card).scrollIntoView({block:form?"center":"start"});
      }
    }
  };
  if (CHILD) views.shop = async () => { V.innerHTML = top(FX.ask) + `<div class="card" style="text-align:center;padding:34px 20px"><p style="font-size:52px;margin:0" aria-hidden="true">🔒</p><p style="font-size:18px">${FX.askX}</p><button type="button" class="btn gold" data-go="home">${FX.back}</button></div>`; };
  // not subscribed (yet): a learning section shows what it is, the prices and how to start – never its content
  if (!canLearn) for (const k of LOCKED) views[k] = async () => {
    const name = k === "words" ? DL.labels.vocab : k === "speak" ? DL.labels.speakL : k === "watch" ? X.watch : DL.labels[k] || X[k] || k;
    const what = DL.labels[(k === "words" ? "words" : k === "watch" ? "kompass" : k) + "X"] || "";
    V.innerHTML = top(name) + `<div class="card lockc"><svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#i-lock"/></svg><div><h3 class="mt0">${SX.lockT}</h3>${what ? `<p class="mt0">${esc(what)}</p>` : ""}<p class="muted mt0">${SX.lockX}</p>
      <div class="row"><a class="btn wa sm" target="_blank" rel="noopener" href="${wa(DD.salesNumber(C), subMsg())}">${icon("brand-whatsapp")} ${X.buy}</a>${!ENT.used ? `<button type="button" class="btn soft sm" data-trialstart>${SX.free}</button>` : ""}</div></div></div>
      <div class="card" style="margin-top:14px">${pkCards()}</div>`; };
  // signed-in learners (paid or trial) asking for a section outside their plan: what it is and the packages that open it
  if (canLearn) for (const k of SECK) if (secOff(k)) views[k] = async () => {
    if (lvOff(k)) { const lk = { ar: [(l) => `يُفتح هذا القسم مع مستوى ${l}`, (l) => `هو ضمن باقتك. عندما تصل إلى مستوى ${l} يُفتح لك وحده، ولا تحتاج أن تفعل شيئًا.`, "ارجع إلى يومي"], en: [(l) => `This section opens with level ${l}`, (l) => `It is part of your package. As soon as you reach level ${l} it opens by itself.`, "Back to my day"], de: [(l) => `Dieser Bereich öffnet sich mit Niveau ${l}`, (l) => `Er gehört zu deinem Paket. Sobald du Niveau ${l} erreichst, öffnet er sich von selbst.`, "Zurück zu meinem Tag"] }[lang], w = DL.labels[k + "X"] || "";
      V.innerHTML = top(DL.labels[k] || X[k] || k) + `<div class="card lockc" data-lvlock="${k}"><svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#i-lock"/></svg><div><h3 class="mt0">${lk[0](lvOff(k))}</h3>${w ? `<p class="mt0">${esc(w)}</p>` : ""}<p class="muted mt0">${lk[1](lvOff(k))}</p><button type="button" class="btn gold sm" data-go="home">${lk[2]}</button></div></div>`; return; }
    const name = k === "speak" ? DL.labels.speakL : k === "watch" ? X.watch : DL.labels[k] || X[k] || k;
    const what = DL.labels[(k === "watch" ? "kompass" : k) + "X"] || "", up = active ? SX.secX : SX.lockX;
    V.innerHTML = top(name) + `<div class="card lockc" data-seclock="${k}"><svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#i-lock"/></svg><div><h3 class="mt0">${active ? SX.secT : SX.lockT}</h3>${what ? `<p class="mt0">${esc(what)}</p>` : ""}<p class="muted mt0">${up}</p>
      <div class="row"><a class="btn wa sm" target="_blank" rel="noopener" href="${wa(DD.salesNumber(C), subMsg())}">${icon("brand-whatsapp")} ${active ? SX.upg : X.buy}</a></div></div></div>
      <div class="card" style="margin-top:14px">${pkCards()}</div>`; };
  // one page at a time: views load in order and only the last one asked for is shown, so a slow page can
  // never paint over the page you opened after it (that used to leave buttons without a click handler)
  { let q = Promise.resolve(), last = 0;
    for (const k of Object.keys(views)) { const f = views[k]; views[k] = (...a) => { const id = ++last; const run = q.then(() => (id === last ? f.apply(views, a) : undefined)); q = run.catch(() => {}); return run; }; } }
  // a page that could not be drawn: one clear sentence and a button that loads it again, never a technical message
  const crash = (er) => { if (er === LEFT) return; try { console.error(er); } catch {}
    const T = { ar: ["لم تُفتح هذه الصفحة", "غالبًا بسبب انقطاع قصير في الاتصال. تقدّمك محفوظ.", "افتحها مرة أخرى", "الرئيسية"], en: ["This page did not open", "Usually a short break in the connection. Your progress is saved.", "Open it again", "Home"], de: ["Diese Seite ließ sich nicht öffnen", "Meist war die Verbindung kurz weg. Dein Fortschritt ist gespeichert.", "Noch einmal öffnen", "Start"] }[lang];
    if (!active && ME.user.role !== "preview" && !(er && er.offline)) { V.innerHTML = `<div class="card" role="status"><h3 class="mt0">🔒 ${SX.lockT}</h3><p>${SX.lockX}</p><button type="button" class="btn gold" data-go="shop">${SX.shop}</button></div>`; return; }
    V.innerHTML = `<div class="card" data-crash="${esc(String((er && er.message) || er).slice(0, 200))}" role="alert"><h3 class="mt0">${T[0]}</h3><p>${T[1]}</p><p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><button type="button" class="btn gold" onclick="location.reload()">${T[2]}</button><button type="button" class="btn soft" data-go="home">${T[3]}</button></p></div>`; };
  const LOADING = () => `<div class="card muted" aria-busy="true" style="display:flex;gap:10px;align-items:center"><span class="spin" aria-hidden="true" style="width:18px;height:18px;border:3px solid #E5E7EB;border-top-color:var(--gold);border-radius:50%;display:inline-block;animation:ddspin .8s linear infinite"></span>${{ ar: "يحمّل…", en: "Loading…", de: "Lädt…" }[lang] || "…"}</div><style>@keyframes ddspin{to{transform:rotate(360deg)}}</style>`;
  // ---- back to exactly where you were: every page of the app remembers its lesson, its scroll position and its open boxes
  // (in the browser's own history entry), so this button, the phone's Back key and a reload all return to the same spot
  try { history.scrollRestoration = "manual"; } catch {}
  // Arabic texts with German inside («wohnen ← wohn-», «er/sie/es -t»): every German piece keeps its own direction, so the arrow
  // and the endings stand where they belong. Only the display changes, never the text itself.
  if (lang === "ar") { const RX = /\u200e?[-–~]?[A-Za-zÄÖÜäöüß](?:[A-Za-zÄÖÜäöüß0-9'’/+&-]|[ .](?=[-–~]?[A-Za-zÄÖÜäöüß]))*\u200e?/g, need = /[A-Za-zÄÖÜäöüß]-? ← |(?:^|[\s(«،:])[-–~][a-zäöüß]|[A-Za-zÄÖÜäöüß]-(?=[\s)»،.:]|$)/, no = "script,style,textarea,select,svg,bdi,.bx,[dir=ltr],[lang=de],[contenteditable]";
    const fix = (root) => { if (root.nodeType !== 1 && root.nodeType !== 3) return; const L = []; if (root.nodeType === 3) L.push(root); else { const w = document.createTreeWalker(root, 4); for (let n; (n = w.nextNode());) L.push(n); }
      for (const n of L) { const s = n.data, p = n.parentElement; if (!p || s.length < 6 || !/[\u0600-\u06FF]/.test(s) || !need.test(s) || p.closest(no)) continue;
        const o = document.createElement("span"); o.className = "bx"; let i = 0; for (const m of s.matchAll(RX)) { if (m.index > i) o.append(s.slice(i, m.index)); const b = document.createElement("bdi"); b.dir = "ltr"; b.textContent = m[0]; o.append(b); i = m.index + m[0].length; } if (i < s.length) o.append(s.slice(i)); n.replaceWith(o); } };
    new MutationObserver((M) => { for (const m of M) m.addedNodes.forEach(fix); }).observe($("#view"), { childList: true, subtree: true }); }
  const BKL = { ar: "رجوع", en: "Back", de: "Zurück" }[lang], pkey = (v, lv, id) => [v, lv ?? "", id ?? ""].join("|"), same = () => { const s = history.state || {}; return pkey(s.v, s.lv, s.id); };
  let holding = 0;   // a position is being restored: do not record the page's own movement
  const spot = () => { const d = $$("#view details"); return { y: Math.round(scrollY), o: d.map((x, i) => (x.open ? i : -1)).filter((i) => i >= 0), n: d.length }; };
  const keep = () => { if (holding || !history.state || !history.state.v || !$("#view") || $("#view > [aria-busy]")) return; try { const p = spot(); history.replaceState({ ...history.state, p }, ""); localStorage.setItem("dd_last", JSON.stringify({ v: history.state.v, lv: history.state.lv, id: history.state.id, p, at: Date.now() })); } catch {} };
  // reading on: only the arrow of the back button stays, so it never covers the buttons of the page; scrolling up shows its name again
  { let t = 0; addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(keep, 250); }, { passive: true }); addEventListener("pagehide", keep); document.addEventListener("toggle", () => { clearTimeout(t); t = setTimeout(keep, 250); }, true); }
  const hold = (p) => { const my = ++holding, t0 = Date.now(); let done = false, ok = 0; const end = () => { if (done) return; done = true; ["wheel", "touchstart", "pointerdown", "keydown"].forEach((k) => removeEventListener(k, end, true)); if (holding === my) { holding = 0; document.documentElement.style.overflowAnchor = ""; } keep(); };
    document.documentElement.style.overflowAnchor = "none";
    if (!p) { holding = 0; document.documentElement.style.overflowAnchor = ""; return; }
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach((k) => addEventListener(k, end, true));   // the reader moves: stop at once
    const step = () => { if (done) return; if (holding !== my || Date.now() - t0 > 6000) return end(); const busy = $("#view > [aria-busy]"), d = $$("#view details");
      if (!busy) { if (p.n === d.length && !step.o) { step.o = 1; p.o.forEach((i) => { if (!d[i].open) d[i].open = true; }); } const max = document.documentElement.scrollHeight - innerHeight, y = Math.min(p.y, Math.max(0, max)); if (Math.abs(scrollY - y) > 2) { window.scrollTo({ top: y, behavior: "instant" }); ok = 0; } else if (max >= p.y - 2 && ++ok > 22) return end(); }
      setTimeout(step, 60); }; step(); };
  const pageName = () => { const h = $("#view .topline h2, #view h1, #view h2"); return h ? h.textContent.trim().replace(/\s+/g, " ").slice(0, 60) : ""; };
  const backBar = () => { let b = $("#ddBack"); const s = history.state || {}; if (!s.n || !s.pk) { if (b) b.remove(); document.body.classList.remove("hasback"); return; }
    if (!b) { b = document.createElement("button"); b.type = "button"; b.id = "ddBack"; b.onclick = () => history.back(); $("#view").before(b); }
    document.body.classList.add("hasback"); b.innerHTML = `<span aria-hidden="true">${lang === "ar" ? "→" : "←"}</span> <b>${BKL}</b>${s.from ? `<small dir="auto">${esc(s.from)}</small>` : ""}`; b.setAttribute("aria-label", BKL + (s.from ? ": " + s.from : "")); };
  // where a tap leads: the page you just came from → the browser goes back to it (same spot); anything else → a new entry
  const enter = (st, push) => { holding = 0; if (!push) { history.replaceState({ ...(same() === pkey(st.v, st.lv, st.id) ? history.state : {}), ...st }, "", "#" + st.v); backBar(); if (window.DDBar) DDBar(st); return; }
    keep(); const s = history.state || {}, k = same(); if (s.v && k === pkey(st.v, st.lv, st.id)) history.replaceState({ ...s, ...st, p: null }, "", "#" + st.v);
    else history.pushState({ ...st, n: (s.n || 0) + (s.v ? 1 : 0), pk: s.v ? k : "", from: s.v ? pageName() : "" }, "", "#" + st.v); backBar(); if (window.DDBar) DDBar(st); };
  const returns = (v, lv, id) => { const s = history.state || {}; return s.n > 0 && s.pk === pkey(v, lv, id) && same() !== s.pk; };
  // leaving a page ends a running recording (microphone off); the student is told, and a homework recording is kept
  const HWREC = {}, leaveRec = () => { const r = window.DRec && DRec.leave ? DRec.leave() : null; if (r) note({ ar: "أوقفنا التسجيل لأنك انتقلت إلى صفحة أخرى." + (r.keep ? " تسجيلك محفوظ في صفحة الواجبات." : ""), en: "Recording stopped because you opened another page." + (r.keep ? " It is kept under Homework." : ""), de: "Die Aufnahme wurde beendet, weil du die Seite gewechselt hast." + (r.keep ? " Sie liegt noch unter Hausaufgaben." : "") }[lang]); };
  const note = (txt, ms = 7000) => { const n = document.createElement("div"); n.className = "card"; n.setAttribute("role", "status"); n.style.cssText = "position:fixed;top:66px;left:50%;transform:translateX(-50%);z-index:1200;margin:0;padding:12px 16px;width:max-content;max-width:min(92vw,460px);box-shadow:0 10px 30px rgba(11,18,34,.3)"; n.textContent = txt; document.body.appendChild(n); setTimeout(() => n.remove(), ms); return n; };
  const go = (v, push = true) => { if (typeof views[v] !== "function") v = "home"; if (!ME.user.basics && v !== "profile") return profileForm(true); if (window.DSpeak) DSpeak.stop(); if (window.DDIvStop) DDIvStop(); leaveRec(); DD.leave(); document.onkeydown = null; const ws = document.getElementById("wsheet"); if (ws) ws.parentNode.removeChild(ws); navOn(v); { const ob = $("#nav .navtabs button.on"), row = ob && ob.parentElement; if (row && row.scrollWidth > row.clientWidth) row.scrollLeft += ob.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - ob.offsetWidth) / 2; } V.onclick = null; V.onchange = null; enter({ v }, push); V.innerHTML = LOADING(); views[v]().catch((e) => crash(e)); window.scrollTo({ top: 0, behavior: "instant" }); };
  const menu = (o) => { $("#nav").classList.toggle("mopen", o); const m = $("#bnav [data-menu]"); if (m) m.setAttribute("aria-expanded", String(o)); if (o) { const f = $("#navSheet .mx"); if (f) f.focus(); } };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#nav").classList.contains("mopen")) { menu(false); const m = $("#bnav [data-menu]"); if (m) m.focus(); } });
  // the highlighted destination: side menu / sheet item, and the bottom bar (Menu is lit for anything inside the sheet)
  let FAM = null;
  const famRow = (v) => { const l = famOf(v); FAM = null; if (!l) return;   // the old row leaves with its page (taking it out first would move the place that is remembered)
    const d = document.createElement("nav"); d.id = "famRow"; d.setAttribute("aria-label", famName(l));
    d.innerHTML = l.map((k) => `<button type="button" data-fam="${k}"${k === v ? ' class="on" aria-current="page"' : ""}>${lab(k)}</button>`).join(""); d.onclick = (e) => { const b = e.target.closest("[data-fam]"); if (b) { e.stopPropagation(); go(b.dataset.fam); } }; FAM = d; };
  // the row stands above the page (under the bar of the day when the page is today's step); inside a lesson it is away
  new MutationObserver(() => { if (!FAM) return; if (V.querySelector(":scope > [aria-busy=true]")) { if (FAM.parentNode) FAM.remove(); return; }
    const sb = $("#stepBar"), at = sb && sb.parentNode === V ? sb.nextSibling : V.firstChild; if (at === FAM) return; V.insertBefore(FAM, at); const on = FAM.querySelector(".on"); if (on) FAM.scrollLeft += on.getBoundingClientRect().left - FAM.getBoundingClientRect().left - (FAM.clientWidth - on.offsetWidth) / 2; }).observe(V, { childList: true });
  const navOn = (v, id) => { if (v === "book") v = "mybooks"; famRow(id == null ? v : ""); $$("#nav button[data-v]").forEach((b) => { const on = b.dataset.v === v; b.classList.toggle("on", on); const g = b.closest(".ngd"); if (on && g) g.open = true; }); const inBar = BK.includes(v);
    $$("#bnav [data-bv]").forEach((b) => { b.classList.toggle("on", b.dataset.bv === v); if (b.dataset.bv === v) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    const m = $("#bnav [data-menu]"); if (m) m.classList.toggle("on", !inBar); menu(false); };
  $("#nav").onclick = (e) => { if (e.target.closest("[data-mclose]")) return menu(false); if (e.target.closest("[data-menu]")) return menu(!$("#nav").classList.contains("mopen")); if (e.target.closest("[data-logout]")) { const lo = $("#logout"); if (lo) lo.click(); return; } const bv = e.target.closest("button[data-bv]"); if (bv) return go(bv.dataset.bv); const l = e.target.closest("button[data-l]"); if (l) { if (l.dataset.l !== lang) { fetch("/api/me/profile", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang: l.dataset.l }) }).catch(() => {}); I18N.set(l.dataset.l); } return; } const b = e.target.closest("button[data-v]"); if (b) go(b.dataset.v); };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });
  // pages of the learning area (level / item): the phone's Back button goes back step by step inside the app
  const lgo = (v, lv, id, push = true) => { if (!ME.user.basics) return profileForm(true); if (window.DSpeak) DSpeak.stop(); if (window.DDIvStop) DDIvStop(); leaveRec(); DD.leave(); document.onkeydown = null; const ws = document.getElementById("wsheet"); if (ws) ws.parentNode.removeChild(ws);
    navOn(v, id); V.onclick = null; enter({ v, lv, id }, push); V.innerHTML = LOADING(); views[v](lv, id).catch((er) => crash(er)); window.scrollTo({ top: 0, behavior: "instant" }); };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-lgo]"); if (!b) return; e.preventDefault(); const [v, lv, id] = JSON.parse(b.dataset.lgo); if (returns(v, lv, id)) return history.back(); lgo(v, lv, id); });
  window.addEventListener("popstate", (e) => { const st = e.state || { v: location.hash.slice(1) }; if (!views[st.v]) return; if (st.lv != null || st.id != null) lgo(st.v, st.lv, st.id, false); else go(st.v, false); hold(st.p); });
  // a phone whose browser is set to «desktop site» gets the wide layout, cut off and tiny: say how to switch it off (once a day)
  if (Math.min(screen.width, screen.height) < 600 && innerWidth > 900 && navigator.maxTouchPoints > 0 && !CHILD) { let d = 0; try { d = +localStorage.getItem("dd_dsk") || 0; } catch {}
    if (Date.now() - d > 864e5) { const n = note({ ar: "📱 متصفحك يعرض «نسخة سطح المكتب»، لذلك تظهر الصفحة كبيرة ومقصوصة. من قائمة المتصفح ⋮ ألغِ علامة «موقع سطح المكتب» لتظهر المنصة بحجم هاتفك.", en: "📱 Your browser shows the “desktop site”, so the page looks cut off. Open the browser menu ⋮ and untick “Desktop site” to see the phone version.", de: "📱 Dein Browser zeigt die „Desktopwebsite“, deshalb wirkt die Seite abgeschnitten. Öffne das Browsermenü ⋮ und entferne den Haken bei „Desktopwebsite“." }[lang], 20000); n.id = "dskTip"; n.onclick = () => n.remove(); try { localStorage.setItem("dd_dsk", String(Date.now())); } catch {} } }
  // the profile form blocks the app only when we cannot reach the student (name or phone missing); the certificate data
  // (birth date, country …) is asked once on Home and again when a certificate is issued – never on every page load
  const profileForm = (block) => {
    const u = ME.user;
    if (block) { const nt = $("#nav .navtabs"), bn = $("#bnav"); if (nt) nt.style.display = "none"; if (bn) bn.style.display = "none"; }
    // first visit (block): only what the account cannot work without (name + phone for WhatsApp support and the trainer).
    // The certificate details (birth date and place, country, city) are optional here and asked again only on the profile page.
    const PH = { ar: "للدعم على واتساب ولمدرّبك. لن نشاركه مع أحد.", en: "For WhatsApp support and your trainer. We never share it.", de: "Für den WhatsApp-Support und deinen Trainer. Wir geben sie nie weiter." }[lang];
    const CT = { ar: ["بيانات الشهادة (اختياري الآن)", "تاريخ ومكان الميلاد والبلد تُكتب على شهادتك. يمكنك أن تكملها في أي وقت قبل الامتحان."], en: ["Certificate details (optional for now)", "Birth date, birth place and country are printed on your certificate. Add them any time before your exam."], de: ["Angaben fürs Zertifikat (jetzt optional)", "Geburtsdatum, Geburtsort und Land stehen auf deinem Zertifikat. Du kannst sie jederzeit vor der Prüfung ergänzen."] }[lang];
    const FX = { ar: "ثانية واحدة: نحتاج إلى اسمك ورقم هاتفك فقط، وتبدأ فورًا.", en: "One moment: we only need your name and mobile number, then you can start.", de: "Einen Moment: Wir brauchen nur deinen Namen und deine Handynummer, dann geht es los." }[lang];
    // the certificate prints the name as written here: ask for the passport spelling in Latin letters (a hint, not a block)
    const LAT = { ar: ["💡 اكتب اسمك بالحروف الإنجليزية مثل جواز السفر (مثلاً: Ahmed Hany) — هذا ما يُطبع على شهادتك.", "⚠️ الاسم مكتوب بالعربي. الشهادات الألمانية تُكتب بالحروف اللاتينية مثل جواز السفر."], en: ["💡 Write your name in Latin letters as in your passport (e.g. Ahmed Hany): this is what your certificate shows.", "⚠️ Your name is in Arabic script. German certificates use the Latin passport spelling."], de: ["💡 Schreib deinen Namen in lateinischen Buchstaben wie im Reisepass (z. B. Ahmed Hany): So steht er auf deinem Zertifikat.", "⚠️ Der Name ist in arabischer Schrift. Deutsche Zertifikate nutzen die lateinische Schreibweise aus dem Pass."] }[lang] || [];
    const cert = `<div style="grid-column:1/-1"><h3 style="margin:16px 0 2px">${CT[0]}</h3><p class="muted small mt0">${CT[1]}</p></div>
      <div><label class="f">${X.country}</label><input class="f" name="country" maxlength="60" autocomplete="country-name" value="${esc(u.country)}"></div><div><label class="f">${X.city}</label><input class="f" name="city" maxlength="60" autocomplete="address-level2" value="${esc(u.city)}"></div>
      <div><label class="f">${X.bdate}</label><input class="f" type="date" name="birth_date" value="${esc(u.birth_date)}" max="${new Date().toISOString().slice(0, 10)}"></div><div><label class="f">${X.bplace}</label><input class="f" name="birth_place" maxlength="60" value="${esc(u.birth_place)}"></div>`;
    V.innerHTML = `${block ? "" : `<p><a href="#home" data-go="home">${lang === "ar" ? "→" : "←"} ${{ ar: "الرئيسية", en: "Home", de: "Start" }[lang] || "Home"}</a></p>`}<div class="card" style="max-width:640px;margin:0 auto"><h2 class="mt0">${icon("user-check")} ${X.cpT}</h2><p class="muted">${block ? FX : X.cpX}</p><form method="post" action="#" id="cpf"><div class="grid g2" style="gap:0 12px">
      <div><label class="f" for="cpFirst">${X.first}</label><input class="f" id="cpFirst" name="first_name" required maxlength="50" autocomplete="given-name" value="${esc(u.first_name)}"></div><div><label class="f" for="cpLast">${X.last}</label><input class="f" id="cpLast" name="last_name" required maxlength="50" autocomplete="family-name" value="${esc(u.last_name)}"></div>
      <div style="grid-column:1/-1;margin-top:-4px"><small class="muted" id="cpLat">${LAT[0]}</small></div>
      <div style="grid-column:1/-1"><label class="f" for="cpPhone">${X.phone}</label><input class="f de" id="cpPhone" name="phone" required inputmode="tel" maxlength="30" autocomplete="tel" value="${esc(u.phone || "")}" placeholder="01xxxxxxxxx" aria-describedby="cpPh"><small class="muted" id="cpPh">${PH}</small></div>
      ${block ? "" : cert}</div><button class="btn gold" style="margin-top:14px">${X.cpSave}</button> <span class="msg" id="cpm" role="status"></span></form></div>`;
    const latChk = () => { const ar = /[\u0600-\u06FF]/.test(($("#cpFirst") || {}).value + " " + ($("#cpLast") || {}).value), h = $("#cpLat"); if (h) { h.textContent = LAT[ar ? 1 : 0]; h.style.color = ar ? "#B45309" : ""; } };
    ["#cpFirst", "#cpLast"].forEach((q) => { const i = $(q); if (i) i.addEventListener("input", latChk); }); latChk();
    $("#cpf").onsubmit = async (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); const r = await post("/api/me/profile", { ...d, profile: 1 }); if (!r.ok) { const m = $("#cpm"); if (m) { m.className = "msg err"; m.textContent = r.error || "✗"; } return; } history.replaceState(null, "", "/app/" + location.search + "#home"); location.reload(); };   // one reload, always on Home (audit #8)
  };
  views.profile = async () => profileForm(false);
  if (!ME.user.basics) { profileForm(true); return; }
  if (new URLSearchParams(location.search).get("verified")) { history.replaceState(null, "", "/app/" + location.hash); setTimeout(() => { const n = document.createElement("div"); n.className = "card"; n.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:999;background:#F1FBF5;border-color:#9ED9B8;font-weight:600"; n.textContent = VX[4]; document.body.appendChild(n); setTimeout(() => n.remove(), 5000); }, 300); }
  // a deep link #section/level/lesson opens the list first and then the lesson the same way a tap on it does, so the
  // rules of the course (80 %, one lesson after the other) and of the package apply to it as well
  const openHash = async (first) => {
    // a reload, or Back from another page (a book, a game, the shop): the same lesson at the same place
    let was = first === true ? history.state : null;
    if (location.hash === "#back") { try { const x = JSON.parse(localStorage.getItem("dd_last") || "null"); was = x && Date.now() - x.at < 432e5 && x.v !== "profile" ? x : null; } catch { was = null; } history.replaceState(was ? { v: was.v, lv: was.lv, id: was.id, p: was.p } : null, "", "#" + (was ? was.v : "home")); }
    if (was && was.v && (was.p || was.id != null || was.lv != null) && location.hash === "#" + was.v && views[was.v] && (tabs.some((t) => t[0] === was.v && !t[2]) || ["alerts", "fix"].includes(was.v) || (canLearn && !KID && ["dict", "vocab", "mag", "maga", "mock", "test", "plan", "stats"].includes(was.v)))) { if (was.lv != null || was.id != null) lgo(was.v, was.lv, was.id, false); else go(was.v, false); return hold(was.p); }
    let [start, dl, di] = location.hash.slice(1).split("/").map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
    const has = tabs.some((t) => t[0] === start && !t[2]) || (["dict", "book"].includes(start) && canLearn && !KID) || ["alerts", "fix"].includes(start), one = ["kids", "hire", "interview", "beruf", "book", "fix", "plan", "hw"].includes(start);
    if (!views[start] || !has) return go(views[start] && tabs.some((t) => t[0] === start) ? start : "home", false);
    if (!dl || !/^[\w:.-]+$/.test(dl) || (di && !/^[\w:.-]+$/.test(di))) return go(start, false);
    if (one) return lgo(start, dl, di || null, false);
    if (!LEVELS_RX.test(dl)) return go(start, false);
    DD.leave(); navOn(start); enter({ v: start, lv: dl }, false); V.innerHTML = LOADING();
    await Promise.resolve(views[start](dl)).catch((e) => crash(e));
    if (di) { const b = document.createElement("button"); b.hidden = true; b.dataset.lgo = JSON.stringify([start, dl, di]); document.body.appendChild(b); b.click(); setTimeout(() => b.remove(), 6e3); } };
  const LEVELS_RX = /^(A1|A2|B1|B2|C1)$/;
  addEventListener("hashchange", () => { if (/^#[a-z]+\/./.test(location.hash)) openHash(); });
  openHash(true);
  // first visit of this account: goal → level → short tour of the menu (welcome.js). Automated test browsers skip it
  // unless the address asks for it (?welcome=1), so the other tests are not covered by the dialog.
  const WEL = !CHILD && FAMILY.kind !== "parent" && window.DDWelcome ? window.DDWelcome({ ME, lang, go, esc }) : null; window.__ddWel = WEL;
  if (WEL && ME.user.role !== "preview" && !WEL.seen() && (!navigator.webdriver || /[?&]welcome=1/.test(location.search))) setTimeout(() => WEL.show(), 300);
})();
