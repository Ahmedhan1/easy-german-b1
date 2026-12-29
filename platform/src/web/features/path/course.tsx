import {
  Award,
  BookOpen,
  Check,
  Clapperboard,
  ClipboardCheck,
  GraduationCap,
  Hourglass,
  Languages,
  Layers,
  Lock,
  type LucideIcon,
  Mic,
  NotebookText,
  ShieldCheck,
  Target,
  Volume2,
} from "lucide-react";
import type { ReactNode } from "react";
import { AppButton, AppCard } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { useLockLook } from "../lessons/lesson-locks";
import type { LessonKeeper } from "../lessons/lessons";
import { GoTo } from "../lessons/parts";
import { German, Pill } from "../student/parts";
import { Badge, Bar, FOLD_CARD, Fold } from "./parts";
import {
  type Course,
  type CourseLesson,
  type CourseWeek,
  chaptersOfWeek,
  homeworkByWeek,
  type LearningPath,
  type Step,
  type StepKind,
} from "./path";
import { PATH_TEXTS } from "./texts";

const ICONS: Record<StepKind, LucideIcon> = {
  gram: Languages,
  voc: Layers,
  read: BookOpen,
  hear: Volume2,
  fun: Clapperboard,
  dict: Volume2,
  speak: Mic,
  write: NotebookText,
  test: Target,
  mock: ShieldCheck,
  exam: Award,
  hw: ClipboardCheck,
};
const ROW =
  "crow relative flex min-h-12 w-full items-center gap-2.5 border-0 border-t border-solid border-line bg-transparent px-0 py-2.5 text-start text-[16px]/[1.6] text-ink no-underline focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-[#2f6feb]";
const LIST = "cl m-0 list-none p-0";
/** A German line that begins where the lines of the interface begin. */
const LINE = "wrap-anywhere [direction:ltr] text-left in-[[dir=rtl]]:text-right";

function useStepState() {
  const { state } = useTexts(PATH_TEXTS);
  return ({ st, by, g }: Step): string => {
    if (st === "pass") return by === "staff" ? state.staff : by === "ai" ? state.ai(g ?? 0) : "✓";
    if (st === "wait" || st === "redo" || st === "todo") return state[st];
    if (st === "low") return state.low(g ?? 0);
    return g != null ? state.best(g) : state.open;
  };
}

/** What is still missing before the next week opens. */
export function MissingSteps({ week }: { week: Pick<CourseWeek, "w" | "wdone" | "miss"> | undefined }) {
  const { course, lock } = useTexts(PATH_TEXTS);
  const stateOf = useStepState();
  if (!week || week.wdone) return null;
  return (
    <>
      <p className="mt-2.5 mb-1 text-[13.6px]">
        <b>{lock.missing(week.w)}</b>
      </p>
      <ul className="cmiss mt-0 mb-2 ps-5 text-[14px]/[1.8]">
        {week.miss.map((step) => (
          <li key={`${step.k}/${step.id}`}>
            <span className="text-muted">{course.kinds[step.k as keyof typeof course.kinds] ?? lock.homework}</span> ·{" "}
            <German>{step.t}</German> – {stateOf(step)}
          </li>
        ))}
      </ul>
    </>
  );
}

const STATE_TONES: Partial<Record<Step["st"], string>> = {
  pass: "ok text-[#1f7a4d]",
  low: "no text-[#b42318]",
  redo: "no text-[#b42318]",
};

/** A lesson of a week. A closed one stays a button: the app then says why it is closed and where to go. */
function LessonRow({ keeper, lesson, inOrder }: { keeper: LessonKeeper; lesson: CourseLesson; inOrder: boolean }) {
  const { course, lock } = useTexts(PATH_TEXTS);
  const stateOf = useStepState();
  const Icon = ICONS[lesson.k] ?? Check;
  const { done, st } = lesson;
  const { lock: closed, className: marks, title: reason } = useLockLook(lesson.go);
  const showsState = inOrder && lesson.k !== "exam" && (lesson.asg || (!done && lesson.best != null));
  return (
    <li>
      <button
        type="button"
        className={`${ROW} cursor-pointer hover:bg-soft ${done ? "ok" : ""} ${lesson.lock ? "clk" : ""} ${marks}`}
        data-lgo={JSON.stringify(lesson.go)}
        title={reason ?? (lesson.lock ? keeper.lockText(lesson.lock) : undefined)}
      >
        <span
          aria-hidden
          className={`ci grid size-[30px] flex-none place-items-center rounded-full font-extrabold ${done ? "bg-[#e3f2ea] text-[#146340]" : "bg-[#eceff5] text-navy"}`}
        >
          {done ? (
            <Check className="size-4" strokeWidth={3} />
          ) : lesson.lock || closed ? (
            <Lock className="size-4" />
          ) : (
            <Icon className="size-[18px]" />
          )}
        </span>
        <span className="cb flex min-w-0 flex-1 flex-col">
          <small className="text-[13px] text-muted">
            {course.kinds[lesson.k as keyof typeof course.kinds] ?? lesson.k}
            {!!lesson.hw && (
              <>
                {" "}
                · <b className="chw text-[#b45309]">{course.homework}</b>
              </>
            )}
            {!!lesson.opt && ` · ${course.extra}`}
          </small>
          <span lang="de" className={`ct font-latin font-semibold ${lesson.lock ? "text-[#4b5263]" : ""} ${LINE}`}>
            {lesson.t}
          </span>
          {showsState && (
            <small className={`cst mt-0.5 block text-[13px] ${STATE_TONES[st] ?? "text-[#8a5a00]"}`}>
              {stateOf(lesson)}
            </small>
          )}
        </span>
        {done ? (
          <span className="sr-only">✓</span>
        ) : (
          (lesson.lock || closed) && <span className="sr-only">{lock.lesson}</span>
        )}
      </button>
    </li>
  );
}

function BookRow({
  books,
  level,
  week,
  weeks,
}: {
  books: LearningPath["books"];
  level: string;
  week: number;
  weeks: number;
}) {
  const { book } = useTexts(PATH_TEXTS);
  const part = books && chaptersOfWeek(books, level, week, weeks);
  if (!part) return null;
  const isDone = part.done === part.count;
  return (
    <a
      className={`bkw mt-3 ${ROW} border-t-[#ebd48f] hover:bg-soft ${isDone ? "ok" : ""}`}
      href={part.next.href}
      data-lgo={part.next.place && JSON.stringify(part.next.place)}
    >
      <span
        aria-hidden
        className={`ci grid size-[30px] flex-none place-items-center rounded-full ${isDone ? "bg-[#e3f2ea] text-[#146340]" : "bg-[#eceff5] text-navy"}`}
      >
        {isDone ? <Check className="size-4" strokeWidth={3} /> : <BookOpen className="size-[18px]" />}
      </span>
      <span className="cb flex min-w-0 flex-1 flex-col">
        <small className="text-[13px] text-muted">
          {book.name} · {book.done(part.done, part.count)}
        </small>
        <span className={`ct font-semibold ${LINE}`}>
          {part.parts.map(({ code, from, to }, index) => (
            <span key={code}>
              {index > 0 && " + "}
              <German>{code}</German> ·{" "}
              {to > from ? (
                <>
                  {book.chapters}{" "}
                  <bdi dir="ltr">
                    {from}–{to}
                  </bdi>
                </>
              ) : (
                `${book.chapter} ${from}`
              )}
            </span>
          ))}
        </span>
      </span>
    </a>
  );
}

function Week({
  keeper,
  path,
  course,
  week,
  homework,
}: {
  keeper: LessonKeeper;
  path: LearningPath;
  course: Course;
  week: CourseWeek;
  homework: { done: number; all: number } | undefined;
}) {
  const { course: texts, lock } = useTexts(PATH_TEXTS);
  const { w, items, core, nd } = week;
  const allDone = core.length > 0 && nd === core.length;
  const isCurrent = w === course.current;
  const isClosed = course.inOrder && !week.open;
  const isExtra = ({ opt, hw }: CourseLesson) => !!opt && !hw;
  const extra = items.filter(isExtra);
  const themes = new Set(items.filter(({ k, opt }) => (k === "gram" || k === "read") && !opt).map(({ t }) => t));
  const row = (lesson: CourseLesson) => (
    <LessonRow key={`${lesson.k}/${lesson.id}`} keeper={keeper} lesson={lesson} inOrder={course.inOrder} />
  );
  return (
    <Fold
      id={`cw${w}`}
      open={isCurrent}
      className={`${FOLD_CARD} cw ${allDone ? "ok" : ""} ${isCurrent ? "cur" : ""} ${isClosed ? "wlk" : ""}`}
      summary={
        <>
          <Badge tone={allDone ? "done" : isCurrent ? "current" : "plain"}>
            {allDone ? (
              <Check aria-hidden className="size-4" strokeWidth={3} />
            ) : isClosed ? (
              <Lock aria-hidden className="size-4" />
            ) : (
              w
            )}
          </Badge>
          <span className="b flex min-w-0 flex-1 flex-col gap-0.5">
            <b>{texts.week(w)}</b>
            {isClosed && <small className="cwl text-[13.6px] font-semibold text-[#8a5a00]">{lock.week(w - 1)}</small>}
            <small lang="de" className={`de block font-latin text-[13.6px] text-muted ${LINE}`}>
              {[...themes].slice(0, 3).join(" · ")}
            </small>
            <span className="mt-1.5 block max-w-[420px]">
              <Bar percent={core.length ? Math.round((nd / core.length) * 100) : 0} label={texts.week(w)} />
              <small className="mt-1 block text-[13.6px] text-muted">
                {texts.lessons(nd, core.length)}
                {homework && ` · ${texts.homeworkDone(homework.done, homework.all)}`}
              </small>
            </span>
          </span>
        </>
      }
    >
      {course.inOrder && week.open && allDone && week.extra.length > 0 && <MissingSteps week={week} />}
      <BookRow books={path.books} level={path.level} week={w} weeks={course.weeks.length} />
      <ol className={`${LIST} mt-3`}>{items.filter((lesson) => !isExtra(lesson)).map(row)}</ol>
      {extra.length > 0 && (
        <details className="cx mt-2.5">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-muted">
            {texts.extraPractice(extra.length)}
          </summary>
          <ol className={LIST}>{extra.map(row)}</ol>
        </details>
      )}
      {homework && (
        <p className="mt-2.5 mb-0">
          <AppButton variant="soft" data-go="hw">
            <ClipboardCheck aria-hidden className="size-4.5" /> {texts.toHomework}
          </AppButton>
        </p>
      )}
    </Fold>
  );
}

const Heading = ({ children }: { children: ReactNode }) => (
  <h4 className="mt-3 mb-1.5 text-[15px] font-bold">{children}</h4>
);

function AboutCourse({ path, course }: { path: LearningPath; course: Course }) {
  const { course: texts } = useTexts(PATH_TEXTS);
  const topics = course.weeks.flatMap(({ items }) => items.filter(({ k }) => k === "gram"));
  const goals: Record<string, string[]> = texts.goalsOf;
  return (
    <Fold
      arrow={false}
      gap="gap-1.5"
      open={course.percent === 0}
      className={`${FOLD_CARD} cov p-5 max-[900px]:p-4`}
      summary={
        <b className="flex items-center gap-1.5">
          <GraduationCap aria-hidden className="size-5" /> {texts.about}
        </b>
      }
    >
      <div className="mt-2.5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-x-6 gap-y-1">
        <div>
          <Heading>{texts.goals}</Heading>
          <ul className="m-0 ps-5 leading-[1.8]">
            {(goals[path.level] ?? []).map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>
        <div>
          <Heading>{texts.grammar}</Heading>
          <p lang="de" dir="ltr" className="my-0 flex flex-wrap gap-1.5 in-[[dir=rtl]]:justify-end">
            {topics.map(({ id, t }) => (
              <Pill key={id}>{t}</Pill>
            ))}
          </p>
          <Heading>{texts.before}</Heading>
          <p className="mt-0">{path.previous ? texts.beforeLevel(path.previous) : texts.beforeNothing}</p>
          <Heading>{texts.length}</Heading>
          <p className="mt-0">{texts.weeks(course.weeks.length)}</p>
        </div>
        <div className="col-span-full">
          <Heading>{texts.how}</Heading>
          <ol className="m-0 ps-5 leading-[1.8]">
            {texts.howSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </Fold>
  );
}

function NextStep({ course }: { course: Course }) {
  const { course: texts, lock } = useTexts(PATH_TEXTS);
  const { language } = useLanguage();
  const stateOf = useStepState();
  const arrow = language === "ar" ? "←" : "→";
  const { next, waiting } = course;
  if (next) {
    return (
      <>
        <p className="mt-3 mb-2">
          <small className="text-[13.6px] text-muted">
            {texts.week(next.w)} · {texts.kinds[next.k as keyof typeof texts.kinds] ?? lock.homework}
          </small>
          <br />
          <b lang="de" className={`de block font-latin ${LINE}`}>
            {next.t}
          </b>
          {course.inOrder && next.st && next.st !== "open" && (
            <small className="cst no mt-0.5 block text-[13px] text-[#b42318]">{stateOf(next)}</small>
          )}
        </p>
        {next.k === "hw" ? (
          <AppButton variant="gold" data-go="hw">
            {texts.toHomework} {arrow}
          </AppButton>
        ) : (
          <GoTo to={next.go}>{course.percent ? texts.goOn : texts.start}</GoTo>
        )}
      </>
    );
  }
  if (waiting) {
    return (
      <>
        <p id="cWait" className="mt-3 mb-2 flex gap-1.5">
          <Hourglass aria-hidden className="mt-1 size-4.5 flex-none" /> {lock.waiting(waiting.w)}
        </p>
        <MissingSteps week={course.weeks[waiting.w - 1]} />
        <AppButton variant="soft" data-go="hw">
          {texts.toHomework} {arrow}
        </AppButton>
      </>
    );
  }
  return (
    <>
      <p className="mt-3 mb-2">{texts.allDone}</p>
      <AppButton variant="gold" data-go="exam">
        {texts.exam} {arrow}
      </AppButton>
    </>
  );
}

/** The course of a level, week by week, like on a course platform. */
export function CourseWeeks({ keeper, path, course }: { keeper: LessonKeeper; path: LearningPath; course: Course }) {
  const { course: texts } = useTexts(PATH_TEXTS);
  const homework = homeworkByWeek(path.homework);
  const title = texts.title(path.level, course.weeks.length);
  const progress = `${texts.progress}: ${course.percent}%`;
  return (
    <section className="course mb-[22px]" aria-label={title}>
      <h2 className="mt-0 mb-2.5">{title}</h2>
      <AboutCourse path={path} course={course} />
      <AppCard id="cPro" className="my-3">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <b>{progress}</b>
          <small className="text-[13.6px] text-muted">{texts.weekOf(course.current, course.weeks.length)}</small>
        </div>
        <Bar percent={course.percent} label={progress} />
        <p className="mt-1.5 mb-0 text-[13.6px] text-muted">{texts.progressAbout}</p>
        <NextStep course={course} />
      </AppCard>
      {path.saved.length > 0 && (
        <AppCard id="cBms" className="mb-3">
          <b>★ {texts.saved}</b>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {path.saved.map(({ t, go }) => (
              <GoTo key={JSON.stringify(go)} to={go} variant="soft" arrow={false}>
                {t}
              </GoTo>
            ))}
          </div>
        </AppCard>
      )}
      {course.weeks.map((week) => (
        <Week key={week.w} keeper={keeper} path={path} course={course} week={week} homework={homework.get(week.w)} />
      ))}
    </section>
  );
}
