import { Volume2 } from "lucide-react";
import { Fragment, memo, type ReactNode } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { German } from "../student/parts";
import type { HandIn, StepName, Unit, UnitProgress } from "./hire";
import { HIRE_TEXTS } from "./texts";

/** What every step of a unit gets. */
export interface StepProps {
  unit: Unit;
  keeper: LessonKeeper;
  progress: UnitProgress | undefined;
  items: HandIn[];
  /** The step has this score; it also counts for the day. */
  onScore: (score: number) => void;
  /** Keeps something of the step that is not a result yet. */
  onKeep: (part: Omit<UnitProgress, "st" | "done">) => void;
  /** The trainer has got something: asks for the list again. */
  onHandedIn: () => Promise<void>;
  open: StepName[];
}

export const HEADING = "mt-[17px] mb-[8.5px] text-[17px] font-bold";
export const TWO_COLUMNS = "grid g2 grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-3.5 *:min-w-0";
const NOTICE = "rounded-xl border border-solid p-3";
export const GOOD = `hz-ok border-[#bfe3cf] bg-[#e8f3ee] ${NOTICE}`;
export const MISSING = `hz-warn border-[#f5d77a] bg-[#fff8e1] ${NOTICE}`;
export const LABEL =
  "hz-chip me-1.5 mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#eef2fa] px-2.5 py-1 text-[13px] text-navy";

/** German with its Arabic below, for those who read the page in Arabic. */
export function Translated({ de, ar, children }: { de: string; ar: string; children?: ReactNode }) {
  const { language } = useLanguage();
  return (
    <>
      <German>{children ?? de}</German>
      {language === "ar" && (
        <>
          <br />
          <small className="text-[13.6px] text-muted">{ar}</small>
        </>
      )}
    </>
  );
}

/** Explains in Arabic, or else in German. */
export const useExplained = () => {
  const { language } = useLanguage();
  return ({ de, ar }: { de: string; ar: string }) => (language === "ar" ? ar : de);
};

/** Says a German sentence, in the voice of its speaker. */
export function SayIt({ keeper, text, speaker = "N" }: { keeper: LessonKeeper; text: string; speaker?: string }) {
  const texts = useTexts(HIRE_TEXTS);
  return (
    <button
      type="button"
      data-hsay={text}
      aria-label={`${texts.play}: ${text}`}
      onClick={() => keeper.sayParts([[speaker, text]], 0.95)}
      className="inline-grid min-h-8 min-w-8 cursor-pointer place-items-center rounded-lg border-0 bg-transparent p-0 align-middle text-navy hover:bg-[#eef2fa]"
    >
      <Volume2 aria-hidden className="size-4.5" />
    </button>
  );
}

/** A line whose words light up while they are spoken: `at` is the word, -1 for none. */
export const SpokenLine = memo(({ text, at = -1 }: { text: string; at?: number }) =>
  text.split(" ").map((word, place) => (
    <Fragment key={place}>
      <span
        className={`hz-w rounded px-px transition-colors duration-100 motion-reduce:transition-none ${place === at ? "on bg-gold text-[#111]" : place < at ? "past text-[#111]" : ""}`}
      >
        {word}
      </span>{" "}
    </Fragment>
  )),
);
