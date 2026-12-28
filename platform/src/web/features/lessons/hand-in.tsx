import { useLayoutEffect, useRef, useState } from "react";
import type { LessonKeeper, LessonPlace } from "./lessons";

/** The homework of a lesson: its state, and the way to hand it in from the page itself. */
export function useHandIn(keeper: LessonKeeper, place: LessonPlace) {
  const [homework, setHomework] = useState(() => keeper.homeworkOf(place));
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const [problem, setProblem] = useState<string>();
  const box = useRef<HTMLDivElement>(null);
  const [first] = useState(() => (homework ? keeper.homeworkState(place.lv, homework) : ""));
  // learn.js writes into this place while it sends
  useLayoutEffect(() => {
    if (box.current) box.current.innerHTML = first;
  }, [first]);
  return {
    homework,
    /** There is a homework that does not count yet. */
    open: homework !== undefined && homework.st !== "pass",
    busy,
    setProblem,
    send: (answer: { text?: string; blob?: Blob; type?: string }) => {
      if (sending.current || !homework || !box.current) return;
      sending.current = true;
      setBusy(true);
      setProblem(undefined);
      keeper.handIn(place, homework, answer, box.current, (_, now) => {
        sending.current = false;
        setBusy(false);
        if (now) setHomework(now);
      });
    },
    result: (
      <>
        {problem && (
          <div className="hwres bad" role="alert">
            <p>{problem}</p>
          </div>
        )}
        <div ref={box} hidden={!!problem} />
      </>
    ),
  };
}
