import type { Language } from "../../../shared/languages";
import type { StoryGame } from "./episode";

interface LifeTexts {
  title: string;
  intro: string;
  back: string;
  season: string;
  episode: string;
  play: string;
  goOn: string;
  done: string;
  locked: string;
  soon: string;
  theEnd: string;
  day: string;
  blocks: string[];
  days: string[];
  money: string;
  energy: string;
  stress: string;
  confidence: string;
  fictional: string;
  next: string;
  replay: string;
  speed: string;
  showText: string;
  translation: string;
  listen: string;
  things: string;
  found: (n: number, all: number) => string;
  need: (n: number) => string;
  confirm: string;
  cancel: string;
  notEnough: string;
  journal: string;
  people: string;
  map: string;
  tasks: string;
  wallet: string;
  settings: string;
  leave: string;
  saved: string;
  saving: string;
  offline: string;
  clues: string;
  learned: string;
  deadlines: string;
  relationship: string;
  notMet: string;
  here: string;
  level: string;
  textSize: string;
  motion: string;
  sound: string;
  on: string;
  off: string;
  finished: string;
  choices: string;
  changes: string;
  finish: string;
  nextEpisode: string;
  expenses: string;
  every: Record<string, string>;
  missionFirst: string;
  limit: string;
  uses: (left: number, daily: number) => string;
  yes: string;
  no: string;
  error: string;
  staff: string;
  reset: string;
  items: string;
  housing: Record<string, string>;
  home: string;
  tradeoff: string;
  time: string;
  note: string;
  start: string;
  credits: string;
}

const LIFE_TEXTS: Record<Language, LifeTexts> = {
  ar: {
    title: "ابنِ حياتك في ألمانيا",
    intro: "وصلتَ للتو إلى راينشتات. كل قرار يغيّر وقتك ومالك وطاقتك وعلاقاتك، وكل جملة ألمانية تفتح لك بابًا جديدًا.",
    back: "الألعاب",
    season: "الموسم",
    episode: "حلقة",
    play: "ابدأ",
    goOn: "أكمل",
    done: "انتهت",
    locked: "مغلقة – أنهِ ما قبلها",
    soon: "قريبًا",
    theEnd: "هذه آخر حلقة في القصة حاليًا، وحياتك في راينشتات محفوظة.",
    day: "اليوم",
    blocks: ["الصباح", "الظهر", "بعد الظهر", "المساء"],
    days: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
    money: "مال اللعبة",
    energy: "الطاقة",
    stress: "التوتر",
    confidence: "الثقة",
    fictional: "كل المبالغ خيالية – مال لعبة فقط",
    next: "التالي",
    replay: "اسمع مرة أخرى",
    speed: "السرعة",
    showText: "اعرض النص",
    translation: "الترجمة",
    listen: "اسمع الجملة",
    things: "قائمة الأشياء",
    found: (n, all) => `اكتشفت ${n} من ${all}`,
    need: (n) => `اكتشف ${n} أشياء على الأقل للمتابعة`,
    confirm: "تأكيد القرار",
    cancel: "رجوع",
    notEnough: "المال لا يكفي",
    journal: "اليوميات",
    people: "الناس",
    map: "الخريطة",
    tasks: "المهام",
    wallet: "المحفظة",
    settings: "الإعدادات",
    leave: "حفظ وخروج",
    saved: "تم الحفظ",
    saving: "جارٍ الحفظ…",
    offline: "لا يوجد اتصال – سنحاول مرة أخرى",
    clues: "خيوط",
    learned: "عبارات تعلّمتها",
    deadlines: "مواعيد",
    relationship: "العلاقة",
    notMet: "لم تلتقيا بعد",
    here: "أنت هنا",
    level: "مستواك في الألمانية",
    textSize: "حجم النص",
    motion: "حركة الصورة",
    sound: "الأصوات",
    on: "مفعّل",
    off: "متوقف",
    finished: "انتهت الحلقة",
    choices: "قراراتك",
    changes: "ما الذي تغيّر",
    finish: "احفظ وعد إلى الحلقات",
    nextEpisode: "الحلقة التالية",
    expenses: "مصاريف ثابتة",
    every: { month: "كل شهر" },
    missionFirst: "أنهِ مهمة التعلّم اليومية أولًا",
    limit: "انتهت جلسات اليوم – عد غدًا",
    uses: (left, daily) => `ستستخدم جلسة واحدة (بقي ${left} من ${daily} اليوم). هل نبدأ؟`,
    yes: "ابدأ",
    no: "لا",
    error: "حدثت مشكلة، حاول مرة أخرى",
    staff: "وضع الفريق",
    reset: "ابدأ الحياة من البداية (حساب المعاينة فقط)",
    items: "أغراضك",
    housing: { temporary: "مؤقت", shared_room: "غرفة في شقة مشتركة", stable: "سكن ثابت", alternative: "حل بديل" },
    home: "السكن",
    tradeoff: "قبل أن تختار: هذا ما سيتغيّر",
    time: "وقت",
    note: "هذه لعبة تعليمية. الأوراق والمال والقرارات هنا خيالية وليست نصيحة لحياتك الحقيقية.",
    start: "لنبدأ",
    credits: "حقوق الصور والأصوات",
  },
  en: {
    title: "Build Your German Life",
    intro:
      "You've just arrived in Rheinstadt. Every decision changes your time, money, energy and relationships – and every German sentence opens a new door.",
    back: "Games",
    season: "Season",
    episode: "Episode",
    play: "Start",
    goOn: "Continue",
    done: "Done",
    locked: "Locked – finish the one before",
    soon: "Coming soon",
    theEnd: "This is the last episode of the story for now – your life in Rheinstadt is saved.",
    day: "Day",
    blocks: ["Morning", "Midday", "Afternoon", "Evening"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    money: "Game money",
    energy: "Energy",
    stress: "Stress",
    confidence: "Confidence",
    fictional: "All amounts are fictional – game money only",
    next: "Continue",
    replay: "Replay",
    speed: "Speed",
    showText: "Show text",
    translation: "Translation",
    listen: "Hear the sentence",
    things: "List of things",
    found: (n, all) => `${n} of ${all} found`,
    need: (n) => `Find at least ${n} things to continue`,
    confirm: "Confirm decision",
    cancel: "Back",
    notEnough: "Not enough money",
    journal: "Journal",
    people: "People",
    map: "Map",
    tasks: "Tasks",
    wallet: "Wallet",
    settings: "Settings",
    leave: "Save & exit",
    saved: "Saved",
    saving: "Saving…",
    offline: "Offline – will retry",
    clues: "Clues",
    learned: "Phrases learned",
    deadlines: "Deadlines",
    relationship: "Relationship",
    notMet: "Not met yet",
    here: "You are here",
    level: "Your German level",
    textSize: "Text size",
    motion: "Picture motion",
    sound: "Sound",
    on: "On",
    off: "Off",
    finished: "Episode complete",
    choices: "Your decisions",
    changes: "What changed",
    finish: "Save and back to episodes",
    nextEpisode: "Next episode",
    expenses: "Fixed costs",
    every: { month: "every month" },
    missionFirst: "Finish today's learning mission first",
    limit: "No sessions left today – come back tomorrow",
    uses: (left, daily) => `This uses one of your sessions (${left} of ${daily} left today). Start?`,
    yes: "Start",
    no: "No",
    error: "Something went wrong, try again",
    staff: "Team mode",
    reset: "Start the life again (preview account only)",
    items: "Your things",
    housing: {
      temporary: "Temporary",
      shared_room: "Room in a flat share",
      stable: "Stable home",
      alternative: "Alternative",
    },
    home: "Housing",
    tradeoff: "Before you choose: this will change",
    time: "time",
    note: "This is a learning game. Documents, money and decisions here are fictional and not advice for your real life.",
    start: "Let's begin",
    credits: "Image and voice credits",
  },
  de: {
    title: "Dein Leben in Deutschland",
    intro:
      "Du bist gerade in Rheinstadt angekommen. Jede Entscheidung verändert Zeit, Geld, Energie und Beziehungen – und jeder deutsche Satz öffnet eine neue Tür.",
    back: "Spiele",
    season: "Staffel",
    episode: "Folge",
    play: "Starten",
    goOn: "Weiter",
    done: "Fertig",
    locked: "Gesperrt – erst die Folge davor",
    soon: "Bald",
    theEnd: "Das ist vorerst die letzte Folge der Geschichte – dein Leben in Rheinstadt ist gespeichert.",
    day: "Tag",
    blocks: ["Morgen", "Mittag", "Nachmittag", "Abend"],
    days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
    money: "Spielgeld",
    energy: "Energie",
    stress: "Stress",
    confidence: "Selbstvertrauen",
    fictional: "Alle Beträge sind fiktiv – nur Spielgeld",
    next: "Weiter",
    replay: "Nochmal hören",
    speed: "Tempo",
    showText: "Text zeigen",
    translation: "Übersetzung",
    listen: "Satz anhören",
    things: "Liste der Dinge",
    found: (n, all) => `${n} von ${all} entdeckt`,
    need: (n) => `Entdecke mindestens ${n} Dinge, um weiterzugehen`,
    confirm: "Entscheidung bestätigen",
    cancel: "Zurück",
    notEnough: "Nicht genug Geld",
    journal: "Tagebuch",
    people: "Menschen",
    map: "Karte",
    tasks: "Aufgaben",
    wallet: "Geldbörse",
    settings: "Einstellungen",
    leave: "Speichern & raus",
    saved: "Gespeichert",
    saving: "Speichert…",
    offline: "Offline – neuer Versuch",
    clues: "Hinweise",
    learned: "Gelernte Sätze",
    deadlines: "Fristen",
    relationship: "Beziehung",
    notMet: "Noch nicht getroffen",
    here: "Du bist hier",
    level: "Dein Deutschniveau",
    textSize: "Textgröße",
    motion: "Bildbewegung",
    sound: "Ton",
    on: "An",
    off: "Aus",
    finished: "Folge geschafft",
    choices: "Deine Entscheidungen",
    changes: "Was sich verändert hat",
    finish: "Speichern und zurück",
    nextEpisode: "Nächste Folge",
    expenses: "Feste Kosten",
    every: { month: "monatlich" },
    missionFirst: "Erst die heutige Lernmission erledigen",
    limit: "Heute keine Sitzungen mehr – morgen wieder",
    uses: (left, daily) => `Das nutzt eine deiner Sitzungen (${left} von ${daily} heute übrig). Starten?`,
    yes: "Los",
    no: "Nein",
    error: "Etwas ist schiefgelaufen, bitte nochmal",
    staff: "Team-Modus",
    reset: "Leben neu starten (nur Vorschau-Konto)",
    items: "Deine Sachen",
    housing: {
      temporary: "Übergangsweise",
      shared_room: "Zimmer in einer WG",
      stable: "Feste Wohnung",
      alternative: "Alternative",
    },
    home: "Wohnen",
    tradeoff: "Bevor du wählst: Das ändert sich",
    time: "Zeit",
    note: "Ein Lernspiel. Dokumente, Geld und Entscheidungen hier sind fiktiv und keine Beratung für dein echtes Leben.",
    start: "Los geht’s",
    credits: "Bild- und Stimmnachweise",
  },
};
interface CaseTexts {
  title: string;
  intro: string;
  episode: string;
  note: string;
  points: string;
  nerves: string;
  confidence: string;
  check: string;
  hint: string;
  right: string;
  wrong: string;
  reveal: string;
  answer: string;
  orderText: string;
  startAgain: string;
  typeText: string;
  secondsLeft: (n: number) => string;
  timer: string;
  untimed: string;
  score: string;
  review: string;
  reset: string;
  theEnd: string;
  city: string;
}

const CASE_TEXTS: Record<Language, CaseTexts> = {
  ar: {
    title: "آخر 60 ثانية",
    intro: "ليندنهافن، محطة في الليل، وقضية تكبر من فصل إلى فصل. اسمع واقرأ واختر قبل أن ينتهي الوقت.",
    episode: "الفصل",
    note: "لعبة تعليمية. المدينة والمحطة والأشخاص من الخيال، ولا توجد هنا تعليمات أمان حقيقية.",
    points: "النقاط",
    nerves: "التوتر",
    confidence: "الثقة",
    check: "تحقّق",
    hint: "تلميح",
    right: "صحيح!",
    wrong: "ليست هذه",
    reveal: "أظهر الإجابة",
    answer: "الإجابة",
    orderText: "اضغط على الأجزاء بالترتيب الصحيح",
    startAgain: "ابدأ من جديد",
    typeText: "اكتب الكلمة الناقصة",
    secondsLeft: (n) => `بقي ${n} ثانية`,
    timer: "عداد الوقت في القرار",
    untimed: "بلا وقت محدد",
    score: "نتيجتك",
    review: "راجع هذه الجمل",
    reset: "ابدأ القضية من البداية (حساب المعاينة فقط)",
    theEnd: "هذا آخر فصل في القصة حاليًا، وملف القضية محفوظ.",
    city: "ليندنهافن (مدينة خيالية)",
  },
  en: {
    title: "The Last 60 Seconds",
    intro:
      "Lindenhafen, a station at night, and a case that grows from chapter to chapter. Listen, read, choose – before time runs out.",
    episode: "Chapter",
    note: "A learning game. The city, the station and all people are fictional; nothing here is real safety advice.",
    points: "Points",
    nerves: "Nerves",
    confidence: "Confidence",
    check: "Check",
    hint: "Hint",
    right: "Correct!",
    wrong: "Not that one",
    reveal: "Show the answer",
    answer: "Answer",
    orderText: "Tap the parts in the right order",
    startAgain: "Start again",
    typeText: "Type the missing word",
    secondsLeft: (n) => `${n} seconds left`,
    timer: "Timer for the decision",
    untimed: "No time limit",
    score: "Your score",
    review: "Review these",
    reset: "Start the case again (preview account only)",
    theEnd: "This is the last episode of the story for now – your case file is saved.",
    city: "Lindenhafen (fictional city)",
  },
  de: {
    title: "Die letzten 60 Sekunden",
    intro:
      "Lindenhafen, ein Bahnhof bei Nacht und ein Fall, der von Kapitel zu Kapitel wächst. Hören, lesen, wählen – bevor die Zeit abläuft.",
    episode: "Kapitel",
    note: "Ein Lernspiel. Stadt, Bahnhof und alle Personen sind erfunden; hier gibt es keine echten Sicherheitsanweisungen.",
    points: "Punkte",
    nerves: "Nerven",
    confidence: "Sicherheit",
    check: "Prüfen",
    hint: "Tipp",
    right: "Richtig!",
    wrong: "Das nicht",
    reveal: "Lösung zeigen",
    answer: "Lösung",
    orderText: "Tippe die Teile in der richtigen Reihenfolge an",
    startAgain: "Neu anfangen",
    typeText: "Schreib das fehlende Wort",
    secondsLeft: (n) => `noch ${n} Sekunden`,
    timer: "Zeitlimit bei der Entscheidung",
    untimed: "Ohne Zeitlimit",
    score: "Dein Ergebnis",
    review: "Wiederhole das",
    reset: "Fall neu starten (nur Vorschau-Konto)",
    theEnd: "Das ist vorerst die letzte Folge der Geschichte – deine Fallakte ist gespeichert.",
    city: "Lindenhafen (erfundene Stadt)",
  },
};

/** The story games run on the same engine; the case of the last 60 seconds has words of its own. */
export type StoryTexts = LifeTexts & CaseTexts;
export const storyTexts = (game: StoryGame, language: Language): StoryTexts =>
  game === "last60"
    ? { ...LIFE_TEXTS[language], ...CASE_TEXTS[language] }
    : { ...CASE_TEXTS[language], ...LIFE_TEXTS[language] };
