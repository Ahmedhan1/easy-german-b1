/** The texts of a homework that is handed in inside its lesson. */
export const HAND_IN_TEXTS = {
  ar: {
    uploading: "جارٍ رفع التسجيل…",
    marking: "جارٍ التسليم والتصحيح… لا تغلق الصفحة.",
    wrongType: "نوع الملف غير مدعوم. أرسل ملف MP3 أو M4A أو WAV أصغر من 3 ميجابايت.",
    notSent: "لم يكتمل التسليم بسبب الاتصال. إجابتك ما زالت هنا.",
    sendAgain: "أعد الإرسال",
    handedIn: "تم تسليم الواجب",
    passed: (grade?: number | null) => (grade != null ? `درجتك ${grade}%. أحسنت، الواجب محسوب.` : "الواجب محسوب."),
    waiting: "وصل لمدرّبك، ولا تحتاج أن ترسله مرة أخرى. عندما يصحّحه يصلك إشعار. أكمل الآن.",
    low: (grade?: number | null) =>
      `درجتك ${grade}%. الواجب محسوب ووصل لمدرّبك، ولا تحتاج أن ترسله مرة أخرى. اقرأ الملاحظات بالأسفل ثم أكمل.`,
    redo: "المدرّب طلب تعديلًا. سلّم نسخة جديدة من هنا.",
    next: "الدرس التالي",
    toPath: "ارجع إلى مسار التعلّم",
    homework: "واجب",
    jump: "سجّل واجبك",
    recordHint: "اضغط «سجّل» وتحدّث، ثم اضغط «أوقف التسجيل». يُسلَّم الواجب ويُصحَّح هنا تلقائيًا، ولا تحتاج إلى أي خطوة أخرى.",
    practiceOnly: "الواجب محسوب. ما تسجّله الآن للتدريب فقط ويبقى على جهازك.",
    tooShort: "التسجيل قصير جدًا ولم يُسلَّم. سجّل مرة أخرى وتحدّث بضع جُمل.",
    noMicrophone:
      "الميكروفون لا يعمل. اسمح للموقع باستخدام الميكروفون (العلامة بجانب العنوان) ثم جرّب مرة أخرى، أو أرسل ملفًا صوتيًا من هاتفك.",
    sendFile: "أرسل تسجيلًا من الهاتف",
    writeHint: "اكتب إجابتك ثم اضغط «سلّم الواجب». التصحيح يظهر هنا، ولا تحتاج إلى أي خطوة أخرى.",
    handIn: "سلّم الواجب",
    handInAgain: "سلّم نسخة جديدة",
    tooLittle: "اكتب جملتين على الأقل، ثم سلّم.",
    unfinished: "في نصك تعبير لم تكمله بعد. اكتب كلماتك مكان النقاط (…) ثم أرسل.",
  },
  en: {
    uploading: "Uploading your recording…",
    marking: "Handing in and marking… please keep this page open.",
    wrongType: "This file type does not work. Send an MP3, M4A or WAV file under 3 MB.",
    notSent: "The connection failed before it was handed in. Your answer is still here.",
    sendAgain: "Send again",
    handedIn: "Homework handed in",
    passed: (grade?: number | null) => (grade != null ? `Your grade: ${grade}%. Well done, it counts.` : "It counts."),
    waiting:
      "Your trainer has it; you do not need to send it again. You get a notification when it is marked. Go on now.",
    low: (grade?: number | null) =>
      `Your grade: ${grade}%. It counts and your trainer has it; you do not need to send it again. Read the notes below, then go on.`,
    redo: "Your trainer asked for corrections. Hand in a new version here.",
    next: "Next lesson",
    toPath: "Back to the learning path",
    homework: "Homework",
    jump: "Record your homework",
    recordHint:
      "Press “Record” and speak, then press “Stop recording”. Your homework is handed in and marked right here, automatically. Nothing else to do.",
    practiceOnly: "This homework counts already. What you record now is only practice and stays on your device.",
    tooShort: "The recording is too short and was not handed in. Record again and say a few sentences.",
    noMicrophone:
      "The microphone does not work. Allow it for this site (the sign next to the address) and try again, or send an audio file from your phone.",
    sendFile: "Send a recording from your phone",
    writeHint: "Write your answer, then press “Hand in”. The marking appears right here. Nothing else to do.",
    handIn: "Hand in",
    handInAgain: "Hand in a new version",
    tooLittle: "Write at least two sentences, then hand in.",
    unfinished: "One phrase in your text is not finished. Write your own words in place of the dots (…), then send.",
  },
  de: {
    uploading: "Aufnahme wird hochgeladen…",
    marking: "Wird abgegeben und bewertet… bitte die Seite offen lassen.",
    wrongType: "Dieser Dateityp geht nicht. Schick eine MP3-, M4A- oder WAV-Datei unter 3 MB.",
    notSent: "Die Verbindung ist abgebrochen, bevor abgegeben wurde. Deine Antwort ist noch da.",
    sendAgain: "Noch einmal senden",
    handedIn: "Hausaufgabe abgegeben",
    passed: (grade?: number | null) =>
      grade != null ? `Deine Note: ${grade} %. Gut gemacht, sie zählt.` : "Sie zählt.",
    waiting:
      "Dein Trainer hat sie; du musst nichts noch einmal schicken. Du bekommst eine Mitteilung, wenn sie korrigiert ist. Mach jetzt weiter.",
    low: (grade?: number | null) =>
      `Deine Note: ${grade} %. Sie zählt und liegt bei deinem Trainer; du musst nichts noch einmal schicken. Lies die Hinweise unten und mach dann weiter.`,
    redo: "Dein Trainer möchte eine Korrektur. Gib hier eine neue Version ab.",
    next: "Nächste Lektion",
    toPath: "Zurück zum Lernpfad",
    homework: "Hausaufgabe",
    jump: "Hausaufgabe aufnehmen",
    recordHint:
      "Tippe auf „Aufnehmen“ und sprich, dann auf „Aufnahme beenden“. Deine Hausaufgabe wird hier automatisch abgegeben und bewertet. Mehr musst du nicht tun.",
    practiceOnly: "Diese Hausaufgabe zählt schon. Was du jetzt aufnimmst, ist nur Übung und bleibt auf deinem Gerät.",
    tooShort: "Die Aufnahme ist zu kurz und wurde nicht abgegeben. Nimm noch einmal auf und sprich ein paar Sätze.",
    noMicrophone:
      "Das Mikrofon funktioniert nicht. Erlaube es für diese Seite (Zeichen neben der Adresse) und versuch es noch einmal, oder schick eine Audiodatei vom Handy.",
    sendFile: "Aufnahme vom Handy schicken",
    writeHint:
      "Schreib deine Antwort und tippe auf „Abgeben“. Die Bewertung erscheint gleich hier. Mehr musst du nicht tun.",
    handIn: "Abgeben",
    handInAgain: "Neue Version abgeben",
    tooLittle: "Schreib mindestens zwei Sätze und gib dann ab.",
    unfinished:
      "Ein Ausdruck in deinem Text ist noch offen. Schreib deine Wörter an die Stelle der Punkte (…) und sende dann.",
  },
};
