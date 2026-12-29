import { ArrowRight, Clock } from "lucide-react";
import { type ReactNode, useEffect, useEffectEvent, useState } from "react";
import { Button } from "../../components/button";
import { useTexts } from "../../lib/language";
import type { Question } from "./question-path";
import { PLACEMENT_TEXTS } from "./texts";

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export const PlacementCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`tcard rounded-[20px] border border-line bg-white p-7 shadow-card ${className}`}>{children}</div>
);

export const EYEBROW =
  "eyebrow mb-2.5 block text-[13.5px]/[1.7] font-bold tracking-normal text-danger uppercase [font-family:inherit]";

/** The time for a part of the test; it goes on while the questions change. */
export function PartClock({ seconds, onEnd }: { seconds: number; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds);
  const end = useEffectEvent(onEnd);
  useEffect(() => {
    // against the wall clock: timers of a page in the background run late
    const until = Date.now() + seconds * 1000;
    const timer = setInterval(() => {
      const rest = Math.max(0, Math.round((until - Date.now()) / 1000));
      setLeft(rest);
      if (rest) return;
      clearInterval(timer);
      end();
    }, 500);
    return () => clearInterval(timer);
  }, [seconds]);
  return (
    <b id="clock" className={left < 60 ? "text-danger" : ""}>
      {minutes(left)}
    </b>
  );
}

interface StepProps {
  part: number;
  title: string;
  task: ReactNode;
  clock: ReactNode;
  /** Changes with every step: the page goes back to its top. */
  step: string | number;
  children: ReactNode;
}

export function Step({ part, title, task, clock, step, children }: StepProps) {
  const texts = useTexts(PLACEMENT_TEXTS);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [part, step]);
  return (
    <>
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <ol className="flex flex-wrap gap-1.5">
          {texts.parts.map((name, index) => (
            <li
              key={name}
              aria-current={index === part ? "step" : undefined}
              className={`rounded-full px-2.5 py-[5px] text-[13px] font-bold ${
                index < part
                  ? "bg-[#e3f5ec] text-success"
                  : index === part
                    ? "bg-navy text-white"
                    : "bg-[#e9ecf4] text-muted"
              }`}
            >
              {index + 1}. {name}
            </li>
          ))}
        </ol>
        <div
          dir="ltr"
          className="flex items-center gap-1.5 rounded-[10px] border border-line bg-white px-3 py-1 font-latin text-[18px] font-bold"
        >
          <Clock aria-hidden className="size-5" /> {clock}
        </div>
      </div>
      <PlacementCard>
        <h1 className={EYEBROW}>{title}</h1>
        <p className="mb-4 text-muted">{task}</p>
        {children}
      </PlacementCard>
    </>
  );
}

export const NextButton = ({ children }: { children?: ReactNode }) => {
  const { next } = useTexts(PLACEMENT_TEXTS);
  return (
    <Button id="nx" type="submit" variant="navy" className="w-full">
      {children ?? next}
      <ArrowRight aria-hidden className="size-5 rtl:-scale-x-100" />
    </Button>
  );
};

/** German text to read, or a task. */
export const GermanText = ({ children }: { children: ReactNode }) => (
  <div
    dir="ltr"
    lang="de"
    className="my-2.5 rounded-xl bg-[#f3f5fa] px-[18px] py-4 text-left font-latin text-[17px]/[1.7] whitespace-pre-line"
  >
    {children}
  </div>
);

interface QuestionFormProps {
  questions: Question[];
  numbered?: boolean;
  onAnswers: (chosen: (number | null)[]) => void;
}

/** Give it a key that changes with the questions. */
export function QuestionForm({ questions, numbered, onAnswers }: QuestionFormProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        onAnswers(questions.map((_, index) => (form.has(`q${index}`) ? Number(form.get(`q${index}`)) : null)));
      }}
    >
      {questions.map((question, index) => (
        <fieldset key={question.q} dir="ltr" lang="de" className="qq border-b border-dashed border-line py-3.5">
          <legend className="qt float-left mb-2 w-full text-left font-latin text-[19px] font-semibold">
            {numbered && `${index + 1}. `}
            {question.q.split("___").map((part, place) => (
              <span key={place}>
                {place > 0 && <u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>}
                {part}
              </span>
            ))}
          </legend>
          <div className="clear-both flex flex-wrap gap-2">
            {question.order.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-line bg-white px-3.5 py-[9px] font-latin text-[17px] has-checked:border-gold has-checked:bg-[#fff6d6] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2f6feb]"
              >
                <input type="radio" name={`q${index}`} value={option} className="accent-navy max-[901px]:size-6" />
                {question.o[option]}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="mt-1">
        <NextButton />
      </div>
    </form>
  );
}

export const Warning = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p id={id} role="alert" className="mt-2.5 mb-2.5 font-semibold text-danger">
    {children}
  </p>
);
