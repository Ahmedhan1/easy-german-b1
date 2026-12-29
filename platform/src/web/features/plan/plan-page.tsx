import { Check, Download, Flag, Goal, Lightbulb, MessageCircle, Mic, SpellCheck, Video, Volume2 } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { inBooks } from "../books/books";
import { stepIcon } from "../day/step-icons";
import { DAY_TEXTS } from "../day/texts";
import { German } from "../student/parts";
import { PLAN_TEXTS } from "./texts";
import { useVolumeName } from "./use-volume-name";
import { calendarDay, isKidsVolume, minutesOf, type PlanDay, type PlanState, type PlanStep } from "./volume";

const placeOf = (volume: string, day: number) => JSON.stringify(["plan", volume, String(day)]);

type Say = (german: string) => void;

/** One part of the day below its steps. */
const Part = ({ icon: Icon, title, children }: { icon: typeof Mic; title: ReactNode; children: ReactNode }) => (
  <section className="mb-2.5 rounded-[14px] bg-white px-4 py-3.5">
    <h4 className="mt-0 mb-2 flex items-center gap-1.5 text-[17px]">
      <Icon aria-hidden className="size-5 flex-none" /> <span>{title}</span>
    </h4>
    {children}
  </section>
);
const Points = ({ children }: { children: ReactNode }) => <ul className="m-0 ps-5 leading-[1.9]">{children}</ul>;

/** The lesson or the chapter behind a step. */
function OpenStep({ step: { go: place, u: address }, isMain }: { step: PlanStep; isMain: boolean | "gold" }) {
  const { open } = useTexts(DAY_TEXTS);
  const variant = isMain === "gold" ? "gold" : isMain ? "navy" : "soft";
  if (address) {
    const book = new URL(address);
    return (
      <a href={inBooks(book.pathname + book.hash)} className={`btn ${appButton(variant)}`}>
        {open}
      </a>
    );
  }
  if (!place) return null;
  const target = place.length > 1 ? { "data-lgo": JSON.stringify(place) } : { "data-go": place[0] };
  return (
    <button type="button" {...target} className={`btn ${appButton(variant)}`}>
      {open}
    </button>
  );
}

function Step({
  step,
  index,
  isDone,
  byHand,
  onTick,
}: {
  step: PlanStep;
  index: number;
  isDone: boolean;
  byHand: boolean;
  onTick: () => void;
}) {
  const texts = useTexts(PLAN_TEXTS);
  const { minutes } = useTexts(DAY_TEXTS);
  const Icon = stepIcon(step.k);
  return (
    <li
      className={`dpT mb-2.5 grid grid-cols-[44px_1fr_auto] items-center gap-2.5 rounded-[14px] border bg-white p-3 max-[561px]:grid-cols-[44px_1fr] ${step.o ? "border-dashed border-line" : "border-solid border-transparent"} ${isDone ? "ok" : ""}`}
    >
      <button
        type="button"
        data-tk={index}
        aria-pressed={isDone}
        aria-label={step.t}
        disabled={!byHand}
        title={byHand ? undefined : texts.automatic}
        onClick={onTick}
        className={`grid size-11 cursor-pointer place-items-center self-start rounded-full border-[1.5px] border-solid p-0 disabled:cursor-default ${isDone ? "border-[#e3f2ea] bg-[#e3f2ea] text-[#146340]" : "border-[#c9d3e4] bg-white text-transparent"}`}
      >
        <Check aria-hidden className="size-6" />
      </button>
      <div>
        <small className="flex flex-wrap items-center gap-x-1.5 font-semibold text-muted">
          <Icon aria-hidden className="size-4 flex-none" /> {step.s} · {step.m} {minutes}
          {!!step.o && ` · ${texts.optional}`}
        </small>
        <b className="block text-[17px]/[1.45] wrap-anywhere">
          <bdi>{step.t}</bdi>
        </b>
        {step.x && <small className="font-semibold text-muted">{step.x}</small>}
        {step.h && (
          <p className="mt-1 mb-0 flex items-start gap-1.5 text-[15px]/[1.6] text-[#33405c]">
            <Lightbulb aria-hidden className="mt-1 size-4 flex-none" /> <span>{step.h}</span>
          </p>
        )}
      </div>
      <div className="max-[561px]:col-span-full max-[561px]:*:w-full max-[561px]:has-[.plock]:*:justify-start">
        <OpenStep step={step} isMain={!isDone} />
      </div>
    </li>
  );
}

const SAY = "cursor-pointer rounded-xl border border-solid border-line text-inherit";

/** Pictures and sentences of a day for children: a tap says them. */
function PicturesToSay({ day: { pics, sents }, say }: { day: PlanDay; say: Say }) {
  return (
    <>
      {pics && (
        <div className="mb-2.5 grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-2.5 rounded-[14px] bg-white px-4 py-3.5">
          {pics.map(([german, translation, picture]) => (
            <button key={german} type="button" className={`${SAY} bg-white p-2`} onClick={() => say(german)}>
              {picture && (
                <img
                  src={`/${picture}`}
                  alt=""
                  loading="lazy"
                  className="mb-1.5 block aspect-square w-full rounded-xl object-cover"
                />
              )}
              <b className="block">
                <German>{german}</German>
              </b>
              <span className="text-muted">{translation}</span>
            </button>
          ))}
        </div>
      )}
      {sents?.map(([german, translation, picture]) => (
        <button
          key={german}
          type="button"
          onClick={() => say(german)}
          className={`${SAY} mb-2 grid w-full grid-cols-[86px_1fr] items-center gap-3 bg-white px-3 py-2 text-start`}
        >
          {picture ? (
            <img src={`/${picture}`} alt="" loading="lazy" className="h-[66px] w-[86px] rounded-xl object-cover" />
          ) : (
            <MessageCircle aria-hidden className="mx-auto size-8 text-navy" />
          )}
          <span>
            <b className="block text-[19px]">
              <German>{german}</German>
            </b>
            <span className="text-muted">{translation}</span>
          </span>
        </button>
      ))}
    </>
  );
}

function WordsOfTheDay({ words, say }: { words: NonNullable<PlanDay["words"]>; say: Say }) {
  const texts = useTexts(PLAN_TEXTS);
  return (
    <Part icon={stepIcon("words")} title={texts.words}>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-2">
        {words.map(([german, translation]) => (
          <button
            key={german}
            type="button"
            onClick={() => say(german)}
            className={`${SAY} flex min-h-11 items-center gap-2 bg-[#f8fafd] px-3 py-1.5 text-start`}
          >
            <Volume2 aria-hidden className="size-4 flex-none" />
            <b className="flex-1">
              <German>{german}</German>
            </b>
            <span className="text-muted">{translation}</span>
          </button>
        ))}
      </div>
    </Part>
  );
}

function QuickCheck({ questions }: { questions: NonNullable<PlanDay["quiz"]> }) {
  const texts = useTexts(PLAN_TEXTS);
  const [tried, setTried] = useState<string[]>([]);
  return (
    <Part icon={stepIcon("test")} title={texts.quiz}>
      {questions.map(({ q: question, o: options, a: answer }) => (
        <div key={question} className="dpQ mb-3 last:mb-0">
          <div lang="de" dir="ltr" className="text-start font-latin">
            {question}
          </div>
          <div lang="de" dir="ltr" className="mt-1.5 flex flex-wrap gap-2">
            {options.map((option) => {
              const key = `${question}|${option}`;
              const isRight = option === answer;
              const look = !tried.includes(key)
                ? "border-[#c9d3e4] bg-white text-navy"
                : isRight
                  ? "y border-[#1b7353] bg-[#1b7353] text-white"
                  : "z border-[#e58a97] bg-[#ffe9ec] text-navy";
              return (
                <button
                  key={option}
                  type="button"
                  data-qo={option}
                  aria-label={tried.includes(key) ? `${option} – ${isRight ? texts.right : texts.wrong}` : undefined}
                  onClick={() => setTried([...tried, key])}
                  className={`min-h-11 cursor-pointer rounded-xl border-[1.5px] border-solid px-3.5 py-1.5 font-latin text-[16px] font-semibold ${look}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </Part>
  );
}

/** What the day teaches, below its steps. */
function Contents({ day, say }: { day: PlanDay; say: Say }) {
  const texts = useTexts(PLAN_TEXTS);
  const { live, words, rule, say: talk, quiz, out } = day;
  return (
    <>
      {live && (
        <Part icon={Video} title={texts.session(live.n, live.of)}>
          <p className="mt-0">{live.t}</p>
          <Points>
            {live.p.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </Points>
        </Part>
      )}
      <PicturesToSay day={day} say={say} />
      {!!words?.length && <WordsOfTheDay words={words} say={say} />}
      {rule && (
        <Part
          icon={SpellCheck}
          title={
            <>
              {texts.remember}: <bdi>{rule.t}</bdi>
            </>
          }
        >
          <p className="mt-0">
            <German>{rule.ok[0]}</German>
          </p>
          <p className="my-1.5 flex flex-wrap gap-x-3">
            <s className="text-[#b42318]">
              <German>{rule.x[0]}</German>
            </s>
            <b className="text-[#0a7a3d]">
              <German>{rule.x[1]}</German>
            </b>
          </p>
          {rule.x[2] && <p className="m-0 text-muted">{rule.x[2]}</p>}
        </Part>
      )}
      {talk && (
        <Part icon={Mic} title={texts.speak}>
          <p className="mt-0">{talk.t}</p>
          <Points>
            {talk.q.map((question) => (
              <li key={question} className="font-semibold">
                <German>{question}</German>
              </li>
            ))}
          </Points>
          {talk.st.length > 0 && (
            <p lang="de" dir="ltr" className="mt-2 mb-0 font-latin text-[#1d4ed8]">
              {talk.st.join("  ·  ")}
            </p>
          )}
        </Part>
      )}
      {!!quiz?.length && <QuickCheck questions={quiz} />}
      <Part icon={Flag} title={texts.outcome}>
        <Points>
          {out.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </Points>
      </Part>
    </>
  );
}

function DayPicture({ plan, day }: { plan: PlanState; day: PlanDay }) {
  const texts = useTexts(PLAN_TEXTS);
  const { time } = useTexts(DAY_TEXTS);
  const { days, finished, volume } = plan;
  const done = finished.filter(Boolean).length;
  return (
    <header className="dpH relative flex min-h-[150px] flex-col justify-end overflow-hidden rounded-[20px] bg-navy p-5 text-white">
      <img src={`/${day.img}`} alt="" className="absolute inset-0 size-full object-cover object-[center_30%]" />
      <div className="absolute inset-0 bg-linear-to-r from-[rgb(20_29_50/.95)] from-30% via-[rgb(20_29_50/.6)] via-65% to-[rgb(20_29_50/.25)] rtl:bg-linear-to-l" />
      <div className="relative">
        <b className="text-[30px]/[1.2] text-gold">
          {texts.dayNumber(day.n)} <small className="text-[15px] font-medium text-white">{texts.of(days.length)}</small>
        </b>
        <h3 className="my-0.5 text-[21px] text-white">
          <bdi>{day.title}</bdi>
        </h3>
        <span>
          {isKidsVolume(volume) ? texts.unit : texts.week} {day.w} · {time(...minutesOf(day))}
        </span>
      </div>
      <progress
        value={done}
        max={days.length}
        aria-label={texts.daysDone(done)}
        className="absolute inset-x-0 bottom-0 h-[7px] w-full appearance-none border-0 bg-white/20 [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-gold"
      />
    </header>
  );
}

/** Below the steps: what is still open, or the way to the next day. */
function DayEnd({ plan, day, onReopen }: { plan: PlanState; day: PlanDay; onReopen: () => void }) {
  const texts = useTexts(PLAN_TEXTS);
  const { volume, n, days, steps, finished } = plan;
  const open = day.tasks.find(({ o }, index) => !o && !steps[index]?.ok);
  return (
    <div id="dpF" className="mb-2.5 rounded-[14px] bg-white px-4 py-3.5 text-center">
      {finished[n - 1] ? (
        <>
          <p className="mt-0">
            <b>{texts.finished}</b>
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {n < days.length && (
              <button type="button" data-lgo={placeOf(volume, n + 1)} className={`btn gold ${appButton("gold")}`}>
                {texts.nextDay}
              </button>
            )}
            {day.tasks.some(({ o }, index) => !o && steps[index]?.byHand) && (
              <AppButton variant="soft" onClick={onReopen}>
                {texts.reopen}
              </AppButton>
            )}
          </div>
        </>
      ) : (
        open && (
          <>
            <p className="mt-0">
              {texts.nextStep}
              <b>
                <bdi>{open.t}</bdi>
              </b>
              {texts.nextStepText}
            </p>
            <OpenStep step={open} isMain="gold" />
          </>
        )
      )}
    </div>
  );
}

const DAY_KINDS = {
  rev: "border-[#c9d3e4] bg-[#eff5ff] text-navy",
  live: "border-gold bg-[#fff1c4] text-navy",
  free: "border-[#c9d3e4] bg-[#edfaf2] text-navy",
  final: "border-[#c9d3e4] bg-[#fce9ec] text-navy",
};
const isKind = (kind: string): kind is keyof typeof DAY_KINDS => kind in DAY_KINDS;

function AllDays({ plan, calendar }: { plan: PlanState; calendar: number }) {
  const texts = useTexts(PLAN_TEXTS);
  const { volume, n, days, finished } = plan;
  const look = ({ live, kind }: PlanDay, isFinished: boolean | undefined) => {
    if (isFinished) return "d border-[#1b7353] bg-[#1b7353] text-white";
    const name = live ? "live" : kind;
    return isKind(name) ? DAY_KINDS[name] : "border-[#c9d3e4] bg-white text-navy";
  };
  return (
    <AppCard className="mt-3.5">
      <CardTitle>
        <span>
          {texts.allDays} · <small className="text-muted">{texts.daysDone(finished.filter(Boolean).length)}</small>
        </span>
      </CardTitle>
      {calendar > 0 && calendar <= days.length && <p className="mt-0 text-muted">{texts.calendar(calendar)}</p>}
      <div className="dpK grid grid-cols-[repeat(auto-fill,minmax(52px,1fr))] gap-1.5">
        {days.map((day, index) => (
          <button
            key={day.n}
            type="button"
            data-lgo={placeOf(volume, day.n)}
            aria-label={texts.dayNumber(day.n)}
            aria-current={day.n === n ? "date" : undefined}
            className={`min-h-12 cursor-pointer rounded-xl border border-solid p-0 font-bold aria-[current]:outline-3 aria-[current]:outline-offset-1 aria-[current]:outline-navy ${look(day, finished[index])}`}
          >
            {day.n}
          </button>
        ))}
      </div>
      {!isKidsVolume(volume) && (
        <p className="mt-3 mb-0 flex flex-wrap gap-x-4 gap-y-1 text-[13.6px]">
          {(["rev", "live", "free", "final"] as const).map((kind) => (
            <span key={kind} className="flex items-center gap-1.5">
              <span className={`size-4 rounded border border-solid ${DAY_KINDS[kind]}`} /> {texts.kinds[kind]}
            </span>
          ))}
        </p>
      )}
    </AppCard>
  );
}

/** `undefined`: the plan could not be loaded. */
export const loadPlan = (host: AppHost, volume?: string, day?: string): Promise<PlanState | undefined> =>
  host.plan.load(volume, Number(day) || 0).catch(() => undefined);

/** The whole plan: one page for every day of the package. */
export function PlanPage({ host, start }: { host: AppHost; start: PlanState | undefined }) {
  const texts = useTexts(PLAN_TEXTS);
  const { goal, retry } = useTexts(DAY_TEXTS);
  const { language } = useLanguage();
  const nameOf = useVolumeName();
  const [plan, setPlan] = useState(start);
  const day = plan?.days[plan.n - 1];
  if (!plan || !day)
    return (
      <>
        <ViewTitle>{texts.title}</ViewTitle>
        <AppCard>
          <p className="mt-0">{texts.failed}</p>
          <AppButton variant="navy" onClick={() => void loadPlan(host).then(setPlan)}>
            {retry}
          </AppButton>
        </AppCard>
      </>
    );
  const { volumes, started, tick, reopen } = host.plan;
  const { volume, n, days, pos, steps } = plan;
  const pdf = `/api/me/plan-pdf?v=${volume}&l=${language}`;
  const goTo = (variant: "soft" | "navy", target: number, label: string) => (
    <AppButton variant={variant} data-lgo={placeOf(volume, target)}>
      {label}
    </AppButton>
  );
  return (
    <>
      <ViewTitle
        action={
          <a href={pdf} download className={appButton("soft")}>
            <Download aria-hidden className="size-4" /> PDF
          </a>
        }
      >
        {texts.title}
      </ViewTitle>
      {volumes.length > 1 && (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring a frame of its own; these buttons only choose a part
        <div role="group" className="dpV mb-3 flex flex-wrap gap-2">
          {volumes.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === volume}
              data-lgo={placeOf(name, 0)}
              className={`min-h-11 cursor-pointer rounded-[10px] border border-solid px-4 py-1 font-semibold ${name === volume ? "border-navy bg-navy text-white" : "border-[#c9d3e4] bg-white text-navy"}`}
            >
              {nameOf(name)}
            </button>
          ))}
        </div>
      )}
      <DayPicture plan={plan} day={day} />
      <p className="my-3 rounded-[14px] bg-white px-4 py-3 text-[17px]/[1.6] font-bold">
        <small className="flex items-center gap-1.5 text-[#8a6a00]">
          <Goal aria-hidden className="size-4" /> {goal}
        </small>
        {day.goal}
      </p>
      <ol className="m-0 list-none p-0">
        {day.tasks.map((step, index) => {
          const { ok = false, byHand = false } = steps[index] ?? {};
          return (
            <Step
              // the steps of a day never change their order, and two of them can have the same name
              key={index}
              step={step}
              index={index}
              isDone={ok}
              byHand={byHand}
              onTick={() => void tick(volume, n, index, !ok).then(setPlan)}
            />
          );
        })}
      </ol>
      <Contents day={day} say={host.say} />
      <DayEnd plan={plan} day={day} onReopen={() => void reopen(volume, n).then(setPlan)} />
      <div className="my-3.5 flex flex-wrap items-center gap-2">
        {n > 1 && goTo("soft", n - 1, texts.dayNumber(n - 1))}
        {pos > 0 && pos !== n && goTo("navy", pos, `${texts.todayIs}: ${pos}`)}
        {n < days.length && goTo("soft", n + 1, texts.dayNumber(n + 1))}
      </div>
      <AllDays plan={plan} calendar={calendarDay(volumes, volume, started, Date.now())} />
      <AppCard className="mt-3.5">
        <CardTitle>
          <Download aria-hidden className="size-5" /> {texts.pdf}
        </CardTitle>
        <p className="mt-0">{texts.pdfText}</p>
        <a href={pdf} download className={appButton("navy")}>
          {texts.pdf}
        </a>
      </AppCard>
    </>
  );
}
