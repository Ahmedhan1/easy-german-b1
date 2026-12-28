import type { Language } from "../shared/languages";
import { parseJson } from "../shared/values";
import { type Correction, isSmallFix, realMistakes, withCorrections } from "./corrections";
import { summaryOf } from "./summary";

/** What the assistant said about a hand-in, as it is stored: writing, speaking or both. */
interface Part {
  /** Set since the rules of today; older results are cleaned when they are shown. */
  v?: number;
  corrections?: unknown;
  transcript?: unknown;
  [field: string]: unknown;
}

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
    summary: summaryOf(language, { mistakes: corrections.length }),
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
