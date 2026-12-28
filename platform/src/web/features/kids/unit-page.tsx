import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { celebrate } from "./confetti";
import {
  isOlder,
  isPageDone,
  isStepDone,
  PAGE_NAMES,
  PAGES,
  type PageName,
  type StepName,
  stepsOf,
  type Unit,
  type UnitOutline,
  withStep,
} from "./kids";
import { BOX, FOCUS, HEADING, Icon, KidButton, Right, ScenePicture, type StepProps } from "./parts";
import { QuizStep, SecondStoryStep, StoryStep } from "./story-steps";
import { MissionStep, SpeakStep } from "./talk-steps";
import { KIDS_TEXTS } from "./texts";
import { LessonVideo, VideoStep } from "./video";
import { ListenStep, MemoryStep, WordsStep } from "./word-steps";
import { BuildStep, SpellStep } from "./writing-steps";

const STEPS: Record<Exclude<StepName, "video">, (props: StepProps) => ReactNode> = {
  words: WordsStep,
  listen: ListenStep,
  memory: MemoryStep,
  riddle: (props) => <ListenStep {...props} riddles={props.unit.r} />,
  build: BuildStep,
  spell: SpellStep,
  story: StoryStep,
  quiz: QuizStep,
  read: SecondStoryStep,
  speak: SpeakStep,
  mission: MissionStep,
};

/** The name of the unit; on a phone it stays in view with the way back to the map (class "kq-top" for the app's own back button). */
function UnitTop({ unit }: { unit: UnitOutline }) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  const Back = language === "ar" ? ArrowRight : ArrowLeft;
  return (
    <div className="kq-top mb-3.5 flex items-center gap-3 max-[900px]:sticky max-[900px]:top-14 max-[900px]:z-20 max-[900px]:-mx-3.5 max-[900px]:mb-2.5 max-[900px]:bg-[#f2f4f8] max-[900px]:px-3.5 max-[900px]:py-2">
      <button
        type="button"
        aria-label={texts.map}
        data-lgo={JSON.stringify(["kids"])}
        className={`grid size-13 flex-none cursor-pointer place-items-center rounded-[18px] border-2 border-solid border-kid-line bg-white p-0 text-kid-blue shadow-[0_4px_0_var(--color-kid-line)] max-[900px]:size-[46px] ${FOCUS}`}
      >
        <Back aria-hidden className="size-6" strokeWidth={3} />
      </button>
      <div className="min-w-0">
        <h2
          lang="de"
          dir="ltr"
          className={`text-[clamp(23px,4.6vw,34px)] wrap-anywhere max-[900px]:text-[21px] rtl:text-right ${HEADING}`}
        >
          {unit.t.de}
        </h2>
        <small className="block text-[16px] text-kid-slate max-[900px]:text-[14px]">
          {texts.unit} {unit.n}
          {language !== "de" && ` · ${unit.t[language]}`}
        </small>
      </div>
    </div>
  );
}

export function LockedUnit({ unit }: { unit: UnitOutline }) {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <>
      <UnitTop unit={unit} />
      <section className={`text-center ${BOX}`}>
        <ScenePicture src={unit.img} height={600} className="mx-auto mb-3.5 max-w-[420px]" />
        <h3 className={`flex items-center justify-center gap-2 text-[23px] ${HEADING}`}>
          <Lock aria-hidden className="size-6" /> {texts.locked}
        </h3>
        <p>{texts.lockedAbout}</p>
        <KidButton data-go="shop">{texts.packages}</KidButton>
      </section>
    </>
  );
}

function StepBox({
  icon,
  title,
  about,
  step,
  done = false,
  message,
  children,
}: {
  icon: StepName;
  title: string;
  about: string;
  /** Unset for the video between the steps, which has no result of its own there. */
  step?: StepName;
  done?: boolean;
  message?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section data-kst={step} className={`${BOX} max-[900px]:scroll-mt-[130px] ${done ? "ok" : ""}`}>
      <header className="mb-4.5 flex items-center gap-3.5">
        <Icon
          name={icon}
          className="size-14 flex-none rounded-[18px] bg-kid-sky p-[9px] max-[760px]:size-12 max-[760px]:p-[7px]"
        />
        <div>
          <h3 className={`text-[23px] max-[760px]:text-[21px] ${HEADING}`}>{title}</h3>
          <p className="m-0 text-[17px] leading-[1.35] text-kid-slate">{about}</p>
        </div>
        {done && <span className="ms-auto text-[26px]">⭐</span>}
      </header>
      <div data-body="">{children}</div>
      <div role="status" className="mt-3 min-h-[30px] text-center text-[20px] font-extrabold empty:m-0 empty:min-h-0">
        {message}
      </div>
    </section>
  );
}

/** One of the six pages of a unit: its steps, and a video that belongs to them. */
export function UnitPage({
  keeper,
  unit,
  next,
  place,
  video,
}: {
  keeper: LessonKeeper;
  unit: Unit;
  next: UnitOutline | undefined;
  /** The name of a page or of a step. */
  place: string | undefined;
  /** The number of the video to begin with. */
  video: number | undefined;
}) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  const [writes] = useState(isOlder);
  const [progress, setProgress] = useState(() => keeper.kidsProgress()[unit.id]);
  const [messages, setMessages] = useState<Partial<Record<StepName, ReactNode>>>({});
  const steps = stepsOf(unit, progress, writes);
  const stepsOn = (page: PageName): StepName[] => PAGES[page].filter((step) => step !== "spell" || writes);
  const [page] = useState<PageName>(
    () =>
      PAGE_NAMES.find((name) => name === place || stepsOn(name).some((step) => step === place)) ??
      PAGE_NAMES.find((name) => name !== "video" && !isPageDone(name, progress, steps)) ??
      "words",
  );
  const number = PAGE_NAMES.indexOf(page);
  const nextPage = PAGE_NAMES[number + 1];
  const pageVideo = page === "video" ? undefined : unit.v[number];
  const Next = language === "ar" ? ArrowLeft : ArrowRight;

  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    keeper.stopSpeaking();
    const names: readonly string[] = PAGES[page];
    const wanted = names.indexOf(place ?? "");
    if (wanted > 0 && place !== page) body.current?.querySelector(`[data-kst="${place}"]`)?.scrollIntoView();
    else scrollTo(0, 0);
  }, [keeper, page, place]);

  const say = (step: StepName) => (message: ReactNode) => setMessages((now) => ({ ...now, [step]: message }));
  const finish = (step: StepName) => (score: number) => {
    const before = keeper.kidsProgress()[unit.id];
    const now = withStep(before, step, score, stepsOf(unit, before, writes));
    keeper.keepUnit(unit.id, now);
    setProgress(now);
    say(step)(<Right>{!before?.done && now.done ? texts.finished : `${texts.good} ⭐`}</Right>);
    if (score >= 60) celebrate();
  };

  const boxes = stepsOn(page).map((step) => {
    const props: StepProps = { unit, keeper, onScore: finish(step), onMessage: say(step) };
    const Step = step === "video" ? undefined : STEPS[step];
    return (
      <StepBox
        key={step}
        icon={step}
        step={step}
        title={step === "video" ? texts.video.watch : texts.steps[step]}
        about={texts.about[step]}
        done={isStepDone(progress, step)}
        message={messages[step]}
      >
        {Step ? <Step {...props} /> : <VideoStep {...props} start={video} />}
      </StepBox>
    );
  });
  if (pageVideo) {
    boxes.splice(
      page === "words" || page === "talk" ? 0 : 1,
      0,
      <StepBox key="extra" icon="video" title={texts.video.watch} about={texts.about.video}>
        <LessonVideo unit={unit} keeper={keeper} video={pageVideo} onScore={finish("video")} />
      </StepBox>,
    );
  }

  return (
    <>
      <UnitTop unit={unit} />
      <nav aria-label={`${texts.unit} ${unit.n}`} className="mb-5 grid grid-cols-6 gap-2 max-[760px]:grid-cols-3">
        {PAGE_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            data-pg={name}
            data-lgo={JSON.stringify(["kids", unit.id, name])}
            aria-current={name === page ? "page" : undefined}
            className={`relative flex min-h-[84px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[20px] border-0 px-1 py-2 font-kid text-[16px] leading-[1.15] font-bold max-[760px]:min-h-[76px] ${FOCUS} ${name === page ? "bg-kid-blue text-white shadow-[0_5px_0_var(--color-kid-navy)]" : "bg-white text-kid-ink shadow-[0_5px_0_var(--color-kid-line)]"}`}
          >
            <Icon name={name} className="size-9" />
            {texts.pages[name]}
            {isPageDone(name, progress, steps) && (
              <span className="absolute -top-1.5 -end-0.5 grid size-[26px] place-items-center rounded-full border-2 border-solid border-white bg-kid-leaf text-white">
                <Check aria-hidden className="size-4" strokeWidth={3} />
              </span>
            )}
          </button>
        ))}
      </nav>
      <div ref={body} id="kdBody">
        {boxes}
      </div>
      <div className="mt-1.5 mb-7.5 flex flex-wrap justify-between gap-3 max-[760px]:*:flex-1">
        <KidButton look="light" to={["kids"]}>
          {texts.map}
        </KidButton>
        {(nextPage || next) && (
          <KidButton id="kdNext" to={nextPage ? ["kids", unit.id, nextPage] : ["kids", next?.id]}>
            {nextPage ? `${texts.nextPage}: ${texts.pages[nextPage]}` : texts.nextUnit}
            <Next aria-hidden className="size-5 flex-none" strokeWidth={3} />
          </KidButton>
        )}
      </div>
    </>
  );
}
