import type { Language } from "../../../shared/languages";

interface StationTexts {
  you: string;
  replay: string;
  next: string;
  close: string;
  settings: string;
  leave: string;
  saved: string;
  notSaved: string;
  error: string;
  translation: string;
  timer: string;
  timerNote: string;
  volume: string;
  chooseLevel: string;
  easier: string;
  easierNote: string;
  advanced: string;
  advancedNote: string;
  askMira: string;
  toClues: string;
  clues: string;
  notice: string;
  shift: string;
  board: string;
  map: string;
  message: string;
  know: string;
  solve: string;
  pickTrain: string;
  pickPlatform: string;
  check: string;
  hint: string;
  hintOf: (n: number, all: number) => string;
  noHint: string;
  decision: string;
  takeTime: string;
  finished: string;
  time: string;
  minutes: string;
  tries: string;
  hints: string;
  cluesRead: string;
  phrases: string;
  words: string;
  nextChapter: string;
  soon: string;
  credits: string;
  toGames: string;
}

export const STATION_TEXTS: Record<Language, StationTexts> = {
  ar: {
    you: "أنت",
    replay: "اسمع مرة أخرى",
    next: "التالي",
    close: "إغلاق",
    settings: "الإعدادات",
    leave: "حفظ وخروج",
    saved: "تم الحفظ",
    notSaved: "تعذّر الحفظ – سنحاول مرة أخرى",
    error: "حدثت مشكلة، حاول مرة أخرى.",
    translation: "إظهار الترجمة",
    timer: "عدّاد الـ60 ثانية",
    timerNote: "إن أوقفته تأخذ وقتك في القرار.",
    volume: "الصوت",
    chooseLevel: "اختر مستوى اللعب",
    easier: "سهل",
    easierNote: "A1 – A2 · جمل قصيرة وواضحة",
    advanced: "متقدم",
    advancedNote: "B1 – B2 · كلام أسرع وتفاصيل أكثر",
    askMira: "اسأل ميرا",
    toClues: "لنرَ الأدلة",
    clues: "الأدلة",
    notice: "البلاغ",
    shift: "ملاحظة الوردية",
    board: "لوحة المواعيد",
    map: "الخريطة",
    message: "رسالة إميل",
    know: "عرفت الحل!",
    solve: "حل اللغز",
    pickTrain: "اختر القطار من اللوحة",
    pickPlatform: "واختر الرصيف",
    check: "تحقّق",
    hint: "تلميح",
    hintOf: (n, all) => `تلميح ${n} من ${all}`,
    noHint: "لا توجد تلميحات أخرى.",
    decision: "قرارك",
    takeTime: "خذ وقتك",
    finished: "أنهيت الفصل!",
    time: "الوقت",
    minutes: "د",
    tries: "المحاولات",
    hints: "التلميحات",
    cluesRead: "الأدلة التي قرأتها",
    phrases: "جمل تأخذها معك",
    words: "كلمات الفصل",
    nextChapter: "الفصل التالي",
    soon: "قريبًا",
    credits: "حقوق الصور والأصوات",
    toGames: "العودة إلى الألعاب",
  },
  en: {
    you: "You",
    replay: "Replay",
    next: "Next",
    close: "Close",
    settings: "Settings",
    leave: "Save & exit",
    saved: "Saved",
    notSaved: "Could not save – will retry",
    error: "Something went wrong, please try again.",
    translation: "Show translation",
    timer: "60-second timer",
    timerNote: "Off: take as long as you need to decide.",
    volume: "Volume",
    chooseLevel: "Choose your level",
    easier: "Easier",
    easierNote: "A1 – A2 · short, clear sentences",
    advanced: "Advanced",
    advancedNote: "B1 – B2 · faster speech, more detail",
    askMira: "Ask Mira",
    toClues: "Look at the clues",
    clues: "Clues",
    notice: "Notice",
    shift: "Shift note",
    board: "Departures",
    map: "Map",
    message: "Emil's message",
    know: "I know it!",
    solve: "Solve it",
    pickTrain: "Pick the train on the board",
    pickPlatform: "and the platform",
    check: "Check",
    hint: "Hint",
    hintOf: (n, all) => `Hint ${n} of ${all}`,
    noHint: "No more hints.",
    decision: "Your decision",
    takeTime: "Take your time",
    finished: "Chapter complete!",
    time: "Time",
    minutes: "min",
    tries: "Attempts",
    hints: "Hints",
    cluesRead: "Clues read",
    phrases: "Phrases to keep",
    words: "Words of the chapter",
    nextChapter: "Next chapter",
    soon: "Coming soon",
    credits: "Image and voice credits",
    toGames: "Back to the games",
  },
  de: {
    you: "Du",
    replay: "Nochmal hören",
    next: "Weiter",
    close: "Schließen",
    settings: "Einstellungen",
    leave: "Speichern & raus",
    saved: "Gespeichert",
    notSaved: "Speichern fehlgeschlagen – neuer Versuch",
    error: "Etwas ist schiefgelaufen, bitte nochmal.",
    translation: "Übersetzung zeigen",
    timer: "60-Sekunden-Timer",
    timerNote: "Aus: Du hast so viel Zeit, wie du brauchst.",
    volume: "Lautstärke",
    chooseLevel: "Wähle dein Niveau",
    easier: "Leichter",
    easierNote: "A1 – A2 · kurze, klare Sätze",
    advanced: "Fortgeschritten",
    advancedNote: "B1 – B2 · schneller, mehr Details",
    askMira: "Frag Mira",
    toClues: "Zu den Hinweisen",
    clues: "Hinweise",
    notice: "Meldung",
    shift: "Schichtnotiz",
    board: "Abfahrten",
    map: "Plan",
    message: "Emils Nachricht",
    know: "Ich weiß es!",
    solve: "Lösen",
    pickTrain: "Wähle den Zug auf der Tafel",
    pickPlatform: "und das Gleis",
    check: "Prüfen",
    hint: "Tipp",
    hintOf: (n, all) => `Tipp ${n} von ${all}`,
    noHint: "Keine weiteren Tipps.",
    decision: "Deine Entscheidung",
    takeTime: "Lass dir Zeit",
    finished: "Kapitel geschafft!",
    time: "Zeit",
    minutes: "Min.",
    tries: "Versuche",
    hints: "Tipps",
    cluesRead: "Gelesene Hinweise",
    phrases: "Sätze zum Mitnehmen",
    words: "Wörter des Kapitels",
    nextChapter: "Nächstes Kapitel",
    soon: "Bald",
    credits: "Bild- und Stimmnachweise",
    toGames: "Zurück zu den Spielen",
  },
};
