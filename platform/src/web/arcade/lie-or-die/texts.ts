import type { Language } from "../../../shared/languages";

interface StageTexts {
  title: string;
  intro: string;
  level: string;
  locked: string;
  play: string;
  goOn: string;
  best: string;
  board: string;
  all: string;
  you: string;
  emptyBoard: string;
  sessions: string;
  back: string;
  skip: string;
  next: string;
  notebook: string;
  emptyNotebook: string;
  hint: string;
  noHint: string;
  present: string;
  check: string;
  endInterview: string;
  askAtLeast: (n: number) => string;
  noted: string;
  right: string;
  wrong: string;
  attempt: (n: number) => string;
  rightAnswer: string;
  why: string;
  credibility: string;
  lost: string;
  lostText: string;
  retry: string;
  true: string;
  lie: string;
  mistake: string;
  trueText: string;
  lieText: string;
  mistakeText: string;
  timeUp: string;
  streak: string;
  verdict: string;
  score: string;
  clean: string;
  hints: string;
  mistakes: string;
  time: string;
  rank: string;
  nextStage: string;
  toMap: string;
  phrases: string;
  words: string;
  truth: string;
  settings: string;
  voices: string;
  music: string;
  translation: string;
  effects: string;
  leave: string;
  close: string;
  error: string;
  elsewhere: string;
  uses: (left: number, daily: number) => string;
  yes: string;
  no: string;
  order: string;
  orderText: string;
  match: string;
  matchText: string;
  limit: string;
  missionFirst: string;
  orderFirst: string;
  forPlans: string;
  loading: string;
  case: string;
  start: string;
  interview: string;
  inspect: string;
  compare: string;
  rhythm: string;
  choice: string;
  timer: string;
  focus: string;
  drag: string;
  credits: string;
  quickQuestions: string;
}

export const STAGE_TEXTS: Record<Language, StageTexts> = {
  ar: {
    title: "كذب أم صدق؟",
    intro: "أنت في دور المحققة مارا زايدل. لكل شهادة نهاية: إما أن يسقط الكذب، وإما أن تضيع الحقيقة.",
    level: "المستوى",
    locked: "مغلقة – أنهِ ما قبلها",
    play: "العب",
    goOn: "أكمل",
    best: "أفضل نتيجة",
    board: "ترتيب الأسبوع",
    all: "الكل",
    you: "أنت",
    emptyBoard: "لم يلعب أحد هذا الأسبوع بعد. كن الأول!",
    sessions: "جلسات اليوم",
    back: "رجوع",
    skip: "تخطي",
    next: "التالي",
    notebook: "الدفتر",
    emptyNotebook: "لا توجد ملاحظات بعد.",
    hint: "تلميح",
    noHint: "لا توجد تلميحات أخرى.",
    present: "قدّم كدليل",
    check: "تأكد",
    endInterview: "أنهِ الاستجواب",
    askAtLeast: (n) => `اسأل ${n} أسئلة على الأقل`,
    noted: "سُجّل في الدفتر",
    right: "صحيح!",
    wrong: "خطأ",
    attempt: (n) => `محاولة ${n} من 3`,
    rightAnswer: "الإجابة الصحيحة",
    why: "لماذا؟",
    credibility: "المصداقية",
    lost: "ضاعت الحقيقة",
    lostText: "انتهت مصداقيتك. تبدأ الجولة من جديد، وتُحسب نقاطها بالنصف.",
    retry: "حاول مرة أخرى",
    true: "صدق",
    lie: "كذب",
    mistake: "خطأ",
    trueText: "الكلام حقيقي",
    lieText: "يكذب وهو يعلم",
    mistakeText: "لا يكذب، لكنه مخطئ",
    timeUp: "الوقت خلص",
    streak: "سلسلة",
    verdict: "الحكم",
    score: "النتيجة",
    clean: "لعب نظيف",
    hints: "التلميحات",
    mistakes: "الأخطاء",
    time: "الوقت",
    rank: "ترتيبك هذا الأسبوع",
    nextStage: "المرحلة التالية",
    toMap: "إلى الخريطة",
    phrases: "جمل تأخذها معك",
    words: "كلمات",
    truth: "ما حدث فعلًا",
    settings: "الإعدادات",
    voices: "الصوت",
    music: "الموسيقى",
    translation: "الترجمة",
    effects: "المؤثرات",
    leave: "حفظ وخروج",
    close: "إغلاق",
    error: "حدثت مشكلة، حاول مرة أخرى.",
    elsewhere: "انتهت هذه المرحلة أو بدأت من جديد في نافذة أو جهاز آخر.",
    uses: (left, daily) => `ستستخدم جلسة واحدة (بقي ${left} من ${daily} اليوم). هل نبدأ؟`,
    yes: "ابدأ",
    no: "لا",
    order: "رتّب",
    orderText: "اسحب أو استخدم الأسهم",
    match: "صِل",
    matchText: "اختر من العمود الأول، ثم من الثاني",
    limit: "انتهت جلسات اليوم. عد غدًا!",
    missionFirst: "أنهِ مهمة التعلّم اليومية أولًا.",
    orderFirst: "أنهِ المرحلة السابقة أولًا.",
    forPlans: "هذه اللعبة للمشتركين.",
    loading: "نجهّز المشهد…",
    case: "القضية",
    start: "ابدأ",
    interview: "استجواب",
    inspect: "فحص الأدلة",
    compare: "قارن",
    rhythm: "كذب أم صدق؟",
    choice: "الحكم",
    timer: "وقت محدد للحكم",
    focus: "بونص تركيز: ثوانٍ إضافية",
    drag: "اسحب البطاقة إلى الحكم أو اضغط على الزر",
    credits: "حقوق الصور والأصوات",
    quickQuestions: "أسئلة سريعة أثناء القصة",
  },
  en: {
    title: "Lie or Die",
    intro:
      "You are Mara Seidel, examiner at the Independent Review Office. Every statement has an end: either the lie dies – or the truth.",
    level: "Level",
    locked: "Locked – solve the one before",
    play: "Play",
    goOn: "Continue",
    best: "Best",
    board: "This week's ranking",
    all: "All",
    you: "You",
    emptyBoard: "Nobody has played this week yet. Be the first!",
    sessions: "Sessions today",
    back: "Back",
    skip: "Skip",
    next: "Next",
    notebook: "Notebook",
    emptyNotebook: "No notes yet.",
    hint: "Hint",
    noHint: "No more hints.",
    present: "Present as evidence",
    check: "Check",
    endInterview: "End interview",
    askAtLeast: (n) => `Ask at least ${n} questions`,
    noted: "Added to the notebook",
    right: "Correct!",
    wrong: "Wrong",
    attempt: (n) => `Attempt ${n} of 3`,
    rightAnswer: "The right answer",
    why: "Why?",
    credibility: "Credibility",
    lost: "The truth died",
    lostText: "Your credibility ran out. The round starts again (no new session) – it now counts half.",
    retry: "Try again",
    true: "True",
    lie: "Lie",
    mistake: "Mistake",
    trueText: "This is true",
    lieText: "They know it is false",
    mistakeText: "Not lying – just wrong",
    timeUp: "Time's up",
    streak: "Streak",
    verdict: "Verdict",
    score: "Score",
    clean: "Clean play",
    hints: "Hints",
    mistakes: "Mistakes",
    time: "Time",
    rank: "Your rank this week",
    nextStage: "Next stage",
    toMap: "To the map",
    phrases: "Phrases to keep",
    words: "Words",
    truth: "What really happened",
    settings: "Settings",
    voices: "Voices",
    music: "Music",
    translation: "Translation",
    effects: "Effects",
    leave: "Save & exit",
    close: "Close",
    error: "Something went wrong, please try again.",
    elsewhere: "This stage was finished or restarted in another window or on another device.",
    uses: (left, daily) => `This uses one session (${left} of ${daily} left today). Start?`,
    yes: "Start",
    no: "Not now",
    order: "Put in order",
    orderText: "Drag or use the arrows",
    match: "Match",
    matchText: "Pick one on the left, then on the right",
    limit: "No sessions left today. Come back tomorrow!",
    missionFirst: "Finish today's learning mission first.",
    orderFirst: "Solve the stage before first.",
    forPlans: "This game is part of the middle and top plans.",
    loading: "Setting the scene…",
    case: "Case",
    start: "Start",
    interview: "Interview",
    inspect: "Evidence",
    compare: "Compare",
    rhythm: "Lie or truth?",
    choice: "Verdict",
    timer: "Time limit for the verdict",
    focus: "Focus bonus: extra seconds",
    drag: "Pull the card to a verdict or press a button",
    credits: "Image and voice credits",
    quickQuestions: "Quick questions during the story",
  },
  de: {
    title: "Lüge oder Wahrheit",
    intro:
      "Du bist Mara Seidel, Prüferin der Unabhängigen Prüfstelle. Jede Aussage hat ein Ende: Entweder stirbt die Lüge – oder die Wahrheit.",
    level: "Level",
    locked: "Gesperrt – löse zuerst die vorige",
    play: "Spielen",
    goOn: "Weiter",
    best: "Bestwert",
    board: "Rangliste der Woche",
    all: "Alle",
    you: "Du",
    emptyBoard: "Diese Woche hat noch niemand gespielt. Sei die Erste!",
    sessions: "Sitzungen heute",
    back: "Zurück",
    skip: "Überspringen",
    next: "Weiter",
    notebook: "Notizbuch",
    emptyNotebook: "Noch keine Notizen.",
    hint: "Tipp",
    noHint: "Keine weiteren Tipps.",
    present: "Als Beweis vorlegen",
    check: "Prüfen",
    endInterview: "Verhör beenden",
    askAtLeast: (n) => `Stelle mindestens ${n} Fragen`,
    noted: "Ins Notizbuch",
    right: "Richtig!",
    wrong: "Falsch",
    attempt: (n) => `Versuch ${n} von 3`,
    rightAnswer: "Die richtige Antwort",
    why: "Warum?",
    credibility: "Glaubwürdigkeit",
    lost: "Die Wahrheit ist gestorben",
    lostText: "Deine Glaubwürdigkeit ist weg. Die Runde beginnt neu (keine neue Sitzung) – sie zählt jetzt halb.",
    retry: "Nochmal",
    true: "Wahr",
    lie: "Lüge",
    mistake: "Irrtum",
    trueText: "Das stimmt",
    lieText: "Bewusst falsch",
    mistakeText: "Keine Lüge – nur ein Fehler",
    timeUp: "Zeit vorbei",
    streak: "Serie",
    verdict: "Urteil",
    score: "Ergebnis",
    clean: "Sauberes Spiel",
    hints: "Tipps",
    mistakes: "Fehler",
    time: "Zeit",
    rank: "Dein Rang diese Woche",
    nextStage: "Nächste Etappe",
    toMap: "Zur Karte",
    phrases: "Sätze zum Mitnehmen",
    words: "Wörter",
    truth: "Was wirklich geschah",
    settings: "Einstellungen",
    voices: "Stimmen",
    music: "Musik",
    translation: "Übersetzung",
    effects: "Effekte",
    leave: "Speichern & raus",
    close: "Schließen",
    error: "Etwas ist schiefgelaufen, bitte nochmal.",
    elsewhere: "Diese Etappe wurde in einem anderen Fenster oder auf einem anderen Gerät beendet oder neu begonnen.",
    uses: (left, daily) => `Das kostet eine Sitzung (noch ${left} von ${daily} heute). Starten?`,
    yes: "Los",
    no: "Später",
    order: "Ordnen",
    orderText: "Ziehen oder Pfeile benutzen",
    match: "Zuordnen",
    matchText: "Links wählen, dann rechts",
    limit: "Für heute keine Sitzungen mehr. Bis morgen!",
    missionFirst: "Erledige zuerst deine heutige Lernmission.",
    orderFirst: "Löse zuerst die vorige Etappe.",
    forPlans: "Dieses Spiel gehört zum mittleren und großen Paket.",
    loading: "Die Szene wird vorbereitet…",
    case: "Fall",
    start: "Los",
    interview: "Verhör",
    inspect: "Spurensuche",
    compare: "Vergleich",
    rhythm: "Lüge oder Wahrheit?",
    choice: "Urteil",
    timer: "Zeitlimit beim Urteil",
    focus: "Fokus-Bonus: Extra-Sekunden",
    drag: "Zieh die Karte zum Urteil oder drück einen Knopf",
    credits: "Bild- und Stimmnachweise",
    quickQuestions: "Kurze Fragen in der Geschichte",
  },
};
