import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTexts } from "../lib/language";
import { readText, writeText } from "../lib/storage";
import { burst } from "./effects";
import type { Gap } from "./quick-task-words";
import type { Line } from "./story";
import { useStoryText } from "./use-story-text";

const TEXTS = {
  ar: {
    gap: "اسمع الجملة واختر الكلمة الناقصة",
    heard: "ماذا سمعت؟",
    ok: "صحيح!",
    rightWord: "الكلمة الصحيحة",
    rightMeaning: "المعنى الصحيح",
    again: "اسمع مرة أخرى",
    next: "التالي",
  },
  en: {
    gap: "Listen and choose the missing word",
    heard: "What did you hear?",
    ok: "Correct!",
    rightWord: "The right word",
    rightMeaning: "The right meaning",
    again: "Listen again",
    next: "Next",
  },
  de: {
    gap: "Hör zu und wähle das fehlende Wort",
    heard: "Was hast du gehört?",
    ok: "Richtig!",
    rightWord: "Das richtige Wort",
    rightMeaning: "Die richtige Bedeutung",
    again: "Noch einmal hören",
    next: "Weiter",
  },
};

/** Players can switch the quick questions off. */
const SWITCH = "arc_asks";
export const hasQuickTasks = () => readText(() => localStorage, SWITCH) !== "0";
export const setQuickTasks = (on: boolean) => writeText(() => localStorage, SWITCH, on ? "1" : "0");

/** The key press that went on to this question must not answer it. */
const LOCKED_MS = 400;

interface TaskProps {
  /** Plays the line again. */
  onReplay: () => void;
  onAnswer: (isRight: boolean) => void;
  onDone: () => void;
}

function QuickTask({
  title,
  wrongLabel,
  options,
  right,
  isGerman = false,
  question,
  solution,
  onReplay,
  onAnswer,
  onDone,
}: TaskProps & {
  title: string;
  wrongLabel: string;
  options: string[];
  right: string;
  isGerman?: boolean;
  question: (isAnswered: boolean) => ReactNode;
  solution: ReactNode;
}) {
  const texts = useTexts(TEXTS);
  const [given, setGiven] = useState<string>();
  const [shownAt] = useState(() => performance.now());
  const box = useRef<HTMLDivElement>(null);
  const isAnswered = given !== undefined;
  useEffect(() => {
    box.current?.querySelector<HTMLElement>(isAnswered ? ".act-n" : ".act-b")?.focus({ preventScroll: true });
  }, [isAnswered]);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset cannot be a flex row in every browser
    <div ref={box} className="act-ask" role="group" aria-label={title}>
      <div className="act-h">
        <b>{title}</b>
        <button type="button" className="act-re" aria-label={texts.again} onClick={onReplay}>
          🔊
        </button>
      </div>
      {question(isAnswered)}
      <div className="act-o">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`act-b ${isAnswered && option === right ? "good" : ""} ${option === given && given !== right ? "bad" : ""}`}
            {...(isGerman ? { lang: "de", dir: "ltr" } : { dir: "auto" })}
            disabled={isAnswered}
            onClick={(event) => {
              const byKey = event.detail === 0;
              if (byKey && performance.now() - shownAt < LOCKED_MS) return;
              setGiven(option);
              onAnswer(option === right);
              if (option === right) burst(event.currentTarget);
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="act-r" role="status">
        {given === right && texts.ok}
        {isAnswered && given !== right && (
          <>
            {wrongLabel}: <bdi lang={isGerman ? "de" : undefined}>{right}</bdi>
          </>
        )}
      </p>
      {isAnswered && (
        <>
          <div className="act-v">{solution}</div>
          <button type="button" className="abtn act-n" data-an onClick={onDone}>
            {texts.next} ▸
          </button>
        </>
      )}
    </div>
  );
}

export function GapTask({ gap, line, ...task }: TaskProps & { gap: Gap; line: Line }) {
  const texts = useTexts(TEXTS);
  const { meaning } = useStoryText();
  return (
    <QuickTask
      {...task}
      title={texts.gap}
      wrongLabel={texts.rightWord}
      options={gap.options}
      right={gap.word}
      isGerman
      question={(isAnswered) => (
        <p className="act-l" lang="de" dir="ltr">
          {gap.before}
          {isAnswered ? (
            <span className="act-g in">{gap.word}</span>
          ) : (
            <span className="act-g" role="img" aria-label="…">
              {"\u00a0".repeat(Math.min(14, gap.word.length + 3))}
            </span>
          )}
          {gap.after}
        </p>
      )}
      solution={
        <p className="act-tr" dir="auto">
          {meaning(line)}
        </p>
      }
    />
  );
}

const BARS = Array.from({ length: 18 }, (_, i) => i);

export function HearingTask({ meanings, line, ...task }: TaskProps & { meanings: string[]; line: Line }) {
  const texts = useTexts(TEXTS);
  const { meaning } = useStoryText();
  return (
    <QuickTask
      {...task}
      title={texts.heard}
      wrongLabel={texts.rightMeaning}
      options={meanings}
      right={meaning(line)}
      question={() => (
        <div className="act-w" aria-hidden="true">
          {BARS.map((bar) => (
            <i key={bar} />
          ))}
        </div>
      )}
      solution={
        <p className="act-l" lang="de" dir="ltr">
          {line.de}
        </p>
      }
    />
  );
}
