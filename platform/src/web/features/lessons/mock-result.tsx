import { Check, ClipboardList, Mic, PenLine, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { German } from "../student/parts";
import {
  heard,
  MARKED,
  type MockExam,
  type MockQuestion,
  type MockSheet,
  resultOf,
  TARGET,
  wordsIn,
} from "./mock-exam";
import { BackTo, Explanation, GoTo } from "./parts";
import { HEADING } from "./practice-parts";
import { MOCK_TEXTS } from "./texts-exam-training";

interface TickListProps {
  prefix: string;
  points: string[];
  ticked: Record<string, boolean>;
  onTick: (point: string, on: boolean) => void;
}

/** Points the student goes through alone; the ticks are kept with the exam. */
export const TickList = ({ prefix, points, ticked, onTick }: TickListProps) =>
  points.map((point, index) => {
    const name = `${prefix}${index}`;
    return (
      <label key={name} className="flex items-center gap-2 py-1 max-[900px]:min-h-9">
        <input
          type="checkbox"
          data-chk={name}
          checked={ticked[name] ?? false}
          onChange={(event) => onTick(name, event.target.checked)}
          className="size-4.5 flex-none accent-navy max-[900px]:size-6"
        />
        <German>{point}</German>
      </label>
    );
  });

const ticksOf = (sheet: MockSheet, prefix: string, points: string[]) =>
  points.filter((_, index) => sheet.chk[`${prefix}${index}`]).length;

interface MockResultProps {
  sheet: MockSheet;
  exam: MockExam;
  heading: ReactNode;
  onTick: TickListProps["onTick"];
  onAgain: () => void;
  /** The number of the next exam, and what happens before it is opened. */
  next?: number;
  onNext?: () => void;
}

export function MockResult({ sheet, exam, heading, onTick, onAgain, next, onNext }: MockResultProps) {
  const texts = useTexts(MOCK_TEXTS);
  const { parts, total, reached } = resultOf(sheet, exam);
  const { writing, speaking, dialogues } = exam;
  const played = heard(sheet, exam);
  const words = wordsIn(sheet.text);
  const enough = words >= writing.words[0] / 2;
  return (
    <>
      <ViewTitle action={<BackTo to={["prep", sheet.lv]} />}>
        {texts.result} {heading}
      </ViewTitle>
      <AppCard className="center mb-3 text-center">
        <h2 className="mt-0">{reached ? texts.reached : texts.practise}</h2>
        <div className={`font-latin text-[56px] leading-[1.2] font-black ${reached ? "text-success" : "text-danger"}`}>
          {total}%
        </div>
        <p className="mt-0 mb-1.5 font-bold">{texts.marked}</p>
        <p className="m-0 text-[14px] text-muted">{texts.target(sheet.lv)}</p>
        <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3.5 text-start">
          {MARKED.map((module) => (
            <ModuleCard key={module} module={module}>
              <b
                className={`block font-latin text-[26px] leading-[1.4] font-extrabold ${parts[module] >= TARGET ? "text-success" : "text-danger"}`}
              >
                {parts[module]}%
              </b>
              <small className="block text-muted">
                {texts.automatic}
                {module === "Hören" && played < dialogues.length && (
                  <b className="text-danger"> · {texts.notHeard(played, dialogues.length)}</b>
                )}
              </small>
            </ModuleCard>
          ))}
          <OpenModule
            module="Schreiben"
            there={
              words ? `${enough ? texts.written : texts.short} · ${texts.words(words, ...writing.words)}` : texts.noText
            }
            marking={enough}
            ticked={
              words > 0 && writing.check.length > 0
                ? texts.ticked(ticksOf(sheet, "w", writing.check), writing.check.length)
                : ""
            }
          />
          {speaking && (
            <OpenModule
              module="Sprechen"
              there={sheet.rec ? texts.recorded : texts.notRecorded}
              marking={!!sheet.rec}
              ticked={
                sheet.rec && speaking.check.length > 0
                  ? texts.ticked(ticksOf(sheet, "s", speaking.check), speaking.check.length)
                  : ""
              }
            />
          )}
        </div>
        <p className="mt-3 mb-0 text-[14px]">{texts.open}</p>
        <div className="mt-3.5 flex flex-wrap justify-center gap-2">
          <AppButton id="mkNew" variant="gold" onClick={onAgain}>
            {texts.retry}
          </AppButton>
          {next && (
            <GoTo id="mkNext" variant="navy" to={["prep", sheet.lv, `mock${next}`]} onClick={onNext}>
              {texts.number(next)}
            </GoTo>
          )}
        </div>
      </AppCard>

      <AppCard id="mkSelf" className="mb-3">
        <CardTitle>
          <PenLine aria-hidden className="size-5" /> <German>Schreiben</German> – {texts.self}
        </CardTitle>
        <p className="mt-0 text-[14px] text-muted">{texts.selfHow}</p>
        <TickList prefix="w" points={writing.check} ticked={sheet.chk} onTick={onTick} />
        <details className="mt-2">
          <summary className="cursor-pointer max-[900px]:py-2">{texts.model}</summary>
          <p lang="de" dir="ltr" className="de mt-1.5 mb-0 text-left font-latin whitespace-pre-wrap">
            {writing.model}
          </p>
        </details>
        {sheet.text.trim() !== "" && <SendToTrainer sheet={sheet} exam={exam} />}
      </AppCard>
      {speaking && (
        <AppCard className="mb-3">
          <CardTitle>
            <Mic aria-hidden className="size-5" /> <German>Sprechen</German> – {texts.self}
          </CardTitle>
          <TickList prefix="s" points={speaking.check} ticked={sheet.chk} onTick={onTick} />
        </AppCard>
      )}

      <h3 className={`${HEADING} flex items-center gap-1.5`}>
        <ClipboardList aria-hidden className="size-5" /> {texts.review}
      </h3>
      {MARKED.map((module) => (
        <AppCard key={module} className="mb-3">
          <CardTitle>
            <German>{module}</German>
          </CardTitle>
          {exam.questions
            .filter((question) => question.module === module)
            .map((question, index) => (
              <Review key={question.key} question={question} number={index + 1} answer={sheet.ans[question.key]} />
            ))}
        </AppCard>
      ))}
    </>
  );
}

const ModuleCard = ({ module, children }: { module: keyof typeof MOCK_TEXTS.en.modules; children: ReactNode }) => (
  <div className="card rounded-[14px] border border-solid border-line bg-white p-4">
    <German className="font-bold">{module}</German>{" "}
    <small className="text-muted">· {useTexts(MOCK_TEXTS).modules[module]}</small>
    {children}
  </div>
);

/** Writing and speaking: what is there, never a number. A tick in the list is no mark. */
function OpenModule({
  module,
  there,
  marking,
  ticked,
}: {
  module: "Schreiben" | "Sprechen";
  there: string;
  /** There is something a trainer can mark. */
  marking: boolean;
  ticked: string;
}) {
  const texts = useTexts(MOCK_TEXTS);
  return (
    <ModuleCard module={module}>
      <b className="mt-1.5 mb-0.5 block">{there}</b>
      <small className="block text-muted">
        {marking && texts.notMarked}
        {marking && ticked && " · "}
        <span data-ck={module} role="status">
          {ticked}
        </span>
      </small>
    </ModuleCard>
  );
}

function Review({ question, number, answer }: { question: MockQuestion; number: number; answer: number | undefined }) {
  const { language } = useLanguage();
  const texts = useTexts(MOCK_TEXTS);
  const right = answer === question.a;
  const Icon = right ? Check : X;
  const why = question.x?.[language] ?? question.x?.en;
  return (
    <div data-review className="border-0 border-t border-solid border-line py-2">
      <b>{number}.</b> <German>{question.q}</German>
      <br />
      <span className={right ? "ok text-success" : "err text-danger"}>
        <Icon aria-hidden className="inline size-4" /> {texts.yours}:{" "}
        {answer === undefined ? <i>{texts.none}</i> : <German>{question.o[answer]}</German>}
      </span>
      {!right && (
        <>
          {" · "}
          {texts.right}: <German>{question.o[question.a]}</German>
        </>
      )}
      {why && (
        <p className="m-0 text-[14px] text-muted">
          <Explanation text={why} />
        </p>
      )}
    </div>
  );
}

function SendToTrainer({ sheet, exam: { writing } }: { sheet: MockSheet; exam: MockExam }) {
  const { language } = useLanguage();
  const texts = useTexts(MOCK_TEXTS);
  const [state, setState] = useState<{ busy?: boolean; sent?: boolean; error?: string }>({});
  async function send() {
    setState({ busy: true });
    const head = `${texts.title} ${sheet.lv} · Schreiben: ${writing.exam}\n${writing.t.slice(0, 300)}\n\n`;
    const result = await post("/api/me/messages", { body: head + sheet.text.trim() }, language);
    setState(result.ok ? { sent: true } : { error: result.error || "✗" });
  }
  return (
    <p className="mt-2.5 mb-0 flex flex-wrap items-center gap-2">
      <AppButton id="mkSend" variant="navy" disabled={state.busy || state.sent} onClick={() => void send()}>
        {texts.send}
      </AppButton>
      <span id="mkSent" role="status" className={`text-[14px] ${state.error ? "text-danger" : ""}`}>
        {state.sent ? `${texts.sent} ✓` : state.error}
      </span>
    </p>
  );
}
