import type { Language } from "../../lib/language";

export const GOALS = ["work", "care", "exam", "family", "study", "fun"] as const;
export type Goal = (typeof GOALS)[number];
export const STARTS = ["beg", "test", "know"] as const;
export type Start = (typeof STARTS)[number];

interface Choice {
  icon?: string;
  name: string;
  about: string;
}
/** A stop of the tour: the view, whose button in the menu lights up. */
export interface Stop {
  view: string;
  name: string;
  about: string;
}
interface Texts {
  welcome: (name: string) => string;
  why: string;
  whyHint: string;
  goals: Record<Goal, Choice>;
  where: string;
  starts: Record<Start, Choice>;
  tour: string;
  /** With a plan of the day the menu is another one. */
  dayStops: Stop[];
  stops: Stop[];
  next: string;
  back: string;
  skip: string;
  finish: string;
  step: (at: number, of: number) => string;
  plan: string;
  plans: Record<Goal, string[]>;
}

export const WELCOME_TEXTS: Record<Language, Texts> = {
  ar: {
    welcome: (n) => `أهلاً ${n}! 👋`,
    why: "لماذا تتعلم الألمانية؟",
    whyHint: "اختر هدفك ونحن نرتّب لك البداية عليه. يمكنك أن تغيّره لاحقًا من حسابك.",
    goals: {
      work: { icon: "💼", name: "عمل في ألمانيا", about: "ألماني العمل + خطوات السفر والعمل" },
      care: { icon: "🩺", name: "تمريض / أوسبيلدونج", about: "ألماني المهنة + طريق الأوسبيلدونج" },
      exam: { icon: "🎯", name: "امتحان جوته / telc", about: "تدريب الامتحان + امتحان تجريبي كامل" },
      family: { icon: "👨‍👩‍👧", name: "لم الشمل / تأشيرة", about: "A1 للتأشيرة + خطوات لم الشمل" },
      study: { icon: "🎓", name: "دراسة في ألمانيا", about: "حتى B1/B2 + تدريب الامتحان" },
      fun: { icon: "✈️", name: "سفر وهواية", about: "مسار التعلم + مسلسلات وكارتون" },
    },
    where: "أين مستواك الآن؟",
    starts: {
      beg: { name: "🌱 مبتدئ تمامًا", about: "نبدأ من أول A1 خطوة بخطوة." },
      test: { name: "🧭 خذ اختبار المستوى", about: "55 دقيقة بحد أقصى، ومدرّب يراجع النتيجة." },
      know: { name: "✅ تعرف مستواي", about: "أكمل على مستوى اشتراكك." },
    },
    tour: "جولة سريعة في المنصة",
    dayStops: [
      {
        view: "home",
        name: "يومي",
        about: "ابدأ من هنا كل يوم: خطوات اليوم بالترتيب، وكل خطوة تنتهي تفتح لك التي بعدها.",
      },
      { view: "mybooks", name: "كتبي", about: "كتبك التفاعلية وكتب الكورس، وكل كتاب يفتح على الفصل الذي عليك." },
      { view: "hw", name: "واجباتي", about: "ما هو مطلوب منك الآن، وما وصل لمدرّبك، وما تم تصحيحه." },
      { view: "msgs", name: "مدرّبي", about: "اسأل مدرّبك عن أي مكان في الدرس، وتصلك رسائله وتصحيحاته هنا." },
      { view: "acct", name: "حسابك", about: "اللغة وكلمة المرور والخروج، وهذه الجولة مرة أخرى." },
    ],
    stops: [
      { view: "home", name: "الرئيسية", about: "كل يوم هنا: خطوتك القادمة، الواجب، الجلسة القادمة." },
      { view: "learn", name: "مسار التعلم", about: "الدروس بالترتيب. اضغط «ابدأ» وأكمل الخطوة التي حان دورها." },
      {
        view: "gram",
        name: "التدريب",
        about: "قواعد، قراءة، استماع، كلمات، كتابة وكلام – كل شيء منظّم لتتمرّن متى أردت.",
      },
      { view: "prep", name: "تدريب الامتحان", about: "جزءًا جزءًا مثل جوته/telc وامتحان تجريبي كامل بالوقت." },
      { view: "msgs", name: "المدرّب", about: "اسأل مدرّبك هنا في أي وقت." },
      { view: "acct", name: "حسابك", about: "اللغة، كلمة المرور، الخروج، ويمكنك أن ترى هذه الجولة مرة أخرى." },
    ],
    next: "التالي",
    back: "رجوع",
    skip: "تخطَّ",
    finish: "هيا نبدأ",
    step: (a, b) => `${a} من ${b}`,
    plan: "خطتك:",
    plans: {
      work: ["مسار التعلم كل يوم", "ألماني العمل (المهنة)", "دليل السفر والعمل"],
      care: ["مسار التعلم كل يوم", "ألماني التمريض والمهنة", "طريق الأوسبيلدونج خطوة بخطوة"],
      exam: ["مسار التعلم كل يوم", "تدريب الامتحان جزء جزء", "امتحان تجريبي كامل كل أسبوعين"],
      family: ["مسار A1 كل يوم", "تدريب امتحان A1", "خطوات لم الشمل"],
      study: ["مسار التعلم كل يوم", "قراءة واستماع أطول", "تدريب امتحان B1/B2"],
      fun: ["مسار التعلم كل يوم", "كلماتي ومراجعتها", "مسلسلات وكارتون بأسئلة"],
    },
  },
  en: {
    welcome: (n) => `Welcome, ${n}! 👋`,
    why: "Why are you learning German?",
    whyHint: "Pick your goal and we set up your start around it. You can change it later in your account.",
    goals: {
      work: { icon: "💼", name: "Work in Germany", about: "Job German + steps to move and work" },
      care: { icon: "🩺", name: "Nursing / Ausbildung", about: "Job language + the Ausbildung route" },
      exam: { icon: "🎯", name: "Goethe / telc exam", about: "Exam training + a full timed mock exam" },
      family: { icon: "👨‍👩‍👧", name: "Family reunion / visa", about: "A1 for the visa + the reunion steps" },
      study: { icon: "🎓", name: "Study in Germany", about: "Up to B1/B2 + exam training" },
      fun: { icon: "✈️", name: "Travel & hobby", about: "Learning path + series and cartoons" },
    },
    where: "Where do you stand now?",
    starts: {
      beg: { name: "🌱 Complete beginner", about: "We start at the very beginning of A1, step by step." },
      test: { name: "🧭 Take the placement test", about: "55 minutes at most, a trainer reviews the result." },
      know: { name: "✅ I know my level", about: "Go on at the level of your plan." },
    },
    tour: "A quick tour",
    dayStops: [
      {
        view: "home",
        name: "My day",
        about: "Start here every day: today's steps in order; finishing one opens the next.",
      },
      {
        view: "mybooks",
        name: "My books",
        about: "Your interactive books and course books, each one open at the chapter you are at.",
      },
      {
        view: "hw",
        name: "My homework",
        about: "What you have to hand in now, what your trainer has, and what is corrected.",
      },
      {
        view: "msgs",
        name: "My trainer",
        about: "Ask about any place in a lesson; messages and corrections arrive here.",
      },
      { view: "acct", name: "Your account", about: "Language, password, sign out – and this tour again." },
    ],
    stops: [
      { view: "home", name: "Home", about: "Every day here: your next step, homework and your next session." },
      {
        view: "learn",
        name: "Learning path",
        about: "The lessons in order. Press «Start» and do the step that is next.",
      },
      {
        view: "gram",
        name: "Practice",
        about: "Grammar, reading, listening, words, writing and speaking – each on its own whenever you want.",
      },
      { view: "prep", name: "Exam training", about: "Part by part like Goethe/telc, and a full timed mock exam." },
      { view: "msgs", name: "Your trainer", about: "Ask your trainer here at any time." },
      { view: "acct", name: "Your account", about: "Language, password, sign out – and this tour again." },
    ],
    next: "Next",
    back: "Back",
    skip: "Skip",
    finish: "Let's start",
    step: (a, b) => `${a} of ${b}`,
    plan: "Your plan:",
    plans: {
      work: ["The learning path every day", "Job German", "The move-and-work guide"],
      care: ["The learning path every day", "Nursing and job German", "The Ausbildung route step by step"],
      exam: ["The learning path every day", "Exam training part by part", "A full mock exam every two weeks"],
      family: ["The A1 path every day", "A1 exam training", "The family reunion steps"],
      study: ["The learning path every day", "Longer reading and listening", "B1/B2 exam training"],
      fun: ["The learning path every day", "My words and their review", "Series and cartoons with questions"],
    },
  },
  de: {
    welcome: (n) => `Willkommen, ${n}! 👋`,
    why: "Warum lernst du Deutsch?",
    whyHint: "Wähle dein Ziel – wir richten deinen Start danach aus. Du kannst es später im Konto ändern.",
    goals: {
      work: {
        icon: "💼",
        name: "Arbeiten in Deutschland",
        about: "Deutsch für den Beruf + Schritte zu Umzug und Arbeit",
      },
      care: { icon: "🩺", name: "Pflege / Ausbildung", about: "Berufssprache + der Weg zur Ausbildung" },
      exam: { icon: "🎯", name: "Goethe- / telc-Prüfung", about: "Prüfungstraining + komplette Probeprüfung" },
      family: { icon: "👨‍👩‍👧", name: "Familiennachzug / Visum", about: "A1 fürs Visum + die Schritte" },
      study: { icon: "🎓", name: "Studium in Deutschland", about: "Bis B1/B2 + Prüfungstraining" },
      fun: { icon: "✈️", name: "Reisen & Hobby", about: "Lernpfad + Serien und Cartoons" },
    },
    where: "Wo stehst du gerade?",
    starts: {
      beg: { name: "🌱 Ganz am Anfang", about: "Wir starten ganz vorne bei A1, Schritt für Schritt." },
      test: { name: "🧭 Einstufungstest machen", about: "Höchstens 55 Minuten, eine Trainerin prüft das Ergebnis." },
      know: { name: "✅ Ich kenne mein Niveau", about: "Weiter auf dem Niveau deines Pakets." },
    },
    tour: "Kurzer Rundgang",
    dayStops: [
      { view: "home", name: "Mein Tag", about: "Hier fängst du jeden Tag an: die Schritte von heute der Reihe nach." },
      {
        view: "mybooks",
        name: "Meine Bücher",
        about: "Deine interaktiven Bücher und Kursbücher, offen beim richtigen Kapitel.",
      },
      {
        view: "hw",
        name: "Hausaufgaben",
        about: "Was du jetzt abgeben sollst, was bei deinem Trainer liegt und was korrigiert ist.",
      },
      {
        view: "msgs",
        name: "Mein Trainer",
        about: "Frag zu jeder Stelle einer Lektion; Nachrichten und Korrekturen kommen hier an.",
      },
      { view: "acct", name: "Dein Konto", about: "Sprache, Passwort, Abmelden – und dieser Rundgang noch einmal." },
    ],
    stops: [
      { view: "home", name: "Start", about: "Jeden Tag hier: dein nächster Schritt, Hausaufgaben, nächste Session." },
      {
        view: "learn",
        name: "Lernpfad",
        about: "Die Lektionen der Reihe nach. «Start» drücken und den nächsten Schritt machen.",
      },
      {
        view: "gram",
        name: "Üben",
        about: "Grammatik, Lesen, Hören, Wörter, Schreiben und Sprechen – jedes für sich, wann du willst.",
      },
      {
        view: "prep",
        name: "Prüfungstraining",
        about: "Teil für Teil wie Goethe/telc und eine komplette Probeprüfung mit Zeit.",
      },
      { view: "msgs", name: "Deine Trainerin", about: "Frag deine Trainerin hier jederzeit." },
      { view: "acct", name: "Dein Konto", about: "Sprache, Passwort, Abmelden – und dieser Rundgang noch einmal." },
    ],
    next: "Weiter",
    back: "Zurück",
    skip: "Überspringen",
    finish: "Los geht's",
    step: (a, b) => `${a} von ${b}`,
    plan: "Dein Plan:",
    plans: {
      work: ["Jeden Tag der Lernpfad", "Deutsch für den Beruf", "Leitfaden Umzug und Arbeit"],
      care: ["Jeden Tag der Lernpfad", "Pflege- und Berufsdeutsch", "Der Weg zur Ausbildung"],
      exam: ["Jeden Tag der Lernpfad", "Prüfungstraining Teil für Teil", "Alle zwei Wochen eine Probeprüfung"],
      family: ["Jeden Tag der A1-Pfad", "A1-Prüfungstraining", "Die Schritte zum Familiennachzug"],
      study: ["Jeden Tag der Lernpfad", "Längeres Lesen und Hören", "B1/B2-Prüfungstraining"],
      fun: ["Jeden Tag der Lernpfad", "Meine Wörter wiederholen", "Serien und Cartoons mit Fragen"],
    },
  },
};
