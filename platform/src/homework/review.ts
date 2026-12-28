import type { Language } from "../shared/languages";
import { parseJson } from "../shared/values";
import { type Correction, isSmallFix, realMistakes, withCorrections } from "./corrections";

/** What the assistant said about a hand-in, as it is stored: writing, speaking or both. */
interface Part {
  /** Set since the rules of today; older results are cleaned when they are shown. */
  v?: number;
  corrections?: unknown;
  transcript?: unknown;
  [field: string]: unknown;
}

const ARABIC_FEW = 11;
const mistakesFound: Record<Language, (count: number) => string> = {
  ar: (count) => {
    if (!count) return "لا توجد أخطاء لغوية. أحسنت!";
    if (count === 1) return "يوجد خطأ لغوي واحد، وتصحيحه بالأسفل.";
    if (count === 2) return "يوجد خطآن لغويان، وتصحيحهما بالأسفل.";
    return count < ARABIC_FEW
      ? `يوجد ${count} أخطاء لغوية، وتصحيحها بالأسفل.`
      : `يوجد ${count} خطأ لغويًا، وتصحيحها بالأسفل.`;
  },
  en: (count) =>
    count ? `${count} language mistake${count > 1 ? "s" : ""}, corrected below.` : "No language mistakes. Well done!",
  de: (count) => (count ? `${count} Sprachfehler, unten korrigiert.` : "Keine Sprachfehler. Sehr gut!"),
};

interface Shown {
  text: string;
  language: Language;
  /** The sample answer of the task. */
  model: string | null;
}

function cleaned(part: Part, text: string, isSpeech: boolean, { language, model }: Shown) {
  if (part.v) return part;
  const corrections: Correction[] = realMistakes(part.corrections, text, { model }, isSpeech).filter(isSmallFix);
  const { strengths, improve, tips, improved_text, ...rest } = part;
  return {
    ...rest,
    corrections,
    summary: mistakesFound[language](corrections.length),
    ...(corrections.length > 0 && !isSpeech && { improved_text: withCorrections(text, corrections) }),
  };
}

/** A stored review as it may be shown. The row itself stays as it is. */
export function shownReview(stored: string | null, shown: Shown) {
  const review = parseJson<{ writing?: Part; speaking?: Part }>(stored);
  if (!review || typeof review !== "object") return null;
  const { writing, speaking } = review;
  const isPart = (part: unknown): part is Part => typeof part === "object" && part !== null;
  return {
    ...review,
    ...(isPart(writing) && { writing: cleaned(writing, shown.text, false, shown) }),
    ...(isPart(speaking) && { speaking: cleaned(speaking, String(speaking.transcript || ""), true, shown) }),
  };
}
