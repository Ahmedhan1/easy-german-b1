import { arabicCount } from "../../lib/plural";
import type { Module } from "./mock-exam";

/** The texts of the exam training. */
export const EXAM_TRAINING_TEXTS = {
  ar: {
    title: "تدريب الامتحان",
    about: "شكل امتحان جوته وtelc، ونصائح لكل جزء، ونماذج امتحانات رسمية.",
    parts: "أجزاء الامتحان",
    tests: "اختبارات دورية",
    questions: (n: number) => arabicCount(n, "سؤال واحد", "سؤالان", "أسئلة", "سؤالًا"),
    startTest: "ابدأ الاختبار",
    official: "نماذج امتحانات رسمية (مجانًا)",
    book: "امتحان تجريبي في الكتاب (بالصوت والحل)",
    open: "افتح",
    tips: "نصائح عامة",
  },
  en: {
    title: "Exam training",
    about: "Goethe and telc exam formats, tips for every part and official model tests.",
    parts: "Exam parts",
    tests: "Periodic tests",
    questions: (n: number) => `${n} questions`,
    startTest: "Start the test",
    official: "Official model tests (free)",
    book: "Practice test in the book (with audio and key)",
    open: "Open",
    tips: "General tips",
  },
  de: {
    title: "Prüfungstraining",
    about: "Prüfungsformate von Goethe und telc, Tipps zu jedem Teil und offizielle Modellsätze.",
    parts: "Prüfungsteile",
    tests: "Zwischentests",
    questions: (n: number) => `${n} Fragen`,
    startTest: "Test starten",
    official: "Offizielle Modellsätze (kostenlos)",
    book: "Übungstest im Buch (mit Audio und Lösungen)",
    open: "Öffnen",
    tips: "Allgemeine Tipps",
  },
};

/** The texts of the mock exams. */
export const MOCK_TEXTS = {
  ar: {
    modules: { Lesen: "القراءة", Hören: "الاستماع", Schreiben: "الكتابة", Sprechen: "الكلام" } as Record<
      Module,
      string
    >,
    title: "امتحان تجريبي كامل",
    about:
      "امتحان قصير بنفس شكل جوته: قراءة، استماع، كتابة، وكلام. كل جزء له وقت، والاستماع يُسمع مرتين داخل السؤال نفسه. في النهاية ترى نتيجتك وتراجع كل إجابة.",
    start: "ابدأ الامتحان التجريبي",
    resume: "أكمل الامتحان",
    left: "الوقت الباقي",
    timeUp: "انتهى وقت هذا الجزء، إجاباتك حُفظت.",
    next: "الجزء الذي بعده",
    previous: "الذي قبله",
    submit: "سلّم الامتحان",
    yes: "نعم، سلّم",
    no: "رجوع للامتحان",
    play: "استمع",
    playing: "الصوت يعمل…",
    situation: "الموقف",
    points: "يجب أن تكتب عن:",
    record: "سجّل إجابتك",
    stopRecording: "وقّف",
    noRecording: "التسجيل غير متاح في هذا المتصفح – تكلّم بصوت عالٍ وقيّم نفسك بالقائمة بالأسفل.",
    prepare: "حضّر هذه النقاط",
    rate: "قيّم كلامك (ضع علامة على ما قلته):",
    result: "نتيجة الامتحان التجريبي",
    practise: "تحتاج تمرين أكثر",
    marked: "القراءة والاستماع",
    reached: "وصلت للهدف في القراءة والاستماع",
    open: "الكتابة والكلام لا يدخلان في هذه النسبة، لأن الكمبيوتر لم يصحّحهما. أرسلهما إلى مدرّبك ليقيّمهما.",
    noText: "لم تكتب نصًا",
    short: "النص قصير",
    written: "كتبت النص",
    notRecorded: "بلا تسجيل",
    recorded: "سجّلت إجابتك",
    notMarked: "لم يُصحَّح بعد",
    oldBest: "نتيجة قديمة، فيها تقييمك لنفسك",
    automatic: "صُحّح تلقائي",
    self: "راجع بنفسك",
    selfHow: "ضع علامة على ما أنجزته فعلًا. هذه القائمة تساعدك على المراجعة ولا تغيّر نتيجتك.",
    review: "راجع الإجابات",
    yours: "إجابتك",
    right: "الصحيح",
    none: "بدون إجابة",
    model: "نموذج إجابة",
    send: "أرسل كتابتي للمدرّب",
    sent: "أُرسلت للمدرّب",
    official: "نسخة قصيرة من الامتحان: الوقت الرسمي",
    noContent:
      "يُبنى هذا الامتحان من الدروس التي نجحت فيها. اجتز نصًا واحدًا على الأقل في القراءة وتدريبًا في الاستماع، ثم ارجع إلى هنا.",
    four: "4 امتحانات تجريبية بالأجزاء الأربعة لكل مستوى، كل واحد بنصوص ومهام مختلفة.",
    notOfficial: "امتحانات تدريب من dabei بنفس شكل جوته – ليست امتحانات رسمية من معهد جوته.",
    best: "أحسن نتيجة",
    retry: "أعد هذا الامتحان",
    unanswered: (n: number): string => (n ? `أسئلة بلا إجابة: ${n}. هل تريد التسليم؟` : "تسلّم الامتحان الآن؟"),
    plays: (n: number): string =>
      n >= 2 ? "سمعته مرتين" : n ? "بقيت مرة واحدة – اضغط «استمع» بعد انتهاء الصوت" : "ستسمعه مرتين",
    words: (n: number, a: number, b: number) =>
      `${arabicCount(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")} (المطلوب ${a}–${b})`,
    target: (lv: string) =>
      "هدف التدريب: 60% في كل جزء. في امتحان جوته الرسمي " +
      (lv === "A1"
        ? "\u2068A1\u2069 تحتاج 60 من 100 من مجموع كل الأجزاء."
        : lv === "A2"
          ? "\u2068A2\u2069 تحتاج 60 من 100 من المجموع، منها 45 على الأقل في الأجزاء الكتابية و15 على الأقل في الكلام."
          : `\u2068${lv}\u2069 تحتاج 60% في كل جزء وحده.`),
    notHeard: (a: number, b: number) => `شغّلت الصوت في ${a}\u00a0من\u00a0${b}`,
    ticked: (a: number, b: number) => `من قائمة المراجعة: ${a}\u00a0من\u00a0${b}`,
    number: (i: number) => `امتحان تجريبي ${i}`,
  },
  en: {
    modules: { Lesen: "Reading", Hören: "Listening", Schreiben: "Writing", Sprechen: "Speaking" } as Record<
      Module,
      string
    >,
    title: "Full mock exam",
    about:
      "A short exam in the Goethe format: reading, listening, writing and speaking. Each module has its own time, and you hear the listening twice right inside the question. At the end you see your result and review every answer.",
    start: "Start the mock exam",
    resume: "Continue the exam",
    left: "Time left",
    timeUp: "Time is up for this module – your answers are saved.",
    next: "Next module",
    previous: "Previous",
    submit: "Hand in the exam",
    yes: "Yes, hand in",
    no: "Back to the exam",
    play: "Listen",
    playing: "Playing…",
    situation: "Situation",
    points: "Write about:",
    record: "Record your answer",
    stopRecording: "Stop",
    noRecording:
      "Recording is not available in this browser – speak out loud and rate yourself with the checklist below.",
    prepare: "Prepare these points",
    rate: "Rate your answer (tick what you said):",
    result: "Mock exam result",
    practise: "Needs more practice",
    marked: "Reading and listening",
    reached: "Target reached in reading and listening",
    open: "Writing and speaking are not part of this number, because no one has marked them yet. Send them to your trainer.",
    noText: "no text written",
    short: "text too short",
    written: "text written",
    notRecorded: "no recording",
    recorded: "answer recorded",
    notMarked: "not marked yet",
    oldBest: "older result, includes your self-check",
    automatic: "marked automatically",
    self: "check it yourself",
    selfHow: "Tick what you really did. The list helps you to look at your work again; it does not change your result.",
    review: "Review the answers",
    yours: "Your answer",
    right: "Correct",
    none: "no answer",
    model: "Model answer",
    send: "Send my writing to the trainer",
    sent: "Sent to your trainer",
    official: "Short version of the exam: official time",
    noContent:
      "This exam is built from lessons you have passed. Pass at least one reading text and one listening exercise, then come back.",
    four: "4 mock exams with all four parts per level, each with different texts and tasks.",
    notOfficial: "Practice exams by dabei in the Goethe format – not official Goethe-Institut exams.",
    best: "Best result",
    retry: "Take this exam again",
    unanswered: (n: number): string =>
      n ? `${n} questions are still unanswered. Hand in anyway?` : "Hand in the exam now?",
    plays: (n: number): string =>
      n >= 2 ? "Heard twice" : n ? "1 more play – press Listen when the audio has ended" : "You hear it twice",
    words: (n: number, a: number, b: number) => `${n} words (target ${a}–${b})`,
    target: (lv: string) =>
      "Practice target: 60% in every part. The official Goethe exam " +
      (lv === "A1"
        ? "A1 asks for 60 of 100 points over all parts together."
        : lv === "A2"
          ? "A2 asks for 60 of 100 points in total, with at least 45 in the written parts and 15 in speaking."
          : `${lv} asks for 60% in each module.`),
    notHeard: (a: number, b: number) => `audio played: ${a}\u00a0of\u00a0${b}`,
    ticked: (a: number, b: number) => `checklist: ${a}\u00a0of\u00a0${b}`,
    number: (i: number) => `Mock exam ${i}`,
  },
  de: {
    modules: { Lesen: "Lesen", Hören: "Hören", Schreiben: "Schreiben", Sprechen: "Sprechen" } as Record<Module, string>,
    title: "Komplette Probeprüfung",
    about:
      "Eine kurze Prüfung im Goethe-Format: Lesen, Hören, Schreiben und Sprechen. Jedes Modul hat seine Zeit, die Hörtexte hörst du zweimal direkt in der Aufgabe. Am Ende siehst du dein Ergebnis und kannst jede Antwort prüfen.",
    start: "Probeprüfung starten",
    resume: "Prüfung fortsetzen",
    left: "Restzeit",
    timeUp: "Die Zeit für dieses Modul ist um – deine Antworten sind gespeichert.",
    next: "Nächstes Modul",
    previous: "Zurück",
    submit: "Prüfung abgeben",
    yes: "Ja, abgeben",
    no: "Zurück zur Prüfung",
    play: "Hören",
    playing: "Läuft…",
    situation: "Situation",
    points: "Schreiben Sie zu:",
    record: "Antwort aufnehmen",
    stopRecording: "Stopp",
    noRecording: "Aufnahme geht in diesem Browser nicht – sprich laut und bewerte dich mit der Checkliste unten.",
    prepare: "Bereite diese Punkte vor",
    rate: "Bewerte deine Antwort (hake ab, was du gesagt hast):",
    result: "Ergebnis der Probeprüfung",
    practise: "Noch mehr üben",
    marked: "Lesen und Hören",
    reached: "Ziel in Lesen und Hören erreicht",
    open: "Schreiben und Sprechen zählen hier nicht mit, denn noch niemand hat sie bewertet. Schick sie deinem Trainer.",
    noText: "kein Text geschrieben",
    short: "Text zu kurz",
    written: "Text geschrieben",
    notRecorded: "keine Aufnahme",
    recorded: "Antwort aufgenommen",
    notMarked: "noch nicht bewertet",
    oldBest: "älteres Ergebnis, mit deiner Selbstbewertung",
    automatic: "automatisch bewertet",
    self: "selbst prüfen",
    selfHow:
      "Kreuze an, was du wirklich gemacht hast. Die Liste hilft dir beim Durchsehen, dein Ergebnis ändert sie nicht.",
    review: "Antworten prüfen",
    yours: "Deine Antwort",
    right: "Richtig",
    none: "keine Antwort",
    model: "Musterlösung",
    send: "Text an den Trainer schicken",
    sent: "An den Trainer geschickt",
    official: "Kurzfassung der Prüfung – offizielle Zeit",
    noContent:
      "Diese Prüfung entsteht aus Lektionen, die du bestanden hast. Bestehe mindestens einen Lesetext und eine Hörübung und komm dann wieder.",
    four: "4 Probeprüfungen mit allen vier Teilen pro Niveau, jede mit anderen Texten und Aufgaben.",
    notOfficial: "Übungsprüfungen von dabei im Goethe-Format – keine offiziellen Prüfungen des Goethe-Instituts.",
    best: "Bestes Ergebnis",
    retry: "Diese Prüfung wiederholen",
    unanswered: (n: number): string =>
      n ? `${n} Aufgaben sind noch offen. Trotzdem abgeben?` : "Prüfung jetzt abgeben?",
    plays: (n: number): string =>
      n >= 2 ? "Zweimal gehört" : n ? "Noch 1× – drück Hören, wenn der Text zu Ende ist" : "Du hörst den Text zweimal",
    words: (n: number, a: number, b: number) => `${n} Wörter (Ziel ${a}–${b})`,
    target: (lv: string) =>
      "Übungsziel: 60 % in jedem Teil. In der offiziellen Goethe-Prüfung " +
      (lv === "A1"
        ? "A1 brauchst du 60 von 100 Punkten aus allen Teilen zusammen."
        : lv === "A2"
          ? "A2 brauchst du insgesamt 60 von 100 Punkten, davon mindestens 45 schriftlich und 15 mündlich."
          : `${lv} brauchst du 60 % in jedem Modul.`),
    notHeard: (a: number, b: number) => `Audio gehört: ${a}\u00a0von\u00a0${b}`,
    ticked: (a: number, b: number) => `Checkliste: ${a}\u00a0von\u00a0${b}`,
    number: (i: number) => `Probeprüfung ${i}`,
  },
};
