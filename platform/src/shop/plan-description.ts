import { packageSections, type Section } from "../access/sections";
import type { ArcadeRules } from "../arcade/rules";
import { LANGUAGES, type Language } from "../shared/languages";
import type { Level } from "../shared/levels";
import { daysText } from "./order-view";
import { isForChildren, PLAN_INTROS, type SoldPackage } from "./packages";

/** The features of a package in words, worked out from what it really opens, so that no page promises anything else. */
const SKILLS: Record<Section, Record<Language, string>> = {
  gram: { ar: "قواعد تطبيقية", en: "Applied grammar", de: "Grammatikübungen" },
  read: { ar: "فهم المقروء", en: "Reading", de: "Leseverstehen" },
  hear: { ar: "استماع", en: "Listening", de: "Hörverstehen" },
  write: { ar: "كتابة", en: "Writing", de: "Schreiben" },
  speak: { ar: "محادثة ونطق", en: "Speaking and pronunciation", de: "Sprechen und Aussprache" },
  watch: { ar: "فيديوهات", en: "Video lessons", de: "Videolektionen" },
  fun: { ar: "أنشطة تفاعلية", en: "Interactive activities", de: "Interaktive Übungen" },
  prep: { ar: "تدريبات امتحانات", en: "Exam practice", de: "Prüfungstraining" },
  beruf: { ar: "ألماني للعمل", en: "Workplace German", de: "Deutsch im Beruf" },
  interview: { ar: "محاكي المقابلات", en: "Interview simulator", de: "Bewerbungssimulator" },
  hire: { ar: "خدمة العملاء", en: "Customer service", de: "Kundenservice" },
  kids: { ar: "كورس الأطفال", en: "Kids' course", de: "Kinderkurs" },
};
/** Lessons of a level: grammar, reading, listening, writing, speaking (checked against the content by plan_counts.mjs). */
const LESSONS: Record<Level, readonly [number, number, number, number, number]> = {
  A1: [17, 15, 20, 10, 8],
  A2: [14, 15, 20, 10, 8],
  B1: [13, 15, 20, 10, 8],
  B2: [11, 15, 20, 10, 8],
  C1: [16, 18, 25, 12, 12],
};

type Texts = Record<Language, string>;
const PICK: Texts = {
  ar: "مستوى واحد يتم اختياره:",
  en: "One level of your choice:",
  de: "Eine Stufe nach Wahl:",
};
const ONE_LEVEL: Texts = { ar: "المستوى: ", en: "Level: ", de: "Stufe: " };
const LEVELS: Texts = { ar: "المستويات: ", en: "Levels: ", de: "Stufen: " };
const WITH_TEAM: Texts = {
  ar: "تحديد المستوى مع الفريق",
  en: "Level agreed with our team",
  de: "Niveau nach Absprache",
};
const SECTIONS_OPEN: Texts = { ar: "أقسام المنصة: ", en: "Platform sections: ", de: "Bereiche: " };
const BOOKS: Texts = {
  ar: "كتب تفاعلية للمستويات المفعّلة: فيديو وصوت مع النص وتمارين",
  en: "Interactive books for your levels: video, audio with transcript and exercises",
  de: "Interaktive Bücher für deine Stufen: Video, Audio mit Text und Übungen",
};
const C1_BOOKS: Texts = {
  ar: "كتابا C1.1 وC1.2 (PDF): 12 وحدة مصوّرة مع الحلول ونصوص الاستماع",
  en: "Two C1 books (PDF): 12 illustrated units with answers and transcripts",
  de: "Zwei C1-Bücher (PDF): 12 bebilderte Kapitel mit Lösungen und Hörtexten",
};
const HOMEWORK: Texts = {
  ar: "واجبات بتصحيح فوري مع شرح الخطأ، وامتحان نهاية المستوى بشهادة برقم تحقق",
  en: "Homework with instant correction that explains each mistake, and an end-of-level exam with a verifiable certificate",
  de: "Hausaufgaben mit sofortiger Korrektur und Erklärung jedes Fehlers, Abschlussprüfung pro Stufe mit überprüfbarem Zertifikat",
};
const TRAINER: Texts = {
  ar: "مدرّب شخصي يتابع التقدّم ويصحّح الكتابة والكلام ويرد على الرسائل",
  en: "A personal trainer who tracks your progress, corrects writing and speaking and answers your messages",
  de: "Persönliche Betreuung: verfolgt deinen Fortschritt, korrigiert Schreiben und Sprechen, beantwortet Nachrichten",
};
const SELF_STUDY: Texts = {
  ar: "دراسة ذاتية بدون مدرّب شخصي",
  en: "Self-study without a personal trainer",
  de: "Selbststudium ohne persönliche Betreuung",
};
const NO_SESSIONS: Texts = { ar: "بدون جلسات مباشرة", en: "No live sessions", de: "Keine Live-Termine" };
const INTERVIEW: Texts = {
  ar: "محاكي مقابلات العمل بالصوت مع تقييم",
  en: "Voice job-interview simulator with feedback",
  de: "Bewerbungssimulator mit Sprache und Feedback",
};
const DAILY_READING: Texts = {
  ar: "قراءة يومية مع اختبارات ونقاط XP",
  en: "Daily reading with quizzes and XP",
  de: "Tägliches Lesen mit Quiz und XP",
};
const GAMES: Texts = {
  ar: "جلسات لعب يوميًا بعد مهمة التعلّم",
  en: "daily game sessions after the learning mission",
  de: "Spielrunden täglich nach der Lernaufgabe",
};
const OPEN_GAMES: Texts = {
  ar: "كل الألعاب مفتوحة يوميًا بعد مهمة التعلّم",
  en: "All games open every day after the learning mission",
  de: "Alle Spiele jeden Tag offen, nach der Lernaufgabe",
};
/** So many rounds a day are no limit anybody reaches: a number would only puzzle. */
const WITHOUT_LIMIT = 50;
const access: Record<Language, (days: string) => string> = {
  ar: (days) => `مدة الوصول ${days} من التفعيل`,
  en: (days) => `Access for ${days} from activation`,
  de: (days) => `Zugang ${days} ab Freischaltung`,
};
type Counts = readonly [number, number, number, number, number];
const lessons: Record<Language, (counts: Counts) => string> = {
  ar: ([grammar, reading, listening, writing, speaking]) =>
    `${grammar} درس قواعد، ${reading} نص قراءة، ${listening} تدريب استماع، ${writing} مهمة كتابة، ${speaking} موقف محادثة`,
  en: ([grammar, reading, listening, writing, speaking]) =>
    `${grammar} grammar lessons, ${reading} reading texts, ${listening} listening tasks, ${writing} writing tasks, ${speaking} speaking situations`,
  de: ([grammar, reading, listening, writing, speaking]) =>
    `${grammar} Grammatikthemen, ${reading} Lesetexte, ${listening} Hörübungen, ${writing} Schreibaufgaben, ${speaking} Sprechsituationen`,
};
const sessionsText: Record<Language, (sessions: number) => string> = {
  ar: (sessions) => `${sessions} ${sessions >= 3 && sessions <= 10 ? "جلسات" : "جلسة"} مباشرة بالحجز`,
  en: (sessions) => `${sessions} live sessions by reservation`,
  de: (sessions) => `${sessions} Live-Termine nach Buchung`,
};

function levelsText({ levels, pick }: SoldPackage["ent"], language: Language): string {
  if (pick?.length) return `${PICK[language]} ${pick.join(" / ")}`;
  if (!levels.length) return WITH_TEAM[language];
  return (levels.length > 1 ? LEVELS : ONE_LEVEL)[language] + levels.join(" → ");
}
const lessonsIn = (levels: readonly string[]): Counts => {
  const sum = (kind: 0 | 1 | 2 | 3 | 4) =>
    levels.reduce((total, level) => total + (LESSONS[level as Level]?.[kind] ?? 0), 0);
  return [sum(0), sum(1), sum(2), sum(3), sum(4)];
};

export interface PlanRules {
  /** The settings row with the sections of each package. */
  planSetting: string | undefined;
  games: ArcadeRules;
  hasDailyReading: boolean;
}

/** How many game sessions a day the package gives; none while the games are closed or for the team only. */
function gamesADay({ enabled, staff_only, tiers, plan_tier, default_tier }: ArcadeRules, id: string): number {
  const tier = tiers[plan_tier[id] || default_tier];
  return enabled && !staff_only && tier?.games?.length ? tier.daily : 0;
}

function featuresOf(plan: SoldPackage, { planSetting, games, hasDailyReading }: PlanRules, language: Language) {
  const id = plan.id.toLowerCase();
  const { category, ent } = plan;
  const { levels, pick, months, sessions, trainer } = ent;
  const isCourse = category === "level" || category === "bundle";
  const hasFixedLevels = isCourse && levels.length > 0 && !pick?.length;
  const open = packageSections(planSetting, id);
  const skills = open.filter((section) => section !== "interview").map((section) => SKILLS[section][language]);
  const daily = gamesADay(games, id);
  const own = plan.extras?.[language] ?? (id in PLAN_INTROS ? [] : plan.features?.[language]);
  return [
    levelsText(ent, language),
    access[language](daysText(months, language)),
    isCourse && BOOKS[language],
    hasFixedLevels && lessons[language](lessonsIn(levels)),
    hasFixedLevels && levels.includes("C1") && C1_BOOKS[language],
    open.length > 0 && SECTIONS_OPEN[language] + skills.join(" · "),
    isCourse && HOMEWORK[language],
    trainer && TRAINER[language],
    !trainer && category === "level" && SELF_STUDY[language],
    sessions ? sessionsText[language](sessions) : NO_SESSIONS[language],
    open.includes("interview") && INTERVIEW[language],
    open.includes("read") && hasDailyReading && DAILY_READING[language],
    daily > 0 && (daily < WITHOUT_LIMIT ? `${GAMES[language]} × ${daily}` : OPEN_GAMES[language]),
    ...(Array.isArray(own) ? own : []),
  ].filter((line): line is string => Boolean(line));
}

const inEveryLanguage = <T>(textIn: (language: Language) => T) =>
  Object.fromEntries(LANGUAGES.map((language) => [language, textIn(language)])) as Record<Language, T>;

/** The package as the pages show it. What is not on sale yet and the children's packages keep their own words. */
export function describePlan(plan: SoldPackage, rules: PlanRules): SoldPackage {
  if (plan.coming_soon || isForChildren(plan.id)) return plan;
  const id = plan.id.toLowerCase();
  const intro = PLAN_INTROS[id];
  return {
    ...plan,
    features: inEveryLanguage((language) => featuresOf(plan, rules, language)),
    duration: inEveryLanguage((language) => daysText(plan.ent.months, language)),
    tagline: intro ? { ...intro, ...plan.intro } : plan.intro || plan.tagline,
  };
}
