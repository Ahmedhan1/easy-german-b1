import { Info, MessageCircle, Timer as TimerIcon } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { readText, writeText } from "../../lib/storage";
import { WritingFeedback } from "../student/feedback";
import type { WritingFeedbackData } from "../student/feedback-data";
import { German, Pill } from "../student/parts";
import { checkWriting, countWords, isLetter } from "./check-writing";
import { Problem, useHandIn } from "./hand-in";
import { LessonCards } from "./lesson-locks";
import { LessonVideo } from "./lesson-video";
import type { Explained, LessonKeeper, WritingTask } from "./lessons";
import { BackTo } from "./parts";
import { CHIP, CheckBoxes, LISTS, ListIntro, Pairs, TaskCard } from "./practice-parts";
import { HAND_IN_TEXTS } from "./texts-hand-in";
import { PRACTICE_TEXTS } from "./texts-practice";
import { WRITING_TEXTS } from "./texts-writing";

interface LoadedWriting {
  level: string;
  steps: Explained[];
  tasks: WritingTask[];
  task: WritingTask | undefined;
}

export async function loadWriting(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedWriting> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const [writing] = await Promise.all([
    keeper.contents<{ steps: Explained[]; tasks: WritingTask[] }>("writing"),
    keeper.courseReady(level),
  ]);
  return { level, ...writing, task: writing.tasks.find((one) => one.id === id) };
}

export const WritingPage = ({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedWriting }) =>
  loaded.task ? (
    <Task keeper={keeper} level={loaded.level} task={loaded.task} />
  ) : (
    <WritingList keeper={keeper} loaded={loaded} />
  );

function WritingList({ keeper, loaded: { level, steps, tasks } }: { keeper: LessonKeeper; loaded: LoadedWriting }) {
  const { language } = useLanguage();
  const practice = useTexts(PRACTICE_TEXTS);
  const texts = useTexts(WRITING_TEXTS);
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <ListIntro keeper={keeper} level={level} view="write" about={texts.about} />
      <p className="mt-0 mb-3.5 flex items-start gap-1.5 text-[14px] text-muted">
        <Info aria-hidden className="mt-1 size-4 flex-none" /> {texts.notOfficial}
      </p>
      <AppCard className="mb-3.5">
        <b>{texts.steps}</b>
        <ol className="mt-2 mb-0 list-decimal ps-6">
          {steps.map((step) => (
            <li key={step.en}>{step[language] ?? step.en}</li>
          ))}
        </ol>
      </AppCard>
      <LessonCards
        className={LISTS}
        lessons={tasks.filter((task) => task.lv === level)}
        placeOf={(task) => ["write", level, task.id]}
      >
        {(task) => {
          const best = keeper.best("write", task.id) ?? 0;
          return (
            <TaskCard
              key={task.id}
              picture={task.img ? `/learn/img/${task.img}` : keeper.picture(task.id)}
              tags={
                <>
                  <Pill>
                    <German>{task.exam}</German>
                  </Pill>
                  <Pill>
                    {task.words[0]}–{practice.words(task.words[1])}
                  </Pill>
                  <Pill>{practice.minutes(task.min)}</Pill>
                </>
              }
              done={keeper.isDone({ k: "write", lv: level, id: task.id })}
              best={best > 1 ? `${texts.best}: ${best}` : undefined}
              to={["write", level, task.id]}
              action={texts.open}
            >
              {task.n && (
                <h3 dir="auto" className="mt-2.5 mb-0 text-[17px] font-bold">
                  {task.n[language]}
                </h3>
              )}
              <p lang="de" dir="ltr" className="de mt-2.5 mb-1.5 w-full text-left font-latin">
                {task.t}
              </p>
              {language === "ar" && <p className="mt-0 text-muted">{task.ar}</p>}
            </TaskCard>
          );
        }}
      </LessonCards>
    </>
  );
}

function Task({ keeper, level, task }: { keeper: LessonKeeper; level: string; task: WritingTask }) {
  const { language } = useLanguage();
  const texts = useTexts(WRITING_TEXTS);
  const field = useRef<HTMLTextAreaElement>(null);
  const [draft] = useState(() => keeper.draftKey(`dd_wr_${task.id}`));
  const [text, setText] = useState(() => readText(() => localStorage, draft) ?? "");
  const change = (value: string) => {
    setText(value);
    writeText(() => localStorage, draft, value);
  };
  return (
    <>
      <ViewTitle action={<BackTo to={["write", level]} />}>
        <span dir="auto">{task.n?.[language] ?? task.exam}</span>
      </ViewTitle>
      <LessonVideo keeper={keeper} lesson={task} words={task.voc ?? []} phrases={task.red.map((phrase) => [phrase])} />
      <div className="wt grid items-start gap-3.5 min-[901px]:grid-cols-2">
        <div className="grid min-w-0 gap-3">
          <AppCard>
            {task.img && (
              <img
                src={`/learn/img/${task.img}`}
                alt=""
                width={768}
                height={512}
                decoding="async"
                className="mb-3 block h-auto w-full rounded-xl"
              />
            )}
            <CardTitle>{texts.task}</CardTitle>
            <p className="mt-0 text-[14px] text-muted">
              <German>{task.exam}</German>
            </p>
            <p
              lang="de"
              dir="ltr"
              className="task my-2.5 rounded-xl bg-[#f3f5fa] px-3.5 py-3 text-left font-latin leading-[1.6]"
            >
              {task.t}
            </p>
            {language === "ar" && <p className="text-muted">{task.ar}</p>}
            {task.src && <Message source={task.src} />}
            <b>{texts.points}:</b>
            <ul lang="de" dir="ltr" className="de my-2 list-disc ps-6 text-left font-latin">
              {task.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </AppCard>
          {(task.voc ?? []).length > 0 && (
            <AppCard>
              <CardTitle>{texts.words}</CardTitle>
              <Pairs
                pairs={(task.voc ?? []).map(([german, arabic, english]) => ({
                  german,
                  meaning: language === "ar" ? arabic : english,
                }))}
              />
            </AppCard>
          )}
          <AppCard>
            <CardTitle>{texts.phrases}</CardTitle>
            <div className="flex flex-wrap gap-1.5">
              {task.red.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  lang="de"
                  dir="ltr"
                  data-red={phrase}
                  className={`${CHIP} cursor-pointer text-start font-latin text-ink hover:border-navy max-[901px]:min-h-10`}
                  onClick={() => field.current && change(insertPhrase(field.current, phrase))}
                >
                  {phrase}
                </button>
              ))}
            </div>
          </AppCard>
        </div>
        <Answer keeper={keeper} level={level} task={task} field={field} text={text} onChange={change} />
      </div>
    </>
  );
}

/** The message to pass on, in the language of the page; the German page shows both. */
function Message({ source }: { source: NonNullable<WritingTask["src"]> }) {
  const { language } = useLanguage();
  const texts = useTexts(WRITING_TEXTS);
  const shown = language === "de" ? (["ar", "en"] as const) : [language];
  return (
    <>
      <b>{texts.message}:</b>
      {shown.map((one) => (
        <blockquote
          key={one}
          lang={one}
          dir={one === "ar" ? "rtl" : "ltr"}
          className="mx-0 my-2 rounded-xl bg-[#fff8e6] px-3.5 py-3 text-start leading-[1.7] whitespace-pre-line"
        >
          {source[one]}
        </blockquote>
      ))}
    </>
  );
}

/** Puts a phrase where the cursor is, and marks the place for words of one's own. */
function insertPhrase(field: HTMLTextAreaElement, phrase: string): string {
  const start = field.selectionStart;
  const before = field.value.slice(0, start);
  const space = before && !/\s$/.test(before) ? " " : "";
  const end = /^(Liebe|Lieber|Sehr geehrte|Hallo).*,$/.test(phrase) ? "\n" : " ";
  const value = before + space + phrase + end + field.value.slice(start);
  field.value = value;
  field.focus();
  const gap = phrase.indexOf("…");
  const place = start + space.length + (gap < 0 ? phrase.length + 1 : gap);
  field.setSelectionRange(place, gap < 0 ? place : place + 1);
  return value;
}

const SHORTEST = 20;

function Answer({
  keeper,
  level,
  task,
  field,
  text,
  onChange,
}: {
  keeper: LessonKeeper;
  level: string;
  task: WritingTask;
  field: RefObject<HTMLTextAreaElement | null>;
  text: string;
  onChange: (text: string) => void;
}) {
  const { language } = useLanguage();
  const practice = useTexts(PRACTICE_TEXTS);
  const texts = useTexts(WRITING_TEXTS);
  const homework = useTexts(HAND_IN_TEXTS);
  const handIn = useHandIn(keeper, { k: "write", lv: level, id: task.id });
  // the page keeps its shape after the homework was handed in
  const [isTask] = useState(handIn.open);
  const [modelShown, setModelShown] = useState(false);
  const [busy, setBusy] = useState<"correcting" | "sending">();
  const model = useRef<HTMLDivElement>(null);
  const lastJob = useRef<{ text: string }>(undefined);
  const best = () => keeper.best("write", task.id);
  const written = () => (field.current?.value ?? "").trim();
  const notYet = handIn.open && ["todo", "redo"].includes(handIn.homework?.st ?? "");

  useEffect(() => {
    if (modelShown) model.current?.scrollIntoView({ block: "nearest" });
  }, [modelShown]);

  function isLongEnough() {
    if (written().length >= SHORTEST) return true;
    handIn.setNote(<Problem>{homework.tooLittle}</Problem>);
    field.current?.focus();
    return false;
  }
  function isComplete() {
    const gap = field.current?.value.indexOf("…") ?? -1;
    if (gap < 0) return true;
    handIn.setNote(<Problem>{homework.unfinished}</Problem>);
    field.current?.focus();
    field.current?.setSelectionRange(gap, gap + 1);
    return false;
  }

  function showModel() {
    setModelShown(true);
    // it is there to compare with: the step counts with a text of one's own
    if (!handIn.homework && written().length >= SHORTEST && best() === undefined) keeper.mark("write", task.id, 1);
  }

  async function toTrainer() {
    if (!isLongEnough()) return;
    setBusy("sending");
    const head = `${texts.title}: ${task.exam} (${task.lv})\n${task.t.slice(0, 300)}\n\n`;
    const result = await post("/api/me/messages", { body: head + written() }, language);
    setBusy(undefined);
    handIn.setNote(
      result.ok ? (
        <p className="msg ok font-semibold text-success">{texts.sent}</p>
      ) : (
        <p className="msg err font-semibold text-danger">{result.error || "✗"}</p>
      ),
    );
    if (result.ok && best() === undefined) keeper.mark("write", task.id, 1);
  }

  async function correct() {
    if (!isLongEnough() || !isComplete()) return;
    if (handIn.open) {
      // the same text goes again under the same number, so it counts once
      if (lastJob.current?.text !== written()) lastJob.current = { text: written() };
      return handIn.send(lastJob.current);
    }
    if (!keeper.corrects) return handIn.setNote(<p className="text-muted">{texts.noCorrection}</p>);
    setBusy("correcting");
    const result = await post<{ ai?: { writing?: WritingFeedbackData } }>(
      "/api/ai/homework",
      { task: `${task.t} ${task.points.join(" ")}`, level: task.lv, text: field.current?.value ?? text, ref: task.id },
      language,
    );
    setBusy(undefined);
    const writing = result.ok ? result.ai?.writing : undefined;
    handIn.setNote(
      writing ? (
        <WritingFeedback data={writing} />
      ) : (
        <p className="msg err font-semibold text-danger">{result.error || texts.noCorrection}</p>
      ),
    );
    if (!handIn.homework) keeper.mark("write", task.id, Math.max(writing?.score ?? 0, best() ?? 0) || 1);
  }

  const sendLabel = () => {
    if (busy === "correcting") return texts.correcting;
    if (!handIn.open) return texts.correct;
    return notYet ? homework.handIn : homework.handInAgain;
  };
  return (
    <AppCard className={`min-w-0 ${handIn.homework ? "hwin border-2 border-gold" : ""}`}>
      {handIn.homework && (
        <p className="mt-0">
          <Pill>{homework.homework}</Pill> {isTask && homework.writeHint}
        </p>
      )}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <b>
          <span id="wc">{practice.words(countWords(text))}</span>{" "}
          <span className="font-normal text-muted">
            ({texts.target}: {task.words[0]}–{task.words[1]})
          </span>
        </b>
        <Timer minutes={task.min} label={texts.timer} />
      </div>
      <textarea
        ref={field}
        id="wtx"
        lang="de"
        dir="ltr"
        spellCheck={false}
        placeholder={texts.write}
        aria-label={texts.write}
        defaultValue={text}
        onInput={(event) => onChange(event.currentTarget.value)}
        className="min-h-[220px] w-full rounded-xl border-[1.5px] border-solid border-line bg-white p-3 text-left font-latin text-[17px] leading-[1.7] text-ink focus:border-navy focus:shadow-field focus:outline-none"
      />
      <div className="mt-2.5 flex flex-wrap gap-2">
        <AppButton variant="gold" id="wtS" disabled={handIn.busy || !!busy} onClick={() => void correct()}>
          {sendLabel()}
        </AppButton>
        {!notYet && (
          <AppButton variant="soft" id="wtM" onClick={showModel}>
            {texts.showModel}
          </AppButton>
        )}
        {!isTask && (
          <AppButton variant="navy" id="wtTr" disabled={!!busy} onClick={() => void toTrainer()}>
            <MessageCircle aria-hidden className="size-4" /> {texts.toTrainer}
          </AppButton>
        )}
      </div>
      <div id="wtR" aria-live="polite">
        {handIn.result}
      </div>
      {/* nothing written yet and the model answer is open: no open points above a right answer */}
      {(text.trim() !== "" || !modelShown) && <Checklist task={task} text={text} />}
      {modelShown && (
        <div ref={model} id="wtMod" className="mt-3 scroll-mb-24 rounded-[14px] border border-solid border-line p-4">
          <CardTitle>{texts.model}</CardTitle>
          <p className="mt-0 font-semibold text-success">✓ {texts.modelNote}</p>
          <p lang="de" dir="ltr" className="de m-0 text-left font-latin leading-[1.7] whitespace-pre-wrap">
            {task.model}
          </p>
        </div>
      )}
    </AppCard>
  );
}

/** Points the page checks by itself or that make no sense as a point to tick. */
const CHECKED_BY_PAGE = /Wörter$|^Konnektoren$/;
const LETTER_FORM = /Anrede|Gruß|Grüß|^Liebe |^Sehr geehrte/;

/** What the page can check while the student writes, and what the student goes through alone. */
function Checklist({ task, text }: { task: WritingTask; text: string }) {
  const { language } = useLanguage();
  const texts = useTexts(WRITING_TEXTS);
  const started = text.trim() !== "";
  const mark = (ok: boolean) => (ok ? "✓" : "○");
  const own = task.check.flatMap((point, number) =>
    CHECKED_BY_PAGE.test(point) || (isLetter(task.model) && LETTER_FORM.test(point))
      ? []
      : [task.ck?.[language]?.[number] ?? point],
  );
  return (
    <section id="wtCk" className="mt-3 rounded-[14px] bg-[#f8fafd] p-4">
      <b>{texts.check}</b>
      <ul id="wtSelf" className="mt-2 mb-0 list-none p-0">
        {checkWriting(text, task).map(({ what, ok, found }) => (
          <li key={what} className={`my-1 ${started ? (ok ? "ok text-success" : "no text-danger") : ""}`}>
            {started ? mark(ok) : "•"} <WithExamples text={texts.checks[what]} />
            {found && (
              <>
                : <bdi dir="ltr">{found}</bdi>
              </>
            )}
          </li>
        ))}
      </ul>
      <CheckBoxes points={own} />
    </section>
  );
}

/** German examples in brackets keep their direction in Arabic. */
const WithExamples = ({ text }: { text: string }) =>
  text.split(/(\([^)]*\))/).map((part) => (part.startsWith("(") ? <German key={part}>{part}</German> : part));

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function Timer({ minutes, label }: { minutes: number; label: string }) {
  const [end, setEnd] = useState<number>();
  const [left, setLeft] = useState<number>();
  useEffect(() => {
    if (end === undefined) return;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) setEnd(undefined);
    }, 1000);
    return () => clearInterval(timer);
  }, [end]);
  function toggle() {
    setLeft(end === undefined ? minutes * 60 : undefined);
    setEnd(end === undefined ? Date.now() + minutes * 60_000 : undefined);
  }
  return (
    <AppButton variant="soft" id="wtT" onClick={toggle}>
      <TimerIcon aria-hidden className="size-4" />
      {left === undefined ? `${label} ${minutes}:00` : `${clock(left)}${left ? "" : " ✓"}`}
    </AppButton>
  );
}
