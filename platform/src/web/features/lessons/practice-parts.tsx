import { Volume2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { AppCard } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { ComparedWord } from "./compare-words";
import type { LessonKeeper, LessonKind, Word } from "./lessons";
import { GoTo, LevelBar, Picture, type Place } from "./parts";
import { PRACTICE_TEXTS } from "./texts-practice";

/** The heading of a list of lessons: what it is for, and the levels. */
export function ListIntro({
  keeper,
  level,
  view,
  about,
}: {
  keeper: LessonKeeper;
  level: string;
  view: string;
  about: string;
}) {
  const texts = useTexts(PRACTICE_TEXTS);
  const week = ["read", "hear"].includes(view) ? keeper.wordsThisWeek() : { words: 0, texts: 0 };
  return (
    <>
      <p className="mt-0 mb-4 max-w-[68ch] text-[15px] text-muted">{about}</p>
      {week.texts > 0 && (
        <p id="wordsWeek" className="mt-0 mb-4 rounded-[10px] bg-[#e8f7ee] px-3 py-2 text-[15px]">
          {texts.thisWeek(texts.words(week.words), texts.lessons(week.texts))}
        </p>
      )}
      <LevelBar keeper={keeper} level={level} view={view} />
    </>
  );
}

export const Done = ({ score }: { score: number | undefined }) =>
  score === undefined ? null : (
    <span className="rounded-md bg-[#e8f7ee] px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy">✓ {score}%</span>
  );

/** A heading between the cards of a page. */
export const HEADING = "mt-0 mb-2 text-[17px] font-bold";

export const LISTS = "grid g2 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5";

/** The picture on top of a card of a list. */
export const CARD_PICTURE =
  "cpic -mx-5 -mt-5 mb-3 aspect-video h-auto w-[calc(100%+40px)] max-w-none rounded-t-[14px] object-top max-[901px]:-mx-4 max-[901px]:-mt-4 max-[901px]:w-[calc(100%+32px)]";

/** The colours of the speakers in a dialogue. */
export const SPEAKERS: Record<string, string> = {
  A: "text-[#b4561e]",
  C: "text-[#7a3ea8]",
  D: "text-[#1e7a4f]",
  N: "text-muted",
};

/** A lesson of a list without a picture. A text of a later week of the course is shown closed. */
export function PlainLessonCard({
  title,
  details,
  score,
  locked,
  to,
}: {
  title: string;
  details: string;
  score: number | undefined;
  locked: boolean;
  to: Place;
}) {
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <AppCard className="*:flex-none [&:not([hidden])]:flex flex-col items-start gap-1.5">
      <h3 lang="de" dir="ltr" className="de m-0 font-latin text-[17px] font-bold">
        {title}
      </h3>
      <p className="mt-0 mb-1.5 flex flex-wrap gap-2 text-[14px] text-muted">
        {locked ? texts.locked : details}
        {!locked && <Done score={score} />}
      </p>
      <GoTo to={to} variant="soft">
        {texts.start}
      </GoTo>
    </AppCard>
  );
}

const ARTICLES: Record<string, string> = { der: "text-[#2563eb]", die: "text-[#dc2626]", das: "text-[#15803d]" };

/** Words with their meaning; the article has the colour it has everywhere in the course. */
export function WordGrid({ keeper, words }: { keeper: LessonKeeper; words: Word[] }) {
  const { language } = useLanguage();
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-2 p-0">
      {words.map(([german, arabic, english]) => {
        const [, article = "", noun = ""] = /^(der|die|das)\s+(.*)$/.exec(german) ?? [];
        return (
          <li
            key={german}
            className="flex items-center gap-2.5 rounded-xl border border-solid border-line bg-[#fbfcfe] px-2.5 py-[9px]"
          >
            <button
              type="button"
              data-say={german}
              aria-label={`${texts.say}: ${german}`}
              onClick={() => keeper.say(german, 0.9)}
              className="wcs grid size-[34px] min-h-0 flex-none cursor-pointer place-items-center rounded-full border-0 bg-[#eef1f6] p-0 text-navy hover:bg-gold"
            >
              <Volume2 aria-hidden className="size-[17px]" />
            </button>
            <span className="flex min-w-0 flex-col gap-0.5">
              <b lang="de" dir="ltr" className="de text-start font-latin text-[15px] wrap-anywhere">
                {article ? (
                  <>
                    <span className={ARTICLES[article]}>{article}</span> {noun}
                  </>
                ) : (
                  german
                )}
              </b>
              <span className="text-[13.5px] text-muted">{language === "ar" ? arabic : english}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function SaveWords({ keeper, words, onSaved }: { keeper: LessonKeeper; words: Word[]; onSaved?: () => void }) {
  const texts = useTexts(PRACTICE_TEXTS);
  const [saved, setSaved] = useState<number>();
  return (
    <p className="mt-0 flex flex-wrap items-center gap-2">
      <button
        type="button"
        data-saveall=""
        className="cursor-pointer rounded-[10px] border-0 bg-gold px-3.5 py-[9px] text-[14px] font-semibold text-deep hover:bg-gold-hover max-[901px]:min-h-11"
        onClick={() => {
          setSaved(keeper.saveWords(words));
          onSaved?.();
        }}
      >
        {texts.saveAll}
      </button>
      <span id="saR" role="status" className="text-[14px] text-muted">
        {saved !== undefined && `✓ ${texts.saved(saved)}`}
      </span>
    </p>
  );
}

export const Bar = ({ percent, label }: { percent: number; label: string }) => (
  <progress
    aria-label={label}
    value={percent}
    max={100}
    className="block h-1.5 w-full appearance-none overflow-hidden rounded-full border-0 bg-[#e4e9f2] [&::-moz-progress-bar]:bg-navy [&::-webkit-progress-bar]:bg-[#e4e9f2] [&::-webkit-progress-value]:bg-navy"
  />
);

const COMPARED = {
  right: "ok text-[#1e7a4f]",
  case: "no text-danger underline decoration-wavy",
  missing: "miss rounded bg-[#fff3f2] px-[3px] text-danger",
};

/** The sentence with the words that were written or said right. */
export function Comparison({ words, score }: { words: ComparedWord[]; score: number }) {
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <>
      {words.map(({ word, is }, place) => (
        <span key={place}>
          <span className={COMPARED[is]} title={is === "case" ? texts.caseHint : undefined}>
            {word}
          </span>{" "}
        </span>
      ))}
      <b className="font-sans">· {score}%</b>
    </>
  );
}

/** Walks through the sentences of a text one by one and counts the lesson at the end. */
export function useSentences(keeper: LessonKeeper, kind: LessonKind, level: string, lesson: string, count: number) {
  const [at, setAt] = useState(0);
  const results = useRef<{ score: number; answer: [string, string, boolean, string] }[]>([]);
  const [total, setTotal] = useState<number>();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (total !== undefined) heading.current?.focus();
  }, [total]);
  return {
    at,
    total,
    heading,
    keep: (sentence: string, given: string, score: number, right: boolean) => {
      results.current[at] = { score, answer: [sentence, given, right, sentence] };
    },
    next: () => {
      if (at + 1 < count) return setAt(at + 1);
      const done = results.current;
      const score = Math.round(done.reduce((sum, result) => sum + result.score, 0) / Math.max(1, done.length));
      keeper.mark(kind, lesson, Math.max(score, keeper.best(kind, lesson) ?? 0));
      keeper.keepAnswers(
        { k: kind, lv: level, id: lesson },
        score,
        done.map((result) => result.answer),
      );
      setTotal(score);
    },
  };
}

export const Finished = ({
  children,
  note,
  actions,
  heading,
}: {
  children: ReactNode;
  note?: string | undefined;
  actions: ReactNode;
  heading: React.Ref<HTMLHeadingElement>;
}) => (
  <AppCard className="fc mx-auto max-w-[560px] text-center">
    <span
      aria-hidden
      className="done-ic mx-auto mt-0 mb-0 grid size-14 place-items-center rounded-full bg-[#e8f7ee] text-[26px]/none text-[#1e7a4f]"
    >
      ✓
    </span>
    <h3 ref={heading} tabIndex={-1} className="my-3 text-[17px] font-bold outline-none">
      {children}
    </h3>
    {note && <p className="text-[14px] text-muted">{note}</p>}
    <div className="flex flex-wrap justify-center gap-2">{actions}</div>
  </AppCard>
);

/** Reads parts aloud and tells which sentence is being said. Leaving the page ends it. */
export function useReading(keeper: LessonKeeper) {
  const [current, setCurrent] = useState(-1);
  const stop = () => {
    keeper.stopSpeaking();
    setCurrent(-1);
  };
  return {
    current,
    stop,
    read: (parts: [string, string][], rate: number, onEnd?: () => void) =>
      keeper.sayParts(parts, rate, {
        onPart: setCurrent,
        onEnd: () => {
          setCurrent(-1);
          onEnd?.();
        },
      }),
  };
}

export const StopMark = () => <span aria-hidden className="size-2.5 rounded-[2px] bg-current" />;

export const CHIP = "chip m-0 rounded-full border border-solid border-line bg-[#f6f8fc] px-2.5 py-[5px] text-[14px]";

/** A speaking or writing task in a list. */
export function TaskCard({
  picture,
  tags,
  done,
  best,
  to,
  action,
  children,
}: {
  picture: string;
  tags: ReactNode;
  done: boolean;
  best?: string | undefined;
  to: Place;
  action: string;
  children: ReactNode;
}) {
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <AppCard className="pc *:flex-none [&:not([hidden])]:flex flex-col flex-nowrap items-start">
      <Picture src={picture} className={CARD_PICTURE} />
      <span className="flex flex-wrap items-center gap-1.5">
        {tags}
        {done && (
          <span className="rounded-md bg-[#e8f7ee] px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy">
            ✓ {best ?? <span className="sr-only">{texts.done}</span>}
          </span>
        )}
      </span>
      {children}
      <span className="mt-auto">
        <GoTo to={to} variant="soft">
          {action}
        </GoTo>
      </span>
    </AppCard>
  );
}

/** Points the student ticks alone; nobody else reads them. */
export const CheckBoxes = ({ points }: { points: string[] }) =>
  points.map((point) => (
    <label key={point} className="my-1 flex items-center gap-2 max-[901px]:min-h-9">
      <input type="checkbox" className="spCk size-4.5 flex-none accent-navy max-[901px]:size-6" />
      <span dir="auto">{point}</span>
    </label>
  ));

/** German words or phrases beside their meaning. */
export const Pairs = ({ pairs }: { pairs: { german: string; grammar?: string; meaning: string }[] }) => (
  <table className="vtab w-full border-collapse text-[15px]">
    <tbody>
      {pairs.map(({ german, grammar, meaning }) => (
        <tr key={german}>
          <td
            lang="de"
            dir="ltr"
            className="border-0 border-b border-solid border-line px-1.5 py-3 text-left align-top font-latin font-bold wrap-break-word"
          >
            {german} {grammar && <span className="text-[13px] font-normal text-muted">{grammar}</span>}
          </td>
          <td className="border-0 border-b border-solid border-line px-1.5 py-3 align-top">{meaning}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
