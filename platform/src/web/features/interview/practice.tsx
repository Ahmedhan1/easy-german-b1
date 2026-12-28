import { useRef, useState } from "react";
import { appButton, appInput } from "../../app/ui";
import { useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { German, Pill } from "../student/parts";
import { adviceFor, type Bank, checklistFor, followUpTo, measure, type Question, type Track } from "./interview";
import { SayButton, Tick, useTranslated } from "./parts";
import { INTERVIEW_TEXTS } from "./texts";

function Checklist({ question }: { question: Question }) {
  const texts = useTexts(INTERVIEW_TEXTS).practice;
  const [done, setDone] = useState<string[]>([]);
  return (
    <fieldset className="my-3 min-w-0 rounded-xl border border-solid border-[#b8d4ca] bg-[#f1faf5] px-4 py-2">
      <legend>{texts.yourself}</legend>
      <div dir="ltr" lang="de" className="font-latin">
        {checklistFor(question).map((item) => (
          <Tick
            key={item}
            checked={done.includes(item)}
            onChange={(on) => setDone(on ? [...done, item] : done.filter((one) => one !== item))}
          >
            {item}
          </Tick>
        ))}
      </div>
    </fieldset>
  );
}

/** What the draft contains and lacks; the browser works it out alone. */
function Review({
  draft,
  question,
  track,
  bank,
  keeper,
}: {
  draft: string;
  question: Question;
  track: Track;
  bank: Bank;
  keeper: LessonKeeper;
}) {
  const inLanguage = useTranslated();
  const { practice: texts, listen, words } = useTexts(INTERVIEW_TEXTS);
  const found = measure(draft, question, { speechMs: 0 });
  const followUp = found.words ? followUpTo(found, question) : undefined;
  const followUpText = followUp && bank.live.follow[track.iv.voice][followUp];
  return (
    <>
      <p>
        <b>{words(found.words)}</b> · {texts.advice[adviceFor(found, question)]}
      </p>
      <p>{inLanguage(question.tip)}</p>
      <Checklist question={question} />
      {followUpText && (
        <p>
          {texts.followUp} · <German>{followUpText}</German>{" "}
          <SayButton keeper={keeper} text={followUpText} voice={track.iv.voice} rate={0.9} className="ivFollow">
            {listen}
          </SayButton>
        </p>
      )}
      <small className="text-[13.6px]">{texts.usefulWords}</small>
      <div dir="ltr" lang="de" className="my-1 flex flex-wrap gap-2">
        {question.kw.map((word) => (
          <Pill key={word}>
            {found.keyPoints.includes(word) && "✓ "}
            {word}
          </Pill>
        ))}
      </div>
      <details>
        <summary className="cursor-pointer py-2 font-bold">{texts.compare}</summary>
        <p dir="ltr" lang="de" className="font-latin">
          {question.model}
        </p>
        <SayButton keeper={keeper} text={question.model}>
          {listen}
        </SayButton>
      </details>
    </>
  );
}

/** One question in writing. Nothing of it goes to the server or counts for a score. */
export function Practice({
  track,
  bank,
  keeper,
  start = 0,
  recommended = false,
}: {
  track: Track;
  bank: Bank;
  keeper: LessonKeeper;
  start?: number;
  /** After an interview: its weakest answer. */
  recommended?: boolean;
}) {
  const inLanguage = useTranslated();
  const { practice: texts } = useTexts(INTERVIEW_TEXTS);
  const [number, setNumber] = useState(start);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [reviewed, setReviewed] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const question = track.q[number];
  if (!question) return null;
  const draft = drafts[question.id] ?? "";
  const show = (next: number) => {
    keeper.stopSpeaking();
    setNumber(next);
    setReviewed(false);
  };
  return (
    <details className="card ivDrill my-3.5 rounded-[14px] border-0 border-s-4 border-solid border-gold bg-white p-5 shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[900px]:p-4 print:hidden">
      <summary className="cursor-pointer py-2 font-bold">{recommended ? texts.recommended : texts.title}</summary>
      <p className="text-muted">{texts.about}</p>
      <select
        dir="ltr"
        lang="de"
        aria-label={texts.title}
        value={number}
        onChange={({ target }) => show(target.selectedIndex)}
        className={`${appInput} my-3.5 font-latin`}
      >
        {track.q.map(({ id, de }, place) => (
          <option key={id} value={place}>
            {place + 1}. {de}
          </option>
        ))}
      </select>
      <h3 dir="ltr" lang="de" className="mb-2 font-latin text-[17px] font-bold">
        {question.de}
      </h3>
      <p>{inLanguage(question.t)}</p>
      <SayButton keeper={keeper} text={question.de} voice={track.iv.voice} rate={0.8} className="ivSlow">
        {texts.slowly}
      </SayButton>
      {question.starter && (
        <p className="ivStarter text-[14px] wrap-anywhere">
          {texts.start} · <German>{question.starter}</German>
        </p>
      )}
      <textarea
        ref={field}
        dir="ltr"
        lang="de"
        rows={4}
        maxLength={1500}
        autoComplete="off"
        spellCheck={false}
        aria-label={question.de}
        value={draft}
        onChange={({ target }) => {
          setDrafts({ ...drafts, [question.id]: target.value });
          setReviewed(false);
        }}
        className={`${appInput} my-3.5 block font-latin`}
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`ivCheck ${appButton("navy")}`} onClick={() => setReviewed(true)}>
          {texts.check}
        </button>
        <button
          type="button"
          className={`ivNext ${appButton("soft")}`}
          onClick={() => {
            show((number + 1) % track.q.length);
            field.current?.focus();
          }}
        >
          {texts.next}
        </button>
      </div>
      <div role="status">
        {reviewed && (
          <Review key={question.id} draft={draft} question={question} track={track} bank={bank} keeper={keeper} />
        )}
      </div>
    </details>
  );
}
