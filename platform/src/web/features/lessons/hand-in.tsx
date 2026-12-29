import { type ReactNode, useEffect, useRef, useState } from "react";
import { appButton } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { SpeakingFeedback, WritingFeedback } from "../student/feedback";
import type { HandInAnswer, LessonHomework, LessonKeeper, LessonPlace } from "./lessons";
import { NextStepButton } from "./next-step";
import { GoTo } from "./parts";
import { HAND_IN_TEXTS } from "./texts-hand-in";

const LOOKS = {
  good: "border-[#bfe3cd] bg-[#f1faf4]",
  low: "border-[#f3d08a] bg-[#fffbea]",
  bad: "border-[#f5c2c9] bg-[#fff5f6]",
};
const resultBox = (look: keyof typeof LOOKS) =>
  `hwres ${look} mt-3 rounded-xl border border-solid px-3.5 py-3 focus:outline-none ${LOOKS[look]}`;

export const Problem = ({ children }: { children: ReactNode }) => (
  <div className={resultBox("bad")} role="alert">
    <p className="mt-1.5 mb-0">{children}</p>
  </div>
);

const Busy = ({ children }: { children: ReactNode }) => (
  <p className="hwbusy mt-3 mb-0 font-semibold" role="status">
    {children}
  </p>
);

/** What became of a homework that was handed in, and the way on. */
function HomeworkState({
  keeper,
  place,
  homework,
  isNew,
}: {
  keeper: LessonKeeper;
  place: LessonPlace;
  homework: LessonHomework;
  isNew: boolean;
}) {
  const texts = useTexts(HAND_IN_TEXTS);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isNew) return;
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [isNew]);
  const { st, g: grade } = homework;
  if (st === "todo") return null;
  const says = { pass: texts.passed(grade), low: texts.low(grade), redo: texts.redo, wait: texts.waiting }[st];
  return (
    <div
      ref={box}
      className={resultBox(st === "redo" ? "bad" : st === "low" ? "low" : "good")}
      role="status"
      {...(isNew && { tabIndex: -1, id: "hwNew" })}
    >
      {st !== "redo" && <b className="text-[1.1em] text-success">✓ {texts.handedIn}</b>}
      <p className="mt-1.5 mb-0">{says}</p>
      {st !== "redo" && (
        <p className="hwn mt-1.5 mb-0">
          <WayOn keeper={keeper} place={place} homework={homework} />
        </p>
      )}
    </div>
  );
}

function WayOn({ keeper, place, homework }: { keeper: LessonKeeper; place: LessonPlace; homework: LessonHomework }) {
  const texts = useTexts(HAND_IN_TEXTS);
  const step = keeper.nextStep(place);
  if (step) return <NextStepButton step={step} />;
  const next = keeper.lessonAfter(place.lv, homework);
  if (Array.isArray(next)) return <GoTo to={next}>{texts.next}</GoTo>;
  return (
    <button type="button" data-go={next === "hw" ? "hw" : "learn"} className={`btn gold ${appButton("gold")}`}>
      {next === "hw" ? texts.next : texts.toPath}
    </button>
  );
}

/** The homework of a lesson: its state, and the way to hand it in from the page itself. */
export function useHandIn(keeper: LessonKeeper, place: LessonPlace) {
  const texts = useTexts(HAND_IN_TEXTS);
  const [homework, setHomework] = useState(() => keeper.homeworkOf(place));
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const [note, setNote] = useState<ReactNode>(
    () => homework && <HomeworkState keeper={keeper} place={place} homework={homework} isNew={false} />,
  );

  async function send(answer: HandInAnswer) {
    if (sending.current || !homework) return;
    sending.current = true;
    setBusy(true);
    const result = await keeper.handIn(place, homework, answer, (step) =>
      setNote(<Busy>{step === "upload" ? texts.uploading : texts.marking}</Busy>),
    );
    sending.current = false;
    setBusy(false);
    if (result.ok) {
      setHomework(result.homework);
      setNote(
        <>
          <HomeworkState keeper={keeper} place={place} homework={result.homework} isNew />
          <WritingFeedback data={result.feedback?.writing} />
          <SpeakingFeedback data={result.feedback?.speaking} />
        </>,
      );
    } else if (result.problem === "type") setNote(<Problem>{texts.wrongType}</Problem>);
    else
      setNote(
        <div className={resultBox("bad")} role="alert">
          <p className="mt-1.5 mb-0">{result.reason ?? texts.notSent}</p>
          <p className="hwn mt-1.5 mb-0">
            <button type="button" id="hwRe" className={appButton("gold")} onClick={() => void send(answer)}>
              {texts.sendAgain}
            </button>
          </p>
        </div>,
      );
  }
  return {
    homework,
    /** There is a homework that does not count yet. */
    open: homework !== undefined && homework.st !== "pass",
    busy,
    /** Something else to say in the place of the result. */
    setNote,
    send: (answer: HandInAnswer) => void send(answer),
    result: note,
  };
}
