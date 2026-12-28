import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Headphones,
  type LucideIcon,
  Mic,
  PenLine,
  Play,
  Square,
  Volume2,
} from "lucide-react";
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { canRecord, useKeptRecorder } from "../../app/kept-recorder";
import { AppButton, AppCard, appButton, appInput, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { read, write } from "../../lib/storage";
import { clock } from "../exam/attempt";
import { German } from "../student/parts";
import type { LessonKeeper } from "./lessons";
import {
  answersOf,
  contentsFor,
  enter,
  examOf,
  isOver,
  isWorkedOn,
  MINUTES,
  MOCK_EXAMS,
  MODULES,
  type MockContents,
  type MockExam,
  type MockQuestion,
  type MockSheet,
  type Module,
  moveOn,
  newSheet,
  PLAYS,
  resultOf,
  sheetName,
  wordsIn,
} from "./mock-exam";
import { MockResult, TickList } from "./mock-result";
import { BackTo } from "./parts";
import { OPTION, optionLook } from "./quiz";
import { MOCK_TEXTS } from "./texts-exam-training";
import { PRACTICE_TEXTS } from "./texts-practice";

const local = () => localStorage;
const ICONS: Record<Module, LucideIcon> = { Lesen: BookOpen, Hören: Headphones, Schreiben: PenLine, Sprechen: Mic };
const SPEED: Record<string, number> = { A1: 0.85, A2: 0.92 };

interface MockExamPageProps {
  keeper: LessonKeeper;
  level: string;
  number: number;
  contents: MockContents;
  /** The minutes of the real exam. */
  officialMinutes: Partial<Record<Module, number>>;
}

export function MockExamPage({ keeper, level, number, contents, officialMinutes }: MockExamPageProps) {
  const texts = useTexts(MOCK_TEXTS);
  const [key] = useState(() => keeper.draftKey(sheetName(level, number)));
  const fresh = () => {
    const usable = contentsFor(level, contents);
    const enough = usable.texts.length && usable.dialogues.length && usable.writing.length;
    return enough ? newSheet(level, number, usable, crypto.randomUUID()) : null;
  };
  const [sheet, setSheet] = useState(() => {
    const kept = read<MockSheet>(local, key);
    return kept?.v === 1 ? { ...kept, started: true } : fresh();
  });
  useEffect(() => {
    if (sheet) write(local, key, sheet);
  }, [key, sheet]);
  const items = sheet?.items;
  // the texts belong to the attempt, not to its answers
  const exam = useMemo(() => (sheet ? examOf(sheet, contents) : null), [items, contents]);

  const heading = (
    <>
      <German>{level}</German> · {texts.number(number)}
    </>
  );
  if (!sheet || !exam?.questions.length)
    return (
      <>
        <ViewTitle action={<BackTo to={["prep", level]} />}>{texts.title}</ViewTitle>
        <AppCard>{texts.noContent}</AppCard>
      </>
    );
  if (sheet.done)
    return (
      <MockResult
        sheet={sheet}
        exam={exam}
        heading={heading}
        onTick={(point, on) => setSheet({ ...sheet, chk: { ...sheet.chk, [point]: on } })}
        onAgain={() => {
          setSheet(fresh());
          scrollTo(0, 0);
        }}
        {...(number < MOCK_EXAMS.length && {
          next: number + 1,
          // a finished one starts again
          onNext: () => {
            const nextKey = keeper.draftKey(sheetName(level, number + 1));
            if (read<MockSheet>(local, nextKey)?.done) localStorage.removeItem(nextKey);
          },
        })}
      />
    );
  return (
    <Running
      key={sheet.sd}
      keeper={keeper}
      name={key}
      sheet={sheet}
      exam={exam}
      heading={heading}
      officialMinutes={officialMinutes}
      onChange={setSheet}
      onDone={(done) => {
        const { total } = resultOf(done, exam);
        keeper.mockDone(level, number, total, isWorkedOn(done, exam), answersOf(done, exam));
        scrollTo(0, 0);
      }}
    />
  );
}

interface RunningProps {
  keeper: LessonKeeper;
  /** The name of the sheet in this browser. */
  name: string;
  sheet: MockSheet;
  exam: MockExam;
  heading: ReactNode;
  officialMinutes: Partial<Record<Module, number>>;
  onChange: (change: (sheet: MockSheet | null) => MockSheet | null) => void;
  onDone: (sheet: MockSheet) => void;
}

function Running({ keeper, name, sheet, exam, heading, officialMinutes, onChange, onDone }: RunningProps) {
  const { language } = useLanguage();
  const texts = useTexts(MOCK_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  const modules = MODULES.filter((module) => module !== "Sprechen" || exam.speaking);
  const [now, setNow] = useState(Date.now);
  const [playing, setPlaying] = useState<string>();
  const [asking, setAsking] = useState(false);
  const yes = useRef<HTMLButtonElement>(null);
  const latest = useRef(sheet);
  useEffect(() => {
    latest.current = sheet;
  });
  const change = useCallback(
    (part: (sheet: MockSheet) => Partial<MockSheet>) =>
      onChange((current) => (current ? { ...current, ...part(current) } : current)),
    [onChange],
  );
  const { mod: module } = sheet;
  const over = isOver(sheet, now);

  // the time runs from the first look at a module; what ended while the page was closed is left behind
  useEffect(() => {
    change((current) => ({ t0: current.t0 ?? Date.now(), ...moveOn(enter(current, current.mod), modules) }));
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(timer);
      keeper.stopSpeaking();
    };
  }, []);

  const recorder = useKeptRecorder(`${name}_rec${sheet.t0 ?? ""}`, () => change(() => ({ rec: 1 })));
  const { recording } = recorder;
  useEffect(() => {
    if (recording.state === "restored") change(() => ({ rec: 1 }));
  }, [recording.state, change]);

  function leaveModule() {
    keeper.stopSpeaking();
    setPlaying(undefined);
    setAsking(false);
    if (recording.state === "recording") void recorder.stop();
  }
  function open(next: Module) {
    leaveModule();
    setNow(Date.now());
    change((current) => enter(current, next));
    scrollTo(0, 0);
  }
  // the time ends while the student works: on to the next module. A finished one can still be opened to read it.
  const before = useRef({ module, over });
  useEffect(() => {
    const wasOpen = before.current.module === module && !before.current.over;
    before.current = { module, over };
    if (!wasOpen || !over) return;
    leaveModule();
    change((current) => moveOn(current, modules));
  }, [module, over]);

  async function handIn() {
    keeper.stopSpeaking();
    if (recording.state === "recording") await recorder.stop();
    const done = { ...latest.current, done: true };
    onChange(() => done);
    recorder.forget();
    onDone(done);
  }

  function play(id: string) {
    change(({ plays }) => ({ plays: { ...plays, [id]: (plays[id] ?? 0) + 1 } }));
    setPlaying(id);
    const dialogue = exam.dialogues.find((one) => one.id === id);
    if (!dialogue) return;
    keeper.sayParts(keeper.voicesOf(dialogue), SPEED[sheet.lv] ?? 1, {
      onPart: () => undefined,
      onEnd: () => setPlaying(undefined),
    });
  }

  const order = useMemo(() => {
    const mixed = keeper.orderOf(exam.questions, name + (sheet.sd ?? ""));
    return Object.fromEntries(exam.questions.map(({ key }, index) => [key, mixed[index] ?? []]));
  }, [keeper, exam, name, sheet.sd]);
  const numbers = (which: Module) => exam.questions.filter((question) => question.module === which);
  const questionsOf = (source: string) =>
    exam.questions
      .filter((question) => question.source === source)
      .map((question) => (
        <MockQuestionCard
          key={question.key}
          question={question}
          number={numbers(question.module).indexOf(question) + 1}
          order={order[question.key] ?? []}
          chosen={sheet.ans[question.key]}
          disabled={over}
          onChoose={(answer) => change(({ ans }) => ({ ans: { ...ans, [question.key]: answer } }))}
        />
      ));
  const unanswered = (which?: Module) =>
    exam.questions.filter(({ module: own, key }) => (!which || own === which) && sheet.ans[key] === undefined).length;

  const place = modules.indexOf(module);
  const [previous, next] = [modules[place - 1], modules[place + 1]];
  const [Back, On] = language === "ar" ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight];
  const official = officialMinutes[module];
  const words = wordsIn(sheet.text);
  const { writing, speaking } = exam;

  return (
    <>
      <ViewTitle
        action={
          <span className="clockw inline-flex items-center gap-1.5 font-latin text-[18px] font-bold" title={texts.left}>
            <Clock aria-hidden className="size-5" /> <span className="sr-only">{texts.left}:</span>
            <b id="mkClk">{clock((sheet.end[module] ?? now) - now)}</b>
          </span>
        }
      >
        {texts.title} {heading}
      </ViewTitle>
      <div className="card sticky top-0 z-5 mb-1 flex flex-wrap gap-1.5 rounded-none bg-[#f4f6fa] px-0 py-1.5 shadow-none max-[900px]:top-[58px]">
        {modules.map((one) => {
          const Icon = ICONS[one];
          const left = unanswered(one);
          return (
            <AppButton
              key={one}
              variant={one === module ? "gold" : "soft"}
              data-mmod={one}
              aria-pressed={one === module}
              onClick={() => open(one)}
            >
              <Icon aria-hidden className="size-4" /> <German>{one}</German> {left > 0 && <small>({left})</small>}
            </AppButton>
          );
        })}
      </div>
      <p className="mt-0 text-[14px] text-muted">
        {texts.modules[module]} · {practice.minutes(MINUTES[sheet.lv]?.[module] ?? 0)}
        {official && ` · ${texts.official}: ${practice.minutes(official)}`}
      </p>
      {over && (
        <p role="status" className="msg err font-semibold text-danger">
          {texts.timeUp}
        </p>
      )}

      <div className="max-w-[860px]">
        {module === "Lesen" &&
          exam.texts.map((text, index) => (
            <section key={text.id}>
              <AppCard className="mb-3">
                <PartNumber>Teil {index + 1}</PartNumber>
                <h3 lang="de" dir="ltr" className="de mt-0 mb-2 text-left font-latin text-[17px] font-bold">
                  {text.title}
                </h3>
                <div
                  lang="de"
                  dir="ltr"
                  className="rd de text-left font-latin text-[19px] leading-[1.95] [&_p]:mt-0 [&_p]:mb-3.5"
                >
                  {text.paras?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </AppCard>
              {questionsOf(text.id)}
            </section>
          ))}

        {module === "Hören" &&
          exam.dialogues.map((dialogue, index) => {
            const plays = sheet.plays[dialogue.id] ?? 0;
            return (
              <AppCard key={dialogue.id} className="mb-3">
                <PartNumber>Teil {index + 1}</PartNumber>
                <p className="mt-0">
                  <b>{texts.situation}:</b> <German>{dialogue.sit.de ?? dialogue.sit.en}</German>
                </p>
                <p className="mt-0 mb-2.5 flex flex-wrap items-center gap-2.5">
                  <AppButton
                    variant="navy"
                    data-mplay={dialogue.id}
                    disabled={plays >= PLAYS || over || playing !== undefined}
                    onClick={() => play(dialogue.id)}
                  >
                    <Play aria-hidden className="size-4" /> {texts.play}
                  </AppButton>
                  <span data-mpl={dialogue.id} role="status" className="text-[14px] text-muted">
                    {playing === dialogue.id ? (
                      <>
                        <Volume2 aria-hidden className="inline size-4" /> {texts.playing}
                      </>
                    ) : (
                      texts.plays(plays)
                    )}
                  </span>
                </p>
                {questionsOf(dialogue.id)}
              </AppCard>
            );
          })}

        {module === "Schreiben" && (
          <AppCard>
            <PartNumber>{writing.exam}</PartNumber>
            <p lang="de" dir="ltr" className="de text-left font-latin text-[17px]">
              {writing.t}
            </p>
            <Points title={texts.points} points={writing.points} />
            <textarea
              id="mkW"
              rows={10}
              lang="de"
              dir="ltr"
              spellCheck={false}
              aria-label={texts.modules.Schreiben}
              disabled={over}
              value={sheet.text}
              onChange={(event) => {
                const { value } = event.target;
                change(() => ({ text: value }));
              }}
              className={`${appInput} text-left font-latin leading-[1.7]`}
            />
            <p id="mkWc" className="text-[14px] text-muted">
              {texts.words(words, ...writing.words)}
            </p>
          </AppCard>
        )}

        {module === "Sprechen" && speaking && (
          <AppCard>
            <PartNumber>{speaking.exam}</PartNumber>
            <p lang="de" dir="ltr" className="de text-left font-latin text-[17px]">
              {speaking.t.de}
            </p>
            {language !== "de" && <p className="text-muted">{speaking.t[language] ?? speaking.t.en}</p>}
            {speaking.img && (
              <img
                src={`/learn/img/${speaking.img}`}
                alt=""
                width={768}
                height={512}
                decoding="async"
                className="mb-2.5 h-auto max-h-80 w-full rounded-xl object-cover"
              />
            )}
            {speaking.prep.length > 0 && <Points title={`${texts.prepare}:`} points={speaking.prep} />}
            {canRecord() ? (
              <>
                <p className="flex flex-wrap items-center gap-2">
                  <AppButton
                    id="mkRec"
                    variant="gold"
                    disabled={over && recording.state !== "recording"}
                    onClick={() => {
                      keeper.stopSpeaking();
                      void recorder.toggle();
                    }}
                  >
                    {recording.state === "recording" ? (
                      <Square aria-hidden className="size-4" />
                    ) : (
                      <Mic aria-hidden className="size-4" />
                    )}
                    {recording.state === "recording" ? texts.stopRecording : texts.record}
                  </AppButton>
                  <span id="mkRt" role="status" className="text-[14px] text-muted">
                    {recording.state === "recording" && clock(recording.seconds * 1000)}
                    {recording.state === "refused" && texts.noRecording}
                  </span>
                </p>
                {recording.address && (
                  // biome-ignore lint/a11y/useMediaCaption: the student's own voice
                  <audio id="mkAu" controls src={recording.address} className="w-full" />
                )}
              </>
            ) : (
              <p className="text-muted">{texts.noRecording}</p>
            )}
            {speaking.check.length > 0 && (
              <>
                <p className="mt-3 mb-1 font-bold">{texts.rate}</p>
                <TickList
                  prefix="s"
                  points={speaking.check}
                  ticked={sheet.chk}
                  onTick={(point, on) => change(({ chk }) => ({ chk: { ...chk, [point]: on } }))}
                />
              </>
            )}
          </AppCard>
        )}
      </div>

      <div className="mt-3.5 flex max-w-[860px] flex-wrap justify-between gap-2">
        {previous ? (
          <button type="button" data-mmod={previous} className={appButton("soft")} onClick={() => open(previous)}>
            <Back aria-hidden className="size-4" /> {texts.previous}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button type="button" data-mmod={next} className={appButton("navy")} onClick={() => open(next)}>
            {texts.next} <On aria-hidden className="size-4" />
          </button>
        )}
        <AppButton
          id="mkDone"
          variant="gold"
          onClick={() => {
            setAsking(true);
            requestAnimationFrame(() => {
              yes.current?.scrollIntoView({ block: "center", behavior: "smooth" });
              yes.current?.focus({ preventScroll: true });
            });
          }}
        >
          {texts.submit}
        </AppButton>
      </div>
      <div
        id="mkConf"
        role="alertdialog"
        aria-labelledby="mkConfT"
        hidden={!asking}
        className="mt-2.5 max-w-[860px] rounded-[14px] border-2 border-solid border-gold bg-white p-5"
      >
        <p id="mkConfT" className="mt-0">
          {texts.unanswered(unanswered())}
        </p>
        <div className="flex flex-wrap gap-2">
          <AppButton ref={yes} id="mkYes" variant="gold" onClick={() => void handIn()}>
            {texts.yes}
          </AppButton>
          <AppButton id="mkNo" variant="soft" onClick={() => setAsking(false)}>
            {texts.no}
          </AppButton>
        </div>
      </div>
    </>
  );
}

const PartNumber = ({ children }: { children: ReactNode }) => (
  <p lang="de" dir="ltr" className="m-0 mb-1 text-start font-latin text-[13.5px] font-bold text-danger">
    {children}
  </p>
);

const Points = ({ title, points }: { title: string; points: string[] }) => (
  <>
    <p className="mt-0 mb-1 font-bold">{title}</p>
    <ul lang="de" dir="ltr" className="de mt-0 list-disc ps-6 text-left font-latin">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </>
);

interface MockQuestionCardProps {
  question: MockQuestion;
  number: number;
  order: number[];
  chosen: number | undefined;
  disabled: boolean;
  onChoose: (answer: number) => void;
}

const MockQuestionCard = ({ question, number, order, chosen, disabled, onChoose }: MockQuestionCardProps) => (
  <fieldset
    data-q={question.key}
    className="qz m-0 mb-2.5 min-w-0 rounded-[14px] border border-solid border-line bg-white p-5 max-[900px]:p-4"
  >
    <legend dir="ltr" lang="de" className="float-left mb-2 w-full p-0 text-left font-latin text-[17px] font-semibold">
      {number}. {question.q}
    </legend>
    {order.map((option) => (
      <button
        key={option}
        type="button"
        lang="de"
        dir="ltr"
        data-mo={question.key}
        data-i={option}
        disabled={disabled}
        aria-pressed={chosen === option}
        className={`${OPTION} clear-both disabled:cursor-default ${chosen === option ? "sel" : ""} ${optionLook(chosen === option, "")}`}
        onClick={() => onChoose(option)}
      >
        {question.o[option]}
      </button>
    ))}
  </fieldset>
);
