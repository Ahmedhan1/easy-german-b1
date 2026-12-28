import type { Language } from "../shared/languages";

const ARABIC_FEW = 11;
interface Wording {
  /** The answer is not in German at all. */
  notGerman: string;
  points: (done: number, all: number) => string;
  /** `isPerfect`: nothing to criticise in the content either. */
  mistakes: (count: number, isPerfect: boolean) => string;
  short: (words: number, wanted: number) => string;
}
const WORDING: Record<Language, Wording> = {
  ar: {
    notGerman: "النص ليس بالألمانية. اكتب إجابتك بالألمانية ثم أرسلها مرة أخرى.",
    points: (done, all) => (done === all ? "أجبت عن كل المطلوب. " : `أجبت عن ${done} من ${all} من المطلوب. `),
    mistakes: (count, isPerfect) => {
      if (count === 0) return `لا توجد أخطاء لغوية.${isPerfect ? " أحسنت!" : ""}`;
      if (count === 1) return "يوجد خطأ لغوي واحد، وتصحيحه بالأسفل.";
      if (count === 2) return "يوجد خطآن لغويان، وتصحيحهما بالأسفل.";
      const noun = count < ARABIC_FEW ? "أخطاء لغوية" : "خطأ لغويًا";
      return `يوجد ${count} ${noun}، وتصحيحها بالأسفل.`;
    },
    short: (words, wanted) => {
      const noun = words > 2 && words < ARABIC_FEW ? "كلمات" : "كلمة";
      return ` نصك قصير: ${words} ${noun}، والمطلوب ${wanted} على الأقل.`;
    },
  },
  en: {
    notGerman: "This is not German. Write your answer in German and send it again.",
    points: (done, all) =>
      done === all ? "You covered everything the task asks. " : `You covered ${done} of ${all} points. `,
    mistakes: (count, isPerfect) =>
      count === 0
        ? `No language mistakes.${isPerfect ? " Well done!" : ""}`
        : `${count} language mistake${count > 1 ? "s" : ""}, corrected below.`,
    short: (words, wanted) => ` Your text is short: ${words} words, at least ${wanted} are asked.`,
  },
  de: {
    notGerman: "Das ist kein Deutsch. Schreib deine Antwort auf Deutsch und sende sie noch einmal.",
    points: (done, all) =>
      done === all ? "Alle Punkte der Aufgabe sind da. " : `${done} von ${all} Punkten sind da. `,
    mistakes: (count, isPerfect) =>
      count === 0 ? `Keine Sprachfehler.${isPerfect ? " Sehr gut!" : ""}` : `${count} Sprachfehler, unten korrigiert.`,
    short: (words, wanted) => ` Dein Text ist kurz: ${words} Wörter, mindestens ${wanted} sind verlangt.`,
  },
};

interface Result {
  isGerman?: boolean;
  mistakes: number;
  /** Whether each point of the task is dealt with. */
  points?: readonly boolean[];
  words?: number;
  /** The least number of words the task asks for; 0 without one. */
  wanted?: number;
}

/** A text up to a tenth shorter than asked is long enough. */
export const isTooShort = (words: number, wanted: number) => wanted > 0 && words < wanted * 0.9;

/** One or two sentences counted from the result, so that they always fit it. */
export function summaryOf(language: Language, result: Result): string {
  const { isGerman = true, mistakes, points = [], words = 0, wanted = 0 } = result;
  const say = WORDING[language];
  if (!isGerman) return say.notGerman;
  const done = points.filter(Boolean).length;
  const isShort = isTooShort(words, wanted);
  const parts = [
    points.length > 0 && say.points(done, points.length),
    say.mistakes(mistakes, done === points.length && !isShort),
    isShort && say.short(words, wanted),
  ];
  return parts.filter(Boolean).join("");
}
