import { useState } from "react";
import { AppButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German } from "../student/parts";
import { type ExamTask, whyIn } from "./book";
import { EXERCISE, GERMAN, Hint, type PageProps, Part, PartTitle, RIGHT_LOOK, useListening, WRONG_LOOK } from "./parts";
import { BOOK_TEXTS } from "./texts";

/** A paragraph with its gaps: the number, or the word that was chosen. */
function Gapped({ text, wordIn }: { text: string; wordIn: (gap: string) => string }) {
  return text.split(/(\[\d+\])/).map((part, index) => {
    const gap = /^\[(\d+)\]$/.exec(part)?.[1];
    if (!gap) return part;
    const word = wordIn(gap);
    return (
      <b key={index} className="mx-0.5 rounded-md bg-[#e3ecff] px-1.5 py-0.5 whitespace-nowrap">
        {gap}
        {word && ` · ${word}`}
      </b>
    );
  });
}

function ExamQuestion({
  index,
  isGap,
  question: [label, options, right, why],
  chosen,
  checked,
  onChoose,
}: {
  index: number;
  isGap: boolean;
  question: ExamTask["q"][number];
  chosen: number | undefined;
  checked: boolean;
  onChoose: (option: number) => void;
}) {
  const texts = useTexts(BOOK_TEXTS).exam;
  const { language } = useLanguage();
  const lookOf = (option: number) => {
    if (checked && option === right) return `border-2 disabled:text-ink ${RIGHT_LOOK}`;
    if (checked && option === chosen) return `border-2 disabled:text-ink ${WRONG_LOOK}`;
    return option === chosen ? "border-navy bg-navy text-white" : "border-[#c6cfdd] bg-white text-ink";
  };
  return (
    <fieldset className={`m-0 p-0 ${EXERCISE}`} data-e={index}>
      <legend className="float-left mt-3 w-full p-0 text-[16px] font-semibold">
        {isGap ? `${texts.gap} ${label}` : <German>{`${index + 1}. ${label}`}</German>}
      </legend>
      <div className="clear-both flex flex-wrap gap-2 pt-2 [direction:ltr]">
        {options.map((option, place) => (
          <button
            key={option}
            type="button"
            lang="de"
            data-eo={place}
            aria-pressed={place === chosen}
            disabled={checked}
            onClick={() => onChoose(place)}
            className={`min-h-11 min-w-11 cursor-pointer rounded-xl border border-solid px-3.5 py-2 text-left font-latin text-[16px] disabled:cursor-default ${lookOf(place)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {checked && (
        <p className="mt-2 mb-0 text-[15px] text-muted">
          {chosen === right ? "✓" : "✗"} {whyIn(why, language)}
        </p>
      )}
    </fieldset>
  );
}

/** One part of an examination with our own text. It is extra practice: the chapter is finished without it. */
export function ExamTraining({ task, number, keeper }: Pick<PageProps, "number" | "keeper"> & { task: ExamTask }) {
  const texts = useTexts(BOOK_TEXTS).exam;
  const { check } = useTexts(BOOK_TEXTS);
  const listening = useListening(keeper);
  const [chosen, setChosen] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");
  const isHeard = task.lines.length > 0;
  const isGap = task.p.length > 0;
  function mark() {
    const open = task.q.filter((_, index) => chosen[index] === undefined).length;
    if (open) return setMessage(texts.missing(open));
    const rows = task.q.map(([label, options, right], index): [string, string, boolean, string] => [
      isGap ? `${texts.gap} ${label}` : label,
      options[chosen[index] ?? -1] ?? "",
      chosen[index] === right,
      options[right] ?? "",
    ]);
    const good = rows.filter(([, , right]) => right).length;
    setChecked(true);
    setMessage(texts.result(good, rows.length));
    const score = Math.max(1, Math.round((good / rows.length) * 100));
    keeper.keepAnswers({ k: "book", lv: "C1", id: `${number}-exam` }, score, rows);
  }
  function again() {
    setChosen({});
    setChecked(false);
    setMessage("");
  }
  const wordIn = (gap: string) => {
    const index = task.q.findIndex(([label]) => label === gap);
    return task.q[index]?.[1][chosen[index] ?? -1] ?? "";
  };
  return (
    <Part id="cbExam">
      <PartTitle>
        {texts.title}: <German>{task.t}</German>
      </PartTitle>
      <p className="mt-0 mb-1 text-[14px] text-muted">
        {texts.like} <span lang="de">{task.like}</span> · {texts.minutes(task.min)}
      </p>
      <p className="mt-0 font-semibold">{texts.tasks[task.k]}</p>
      {isGap && (
        <div lang="de" className={`text-[18px]/[1.8] ${GERMAN}`}>
          {task.p.map((paragraph) => (
            <p key={paragraph}>
              <Gapped text={paragraph} wordIn={wordIn} />
            </p>
          ))}
        </div>
      )}
      {isHeard && (
        <>
          {listening.buttons("cbEp", task.lines)}
          <p lang="de" className={`text-muted ${GERMAN}`}>
            {(task.b.length ? task.b.map(([letter, name]) => `${letter} ${name}`) : Object.values(task.who)).join(
              " · ",
            )}
          </p>
        </>
      )}
      {!isHeard && task.b.length > 0 && (
        <ul lang="de" className={`m-0 list-none p-0 ${GERMAN}`}>
          {task.b.map(([letter, text]) => (
            <li key={letter} className="mb-2 rounded-xl bg-soft px-3 py-2 leading-[1.6]">
              <b>{letter}</b> {text}
            </li>
          ))}
        </ul>
      )}
      {task.q.map((question, index) => (
        <ExamQuestion
          key={question[0]}
          index={index}
          isGap={isGap}
          question={question}
          chosen={chosen[index]}
          checked={checked}
          onChoose={(option) => {
            setChosen((before) => ({ ...before, [index]: option }));
            setMessage("");
          }}
        />
      ))}
      <p className="mt-3 mb-0 flex flex-wrap items-center gap-2">
        <AppButton variant={checked ? "soft" : "gold"} data-ec="" onClick={checked ? again : mark}>
          {checked ? texts.again : check}
        </AppButton>
        <b role="status">{message}</b>
      </p>
      {isHeard && checked && (
        <details className="mt-3">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold">{texts.showText}</summary>
          <div lang="de" className={GERMAN}>
            {task.lines.map(([speaker, text]) => (
              <p key={text}>
                <b>{task.who[speaker]}:</b> {text}
              </p>
            ))}
          </div>
        </details>
      )}
      <Hint>{texts.own}</Hint>
    </Part>
  );
}
