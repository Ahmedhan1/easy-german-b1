import {
  ArrowLeft,
  ArrowRight,
  Check,
  Circle,
  Globe,
  Headphones,
  Languages,
  Layers,
  type LucideIcon,
  Mail,
  MessageCircle,
  Mic,
  NotebookPen,
  Phone,
  Play,
  Repeat,
  Rocket,
  Target,
} from "lucide-react";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { AppCard, appButton, CardTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { German, Pill } from "../student/parts";
import { DialogueStep } from "./dialogue-step";
import { SpeakStep, WriteStep } from "./hand-in-steps";
import {
  type HandIn,
  isStep,
  isStepDone,
  loadHandIns,
  openSteps,
  STEP_NAMES,
  type StepName,
  TASKS,
  type Unit,
  type UnitProgress,
  withScore,
} from "./hire";
import { GOOD, LABEL, type StepProps, Translated, TWO_COLUMNS, useExplained } from "./parts";
import { CallStep, DictationStep, ShadowingStep, TranslateStep } from "./practice-steps";
import { GrammarStep, PhrasesStep, TestStep, WordsStep } from "./study-steps";
import { HIRE_TEXTS } from "./texts";
import { VideoStep } from "./video-step";

const ICONS: Record<StepName, LucideIcon> = {
  start: Rocket,
  video: Play,
  words: Layers,
  dialog: Headphones,
  phrases: MessageCircle,
  grammar: Languages,
  translate: Globe,
  dict: NotebookPen,
  shadow: Repeat,
  role: Phone,
  write: Mail,
  speak: Mic,
  test: Target,
};

function StartStep({ unit, progress, open }: StepProps) {
  const texts = useTexts(HIRE_TEXTS);
  const explained = useExplained();
  return (
    <>
      <div className={TWO_COLUMNS}>
        <AppCard>
          <CardTitle>
            <Target aria-hidden className="size-5" /> {texts.goals}
          </CardTitle>
          <ul className="my-2 list-disc ps-6">
            {unit.goal.map((goal) => (
              <li key={goal.de}>
                <Translated {...goal} />
              </li>
            ))}
          </ul>
        </AppCard>
        <AppCard>
          <CardTitle>
            <MessageCircle aria-hidden className="size-5" /> {texts.topic}
          </CardTitle>
          <ol className="my-2 list-decimal ps-6">
            {unit.warm.map((question) => (
              <li key={question.de}>
                <Translated {...question} />
              </li>
            ))}
          </ol>
        </AppCard>
      </div>
      <AppCard className="mt-3.5">
        <p className="mt-0 mb-3">{texts.how}</p>
        <ul className="m-0 flex list-none flex-wrap p-0">
          {TASKS.map((step) => {
            const Icon = ICONS[step];
            const State = open.includes(step) ? Circle : Check;
            return (
              <li key={step} className={LABEL}>
                <State aria-hidden className="size-3.5" />
                {!open.includes(step) && <span className="sr-only">✓</span>}
                <Icon aria-hidden className="size-4" /> {texts.steps[step]}
              </li>
            );
          })}
        </ul>
        {progress?.done && <div className={`mt-2.5 ${GOOD}`}>✓ {texts.unitDone}</div>}
        {unit.hw.length > 0 && (
          <>
            <h4 className="mt-4 mb-2 text-[16px] font-bold">{texts.extra}</h4>
            <ul className="my-2 list-disc ps-6">
              {unit.hw.map((extra) => (
                <li key={extra.de}>{explained(extra)}</li>
              ))}
            </ul>
          </>
        )}
      </AppCard>
    </>
  );
}

const PAGES: Record<StepName, (props: StepProps) => ReactNode> = {
  start: StartStep,
  video: VideoStep,
  words: WordsStep,
  dialog: DialogueStep,
  phrases: PhrasesStep,
  grammar: GrammarStep,
  translate: TranslateStep,
  dict: DictationStep,
  shadow: ShadowingStep,
  role: CallStep,
  write: WriteStep,
  speak: SpeakStep,
  test: TestStep,
};

/** Back and forward point the other way in Arabic. */
function Way({ to, forward = false, children }: { to: string[]; forward?: boolean; children: ReactNode }) {
  const Arrow = forward === (useLanguage().language === "ar") ? ArrowLeft : ArrowRight;
  return (
    <button type="button" data-lgo={JSON.stringify(to)} className={appButton(forward ? "gold" : "soft")}>
      {!forward && <Arrow aria-hidden className="size-4 flex-none" />}
      {children}
      {forward && <Arrow aria-hidden className="size-4 flex-none" />}
    </button>
  );
}

/** The name of the unit and its steps; they stay in view. */
function UnitTop({ unit, step: current, open }: { unit: Unit; step: StepName; open: StepName[] }) {
  const texts = useTexts(HIRE_TEXTS);
  const bar = useRef<HTMLElement>(null);
  // only the bar moves, never the page
  useLayoutEffect(() => {
    const button = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (!bar.current || !button) return;
    const distance = button.getBoundingClientRect().left - bar.current.getBoundingClientRect().left;
    bar.current.scrollLeft += distance - (bar.current.clientWidth - button.offsetWidth) / 2;
  }, []);
  return (
    <div className="hz-top sticky top-0 z-5 max-w-full min-w-0 bg-[#f4f6fa] pt-1.5 pb-2">
      <div className="topline">
        <h2 className="text-[clamp(20px,2.4vw,28px)]">
          <Pill>
            <German>{unit.lv}</German>
          </Pill>{" "}
          <bdi>
            {texts.unit} {unit.n}
          </bdi>{" "}
          · <German>{unit.t.de}</German>
        </h2>
        <Way to={["hire"]}>{texts.allUnits}</Way>
      </div>
      <progress
        id="hzPr"
        aria-label={texts.map}
        value={TASKS.length - open.length}
        max={TASKS.length}
        className="block h-1.5 w-full appearance-none overflow-hidden rounded-md border-0 bg-[#e9ecf4] [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-[#e9ecf4] [&::-webkit-progress-value]:bg-gold"
      />
      <nav ref={bar} aria-label={texts.map} className="hz-steps flex gap-1.5 overflow-x-auto px-0.5 pt-1 pb-2">
        {STEP_NAMES.map((step) => {
          const Icon = ICONS[step];
          const done = step !== "start" && !open.includes(step);
          return (
            <button
              key={step}
              type="button"
              data-hst={step}
              data-lgo={JSON.stringify(["hire", unit.id, step])}
              aria-current={step === current ? "step" : undefined}
              className={`inline-flex min-h-10 flex-none cursor-pointer items-center gap-1.5 rounded-full border border-solid px-3 py-[7px] text-[14px] max-[901px]:min-h-11 ${step === current ? "on border-navy bg-navy text-white" : "border-line bg-white text-ink"} ${done ? "ok" : ""}`}
            >
              <Icon aria-hidden className="size-4" /> {texts.steps[step]}
              {done && <b className={step === current ? "text-[#7ce0a8]" : "text-[#1f7a4d]"}>✓</b>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export function UnitPage({
  keeper,
  unit,
  next,
  start,
  place,
}: {
  keeper: LessonKeeper;
  unit: Unit;
  next: Unit | undefined;
  start: HandIn[];
  place: string | undefined;
}) {
  const texts = useTexts(HIRE_TEXTS);
  const step = isStep(place) ? place : "start";
  const number = STEP_NAMES.indexOf(step);
  const [items, setItems] = useState(start);
  const latest = useRef(start);
  const [progress, setProgress] = useState(() => keeper.hireProgress()[unit.id]);
  const open = openSteps(unit.id, progress, items);
  const change = (now: UnitProgress, counts: boolean) => {
    keeper.keepHire(unit.id, now, counts);
    setProgress(now);
  };
  const Page = PAGES[step];
  const before = STEP_NAMES[number - 1];
  const after = STEP_NAMES[number + 1];
  return (
    <div className="max-w-full min-w-0">
      <UnitTop unit={unit} step={step} open={open} />
      <div id="hzS">
        <Page
          unit={unit}
          keeper={keeper}
          progress={progress}
          items={items}
          open={open}
          onScore={(score) =>
            change(withScore(unit.id, keeper.hireProgress()[unit.id], latest.current, step, score), true)
          }
          onKeep={(part) => change({ st: {}, ...keeper.hireProgress()[unit.id], ...part }, false)}
          onHandedIn={async () => {
            latest.current = (await loadHandIns(true)).items;
            setItems(latest.current);
          }}
        />
      </div>
      <div className="mt-3.5 flex flex-wrap justify-between gap-2">
        {before ? <Way to={["hire", unit.id, before]}>{texts.steps[before]}</Way> : <span />}
        {after && (
          <Way forward to={["hire", unit.id, after]}>
            {texts.steps[after]}
          </Way>
        )}
        {!after && next && isStepDone(unit.id, progress, items, "test") && progress?.done && (
          <Way forward to={["hire", next.id]}>
            {texts.nextUnit}: <German>{next.t.de}</German>
          </Way>
        )}
      </div>
    </div>
  );
}
