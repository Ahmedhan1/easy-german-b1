import { Check, ChevronDown, CircleDashed, Goal, Lightbulb, ListTodo, PartyPopper, Plus, Repeat } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { read, write } from "../../lib/storage";
import type { Homework, HomeworkAnswer } from "../homework/plan";
import { LessonSoon } from "../live/next-lesson";
import { GraceNotice, OfficialExam } from "../overview/reminders";
import { German } from "../student/parts";
import {
  type BookProgress,
  type DayPlan,
  type DayStep,
  daysBehind,
  finishedToday,
  type LeftOver,
  type SeenDay,
  sortSteps,
} from "./day";
import { stepIcon } from "./step-icons";
import { DAY_TEXTS } from "./texts";
import { TrainerWishes } from "./trainer-wishes";

const LOCAL = () => localStorage;
const seenKey = (host: AppHost) => `dd_today_u${host.user.id}`;
const today = () => new Date().toLocaleDateString("en-CA");
/** With many open steps of earlier days the list starts closed. */
const SHORT_LIST = 9;

export interface LoadedDay {
  plan: DayPlan;
  /** Homework by its place in the course ("gram/A1/x"). */
  homework: Map<string, Homework>;
  finished: SeenDay | undefined;
  cameBack: boolean;
}

/** `null`: this package has no plan of the day. `undefined`: the day could not be loaded. */
export async function loadDay(host: AppHost): Promise<LoadedDay | null | undefined> {
  const [plan, homework] = await Promise.all([
    host.day.load(),
    host.load<Partial<HomeworkAnswer>>("/api/me/assignments").catch(() => undefined),
  ]);
  if (!plan?.ok) return undefined;
  if (!plan.day) return null;
  const finished = finishedToday(read<SeenDay>(LOCAL, seenKey(host)), plan, today());
  if (!finished) remember(host, plan);
  const places = (homework?.items ?? []).flatMap((item): [string, Homework][] =>
    Array.isArray(item.ref) ? [[item.ref.join("/"), item]] : [],
  );
  return { plan, homework: new Map(places), finished, cameBack: host.day.cameBack() };
}
const remember = (host: AppHost, { v, n }: DayPlan) => write(LOCAL, seenKey(host), { d: today(), v, n });

/** Says how far a book step is, and what is missing. */
function useProgressText() {
  const texts = useTexts(DAY_TEXTS);
  return ({ pg, q, n, of = 0, miss, pc }: BookProgress, isDone: boolean): string => {
    if (isDone) return pc == null ? "" : texts.chapterResult(pc);
    if (pg) {
      const [done, all] = pg;
      return [done > 0 && texts.pages(done, all), done >= all && q !== undefined && texts.pageQuestions(q)]
        .filter(Boolean)
        .join(" · ");
    }
    if (!n) return "";
    return miss?.length ? texts.exercisesDone(n, of, miss) : texts.exercisesBegun(n);
  };
}

const Progress = ({ children }: { children: ReactNode }) => (
  <p data-pr className="mt-2 mb-0 flex items-start gap-1.5 text-[14px]/[1.7] text-[#33405c]">
    <CircleDashed aria-hidden className="mt-1 size-4 flex-none" /> <span>{children}</span>
  </p>
);

function Kind({ kind, children }: { kind: string; children: ReactNode }) {
  const Icon = stepIcon(kind);
  return (
    <small className="flex flex-wrap items-center gap-x-1.5 text-[14px] text-muted">
      <Icon aria-hidden className="size-4 flex-none" /> {children}
    </small>
  );
}

/** A step with one button, for extra steps and what is left from earlier days. */
const SmallStep = ({
  kind,
  about,
  title,
  progress,
  action,
}: {
  kind: string;
  about: string;
  title: string;
  progress?: string;
  action: ReactNode;
}) => (
  <li className="tdC mt-2 flex flex-wrap items-center gap-3 rounded-[14px] border border-solid border-line bg-white px-4 py-3">
    <div className="min-w-0 flex-[1_1_200px]">
      <Kind kind={kind}>{about}</Kind>
      <b className="block text-[17px]/normal wrap-anywhere">
        <bdi>{title}</bdi>
      </b>
      {progress && <Progress>{progress}</Progress>}
    </div>
    {action}
  </li>
);

/** The next step is the only raised card and holds the only gold button. */
const LINE = "border-0 border-b border-solid border-line group-last:border-b-0 group-has-[+.now]:border-b-0";
const LOOKS = {
  done: {
    name: "ok",
    box: `gap-x-5 pt-2.5 pb-0.5 ${LINE}`,
    dot: "top-3 border-[#e3f2ea] bg-[#e3f2ea] text-[#146340]",
    about: "flex-[1_1_200px] max-[561px]:flex-[1_1_100%]",
    title: "text-[16px] font-medium text-muted",
    button:
      "min-h-11 cursor-pointer border-0 bg-transparent px-0 py-[9px] text-[14px] font-medium text-navy underline decoration-[#c6cfdd] underline-offset-5 disabled:opacity-50",
  },
  now: {
    name: "now",
    box: "mt-1.5 mb-2.5 gap-3 rounded-[14px] border-0 bg-white p-4 shadow-[0_1px_2px_rgb(16_24_40/.06),0_8px_24px_rgb(30_42_68/.1)]",
    dot: "top-[18px] border-navy bg-navy text-white",
    about: "flex-[1_1_100%]",
    title: "text-[20px]/[1.45] font-bold",
    button: "",
  },
  later: {
    name: "later",
    box: `gap-2 py-2.5 ${LINE}`,
    dot: "top-3 border-[#c9d3e4] bg-white text-[#5a6785]",
    about: "flex-[1_1_200px]",
    title: "text-[16px] font-semibold",
    button: "",
  },
};
const NOW_BUTTON =
  "min-h-[50px] min-w-[150px] text-[16px] max-[901px]:min-h-[50px] max-[561px]:w-full max-[561px]:flex-auto";

interface StepProps {
  step: DayStep;
  number: number;
  isNow: boolean;
  homework: Homework | undefined;
  busy: boolean;
  onOpen: () => void;
  onTick: (done: boolean) => void;
}
function StepItem({ step, number, isNow, homework, busy, onOpen, onTick }: StepProps) {
  const texts = useTexts(DAY_TEXTS);
  const progressText = useProgressText();
  const look = LOOKS[step.ok ? "done" : isNow ? "now" : "later"];
  const opens = Boolean(step.go || step.u);
  const isHandIn = homework && (homework.required || homework.submission);
  const automatic =
    { kb: texts.autoPages, book: texts.autoChapter, sess: texts.autoSession }[step.k as "kb" | "book" | "sess"] ??
    texts.auto;
  const progress = step.ok && step.giv ? texts.countedBy(step.giv) : step.pr ? progressText(step.pr, !!step.ok) : "";
  const button = (isMain: boolean) =>
    `btn ${isMain ? "gold" : "soft"} ${look.button || appButton(isMain ? "gold" : "soft")} ${isNow ? NOW_BUTTON : ""}`;
  return (
    <li
      data-step={step.i}
      className={`${look.name} group relative ps-12 before:absolute before:start-4 before:top-11 before:-bottom-2 before:w-0.5 before:bg-[#d5dce8] last:before:hidden`}
    >
      <span
        aria-hidden
        className={`absolute start-0 z-1 grid size-[34px] place-items-center rounded-full border-[1.5px] border-solid text-[15px] font-bold ${look.dot}`}
      >
        {step.ok ? "✓" : number}
      </span>
      <div className={`flex flex-wrap items-center ${look.box}`}>
        <div className={`min-w-0 ${look.about}`}>
          <Kind kind={step.k}>
            {step.s} · {step.m} {texts.minutes}
            {isHandIn && (
              <span className="rounded-md bg-[#eceff5] px-2 py-px text-[13px] font-bold text-navy">
                {step.ok && homework.submission?.status === "submitted" ? texts.withTrainer : texts.homework}
              </span>
            )}
          </Kind>
          <b className={`block wrap-anywhere ${look.title}`}>
            <bdi>{step.t}</bdi>
          </b>
          {step.x && !step.ok && <small className="block text-[14px] text-muted">{step.x}</small>}
          {isNow && step.xc && (
            <small className="flex items-center gap-1 text-[14px] text-muted">
              <Plus aria-hidden className="size-4 flex-none" /> {texts.moreChapters(step.xc.length)}
            </small>
          )}
          {isNow && step.h && (
            <p className="mt-2 mb-0 flex items-start gap-1.5 text-[15px]/[1.7] text-[#33405c]">
              <Lightbulb aria-hidden className="mt-1 size-4 flex-none" /> <span>{step.h}</span>
            </p>
          )}
          {isNow && !step.man && <p className="mt-2 mb-0 text-[14px]/[1.7] text-muted">{automatic}</p>}
          {progress && <Progress>{progress}</Progress>}
        </div>
        {opens && (
          <button type="button" data-st={step.i} onClick={onOpen} className={button(isNow)}>
            {isNow ? texts.start : step.ok ? texts.again : texts.open}
          </button>
        )}
        {step.man && (step.ok ? !step.auto : isNow) && (
          <button
            type="button"
            data-tk={step.i}
            data-off={step.ok ? 1 : undefined}
            disabled={busy}
            onClick={() => onTick(!step.ok)}
            className={button(isNow && !opens)}
          >
            {step.ok ? (
              texts.undo
            ) : (
              <>
                {texts.done} <Check aria-hidden className="size-4" />
              </>
            )}
          </button>
        )}
      </div>
    </li>
  );
}

const Summary = ({ icon: Icon, children }: { icon: typeof Plus; children: ReactNode }) => (
  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-bold">
    <Icon aria-hidden className="size-5 flex-none" />
    <span className="flex-1">{children}</span>
    <ChevronDown aria-hidden className="size-5 flex-none transition-transform group-open:rotate-180" />
  </summary>
);

/** Steps of earlier days that are still open. Nothing is hidden and nothing is locked. */
function LeftOvers({ plan, host }: { plan: DayPlan; host: AppHost }) {
  const texts = useTexts(DAY_TEXTS);
  const progressText = useProgressText();
  const { open, openN: count = 0 } = plan;
  if (!open) return null;
  if (!count)
    return (
      <p id="tdOpen" className="mt-1.5 mb-4 flex items-center gap-2 rounded-2xl bg-[#fff7db] px-4 py-3">
        <Check aria-hidden className="size-5 flex-none" /> {texts.nothingLeft}
      </p>
    );
  const about = ({ lv: level, n }: LeftOver) => [level, texts.ofDay(n)].filter(Boolean).join(" · ");
  return (
    <details
      id="tdOpen"
      open={count < SHORT_LIST || !plan.pos}
      className="card group mt-1.5 rounded-[14px] bg-white px-5 py-3"
    >
      <Summary icon={ListTodo}>{texts.leftOver(count, plan.far)}</Summary>
      <p className="mt-0 mb-2 text-muted">{texts.leftOverText}</p>
      <ul className="m-0 list-none p-0">
        {open.map((step, index) => (
          <SmallStep
            // the same lesson can be open twice; the list is only ever replaced as a whole
            key={index}
            kind={step.k}
            about={about(step)}
            title={step.t}
            progress={step.pr ? progressText(step.pr, false) : ""}
            action={
              <AppButton variant="soft" data-op={index} onClick={() => host.day.openLeftOver(step)}>
                {texts.open}
              </AppButton>
            }
          />
        ))}
      </ul>
    </details>
  );
}

const FOOT_LINK =
  "flex min-h-11 cursor-pointer items-center border-0 bg-transparent px-0 py-2 text-start text-[14px] font-medium text-navy underline decoration-[#c6cfdd] underline-offset-6";

function MoreOfThePlan({ plan, mayGoAhead }: { plan: DayPlan; mayGoAhead?: boolean }) {
  const texts = useTexts(DAY_TEXTS);
  const { language } = useLanguage();
  const { v: volume, n, reach, far } = plan;
  const planOf = (day: number) => JSON.stringify(["plan", volume, String(day)]);
  return (
    <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-4 pt-1">
      <button type="button" data-lgo={planOf(n)} className={FOOT_LINK}>
        {texts.more}
      </button>
      <button type="button" data-go="plan" className={FOOT_LINK}>
        {texts.allDays}
      </button>
      <a href={`/api/me/plan-pdf?v=${volume}&l=${language}`} download className={FOOT_LINK}>
        {texts.pdf}
      </a>
      {mayGoAhead && reach > n && (
        <button type="button" data-lgo={planOf(far > n ? far : n + 1)} className={FOOT_LINK}>
          {far > n ? texts.goOn(far) : texts.goAhead(n + 1)}
        </button>
      )}
    </div>
  );
}

const EndCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <AppCard id="tdEnd" className="px-[18px]! py-7! text-center">
    <h2 className="mt-0 mb-2 flex items-center justify-center gap-2 text-[26px]">
      <PartyPopper aria-hidden className="size-7 flex-none text-[#a66a00]" /> {title}
    </h2>
    {children}
  </AppCard>
);
const Exam = () => (
  <AppButton variant="gold" data-go="exam">
    {useTexts(DAY_TEXTS).exam}
  </AppButton>
);

/** A day was finished: say so, and let the student decide whether the next one starts now. */
function Finished({ plan, day, onStart }: { plan: DayPlan; day: SeenDay; onStart: () => void }) {
  const texts = useTexts(DAY_TEXTS);
  const { steps, optionalMinutes } = sortSteps(plan);
  const behind = daysBehind(plan);
  const next = plan.pos > 0 && (
    <>
      <div className="mb-4 rounded-2xl bg-[#fff7db] px-4 py-3 text-start leading-[1.8]">
        <b className="text-[#7a4f00]">
          {texts.nextIs}: {texts.day(plan.n, plan.N)}
        </b>
        <br />
        <bdi>{plan.day.title}</bdi> · {texts.time(plan.day.min, optionalMinutes)}
        <span className="mt-1 flex flex-wrap gap-2 text-navy">
          {steps.map(({ i, k }) => {
            const Icon = stepIcon(k);
            return <Icon key={i} aria-hidden className="size-5" />;
          })}
        </span>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <AppButton variant={plan.due > plan.all ? "gold" : "navy"} data-nx onClick={onStart}>
          {texts.startDay(plan.n)}
        </AppButton>
        <AppButton variant="soft" data-lgo={JSON.stringify(["plan", day.v, String(day.n)])}>
          <Repeat aria-hidden className="size-4" /> {texts.review}
        </AppButton>
      </div>
      {behind > 0 && <p className="mt-2.5 mb-0 text-[14px] text-muted">{texts.late(behind)}</p>}
    </>
  );
  return (
    <EndCard title={texts.finished(day.n)}>
      <p className="text-muted">{texts.finishedText}</p>
      {next || (
        <>
          <p>{texts.endText}</p>
          <Exam />
        </>
      )}
    </EndCard>
  );
}

/** After the last day: the exam, or first what is still open. */
function EndOfPlan({ plan, host }: { plan: DayPlan; host: AppHost }) {
  const texts = useTexts(DAY_TEXTS);
  if (plan.open?.length)
    return (
      <>
        <EndCard title={texts.lastDay}>
          <p className="mb-0">{texts.lastDayText}</p>
        </EndCard>
        <LeftOvers plan={plan} host={host} />
      </>
    );
  return (
    <EndCard title={texts.end}>
      <p>{texts.endText}</p>
      <Exam />
    </EndCard>
  );
}

function DayHead({ plan, name }: { plan: DayPlan; name: string }) {
  const texts = useTexts(DAY_TEXTS);
  const behind = daysBehind(plan);
  const { n, N, day, lv: level } = plan;
  return (
    <section
      id="tdHead"
      className="mb-3 grid grid-cols-[96px_1fr] items-center gap-x-3.5 gap-y-3 rounded-[14px] bg-navy p-4 text-white max-[561px]:grid-cols-[72px_1fr]"
    >
      <img
        src={`/${day.img}`}
        alt=""
        className="size-24 rounded-[10px] object-cover max-[561px]:size-[72px]"
        width={96}
        height={96}
      />
      <div>
        <small className="text-[13px] font-medium text-[#c9d3ee]">
          {texts.hello(name)} · <German>{level}</German>
        </small>
        <h2 className="mt-0 mb-0.5 text-[20px]/[1.45] text-white">
          {texts.day(n, N)}: <bdi>{day.title}</bdi>
        </h2>
        <span
          className={`st inline-flex items-center gap-1 text-[14px] font-medium ${behind > 0 ? "late bg-transparent text-[#ffd67a]" : "text-[#dce3f5]"}`}
        >
          {behind > 0 ? texts.late(behind) : behind < 0 ? texts.ahead(-behind) : texts.onTime}
          {behind <= 0 && <Check aria-hidden className="size-4" />}
        </span>
      </div>
      <progress
        max={N}
        value={Math.max(plan.done, N * 0.02)}
        aria-label={texts.day(n, N)}
        className="col-span-full h-1.5 w-full appearance-none overflow-hidden rounded-full border-0 bg-white/15 [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-gold"
      />
    </section>
  );
}

function StepsOfTheDay({
  loaded: { plan, homework },
  host,
  busy,
  onTick,
}: {
  loaded: LoadedDay;
  host: AppHost;
  busy: boolean;
  onTick: (step: DayStep, done: boolean) => void;
}) {
  const texts = useTexts(DAY_TEXTS);
  const { steps, optional, current, done, optionalMinutes } = sortSteps(plan);
  return (
    <>
      <p className="mt-0 mb-5 flex gap-1.5 pt-1 text-[15px] leading-[1.8]">
        <Goal aria-hidden className="mt-1 size-[18px] flex-none text-[#7a5200]" />
        <span>
          <b className="text-[#7a4f00]">{texts.goal}:</b> {plan.day.goal.replace(/^(اليوم|Today|Heute):\s*/, "")}
        </span>
      </p>
      <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="m-0 text-[17px] font-bold">{texts.steps}</h3>
        <span className="text-muted">
          {texts.left(done, steps.length)} · {texts.time(plan.day.min, optionalMinutes)}
        </span>
      </div>
      <ol id="tdSteps" className="tdS relative m-0 list-none p-0">
        {steps.map((step, index) => (
          <StepItem
            key={step.i}
            step={step}
            number={index + 1}
            isNow={step === current}
            homework={homework.get(step.go?.join("/") ?? "")}
            busy={busy}
            onOpen={() => host.day.open(step)}
            onTick={(isDone) => onTick(step, isDone)}
          />
        ))}
      </ol>
      {optional.length > 0 && (
        <details className="card group mt-1.5 rounded-[14px] bg-white px-5 py-3">
          <Summary icon={Plus}>{texts.optional}</Summary>
          <ul className="m-0 list-none p-0">
            {optional.map((step) => (
              <SmallStep
                key={step.i}
                kind={step.k}
                about={`${step.s} · ${step.m} ${texts.minutes}`}
                title={step.t}
                action={
                  <AppButton variant="soft" data-st={step.i} onClick={() => host.day.open(step)}>
                    {texts.open}
                  </AppButton>
                }
              />
            ))}
          </ul>
        </details>
      )}
      <LeftOvers plan={plan} host={host} />
      <MoreOfThePlan plan={plan} mayGoAhead={Boolean(current)} />
    </>
  );
}

/** The page a student starts from: the day of the plan they are at, one step after the other, and a clear end. */
export function DayPage({ host, start }: { host: AppHost; start: LoadedDay | undefined }) {
  const texts = useTexts(DAY_TEXTS);
  const [loaded, setLoaded] = useState(start);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    // back from a lesson: the same place in the day, at the step that is next
    if (!start?.cameBack) return;
    const frame = requestAnimationFrame(() =>
      document.querySelector("#tdSteps .now, #tdEnd")?.scrollIntoView({ block: "center" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [start]);
  if (!loaded)
    return (
      <AppCard>
        <p className="mt-0">{texts.failed}</p>
        <AppButton variant="navy" data-go="home">
          {texts.retry}
        </AppButton>
      </AppCard>
    );
  const { plan, finished } = loaded;
  const tick = async ({ i }: DayStep, done: boolean) => {
    setBusy(true);
    await host.day.tick(i, done);
    const next = await loadDay(host);
    setBusy(false);
    setLoaded(next ?? undefined);
  };
  const startNext = () => {
    remember(host, plan);
    setLoaded({ ...loaded, finished: undefined });
  };
  const isRunning = !finished && plan.pos > 0;
  return (
    <>
      <GraceNotice host={host} />
      {isRunning && <DayHead plan={plan} name={host.user.name.split(" ")[0] ?? ""} />}
      <LessonSoon host={host} />
      <TrainerWishes plan={plan} host={host} />
      {isRunning ? (
        <StepsOfTheDay loaded={loaded} host={host} busy={busy} onTick={(step, done) => void tick(step, done)} />
      ) : (
        <>
          {finished ? (
            <Finished plan={plan} day={finished} onStart={startNext} />
          ) : (
            <EndOfPlan plan={plan} host={host} />
          )}
          <MoreOfThePlan plan={plan} />
        </>
      )}
      <OfficialExam host={host} />
    </>
  );
}
