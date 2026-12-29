import { ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { AppButton, appButton } from "../app/ui";
import { courseReason, LOCK_TEXTS } from "../features/lessons/lock-texts";
import { MissingSteps } from "../features/path/course";
import { PATH_TEXTS } from "../features/path/texts";
import { useLanguage, useTexts } from "../lib/language";
import type { Closed, CourseState } from "./course-state";
import type { LessonLock } from "./locks";
import { STEP_TEXTS } from "./step-texts";
import { WindowAbove } from "./window-above";

const HEADING = "m-0 flex items-center gap-1.5 text-[17px] font-bold";
const ACTIONS = "mt-3 mb-0 flex flex-wrap gap-2";
const Forward = () => {
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  return <Arrow aria-hidden className="size-4 flex-none" />;
};

/** Why the course keeps a lesson closed: what is missing in the week before it, and a homework that waits. */
export function CourseReason({ lock, state }: { lock: Closed; state: CourseState }) {
  const { lock: texts } = useTexts(PATH_TEXTS);
  const all = useTexts(LOCK_TEXTS);
  const before = lock.r === "week" ? state.weeks[lock.w - 1] : undefined;
  return (
    <>
      <p className="my-2">{courseReason(all, lock)}</p>
      {before && <MissingSteps week={{ w: before.w, wdone: before.done, miss: before.miss ?? [] }} />}
      {state.waiting && <p className="my-2 text-[14px] text-muted">{texts.waiting(state.waiting.w)}</p>}
    </>
  );
}

/** Leads to the lesson the course is waiting for, or to the homework. */
export function CourseNext({ state, id }: { state: CourseState; id?: string }) {
  const texts = useTexts(LOCK_TEXTS).course;
  const { course } = useTexts(PATH_TEXTS);
  const { next } = state;
  if (!next) return null;
  const target = next.k === "hw" ? { "data-go": "hw" } : { "data-lgo": JSON.stringify(next.go) };
  return (
    <button type="button" {...(id && { id })} {...target} className={`btn gold ${appButton("gold")}`}>
      {next.k === "hw" ? course.toHomework : texts.go} <Forward />
    </button>
  );
}

/** Says why a lesson is closed and leads to the step that opens it. */
export function LockWindow({
  lock,
  onClose,
  onDay,
}: {
  lock: LessonLock;
  onClose: () => void;
  /** Back to the plan of the day. */
  onDay: () => void;
}) {
  const texts = useTexts(LOCK_TEXTS);
  const steps = useTexts(STEP_TEXTS);
  if (lock.by === "plan") {
    const { plan } = texts;
    const about =
      "level" in lock.lock ? plan.aboutLevel(lock.lock.level) : plan.aboutDay(lock.lock.day, lock.lock.reach);
    return (
      <WindowAbove id="tdLock" labelledBy="tdLockT" onClose={onClose}>
        <h3 id="tdLockT" className={HEADING}>
          <Lock aria-hidden className="size-4 flex-none" /> {plan.title}
        </h3>
        <p className="my-3 leading-[1.8]">{about}</p>
        <p className={ACTIONS}>
          <AppButton variant="gold" data-h="" onClick={onDay}>
            {steps.back}
          </AppButton>
          <AppButton variant="soft" data-c="" onClick={onClose}>
            {plan.close}
          </AppButton>
        </p>
      </WindowAbove>
    );
  }
  // a tap on the button leads on before the window closes
  const closeAfter = (event: { target: EventTarget }) =>
    event.target instanceof Element && event.target.closest("#seqGo") && onClose();
  if (lock.by === "course")
    return (
      <WindowAbove id="seqDlg" labelledBy="cDlgT" onClose={onClose} className="max-w-[460px]">
        <h3 id="cDlgT" className={HEADING}>
          <span aria-hidden>🔒</span> {texts.course.title}
        </h3>
        <CourseReason lock={lock.lock} state={lock.state} />
        <p className={ACTIONS} onClickCapture={closeAfter}>
          <CourseNext state={lock.state} id="seqGo" />
          <AppButton variant="soft" id="seqNo" onClick={onClose}>
            {texts.course.close}
          </AppButton>
        </p>
      </WindowAbove>
    );
  return (
    <WindowAbove id="seqDlg" labelledBy="cDlgT" onClose={onClose} className="max-w-[420px] text-center">
      <h3 id="cDlgT" className={`${HEADING} justify-center`}>
        <span aria-hidden>🔒</span> {texts.order.title}
      </h3>
      <p className="my-3">{texts.order.about(lock.first.t)}</p>
      <p className={`${ACTIONS} justify-center`} onClickCapture={closeAfter}>
        <button
          type="button"
          id="seqGo"
          data-lgo={JSON.stringify(lock.first.go)}
          data-open=""
          className={`btn gold ${appButton("gold")}`}
        >
          {texts.order.go} <Forward />
        </button>
        <AppButton variant="soft" id="seqNo" onClick={onClose}>
          {texts.order.close}
        </AppButton>
      </p>
    </WindowAbove>
  );
}

/** A tap was heard, but whether the lesson is open is still being asked: a line moves at the top of the page. */
export const WaitingLine = () => (
  <div id="ddWait" role="status" className="fixed inset-x-0 top-0 z-[1300] h-1 overflow-hidden bg-[rgb(242_183_5/.25)]">
    <i className="absolute top-0 h-full w-[35%] animate-pass bg-gold" />
  </div>
);
