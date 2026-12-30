import { type Ref, useImperativeHandle, useMemo, useRef, useState } from "react";
import { appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import {
  type Answer,
  answerForServer,
  type Checked,
  isAnswered,
  isRight,
  type LessonKeeper,
  type LessonPlace,
  type NextStep,
  optionText,
  type Question,
} from "./lessons";
import { reloadOnce } from "./new-version";
import { NextStepButton } from "./next-step";
import { GoTo } from "./parts";
import { LESSON_TEXTS } from "./texts";

interface Marks {
  right: boolean[];
  keys: Checked["keys"];
}

export const OPTION =
  "o my-1.5 block min-h-12 w-full cursor-pointer rounded-[10px] border border-solid px-3.5 py-2.5 text-start font-latin text-[16px] text-ink";
/** How an answer looks: chosen, right or wrong. */
export const optionLook = (chosen: boolean, mark: "ok" | "no" | "") => {
  if (mark === "ok") return "ok border-2 border-[#1f8a56] bg-[#eff9f3]";
  if (mark === "no") return "no border-2 border-[#c8323f] bg-[#fff3f3]";
  return chosen ? "border-navy bg-[#f4f6fb] shadow-[inset_0_0_0_1px_var(--color-navy)]" : "border-[#c6cfdd] bg-white";
};

interface Shown {
  question: Question;
  answer: Answer;
  /** The server marks the lesson and keeps the answers until it is passed. */
  byServer: boolean;
  right: boolean | undefined;
  answerKey: NonNullable<Checked["keys"]>[number] | undefined;
  /** Changes the answer; it is told what stands there now, because two taps can come before the next drawing. */
  onAnswer: (change: (answer: Answer) => Answer) => void;
}

function Choices({ order, ...shown }: Shown & { order: number[] }) {
  const { question, answer, right, answerKey, onAnswer } = shown;
  const options =
    question.t === "rf"
      ? [
          { text: "Richtig", number: 0 },
          { text: "Falsch", number: 1 },
        ]
      : order.map((place) => {
          const option = question.o?.[place];
          return Array.isArray(option) ? { text: option[0], number: option[1] } : { text: option ?? "", number: place };
        });
  const isKey = (option: { text: string; number: number }) => {
    if (answerKey)
      return question.t === "rf" ? option.number === Number(answerKey.a) : option.text === String(answerKey.a);
    return question.a === option.number;
  };
  return options.map((option) => {
    const chosen = answer === option.number;
    const marked = right !== undefined;
    let mark: "ok" | "no" | "" = "";
    if (marked && (isKey(option) || (chosen && right))) mark = "ok";
    else if (marked && chosen) mark = "no";
    return (
      <button
        key={option.number}
        type="button"
        lang="de"
        dir="ltr"
        data-k={option.number}
        aria-pressed={chosen}
        className={`${OPTION} ${chosen ? "sel" : ""} ${optionLook(chosen, mark)}`}
        onClick={() => !marked && onAnswer(() => option.number)}
      >
        {option.text}
      </button>
    );
  });
}

function Ordering({ parts, ...shown }: Shown & { parts: [string, number][] }) {
  const { question, right, answerKey, onAnswer } = shown;
  const answer = Array.isArray(shown.answer) ? shown.answer : [];
  const marked = right !== undefined;
  const words = question.w !== undefined;
  const part = words ? "min-h-11 px-3.5 py-2" : "my-1 block w-full px-3 py-2.5 text-start";
  const button = (number: number, place: number | null) => {
    const mark = !marked || place === null ? "" : (shown.byServer ? right : number === place) ? "ok" : "no";
    return (
      <button
        type="button"
        lang="de"
        dir="ltr"
        data-k={number}
        className={`o cursor-pointer rounded-[10px] border border-solid font-latin text-[16px] text-ink ${part} ${optionLook(false, mark)}`}
        onClick={() => {
          if (marked) return;
          onAnswer((now) => {
            const others = Array.isArray(now) ? now.filter((other) => other !== number) : [];
            return place === null ? [...others, number] : others;
          });
        }}
      >
        {optionText(question, number)}
      </button>
    );
  };
  const ownKey = shown.byServer ? undefined : question.o?.map((_, number) => optionText(question, number));
  const solution = answerKey ? (answerKey.a as string[]) : ownKey;
  return (
    <>
      <ol
        dir="ltr"
        className={`ordA my-1.5 text-left ${words ? "flex min-h-[60px] list-none flex-wrap gap-1.5 rounded-xl border-2 border-dashed border-[#c9d3e4] bg-[#f7f9fd] p-2" : "min-h-5 ps-[22px]"}`}
      >
        {answer.map((number, place) => (
          <li key={number}>{button(number, place)}</li>
        ))}
      </ol>
      <div
        dir="ltr"
        className={`ordP ${words ? "flex flex-wrap gap-1.5 pt-2.5 empty:hidden" : "border-0 border-t border-dashed border-line pt-1"}`}
      >
        {parts
          .filter(([, number]) => !answer.includes(number))
          .map(([, number]) => (
            <span key={number} className={words ? "" : "block"}>
              {button(number, null)}
            </span>
          ))}
      </div>
      {marked && solution && (
        <ol
          lang="de"
          dir="ltr"
          className={`x ordR text-left font-latin ${words ? "flex list-none flex-wrap gap-x-1.5 p-0 font-bold" : ""}`}
        >
          {solution.map((text, place) => (
            <li key={place}>{text}</li>
          ))}
        </ol>
      )}
    </>
  );
}

function OneQuestion({
  number,
  order,
  parts,
  ...shown
}: Shown & { number: number; order: number[]; parts: [string, number][] }) {
  const { question, right, answerKey, byServer } = shown;
  const { language } = useLanguage();
  const texts = useTexts(LESSON_TEXTS).quiz;
  const ordering = question.t === "order";
  const writing = question.t === "gap";
  const meaning = question.w !== undefined && question.m;
  const why = answerKey?.x ?? question.x;
  return (
    <div
      className={`qz card mb-2.5 rounded-[14px] border-solid bg-white p-5 max-[901px]:p-4 ${right === undefined ? "" : "done"}`}
      data-order={ordering ? 1 : undefined}
      data-rf={question.t === "rf" ? 1 : undefined}
      data-gap={writing ? 1 : undefined}
      data-a={ordering || byServer ? undefined : question.a}
    >
      <div
        dir={meaning && language === "ar" ? "rtl" : ordering && !meaning ? undefined : "ltr"}
        className="qn mb-2 text-start font-latin text-[17px] leading-[1.55] font-semibold"
      >
        {number}.{" "}
        {meaning ? (
          <>
            «{language === "ar" ? meaning.ar : meaning.en}»
            <small className="mt-1 block text-[13px] font-medium text-muted">{texts.build}</small>
          </>
        ) : (
          (question.q ?? texts.order)
        )}
      </div>
      {ordering && <Ordering parts={parts} {...shown} />}
      {writing && <Writing {...shown} />}
      {!ordering && !writing && <Choices order={order} {...shown} />}
      {right !== undefined && why && (
        <div className={`x mt-1 text-[14px] text-muted ${answerKey?.x ? "xs" : ""}`}>{why[language] ?? why.en}</div>
      )}
    </div>
  );
}

/** The form is written, not chosen: no option gives it away. */
function Writing(shown: Shown) {
  const { question, answer, right, answerKey, onAnswer } = shown;
  const texts = useTexts(LESSON_TEXTS).quiz;
  const marked = right !== undefined;
  const look = marked ? optionLook(true, right ? "ok" : "no") : "border-[#8b9bb5] bg-white focus:border-navy";
  const solution = answerKey ? String(answerKey.a) : shown.byServer ? "" : optionText(question, 0);
  return (
    <>
      <input
        type="text"
        lang="de"
        dir="ltr"
        aria-label={texts.write}
        placeholder={texts.write}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={60}
        readOnly={marked}
        value={typeof answer === "string" ? answer : ""}
        onChange={(event) => {
          const text = event.target.value;
          onAnswer(() => text);
        }}
        className={`gapin my-1.5 block min-h-12 w-full max-w-90 rounded-[10px] border border-solid px-3.5 py-2.5 text-left font-latin text-[16px] text-ink ${look}`}
      />
      {marked && !right && solution && (
        <div dir="ltr" className="gaps text-left font-latin">
          ✓ <b lang="de">{solution}</b>
        </div>
      )}
    </>
  );
}

interface QuizProps {
  /** The name of the quiz on the page; the places of the answers depend on it. */
  name: string;
  questions: Question[];
  place: LessonPlace;
  byServer: boolean;
  keeper: LessonKeeper;
  /** After marking: the score in percent, and whether that is enough. */
  onScore: (score: number, pass: boolean) => void;
  /** For a film that asks the same questions while it runs. */
  ref?: Ref<QuizHandle>;
}

export interface QuizHandle {
  /** Chooses an answer by its text. */
  choose: (question: number, option: string) => void;
  handIn: () => void;
}

interface Result {
  text: string;
  /** Unset while the answers are not marked. */
  pass?: boolean;
  next?: { step: NextStep } | Checked["next"];
}

/** The questions of a lesson. Lessons of a running course are marked by the server; the others here. */
export function Quiz({ name, questions, place, byServer, keeper, onScore, ref }: QuizProps) {
  const { language } = useLanguage();
  const texts = useTexts(LESSON_TEXTS).quiz;
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [marks, setMarks] = useState<Marks | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [checking, setChecking] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => {
    const choices = questions.map((question) =>
      question.t === "rf" || question.t === "order" || question.t === "gap"
        ? { o: [] }
        : { o: question.o ?? [], a: byServer ? undefined : question.a },
    );
    const mixed = keeper.orderOf(choices, name);
    return questions.map((question, index) => ({
      // without the key the server has already spread the right answers
      order: byServer ? (question.o ?? []).map((_, place) => place) : (mixed[index] ?? []),
      parts:
        question.t === "order"
          ? keeper.shuffled(
              (question.o ?? []).map((_, number) => optionText(question, number)),
              name + index,
            )
          : [],
    }));
  }, [questions, name, byServer, keeper]);

  function finish(right: boolean[], keys: Checked["keys"], shown: Result, score: number) {
    setMarks({ right, keys });
    setResult(shown);
    onScore(score, !!shown.pass);
    const { k, lv, id } = place;
    dispatchEvent(new CustomEvent("dd:quiz", { detail: { k, lv, id, score, pass: shown.pass } }));
  }

  function checkHere() {
    const right = questions.map((question, index) => isRight(question, answers[index]));
    const good = right.filter(Boolean).length;
    const score = Math.round((good / questions.length) * 100);
    const pass = good / questions.length >= 0.8;
    keeper.keepAnswers(
      place,
      score,
      questions.map((question, index) => {
        const text = (answer: Answer) =>
          typeof answer === "string"
            ? answer
            : Array.isArray(answer)
              ? answer.map((number) => optionText(question, number)).join(" / ")
              : answer === undefined
                ? ""
                : question.t === "rf"
                  ? (["Richtig", "Falsch"][answer] ?? "")
                  : optionText(question, answer);
        const all =
          question.t === "order"
            ? question.o?.map((_, number) => number)
            : question.t === "gap"
              ? optionText(question, 0)
              : question.a;
        const asked =
          question.m && question.w !== undefined ? (language === "ar" ? question.m.ar : question.m.en) : question.q;
        return [asked ?? texts.order, text(answers[index]), right[index] ?? false, text(all)];
      }),
    );
    const step = score >= 80 ? keeper.nextStep(place) : null;
    finish(
      right,
      undefined,
      { text: `${pass ? "✓" : "✗"} ${texts.result(good, questions.length)}`, pass, next: step ? { step } : undefined },
      score,
    );
  }

  async function askServer() {
    setChecking(true);
    setResult({ text: "…" });
    const body = {
      lv: place.lv,
      k: place.k,
      id: place.id,
      version: place.version,
      ans: questions.map((question, index) => answerForServer(question, answers[index])),
      lang: language,
    };
    const checked: Checked = await fetch("/api/me/course/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((response) => response.json() as Promise<Checked>)
      .catch(() => ({}));
    setChecking(false);
    if (checked.error === "quiz_version") return setResult({ text: reloadOnce() ? texts.newVersion : texts.reload });
    if (!checked.ok) {
      const minutes = Math.max(1, Math.ceil((checked.wait_ms ?? 0) / 60_000));
      const reasons: Record<string, string> = { tries: texts.tries(minutes), locked: keeper.lockText(checked.lock) };
      return setResult({ text: reasons[checked.error ?? ""] ?? texts.error });
    }
    const pass = !!checked.pass;
    const score = checked.score ?? 0;
    if (pass) keeper.passed(place.lv, checked);
    const step = pass ? keeper.nextStep(place) : null;
    const passed = step ? texts.passed(score) : texts.unlocked(score);
    finish(
      questions.map((_, index) => !!checked.res?.[index]),
      checked.keys,
      {
        text: `${pass ? "✓" : "✗"} ${texts.result(checked.right ?? 0, checked.n ?? 0)} · ${pass ? passed : texts.failed(score)}`,
        pass,
        next: step ? { step } : pass ? checked.next : undefined,
      },
      score,
    );
  }

  function check() {
    if (marks) {
      setMarks(null);
      setResult(null);
      setAnswers({});
      return;
    }
    if (questions.some((_, index) => isAnswered(answers[index]))) return byServer ? void askServer() : checkHere();
    setResult({ text: texts.first });
    box.current?.querySelector(".qz")?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  useImperativeHandle(ref, () => ({
    choose: (number, text) => {
      const question = questions[number];
      const option = question?.o?.findIndex((_, place) => optionText(question, place) === text) ?? -1;
      if (option >= 0 && !marks) setAnswers((before) => ({ ...before, [number]: option }));
    },
    handIn: () => {
      if (!marks && !checking) check();
      box.current?.querySelector("[data-qcheck]")?.scrollIntoView({ block: "center", behavior: "smooth" });
    },
  }));

  return (
    <div ref={box} id={`qz-${name}`} data-srv={byServer ? 1 : undefined}>
      {byServer && <p className="mt-0 text-[14px] text-muted">{texts.need}</p>}
      {questions.map((question, index) => (
        <OneQuestion
          key={index}
          number={index + 1}
          question={question}
          byServer={byServer}
          answer={answers[index]}
          right={marks?.right[index]}
          answerKey={marks?.keys?.[index] ?? undefined}
          order={layout[index]?.order ?? []}
          parts={layout[index]?.parts ?? []}
          onAnswer={(change) => setAnswers((before) => ({ ...before, [index]: change(before[index]) }))}
        />
      ))}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          data-qcheck={name}
          data-again={marks ? 1 : undefined}
          disabled={checking}
          className={appButton(marks && result?.pass ? "soft" : "gold")}
          onClick={check}
        >
          {marks ? texts.again : texts.check}
        </button>
        <b className="qres" role="status">
          {result?.text}
        </b>
        {result?.next && (
          <span className="cnext">
            <WayOn next={result.next} />
          </span>
        )}
      </div>
    </div>
  );
}

function WayOn({ next }: { next: NonNullable<Result["next"]> }) {
  const texts = useTexts(LESSON_TEXTS).quiz;
  if ("step" in next) return <NextStepButton step={next.step} />;
  if (next.k === "hw")
    return (
      <button type="button" data-go="hw" className={appButton("gold")}>
        {texts.homework}
      </button>
    );
  return <GoTo to={next.go}>{texts.next}</GoTo>;
}
