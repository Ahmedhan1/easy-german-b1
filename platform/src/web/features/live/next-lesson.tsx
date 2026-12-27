import { CalendarPlus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { post } from "../../lib/api";
import { weekdayAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import {
  type BookedLesson,
  calendarLink,
  canCancel,
  changesBetween,
  isSoon,
  type OpenLesson,
  startOf,
  timeLeft,
} from "./lessons";
import { LIVE_TEXTS } from "./texts";

const CLOCK = 20_000;

export interface LessonActions {
  /** A request is on its way: no second booking by a second tap. */
  busy: boolean;
  join: (lesson: BookedLesson) => void;
  book: (lesson: OpenLesson) => void;
  cancel: (lesson: BookedLesson) => void;
}

/** The time for the countdown; `onChange` when the door of the room opens or the lesson begins. */
export function useClock(lesson: BookedLesson | undefined, onChange: () => Promise<void>): number {
  const [now, setNow] = useState(Date.now);
  const start = lesson && startOf(lesson);
  useEffect(() => {
    if (!start) return;
    let before = Date.now();
    const timer = setInterval(() => {
      const time = Date.now();
      if (changesBetween(start, before, time)) void onChange();
      before = time;
      setNow(time);
    }, CLOCK);
    return () => clearInterval(timer);
  }, [start, onChange]);
  return now;
}

/** Opens the room; the answer is the reason why it did not work. */
export function useJoin() {
  const { language } = useLanguage();
  const { errors } = useTexts(LIVE_TEXTS);
  return async ({ id }: BookedLesson): Promise<string | undefined> => {
    const { ok, link, error } = await post<{ link?: string }>("/api/me/sessions/join", { slot_id: id }, language);
    if (!ok || !link) return errors[error as keyof typeof errors] ?? errors.other;
    location.assign(link);
  };
}

export const HERO = "lvH my-3 rounded-[20px] bg-linear-135 from-[#0b1222] to-[#1c2c52] p-5 text-white";
const HERO_LINK =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-solid border-white/35 bg-transparent px-3.5 text-white no-underline";

/** The next lesson with a countdown and one way in; without `cancel` it is the short card of the start page. */
export function NextLesson({
  lesson,
  now,
  busy,
  join,
  cancel,
}: { lesson: BookedLesson; now: number } & Pick<LessonActions, "busy" | "join"> & Partial<LessonActions>) {
  const texts = useTexts(LIVE_TEXTS);
  const { language } = useLanguage();
  const start = startOf(lesson);
  const isOn = now >= start;
  return (
    <section id="lvNext" className={HERO}>
      <span
        className={`inline-block rounded-full px-3 py-[3px] text-[13.6px] font-bold text-deep ${isOn ? "bg-[#2fbf71]" : "bg-[#f2b705]"}`}
      >
        {isOn ? texts.now : texts.next}
      </span>
      <h3 className="mt-1.5 mb-0.5 text-[20.8px] text-white">{weekdayAndTime(lesson.starts_at, language)}</h3>
      <p className="my-1 text-[#cfd7e8]">
        {lesson.title && (
          <>
            <bdi>{lesson.title}</bdi> ·{" "}
          </>
        )}
        {texts.minutes(lesson.minutes || 45)}
        {lesson.host_name && ` · ${texts.with} ${lesson.host_name}`}
      </p>
      {lesson.started && lesson.join_ready && (
        <p className="my-1 flex items-center gap-2 text-[#cfd7e8]">
          <span aria-hidden className="size-3 rounded-full bg-[#2fbf71]" /> {texts.inside}
        </p>
      )}
      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          data-join={lesson.id}
          disabled={busy || !lesson.join_ready}
          onClick={() => join(lesson)}
          className="min-h-12 cursor-pointer rounded-xl border-0 bg-gold px-[26px] text-[17px] font-semibold text-deep hover:bg-gold-hover disabled:pointer-events-none disabled:bg-white/10 disabled:text-white/60"
        >
          {texts.join}
        </button>
        {!isOn && (
          <span data-lvc className="text-[18.4px] font-bold">
            {texts.startsIn} {timeLeft(start, language, now)}
          </span>
        )}
      </div>
      {!lesson.join_ready && (
        <p className="mt-1 mb-0 text-[14px] text-[#cfd7e8]">{lesson.shut ? texts.shut : texts.opens}</p>
      )}
      {!isOn && cancel && (
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
          <a href={calendarLink(lesson, texts.title)} target="_blank" rel="noopener" className={HERO_LINK}>
            <CalendarPlus aria-hidden className="size-5" /> {texts.calendar}
          </a>
          {canCancel(lesson, now) && (
            <button
              type="button"
              data-cancel={lesson.id}
              disabled={busy}
              onClick={() => cancel(lesson)}
              className={HERO_LINK}
            >
              {texts.cancel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}

/** For the start page: a lesson that is on or less than a day away. */
export function LessonSoon({ host }: { host: AppHost }) {
  const [lesson, setLesson] = useState(host.nextLesson);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const join = useJoin();
  const reload = useCallback(
    () =>
      host.refresh().then(
        () => setLesson(host.nextLesson),
        () => undefined,
      ),
    [host],
  );
  const now = useClock(lesson ?? undefined, reload);
  if (!isSoon(lesson, now)) return null;
  const enter = async () => {
    setBusy(true);
    setError(await join(lesson));
    setBusy(false);
  };
  return (
    <div id="liveC">
      <NextLesson lesson={lesson} now={now} busy={busy} join={() => void enter()} />
      <p role="status" className={`my-0 font-semibold text-danger ${error ? "pb-2" : ""}`}>
        {error}
      </p>
    </div>
  );
}
