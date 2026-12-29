import { BookOpen, ClipboardCheck, ClipboardList, ExternalLink, Globe, Sparkles, Target } from "lucide-react";
import { AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { read } from "../../lib/storage";
import { German, Pill } from "../student/parts";
import { LessonCards } from "./lesson-locks";
import { countOf, type Explained, type LessonKeeper, type Question } from "./lessons";
import {
  MINUTES,
  MOCK_EXAMS,
  MODULES,
  type MockContents,
  type MockSheet,
  type Module,
  sheetName,
  wantedMock,
} from "./mock-exam";
import { MockExamPage } from "./mock-exam-page";
import { BackTo, GoTo } from "./parts";
import { Done, HEADING, LISTS, ListIntro } from "./practice-parts";
import { Quiz } from "./quiz";
import { EXAM_TRAINING_TEXTS, MOCK_TEXTS } from "./texts-exam-training";
import { PRACTICE_TEXTS } from "./texts-practice";

interface PeriodicTest {
  id: string;
  t: string;
  passage?: string;
  /** Missing while the course has not opened the test. */
  items?: [question: string, options: string[], right?: number, why?: Explained][];
  /** The server marks the test. */
  kx?: unknown;
  quiz_version?: string;
}

/** What the exam of a level is like. */
interface ExamFormat {
  exam: string;
  x: Explained;
  parts: { m: Module; min: number; teile: string[]; tip: Explained }[];
  telc?: Explained;
  official: { t: string; u: string }[];
  /** The practice test in one of the books. */
  kb?: { band: number; t: string };
}

interface ExamContents {
  note: Explained;
  general: Explained[];
  levels: Record<string, ExamFormat>;
  tests: Record<string, PeriodicTest[]>;
}

interface LoadedTraining {
  level: string;
  exams: ExamContents;
  test?: PeriodicTest;
  mock?: { number: number; contents: MockContents };
}

const sheetOf = (keeper: LessonKeeper, level: string, number: number) =>
  read<MockSheet>(() => localStorage, keeper.draftKey(sheetName(level, number)));

async function loadMock(keeper: LessonKeeper): Promise<MockContents> {
  keeper.announce("reading", "listening", "writing", "speaking");
  const [reading, listening, writing, speaking] = await Promise.all([
    keeper.contents<{ texts: MockContents["texts"] }>("reading"),
    keeper.contents<{ items: MockContents["dialogues"] }>("listening"),
    keeper.contents<{ tasks: MockContents["writing"] }>("writing"),
    keeper.contents<{ units: MockContents["speaking"] }>("speaking").catch(() => ({ units: [] })),
  ]);
  return { texts: reading.texts, dialogues: listening.items, writing: writing.tasks, speaking: speaking.units };
}

export async function loadExamTraining(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedTraining> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const exams = await keeper.contents<ExamContents>("exams");
  // of a level outside the plan the server sends no exam data
  if (!exams.levels[level]) return { level, exams };
  const mock = /^mock([1-4]?)$/.exec(id ?? "");
  if (mock) {
    const number = Number(mock[1]) || wantedMock(MOCK_EXAMS.map((one) => sheetOf(keeper, level, one)));
    return { level, exams, mock: { number, contents: await loadMock(keeper) } };
  }
  const test = exams.tests[level]?.find((one) => one.id === id && one.items);
  return { level, exams, ...(test && { test }) };
}

export function ExamTrainingPage({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedTraining }) {
  const { level, exams, test, mock } = loaded;
  if (mock)
    return (
      <MockExamPage
        key={level + mock.number}
        keeper={keeper}
        level={level}
        number={mock.number}
        contents={mock.contents}
        officialMinutes={Object.fromEntries(exams.levels[level]?.parts.map(({ m, min }) => [m, min]) ?? [])}
      />
    );
  if (test) return <Test keeper={keeper} level={level} test={test} />;
  return <Overview keeper={keeper} level={level} exams={exams} />;
}

function Test({ keeper, level, test }: { keeper: LessonKeeper; level: string; test: PeriodicTest }) {
  const { id, t, passage, items = [], kx, quiz_version } = test;
  const questions = items.map(
    ([q, o, a, x]): Question => ({
      t: "mc",
      q,
      o,
      ...(a !== undefined && { a }),
      ...(x && { x }),
    }),
  );
  return (
    <>
      <ViewTitle action={<BackTo to={["prep", level]} />}>
        <German>{t}</German>
      </ViewTitle>
      <div className="max-w-[860px]">
        {passage && (
          <article
            lang="de"
            dir="ltr"
            className="mb-4.5 rounded-[14px] border-0 border-s-4 border-solid border-gold bg-white p-5 text-left font-latin text-[17.6px] leading-[1.8]"
          >
            {passage}
          </article>
        )}
        <Quiz
          name={id}
          questions={questions}
          place={{ k: "test", lv: level, id, ...(quiz_version && { version: quiz_version }) }}
          byServer={!!kx}
          keeper={keeper}
          onScore={(score) => keeper.mark("test", id, Math.max(score, keeper.best("test", id) ?? 0))}
        />
      </div>
    </>
  );
}

function Overview({ keeper, level, exams }: { keeper: LessonKeeper; level: string; exams: ExamContents }) {
  const { language } = useLanguage();
  const texts = useTexts(EXAM_TRAINING_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  const inLanguage = (text: Explained) => text[language] ?? text.en;
  const format = exams.levels[level];
  return (
    <>
      <ViewTitle>
        {texts.title} <German>{level}</German>
      </ViewTitle>
      <ListIntro keeper={keeper} level={level} view="prep" about={texts.about} />
      {format && (
        <>
          <MockExams keeper={keeper} level={level} />
          <AppCard className="mb-3.5">
            <CardTitle>
              <German>{format.exam}</German>
            </CardTitle>
            <p className="mt-0 text-muted">{inLanguage(format.x)}</p>
            <p className="m-0 text-[14px] text-muted">{inLanguage(exams.note)}</p>
          </AppCard>

          <h3 className={`${HEADING} flex items-center gap-1.5`}>
            <ClipboardList aria-hidden className="size-5" /> {texts.parts}
          </h3>
          <div className={LISTS}>
            {format.parts.map(({ m, min, teile, tip }) => (
              <AppCard key={m}>
                <CardTitle>
                  <German>{m}</German> <Pill>{practice.minutes(min)}</Pill>
                </CardTitle>
                <ul lang="de" dir="ltr" className="mt-0 mb-2 list-disc ps-4.5 text-left font-latin">
                  {teile.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
                <p className="m-0 rounded-[10px] bg-[#fff8e1] px-2.5 py-2">{inLanguage(tip)}</p>
              </AppCard>
            ))}
          </div>
          {format.telc && (
            <AppCard className="mt-3">
              <German className="font-bold">telc</German>: {inLanguage(format.telc)}
            </AppCard>
          )}

          <h3 className={`${HEADING} mt-4.5 flex items-center gap-1.5`}>
            <Target aria-hidden className="size-5" /> {texts.tests}
          </h3>
          <LessonCards className={LISTS} lessons={exams.tests[level] ?? []} placeOf={({ id }) => ["prep", level, id]}>
            {(test) => (
              <AppCard key={test.id}>
                <CardTitle>
                  <German>{test.t}</German>
                </CardTitle>
                <p className="mt-0 flex flex-wrap items-center gap-2 text-muted">
                  {texts.questions(countOf(test as { cnt?: Record<string, number> }, "items"))}
                  <Done score={keeper.best("test", test.id)} />
                </p>
                <GoTo to={["prep", level, test.id]}>{texts.startTest}</GoTo>
              </AppCard>
            )}
          </LessonCards>

          <h3 className={`${HEADING} mt-4.5 flex items-center gap-1.5`}>
            <Globe aria-hidden className="size-5" /> {texts.official}
          </h3>
          <AppCard>
            <ul className="m-0 list-none p-0">
              {format.official.map(({ t, u }) => (
                <li key={u} className="my-1.5">
                  <a
                    href={u}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-navy max-[900px]:min-h-11"
                  >
                    <German>{t}</German> <ExternalLink aria-hidden className="size-4 flex-none" />
                  </a>
                </li>
              ))}
            </ul>
          </AppCard>
          {format.kb && (
            <AppCard className="mt-3">
              <CardTitle>
                <BookOpen aria-hidden className="size-5" /> {texts.book}
              </CardTitle>
              <p className="mt-0">
                <German>{format.kb.t}</German>
              </p>
              <a
                href={`/api/me/books?to=${encodeURIComponent(`/band${format.kb.band}/`)}`}
                className={appButton("navy")}
              >
                {texts.open} <ExternalLink aria-hidden className="size-4" />
              </a>
            </AppCard>
          )}

          <h3 className={`${HEADING} mt-4.5 flex items-center gap-1.5`}>
            <Sparkles aria-hidden className="size-5" /> {texts.tips}
          </h3>
          <AppCard>
            <ul className="m-0 list-disc ps-6">
              {exams.general.map((tip) => (
                <li key={tip.en}>{inLanguage(tip)}</li>
              ))}
            </ul>
          </AppCard>
        </>
      )}
    </>
  );
}

function MockExams({ keeper, level }: { keeper: LessonKeeper; level: string }) {
  const texts = useTexts(MOCK_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  return (
    <AppCard id="mockCard" className="mb-3.5 border-2 border-gold">
      <CardTitle>
        <ClipboardCheck aria-hidden className="size-5" />
        <span>
          {texts.title} <German>{level}</German>
        </span>
      </CardTitle>
      <p className="m-0 text-muted">{texts.about}</p>
      <ul className="mt-1.5 mb-0 flex list-none flex-wrap gap-x-4 p-0 text-[14px]">
        {MODULES.map((module) => (
          <li key={module}>
            <German className="font-bold">{module}</German> {practice.minutes(MINUTES[level]?.[module] ?? 0)}
          </li>
        ))}
      </ul>
      <p className="mt-1.5 mb-3 text-[14px]">
        <b>{texts.four}</b> <span className="text-muted">{texts.notOfficial}</span>
      </p>
      <div className="mkset grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2">
        {MOCK_EXAMS.map((number) => {
          const sheet = sheetOf(keeper, level, number);
          const running = sheet?.started && !sheet.done;
          const best = keeper.bestMock(level, number);
          const state = best ? `${best.old ? texts.oldBest : texts.best}: ${best.v}%` : texts.start;
          return (
            <GoTo
              key={number}
              to={["prep", level, `mock${number}`]}
              variant={running ? "gold" : best ? "soft" : "navy"}
              arrow={false}
              data-mock={number}
            >
              <span className="grid w-full gap-0.5 py-0.5 text-start whitespace-normal">
                <b>{texts.number(number)}</b>
                <small className="font-normal">{running ? texts.resume : state}</small>
              </span>
            </GoTo>
          );
        })}
      </div>
    </AppCard>
  );
}
