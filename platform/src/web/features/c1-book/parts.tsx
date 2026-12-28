import { Play } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import { AppButton, AppCard } from "../../app/ui";
import { useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { useReading } from "../lessons/practice-parts";
import type { Chapter } from "./book";
import { BOOK_TEXTS } from "./texts";

/** What every page of a chapter gets. */
export interface PageProps {
  chapter: Chapter;
  number: number;
  keeper: LessonKeeper;
  /** The page counts with this score. */
  onScore: (score: number) => void;
}

export const Part = ({ className = "", ...props }: ComponentProps<typeof AppCard>) => (
  <AppCard {...props} className={`mb-3.5 ${className}`} />
);
export const PartTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-0 mb-2 flex flex-wrap items-center gap-1.5 text-[17px] font-bold">{children}</h3>
);
export const Hint = ({ children }: { children: ReactNode }) => <p className="mt-0 text-muted">{children}</p>;

/** German text stays left to right in the Arabic interface. */
export const GERMAN = "font-latin [direction:ltr] text-left";
/** One of several exercises in a card. */
export const EXERCISE = "border-0 border-b border-solid border-line py-2.5 last:border-b-0";
export const ANSWER_FIELD =
  "w-full rounded-xl border border-solid border-line bg-white px-3 py-2.5 text-left font-latin text-[17px]/[1.6] text-ink [direction:ltr] focus:border-navy focus:shadow-field focus:outline-none";
const SOLUTION = "cb-sol mt-2 rounded-xl border border-solid px-3 py-2.5";
export const solutionLook = (right: boolean) =>
  `${SOLUTION} ${right ? "border-[#bfe3cf] bg-[#f1fbf5]" : "border-[#ebd48a] bg-[#fff9e6]"}`;

/** The parts of a sentence or the words of a group, to be tapped into their place. */
export const PIECE =
  "min-h-[42px] max-w-full cursor-pointer rounded-xl border border-solid px-3 py-2 font-latin text-[16px] font-medium text-ink wrap-anywhere focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb]";
export const PIECES = "flex flex-wrap gap-2 [direction:ltr]";
export const PLAIN_LOOK = "border-line bg-[#f6f8fc]";
export const RIGHT_LOOK = "ok border-[#2f9e6a] bg-[#f1fbf5]";
export const WRONG_LOOK = "no border-[#d33333] bg-[#fff3f2]";

/** A text in sentences; the one that is being read is marked. */
export const Sentences = ({
  sentences,
  first = 0,
  current,
}: {
  sentences: string[];
  first?: number;
  current: number;
}) =>
  sentences.map((sentence, index) => (
    <span
      key={index}
      data-s={first + index}
      className={`rounded-md ${first + index === current ? "cur bg-[#e3ecff] shadow-[0_0_0_3px_#e3ecff]" : ""}`}
    >
      {sentence}{" "}
    </span>
  ));

/** The texts of a page that can be heard: one at a time, each with its own buttons. */
export function useListening(keeper: LessonKeeper) {
  const texts = useTexts(BOOK_TEXTS).listen;
  const { current, read, stop } = useReading(keeper);
  const [playing, setPlaying] = useState("");
  const start = (id: string, lines: [string, string][], rate: number) => {
    setPlaying(id);
    read(lines, rate);
  };
  return {
    /** The sentence of this text that is being read, or -1. */
    sentenceOf: (id: string) => (playing === id ? current : -1),
    buttons: (id: string, lines: [string, string][]) => (
      <div id={id} className="flex flex-wrap items-center gap-2">
        <AppButton variant="gold" data-r="1" onClick={() => start(id, lines, 1)}>
          <Play aria-hidden className="size-4" /> {texts.play}
        </AppButton>
        <AppButton variant="soft" data-r="0.75" onClick={() => start(id, lines, 0.75)}>
          {texts.slow}
        </AppButton>
        <AppButton variant="soft" data-r="0" onClick={stop}>
          {texts.stop}
        </AppButton>
      </div>
    ),
  };
}

/** The meaning in the language of the page; the German page has none. */
export const Meaning = ({ children }: { children: string }) =>
  children && <span className="block text-muted">{children}</span>;
