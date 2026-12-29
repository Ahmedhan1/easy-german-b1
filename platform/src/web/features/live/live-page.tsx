import { CalendarDays, Lock, Mail, Play } from "lucide-react";
import { type ReactNode, useCallback, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { mediumDate, weekdayAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { type BookedLesson, canCancel, type Lesson, type Lessons, type OpenLesson, sortLessons } from "./lessons";
import { HERO, type LessonActions, NextLesson, useClock, useJoin } from "./next-lesson";
import { LIVE_TEXTS } from "./texts";

const PATH = "/api/me/sessions";
const PAST_SHOWN = 20;
export const loadLessons = (host: AppHost) => host.load<Lessons>(PATH);

const Heading = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-5 mb-2.5 text-[17px] font-bold">{children}</h3>
);

/** Title and trainer of a lesson, and what else is known about it. */
function About({ lesson, more }: { lesson: Lesson; more?: string }) {
  const texts = useTexts(LIVE_TEXTS);
  const facts = [lesson.title, lesson.host_name && `${texts.with} ${lesson.host_name}`, more].filter(Boolean);
  return (
    <span className="text-muted">
      {facts.map((fact, index) => (
        <span key={fact}>
          {index > 0 && " · "}
          <bdi>{fact}</bdi>
        </span>
      ))}
    </span>
  );
}

const Slot = ({ children, action }: { children: ReactNode; action: ReactNode }) => (
  <li className="slot mb-2 flex flex-wrap items-center justify-between gap-2.5 rounded-[14px] border border-solid border-line bg-white px-3.5 py-3">
    <div className="min-w-0 flex-1">{children}</div>
    {action}
  </li>
);
const Slots = ({ children }: { children: ReactNode }) => <ul className="m-0 list-none p-0">{children}</ul>;

function BookedSlot({ lesson, now, busy, join, cancel }: { lesson: BookedLesson; now: number } & LessonActions) {
  const texts = useTexts(LIVE_TEXTS);
  const { language } = useLanguage();
  const action = lesson.join_ready ? (
    <AppButton variant="gold" data-join={lesson.id} disabled={busy} onClick={() => join(lesson)}>
      {texts.join}
    </AppButton>
  ) : (
    canCancel(lesson, now) && (
      <AppButton variant="soft" data-cancel={lesson.id} disabled={busy} onClick={() => cancel(lesson)}>
        {texts.cancel}
      </AppButton>
    )
  );
  return (
    <Slot action={action}>
      <b>{weekdayAndTime(lesson.starts_at, language)}</b> · {texts.minutes(lesson.minutes)}
      <br />
      <About lesson={lesson} />
      {lesson.shut && <small className="block text-muted">{texts.shut}</small>}
    </Slot>
  );
}

/** Why a lesson cannot be booked yet, and the way to change that. */
function BookingLock({
  lesson: { cd: day, cat: today, cw: week, cw_ok: open, cw_miss: missing },
}: {
  lesson: OpenLesson;
}) {
  const texts = useTexts(LIVE_TEXTS);
  if (day ? open !== false : week ? open : open !== false) return null;
  const isDay = Boolean(day);
  return (
    <div className="sesslock mt-1.5 text-[14px] text-[#8a5a00]">
      <p className="m-0 flex items-start gap-1.5">
        <Lock aria-hidden className="mt-1 size-4 flex-none" />
        <span>{day ? texts.lockedDay(day, today ?? 0) : week ? texts.lockedWeek(week) : texts.noWeek}</span>
      </p>
      {!isDay && Boolean(missing?.length) && (
        <p className="m-0">
          {texts.missing}{" "}
          {missing?.slice(0, 4).map(({ t: title }, index) => (
            <span key={title}>
              {index > 0 && " · "}
              <bdi lang="de">{title}</bdi>
            </span>
          ))}
        </p>
      )}
      {(isDay || week) && (
        <div className="mt-1.5">
          <AppButton variant="soft" data-go={isDay ? "home" : "learn"}>
            {isDay ? texts.toMyDay : texts.toCourse}
          </AppButton>
        </div>
      )}
    </div>
  );
}

function OpenSlot({ lesson, busy, book }: { lesson: OpenLesson } & LessonActions) {
  const texts = useTexts(LIVE_TEXTS);
  const { language } = useLanguage();
  const seats = lesson.capacity - lesson.booked;
  const action = (
    <AppButton
      variant="navy"
      data-book={lesson.id}
      disabled={busy || seats <= 0 || lesson.cw_ok === false}
      onClick={() => book(lesson)}
    >
      {texts.book}
    </AppButton>
  );
  return (
    <Slot action={action}>
      <b>{weekdayAndTime(lesson.starts_at, language)}</b> · {texts.minutes(lesson.minutes)}{" "}
      {lesson.level && (
        <Pill>
          <German>{lesson.level === "HIRE" ? "Train to Hire" : lesson.level}</German>
        </Pill>
      )}{" "}
      {lesson.cw ? <Pill>{texts.week(lesson.cw)}</Pill> : null}
      <br />
      <About lesson={lesson} more={texts.seats(seats)} />
      <BookingLock lesson={lesson} />
    </Slot>
  );
}

function NothingOpen() {
  const texts = useTexts(LIVE_TEXTS);
  return (
    <AppCard id="sessEmpty" tone="soft">
      <p className="mt-0 flex items-start gap-2 font-bold">
        <CalendarDays aria-hidden className="mt-0.5 size-5 flex-none" /> {texts.empty}
      </p>
      <ol className="mt-0 mb-3 list-decimal ps-5 leading-[1.9]">
        {texts.emptySteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <a href="#msgs" data-go="msgs" className={appButton("navy")}>
        <Mail aria-hidden className="size-4" /> {texts.message}
      </a>
    </AppCard>
  );
}

function PastSlot({ lesson }: { lesson: BookedLesson }) {
  const texts = useTexts(LIVE_TEXTS);
  const { language } = useLanguage();
  const attendance = lesson.attended ? (
    <span className="st reviewed rounded-full bg-[#e5f6ed] px-3 py-1 text-[13px] font-bold text-success">
      {texts.attended}
    </span>
  ) : (
    <span className="text-[14px] text-muted">{texts.notAttended}</span>
  );
  return (
    <Slot action={attendance}>
      <b>{weekdayAndTime(lesson.starts_at, language)}</b>
      <br />
      <About lesson={lesson} />
      {lesson.note && (
        <div className="lvN mt-2 rounded-xl bg-[#f4f6fb] px-3 py-2.5 whitespace-pre-line">
          <b className="block">{texts.note}</b>
          <bdi>{lesson.note}</bdi>
        </div>
      )}
      {lesson.rec_url && (
        <p className="mt-2 mb-0">
          <a href={lesson.rec_url} target="_blank" rel="noopener" className={appButton("soft")}>
            <Play aria-hidden className="size-4" /> {texts.recording}
          </a>
        </p>
      )}
    </Slot>
  );
}

function NotIncluded() {
  const texts = useTexts(LIVE_TEXTS);
  return (
    <AppCard id="sessNone">
      <p className="mt-0">{texts.notIncluded}</p>
      <div className="flex flex-wrap gap-2">
        <a href="#shop" data-go="shop" className={appButton("gold")}>
          {texts.packages}
        </a>
        <a href="#msgs" data-go="msgs" className={appButton("soft")}>
          {texts.message}
        </a>
      </div>
    </AppCard>
  );
}

/** Live lessons: the next one with a countdown, the times to book, and the past ones with the notes of the trainer. */
export function LivePage({ host, loaded }: { host: AppHost; loaded: Lessons }) {
  const texts = useTexts(LIVE_TEXTS);
  const { language } = useLanguage();
  const [lessons, setLessons] = useState(loaded);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  // a failed check in the background keeps what is on the screen
  const reload = useCallback(() => loadLessons(host).then(setLessons, () => undefined), [host]);
  const now = useClock(sortLessons(lessons).coming[0], reload);
  const { coming, past, open } = sortLessons(lessons, now);
  const [first, ...later] = coming;

  const change = async (body: object) => {
    setBusy(true);
    setError(undefined);
    const result = await post(PATH, body, language);
    setBusy(false);
    if (!result.ok) return setError(result.error || texts.errors.other);
    await reload();
    document.querySelector("#view")?.scrollIntoView({ block: "start" });
  };
  const join = useJoin();
  const actions: LessonActions = {
    busy,
    join: async (lesson) => {
      setBusy(true);
      setError(await join(lesson));
      setBusy(false);
    },
    book: ({ id }) => void change({ slot_id: id }),
    cancel: ({ id }) => {
      if (confirm(texts.cancelQuestion)) void change({ slot_id: id, cancel: 1 });
    },
  };

  if (!lessons.total && !lessons.mine.length)
    return (
      <>
        <ViewTitle>{texts.title}</ViewTitle>
        <NotIncluded />
      </>
    );
  const used = texts.used(lessons.used ?? lessons.mine.length, lessons.total);
  return (
    <>
      <ViewTitle
        action={
          <span id="sessCount">
            <Pill>{used}</Pill>
          </span>
        }
      >
        {texts.title}
      </ViewTitle>
      {first ? (
        <NextLesson lesson={first} now={now} {...actions} />
      ) : (
        <section className={HERO}>
          <h3 className="mt-1.5 mb-0.5 text-[20.8px] text-white">{texts.none}</h3>
          <p className="my-1 text-[#cfd7e8]">{open.length ? texts.pickOne : texts.nonePublished}</p>
        </section>
      )}
      <p id="sm" role="status" className={`my-0 font-semibold text-danger ${error ? "py-2" : ""}`}>
        {error}
      </p>
      {later.length > 0 && (
        <>
          <Heading>{texts.booked}</Heading>
          <Slots>
            {later.map((lesson) => (
              <BookedSlot key={lesson.id} lesson={lesson} now={now} {...actions} />
            ))}
          </Slots>
        </>
      )}
      <Heading>{texts.open}</Heading>
      {open.length ? (
        <Slots>
          {open.map((lesson) => (
            <OpenSlot key={lesson.id} lesson={lesson} {...actions} />
          ))}
        </Slots>
      ) : (
        <NothingOpen />
      )}
      <AppCard id="sessInfo" className="mt-4">
        <h3 className="mt-0 mb-2 text-[17px] font-bold">{texts.how}</h3>
        <ol className="m-0 list-decimal ps-5 leading-[1.9]">
          {texts.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mb-0 text-[14px] text-muted">
          <b>{used}</b>{" "}
          {texts.period(mediumDate(lessons.start ?? null, language), mediumDate(lessons.end ?? null, language))}{" "}
          {texts.cancelUntil} {texts.timeZone}
        </p>
      </AppCard>
      {past.length > 0 && (
        <>
          <Heading>{texts.past}</Heading>
          <Slots>
            {past.slice(0, PAST_SHOWN).map((lesson) => (
              <PastSlot key={lesson.id} lesson={lesson} />
            ))}
          </Slots>
        </>
      )}
    </>
  );
}
