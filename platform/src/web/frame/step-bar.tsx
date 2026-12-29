import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { type ReactNode, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { appButton } from "../app/ui";
import { stepIcon } from "../features/day/step-icons";
import { German } from "../features/student/parts";
import { useLanguage, useTexts } from "../lib/language";
import { type OwnStep, type Place, stepAfter } from "./day-rules";
import { needOf, type PageNeed, showWork } from "./page-needs";
import { STEP_TEXTS } from "./step-texts";
import type { Steps } from "./steps";

const PAGE = "#view";

/** What the open page still asks for; it follows the page, which draws itself anew after every answer. */
function usePageNeed(isAsked: boolean): PageNeed | null {
  const [need, setNeed] = useState<PageNeed | null>(null);
  useLayoutEffect(() => {
    const view = document.querySelector(PAGE);
    if (!isAsked || !view) return setNeed(null);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const look = () => setNeed(needOf(view));
    look();
    const changes = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(look, 60);
    });
    changes.observe(view, { childList: true, subtree: true });
    return () => {
      changes.disconnect();
      clearTimeout(timer);
    };
  }, [isAsked]);
  return isAsked ? need : null;
}

export interface OpenStep {
  step: OwnStep | undefined;
  /** The required steps of the day; empty when this place is none of them. */
  required: OwnStep[];
  /** What is missing before the step counts. */
  need: PageNeed | null;
}
/** The step of the day behind the open place. */
export function useOpenStep(steps: Steps, place: Place): OpenStep {
  useSyncExternalStore(steps.subscribe, steps.version, steps.version);
  const { step, required } = steps.at(place);
  const need = usePageNeed(Boolean(required.length && step && (step.p || step.bp) && !step.ok));
  return { step, required, need };
}

const useBusy = () => {
  const [busy, setBusy] = useState(false);
  const run = (work: () => Promise<void>) => () => {
    setBusy(true);
    void work().finally(() => setBusy(false));
  };
  return [busy, run] as const;
};
const Forward = () => {
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  return <Arrow aria-hidden className="size-4 flex-none" />;
};
const LINK =
  "bk cursor-pointer border-0 bg-transparent p-0 text-[15px] font-semibold underline underline-offset-4 min-h-11";

/**
 * Above a lesson: which step of the day it is, the way back to the day, a question to the trainer, and the next step. Above
 * a lesson that is no step only the way back and the question.
 */
export function StepBar({
  steps,
  open: { step, required, need },
  isLesson,
  mayAsk,
  onAsk,
}: {
  steps: Steps;
  open: OpenStep;
  isLesson: boolean;
  /** There is a trainer to ask. */
  mayAsk: boolean;
  onAsk: () => void;
}) {
  const { language } = useLanguage();
  const texts = useTexts(STEP_TEXTS);
  const [busy, run] = useBusy();
  const isStep = step !== undefined && required.length > 0;
  const Back = language === "ar" ? ChevronRight : ChevronLeft;
  const ask = isLesson && (isStep || mayAsk) && (
    <button
      type="button"
      data-ask=""
      aria-label={texts.ask}
      onClick={onAsk}
      className={`btn as inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-solid px-3.5 py-[9px] text-[14px] font-semibold ${isStep ? "border-[#6b7ba6] bg-transparent text-white" : "border-[#c9d3e4] bg-white text-[#23408e]"}`}
    >
      <MessageCircle aria-hidden className="size-4 flex-none" />
      <span className={isStep ? "max-[561px]:sr-only" : ""}>{texts.ask}</span>
    </button>
  );
  if (!isStep)
    return (
      <nav id="stepBar" aria-label={texts.day} className="ask mb-1.5 flex flex-wrap items-center justify-between gap-3">
        <button type="button" data-home="" onClick={steps.back} className={`${LINK} text-[#23408e]`}>
          {texts.back}
        </button>
        {ask}
      </nav>
    );
  return (
    <nav
      id="stepBar"
      aria-label={texts.day}
      className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-navy px-3.5 py-2 text-white min-[421px]:max-[561px]:flex-nowrap max-[561px]:gap-2 max-[561px]:px-3"
    >
      <button type="button" data-home="" onClick={steps.back} className={`${LINK} text-white`}>
        <span className="max-[561px]:hidden">{texts.back}</span>
        <span className="hidden items-center gap-1 max-[561px]:inline-flex">
          <Back aria-hidden className="size-4 flex-none" /> {texts.day}
        </span>
      </button>
      <b className="min-w-0 flex-[1_1_130px] text-[15px] max-[561px]:flex-[1_1_60px] max-[561px]:text-center max-[561px]:text-[14px] max-[561px]:whitespace-nowrap">
        {texts.step(required.indexOf(step) + 1, required.length)}
      </b>
      {ask}
      {need ? (
        <button type="button" data-ex="" onClick={() => showOpenWork()} className={`btn gold ${appButton("gold")}`}>
          {texts.missing[need].short} <ArrowDown aria-hidden className="size-4 flex-none" />
        </button>
      ) : (
        <button
          type="button"
          data-next=""
          disabled={busy}
          onClick={run(() => steps.next(step))}
          className={`btn gold ${appButton("gold")}`}
        >
          {texts.next} <Forward />
        </button>
      )}
    </nav>
  );
}

function showOpenWork() {
  const view = document.querySelector(PAGE);
  if (view) showWork(view);
}

/** The end of a lesson: never the next lesson of the same section, always the next step of the day or the way back to it. */
export function StepEnd({
  steps,
  open: { step, required, need },
  view,
}: {
  steps: Steps;
  open: OpenStep;
  /** The view this lesson belongs to. */
  view: string;
}) {
  const texts = useTexts(STEP_TEXTS);
  const [busy, run] = useBusy();
  const own = steps.day();
  const card = (isPassed: boolean, words: ReactNode, actions: ReactNode) => (
    <section
      id="stepEnd"
      data-v={view}
      className={`card mt-4.5 flex flex-wrap items-center gap-x-3.5 gap-y-2.5 rounded-[14px] border-2 border-solid p-5 max-[901px]:p-4 ${isPassed ? "ok border-[#1b7353] bg-[#f3fbf6]" : "border-gold bg-white"} *:[button]:min-h-12 max-[561px]:*:[button]:flex-[1_1_100%] max-[561px]:*:[button]:whitespace-normal`}
    >
      <div className="b min-w-0 flex-[1_1_220px] leading-[1.7] wrap-anywhere max-[561px]:basis-full">{words}</div>
      {actions}
    </section>
  );
  const back = (
    <button type="button" data-home="" onClick={steps.back} className={`btn soft ${appButton("soft")}`}>
      {texts.back}
    </button>
  );
  const heading = (text: string) => <b className="block text-[17px]">{text}</b>;
  if (!step || !own || !required.length)
    return card(
      Boolean(step?.ok),
      heading(texts.end.title),
      <button type="button" data-home="" onClick={steps.back} className={`btn gold ${appButton("gold")}`}>
        <Check aria-hidden className="size-4 flex-none" /> {texts.back}
      </button>,
    );
  const following = stepAfter(own, step);
  if (need) {
    const score = need === "questions" ? steps.scoreOf(step) : undefined;
    const { title, about, go } = texts.missing[need];
    return card(
      false,
      <>
        {heading(score === undefined ? title : texts.low.title(score))}
        <span className="mt-1 block text-muted">{score === undefined ? about : texts.low.about}</span>
      </>,
      <>
        <button type="button" data-ex="" onClick={showOpenWork} className={`btn gold ${appButton("gold")}`}>
          <ArrowUp aria-hidden className="size-4 flex-none" /> {score === undefined ? go : texts.low.again}
        </button>
        {following ? (
          <button
            type="button"
            data-later={following.i}
            onClick={() => steps.leaveOpen(step)}
            className={`btn soft ${appButton("soft")}`}
          >
            {texts.later} <Forward />
          </button>
        ) : (
          back
        )}
        {steps.isPreview && (
          <button
            type="button"
            data-skip=""
            disabled={busy}
            onClick={run(() => steps.next(step, true))}
            className={`btn soft ${appButton("soft")}`}
          >
            {texts.skip}
          </button>
        )}
      </>,
    );
  }
  const Icon = following && stepIcon(following.k);
  return card(
    Boolean(step.ok),
    <>
      {heading(step.ok ? texts.passed : texts.end.title)}
      {following && Icon && (
        <span className="nx mt-1.5 block">
          <small className="block text-[#5a6785]">{texts.end.after}</small>
          <span className="flex items-center gap-1.5 font-semibold">
            <Icon aria-hidden className="size-4.5 flex-none" /> {following.s}
          </span>
          <German className="block font-semibold">{following.t}</German>
        </span>
      )}
    </>,
    <>
      <button
        type="button"
        data-next=""
        disabled={busy}
        onClick={run(() => steps.next(step))}
        className={`btn gold ${appButton("gold")}`}
      >
        {following ? texts.end.next : texts.end.last} <Forward />
      </button>
      {back}
    </>,
  );
}
