import type { Language } from "../../../shared/languages";

/** The questions the page answers by itself, at once and without a request. */
export const QUESTIONS = ["now", "weak", "due", "map"] as const;
export type Question = (typeof QUESTIONS)[number];

interface Step {
  level: string;
  percent: number;
  step: string;
  title: string;
}

export interface CoachTexts {
  name: string;
  title: string;
  about: string;
  hello: string;
  examples: string[];
  questions: Record<Question, string>;
  place: string;
  placeLabel: string;
  send: string;
  close: string;
  foot: string;
  problem: string;
  now: (step: Step) => string;
  allDone: string;
  start: string;
  next: string;
  weak: string;
  noWeak: string;
  due: (words: number) => string;
  repeat: string;
  map: string;
  here: string;
  toTrainer: string;
  withTrainer: string;
}

export const COACH_TEXTS: Record<Language, CoachTexts> = {
  ar: {
    name: "عندك سؤال؟",
    title: "مساعد dabei بالذكاء الاصطناعي",
    about: "أونلاين · يرد بالعربي والإنجليزي والألماني",
    hello:
      "أهلاً! 👋 اسأل أي سؤال عن الألماني – قواعد أو كلمات – أو اكتب جملة وستُصحَّح فورًا. الردود هنا فورية وآلية، ومدرّبك يتابع معك.",
    examples: [
      "صحّح لي: Ich habe gestern ins Kino gegangen.",
      "ما الفرق بين haben و sein في الماضي؟",
      "اشرحلي Akkusativ ببساطة",
      "كيف أقول «أريد أن أحجز موعدًا» بالألماني؟",
    ],
    questions: {
      now: "ماذا أتعلّم الآن؟",
      weak: "ما نقاط ضعفي؟",
      due: "راجع معي كلماتي",
      map: "أين أجد كل شيء؟",
    },
    place: "اسألني أو قل: أين أجد القواعد؟",
    placeLabel: "اكتب سؤالك أو جملة بالألماني…",
    send: "أرسل",
    close: "إغلاق",
    foot: "ردود آلية فورية وقد تخطئ أحيانًا.",
    problem: "حصلت مشكلة في الاتصال، جرّب مرة أخرى.",
    now: ({ level, percent, step, title }) =>
      `أنت في مستوى **${level}** وأنجزت **${percent}%**.\nخطوتك التالية: **${step}**\n${title}`,
    allDone: "أنهيت كل الدروس المفتوحة. ممتاز! جرّب امتحانًا تدريبيًا.",
    start: "ابدأ الآن",
    next: "وبعدها:",
    weak: "هذه أهم الأشياء التي تستحق وقتك اليوم:",
    noWeak: "لا توجد نقطة ضعف واضحة حتى الآن. أكمل دروسك وسأخبرك.",
    due: (words) =>
      words
        ? `عندك **${words}** كلمة تحتاج مراجعة اليوم. خمس دقائق تكفي.`
        : "لا توجد كلمات مستحقة اليوم. أضف كلمات من القراءة بالضغط عليها.",
    repeat: "راجع الكلمات",
    map: "اختر القسم الذي تريده:",
    here: "تفضّل، اضغط لفتح القسم:",
    toTrainer: "أرسل هذا السؤال إلى مدرّبك أيضًا",
    withTrainer: "✓ وصل سؤالك إلى مدرّبك. يرد عليك في «مدرّبي».",
  },
  en: {
    name: "Got a question?",
    title: "dabei AI assistant",
    about: "Online · replies in English, Arabic or German",
    hello:
      "Hi! 👋 Ask anything about German – grammar or words – or write a sentence and get it corrected right away. Answers here are instant and automated; your trainer follows up with you.",
    examples: [
      "Correct me: Ich habe gestern ins Kino gegangen.",
      "haben or sein in the past tense?",
      "Explain the Akkusativ simply",
      "How do I say “I'd like to book an appointment”?",
    ],
    questions: {
      now: "What should I do now?",
      weak: "My weak points",
      due: "Review my words",
      map: "Where is everything?",
    },
    place: "Ask me, or say: where is the grammar?",
    placeLabel: "Type a question or a German sentence…",
    send: "Send",
    close: "Close",
    foot: "Automated instant answers can make mistakes.",
    problem: "Connection problem – please try again.",
    now: ({ level, percent, step, title }) =>
      `You are at **${level}**, **${percent}%** done.\nYour next step: **${step}**\n${title}`,
    allDone: "You have finished every open lesson. Well done! Try a mock exam.",
    start: "Start now",
    next: "Then:",
    weak: "These are worth your time today:",
    noWeak: "No clear weak point yet. Keep going and I will tell you.",
    due: (words) =>
      words
        ? `**${words}** words are due today. Five minutes are enough.`
        : "No words are due today. Tap words in the reading texts to add them.",
    repeat: "Review words",
    map: "Pick a section:",
    here: "Here you are, tap to open:",
    toTrainer: "Send this question to your trainer too",
    withTrainer: "✓ Your trainer has your question and answers under “My trainer”.",
  },
  de: {
    name: "Eine Frage?",
    title: "dabei KI-Assistent",
    about: "Online · antwortet auf Deutsch, Englisch oder Arabisch",
    hello:
      "Hallo! 👋 Frag alles zu Deutsch – Grammatik oder Wörter – oder schreib einen Satz und er wird sofort korrigiert. Die Antworten hier kommen sofort und automatisch; dein Trainer begleitet dich.",
    examples: [
      "Korrigier mich: Ich habe gestern ins Kino gegangen.",
      "Perfekt mit haben oder sein?",
      "Erklär mir den Akkusativ einfach",
      "Wie sage ich „Ich möchte einen Termin buchen“?",
    ],
    questions: {
      now: "Was soll ich jetzt lernen?",
      weak: "Meine Schwächen",
      due: "Wörter wiederholen",
      map: "Wo finde ich was?",
    },
    place: "Frag mich oder sag: Wo ist die Grammatik?",
    placeLabel: "Frage oder deutschen Satz eingeben…",
    send: "Senden",
    close: "Schließen",
    foot: "Automatische Sofortantworten können sich irren.",
    problem: "Verbindungsproblem – bitte nochmal.",
    now: ({ level, percent, step, title }) =>
      `Du bist auf **${level}** und hast **${percent} %** geschafft.\nDein nächster Schritt: **${step}**\n${title}`,
    allDone: "Du hast alle offenen Lektionen geschafft. Super! Probier eine Probeprüfung.",
    start: "Jetzt starten",
    next: "Danach:",
    weak: "Das lohnt sich heute besonders:",
    noWeak: "Noch keine klare Schwäche. Lern weiter, dann sage ich dir Bescheid.",
    due: (words) =>
      words
        ? `Heute sind **${words}** Wörter dran. Fünf Minuten reichen.`
        : "Heute sind keine Wörter fällig. Tippe in den Lesetexten auf Wörter, um sie zu sammeln.",
    repeat: "Wörter üben",
    map: "Wähle einen Bereich:",
    here: "Bitte schön, tippe zum Öffnen:",
    toTrainer: "Diese Frage auch an deinen Trainer schicken",
    withTrainer: "✓ Dein Trainer hat deine Frage und antwortet unter „Mein Trainer“.",
  },
};
