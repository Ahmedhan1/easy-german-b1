import type { ReactNode } from "react";
import type { Language } from "../../lib/language";

export const PLACEMENT_TEXTS = {
  ar: {
    parts: ["قواعد ومفردات", "قراءة", "استماع", "كتابة", "كلام"],
    title: "اعرف مستواك في الألمانية بدقة",
    durations: ["15 دقيقة", "12 دقيقة", "10 دقائق", "15 + 3 دقائق"],
    goal: "هدفك من تعلّم الألمانية",
    goals: [
      "السفر والعمل في ألمانيا",
      "الدراسة في ألمانيا",
      "امتحان (جوته / telc / ÖSD)",
      "لم الشمل / تأشيرة",
      "هواية وتطوير نفسي",
    ],
    pick: "اختر…",
    estimate: "تقييمك لنفسك",
    estimates: ["مبتدئ تمامًا", "درست قليلًا (A1–A2)", "أتكلم جيدًا (B1)", "متقدم (B2+)"],
    tip: "استخدم سماعات للاستماع. اترك السؤال إذا لم تعرفه، ولا تخمّن.",
    start: "ابدأ الاختبار",
    grammarTask: "اختر الإجابة الصحيحة لكل جملة. تبدأ الأسئلة سهلة، وتصبح أصعب عندما تجيب صحيحًا وأسهل عندما تخطئ.",
    readingTask: "اقرأ النص وأجب عن الأسئلة.",
    play: "اسمع",
    twoLeft: "مرتين متبقيين",
    oneLeft: "مرة واحدة متبقية",
    noneLeft: "انتهت مرات الاستماع",
    writingTask: "اكتب بالألمانية. تُقيَّم كتابتك فورًا، ويراجعها الترينر.",
    fewWords: (count: number) =>
      `كتبت ${count} كلمة فقط. الكتابة عليها 25 درجة من 100، وإذا أكملت هكذا ستحصل على صفر أو درجة قليلة. اكتب أكثر، أو اضغط مرة أخرى إذا كنت متأكدًا.`,
    sureNoText: "متأكد – أكمل بدون كتابة",
    noRecording:
      "الكلام عليه 25 درجة من 100. إذا أكملت بدون تسجيل ستحصل على صفر في الكلام ولن يستطيع الترينر أن يقيّمك. سجّل إجابتك، أو اضغط مرة أخرى إذا كنت متأكدًا.",
    sureNoRecording: "متأكد – أكمل بدون تسجيل",
    goalMissing: "اختر هدفك من تعلم الألمانية حتى يكون التقرير مناسبًا لك.",
    words: "كلمة",
    aimFor: "المطلوب حوالي",
    speakingTask: "سجّل إجابتك (حتى 90 ثانية). سيسمع الترينر كلامك ويقيّمه.",
    optional: "اختياري",
    record: "ابدأ التسجيل",
    stop: "إيقاف",
    recordAgain: "سجّل مرة أخرى",
    recorded: "تم التسجيل",
    recording: "جارٍ التسجيل…",
    noMicrophone: "لم نستطع الوصول إلى الميكروفون. اسمح به أو تخطَّ هذا الجزء.",
    finish: "أنهِ الاختبار",
    skip: "تخطي",
    next: "التالي",
    levelNow: "المستوى الحالي",
    startWith: "تبدأ من الكتاب",
    belowA1: "مبتدئ – قبل A1",
    startingA1: "A1 (بداية)",
    done: "انتهيت من الاختبار! 🎉",
    whyRegister: "سجّل بياناتك لنصدر لك الشهادة باسمك (كما سيُكتب عليها بالضبط):",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    phone: "رقم واتساب",
    email: "الإيميل",
    country: "الدولة",
    city: "المدينة",
    birthDate: "تاريخ الميلاد",
    birthPlace: "مكان الميلاد",
    password: "باسورد لحسابك (8 حروف على الأقل)",
    send: "أرسل للترينر وافتح حسابي",
    sending: "جارٍ الإرسال…",
    hello: (name: string) => `أهلاً ${name}! اضغط لترسل نتيجتك إلى الترينر المعتمد.`,
    sendSignedIn: "أرسل نتيجتي إلى الترينر",
    sent: "✅ وصلت إلى الترينر المعتمد",
    sentHint: "سيراجع تسجيلك وكتابتك ويرسل لك التقرير والشهادة على حسابك وواتساب.",
    trialReady: "🎁 ويمكنك أيضًا أن تجرّب أول وحدة A1.1 مجانًا.",
    openTrial: "ابدأ تجربة A1.1 المجانية",
    myAccount: "حسابي",
    haveAccount: "عندك حساب؟ سجّل دخول",
    preview: "معاينة · تُفتح بعد المراجعة",
    kept: "نتيجة اختبارك محفوظة ولم تُرسل بعد",
    keptHint: "أنهيت الاختبار من قبل. أكمل بياناتك لتصل نتيجتك إلى المدرّب. لا تحتاج أن تعيد الاختبار.",
    sendKept: "أكمل إرسال نتيجتي",
    notMe: (name: string) => `لست ${name}؟ أرسل النتيجة باسم طالب آخر`,
    notSent: "لم يصل الإرسال. نتيجتك محفوظة هنا. اضغط مرة أخرى.",
    dropKept: "احذف هذه النتيجة وابدأ من جديد",
    nextStudent: "طالب آخر على هذا الجهاز؟ ابدأ الاختبار باسمه",
    eyebrow: "اختبار تحديد مستوى الألماني مجانًا (A1–B2)",
    homeCountry: "مصر",
    later: "تخطَّ الآن – سأعمله لاحقًا",
    pending: "نتيجتك السابقة ما زالت عند الترينر للمراجعة. سيظهر التقرير والشهادة في حسابك بعد المراجعة.",
    callback: {
      title: "أريد أن يتابع أحد معي الاختبار (اختياري)",
      name: "الاسم",
      phone: "رقم واتساب",
      consent: "أوافق أن يتواصل معي فريق المنصة بخصوص تحديد المستوى حتى لو لم أكمل الاختبار.",
      send: "إرسال طلب تواصل",
      sent: "وصل طلبك. يمكنك أن تبدأ الاختبار.",
    },
    levelLine: (label: string, start: string) => `${label} – أبدأ من ${start}`,
    intro: (
      <>
        الاختبار مبني على شكل امتحانات <b className="font-latin">Goethe</b> و<b className="font-latin">telc</b> ويتكيّف
        مع مستواك. في النهاية تحصل على تقرير تفصيلي، وتقييم لكتابتك وكلامك يراجعه مدرّب معتمد، و
        <b>تجربة مجانية لأول وحدة A1.1</b>.
      </>
    ) as ReactNode,
    listeningTask: (
      <>
        اسمع وأجب. يمكنك أن تسمع <b>مرتين فقط</b> مثل الامتحان الحقيقي.{" "}
        <small className="text-[85%] text-muted">
          (الصوت هنا صوت كمبيوتر للتدريب، وفي الكورس تسمع ألمانًا حقيقيين.)
        </small>
      </>
    ) as ReactNode,
    lead: (
      <>
        نتيجتك وشهادتك جاهزتان للمراجعة. سيسمع <b>الترينر المعتمد</b> تسجيلك ويراجع كتابتك، ويرسل لك{" "}
        <b>التقرير التفصيلي والشهادة</b> على حسابك وعلى واتساب خلال 24 ساعة.
      </>
    ) as ReactNode,
  },
  en: {
    parts: ["Grammar & vocabulary", "Reading", "Listening", "Writing", "Speaking"],
    title: "Find out your exact German level",
    durations: ["15 min", "12 min", "10 min", "15 + 3 min"],
    goal: "Your goal",
    goals: [
      "Moving and working in Germany",
      "Studying in Germany",
      "Exam (Goethe / telc / ÖSD)",
      "Family reunion / visa",
      "Hobby and personal growth",
    ],
    pick: "Choose…",
    estimate: "Your own estimate",
    estimates: ["Complete beginner", "Studied a bit (A1–A2)", "I speak well (B1)", "Advanced (B2+)"],
    tip: "Use headphones for listening. Skip a question if you don't know it – don't guess.",
    start: "Start the test",
    grammarTask:
      "Choose the correct answer for each sentence. Questions start easy, get harder when you answer right and easier when you miss.",
    readingTask: "Read the text and answer the questions.",
    play: "Play",
    twoLeft: "2 plays left",
    oneLeft: "1 play left",
    noneLeft: "No plays left",
    writingTask: "Write in German. You get instant feedback and a trainer reviews it.",
    fewWords: (count: number) =>
      `You have written only ${count} words. Writing is worth 25 of 100 points – if you continue now you will get zero or very few. Write more, or click again if you are sure.`,
    sureNoText: "I'm sure – continue without writing",
    noRecording:
      "Speaking is worth 25 of 100 points. Without a recording you get zero and the trainer cannot rate you. Record your answer, or click again if you are sure.",
    sureNoRecording: "I'm sure – continue without recording",
    goalMissing: "Please choose your goal so the report fits you.",
    words: "words",
    aimFor: "aim for about",
    speakingTask: "Record your answer (up to 90 seconds). A trainer listens and rates your speaking.",
    optional: "optional",
    record: "Start recording",
    stop: "Stop",
    recordAgain: "Record again",
    recorded: "Recorded",
    recording: "Recording…",
    noMicrophone: "Microphone not available. Allow it or skip this part.",
    finish: "Finish the test",
    skip: "Skip",
    next: "Next",
    levelNow: "Current level",
    startWith: "Start with book",
    belowA1: "Beginner – below A1",
    startingA1: "A1 (beginning)",
    done: "Test complete! 🎉",
    whyRegister: "Register so we can issue the certificate in your name (exactly as it will be printed):",
    firstName: "First name",
    lastName: "Last name",
    phone: "WhatsApp number",
    email: "Email",
    country: "Country",
    city: "City",
    birthDate: "Date of birth",
    birthPlace: "Place of birth",
    password: "Password for your account (min. 8)",
    send: "Send to trainer & open my account",
    sending: "Sending…",
    hello: (name: string) => `Hi ${name}! Send your result to the certified trainer.`,
    sendSignedIn: "Send my result to the trainer",
    sent: "✅ Sent to the certified trainer",
    sentHint:
      "They review your recording and writing and send the report and certificate to your account and WhatsApp.",
    trialReady: "🎁 You can also try the first unit (A1.1) for free.",
    openTrial: "Start the free A1.1 trial",
    myAccount: "My account",
    haveAccount: "Already registered? Log in",
    preview: "Preview · unlocked after review",
    kept: "Your test result is saved and not sent yet",
    keptHint:
      "You have already finished the test. Add your details so that the result reaches the trainer. You do not need to repeat the test.",
    sendKept: "Send my result",
    notMe: (name: string) => `Not ${name}? Send the result for another student`,
    notSent: "It was not sent. Your result is saved here. Please press again.",
    dropKept: "Delete this result and start again",
    nextStudent: "Another student on this device? Start the test for them",
    eyebrow: "Free German placement test (A1–B2)",
    homeCountry: "Egypt",
    later: "Skip for now – I'll do it later",
    pending:
      "Your last result is still being reviewed by the trainer. The report and certificate appear in your account once it is reviewed.",
    callback: {
      title: "Request a callback (optional)",
      name: "Name",
      phone: "WhatsApp number",
      consent: "I agree to be contacted about placement even if I do not finish.",
      send: "Request contact",
      sent: "Request sent. You can start the test.",
    },
    levelLine: (label: string, start: string) => `${label} – start ${start}`,
    intro: (
      <>
        Modelled on <b>Goethe</b> and <b>telc</b> exams and adaptive to your level. At the end you get a detailed
        report, a rating of your writing and speaking reviewed by a certified trainer, and{" "}
        <b>a free trial of the first unit (A1.1)</b>.
      </>
    ) as ReactNode,
    listeningTask: (
      <>
        Listen and answer. You may listen <b>only twice</b>, like the real exam.{" "}
        <small className="text-[85%] text-muted">
          (This is a computer voice for practice; in the course you hear real Germans.)
        </small>
      </>
    ) as ReactNode,
    lead: (
      <>
        Your result and certificate are ready for review. A <b>certified trainer</b> listens to your recording, checks
        your writing and sends you the <b>detailed report and certificate</b> in your account and on WhatsApp within 24
        hours.
      </>
    ) as ReactNode,
  },
  de: {
    parts: ["Grammatik & Wortschatz", "Lesen", "Hören", "Schreiben", "Sprechen"],
    title: "Finde dein genaues Deutsch-Niveau heraus",
    durations: ["15 Min.", "12 Min.", "10 Min.", "15 + 3 Min."],
    goal: "Dein Ziel",
    goals: [
      "Arbeiten und leben in Deutschland",
      "Studium in Deutschland",
      "Prüfung (Goethe / telc / ÖSD)",
      "Familiennachzug / Visum",
      "Hobby und persönliche Entwicklung",
    ],
    pick: "Bitte wählen…",
    estimate: "Deine Selbsteinschätzung",
    estimates: ["Absolute:r Anfänger:in", "Etwas gelernt (A1–A2)", "Ich spreche gut (B1)", "Fortgeschritten (B2+)"],
    tip: "Kopfhörer für das Hören benutzen. Unbekannte Fragen auslassen – nicht raten.",
    start: "Test starten",
    grammarTask:
      "Wähle die richtige Lösung. Die Fragen beginnen leicht, werden bei richtigen Antworten schwerer und bei falschen leichter.",
    readingTask: "Lies den Text und beantworte die Fragen.",
    play: "Abspielen",
    twoLeft: "noch 2×",
    oneLeft: "noch 1×",
    noneLeft: "Keine Wiedergabe mehr",
    writingTask: "Schreib auf Deutsch. Du bekommst sofort Feedback, ein Trainer prüft nach.",
    fewWords: (count: number) =>
      `Du hast erst ${count} Wörter geschrieben. Schreiben zählt 25 von 100 Punkten – wenn du jetzt weitermachst, bekommst du null oder sehr wenige. Schreib mehr oder klick nochmal, wenn du sicher bist.`,
    sureNoText: "Sicher – ohne Text weiter",
    noRecording:
      "Sprechen zählt 25 von 100 Punkten. Ohne Aufnahme bekommst du null und die Trainerin kann dich nicht bewerten. Nimm deine Antwort auf oder klick nochmal, wenn du sicher bist.",
    sureNoRecording: "Sicher – ohne Aufnahme weiter",
    goalMissing: "Bitte wähle dein Ziel, damit der Bericht zu dir passt.",
    words: "Wörter",
    aimFor: "Ziel: etwa",
    speakingTask: "Nimm deine Antwort auf (bis 90 Sekunden). Ein Trainer hört zu und bewertet dein Sprechen.",
    optional: "optional",
    record: "Aufnahme starten",
    stop: "Stopp",
    recordAgain: "Neu aufnehmen",
    recorded: "Aufgenommen",
    recording: "Aufnahme läuft…",
    noMicrophone: "Kein Mikrofon. Bitte erlauben oder überspringen.",
    finish: "Test beenden",
    skip: "Überspringen",
    next: "Weiter",
    levelNow: "Aktuelles Niveau",
    startWith: "Start mit Buch",
    belowA1: "Anfänger:in – unter A1",
    startingA1: "A1 (Einstieg)",
    done: "Test geschafft! 🎉",
    whyRegister: "Registriere dich, damit wir das Zertifikat auf deinen Namen ausstellen (genau so wird es gedruckt):",
    firstName: "Vorname",
    lastName: "Nachname",
    phone: "WhatsApp-Nummer",
    email: "E-Mail",
    country: "Land",
    city: "Stadt",
    birthDate: "Geburtsdatum",
    birthPlace: "Geburtsort",
    password: "Passwort (mind. 8 Zeichen)",
    send: "An Trainer senden & Konto öffnen",
    sending: "Wird gesendet…",
    hello: (name: string) => `Hallo ${name}! Schick dein Ergebnis an die Trainerin.`,
    sendSignedIn: "Ergebnis an Trainer senden",
    sent: "✅ An die zertifizierte Trainerin gesendet",
    sentHint: "Sie prüft Aufnahme und Text und schickt Bericht und Zertifikat in dein Konto und per WhatsApp.",
    trialReady: "🎁 Außerdem kannst du die erste Einheit (A1.1) gratis testen.",
    openTrial: "Gratis-Test A1.1 starten",
    myAccount: "Mein Konto",
    haveAccount: "Schon registriert? Einloggen",
    preview: "Vorschau · nach Prüfung freigeschaltet",
    kept: "Dein Testergebnis ist gespeichert, aber noch nicht gesendet",
    keptHint:
      "Du hast den Test schon beendet. Ergänze deine Daten, damit das Ergebnis beim Trainer ankommt. Du musst den Test nicht wiederholen.",
    sendKept: "Ergebnis senden",
    notMe: (name: string) => `Nicht ${name}? Ergebnis für eine andere Person senden`,
    notSent: "Das Senden hat nicht geklappt. Dein Ergebnis ist hier gespeichert. Drücke bitte noch einmal.",
    dropKept: "Dieses Ergebnis löschen und neu beginnen",
    nextStudent: "Andere Person an diesem Gerät? Test für sie starten",
    eyebrow: "Kostenloser Einstufungstest Deutsch (A1–B2)",
    homeCountry: "Ägypten",
    later: "Jetzt überspringen – später machen",
    pending: "Dein letztes Ergebnis wird noch geprüft. Bericht und Zertifikat erscheinen danach in deinem Konto.",
    callback: {
      title: "Rückruf anfordern (optional)",
      name: "Name",
      phone: "WhatsApp-Nummer",
      consent: "Ich bin mit einer Kontaktaufnahme zur Einstufung einverstanden, auch wenn ich den Test nicht beende.",
      send: "Anfrage senden",
      sent: "Gesendet. Du kannst den Test starten.",
    },
    levelLine: (label: string, start: string) => `${label} – Start ${start}`,
    intro: (
      <>
        Aufgebaut wie die Prüfungen von <b>Goethe</b> und <b>telc</b> und adaptiv. Am Ende: detaillierter Bericht,
        Bewertung von Schreiben und Sprechen durch zertifizierte Trainer und{" "}
        <b>einen Gratis-Test der ersten Einheit (A1.1)</b>.
      </>
    ) as ReactNode,
    listeningTask: (
      <>
        Hör zu und antworte. Du darfst <b>nur zweimal</b> hören – wie in der Prüfung.{" "}
        <small className="text-[85%] text-muted">(Computerstimme zum Üben – im Kurs hörst du echte Deutsche.)</small>
      </>
    ) as ReactNode,
    lead: (
      <>
        Ergebnis und Zertifikat sind bereit zur Prüfung. Eine <b>zertifizierte Trainerin</b> hört deine Aufnahme, prüft
        deinen Text und schickt dir <b>Bericht und Zertifikat</b> in dein Konto und per WhatsApp – innerhalb von 24
        Stunden.
      </>
    ) as ReactNode,
  },
} satisfies Record<Language, unknown>;
