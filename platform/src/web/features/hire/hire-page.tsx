import { ArrowLeft, ArrowRight, CalendarDays, Check, Headphones, Lock } from "lucide-react";
import type { AppHost } from "../../app/host";
import { AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import {
  type Course,
  type HandIns,
  type HireProgress,
  isUnitOpen,
  loadCourse,
  loadHandIns,
  openSteps,
  TASKS,
  type Unit,
} from "./hire";
import { GOOD, MISSING, TWO_COLUMNS, useExplained } from "./parts";
import { HIRE_TEXTS } from "./texts";
import { UnitPage } from "./unit-page";
import { OutsideLinks } from "./video-step";

interface LoadedCourse {
  course: Course;
  units: Unit[];
  handIns: HandIns;
}
export async function loadHire({ lessons }: AppHost, [unit]: (string | undefined)[]): Promise<LoadedCourse> {
  const [course, handIns] = await Promise.all([loadCourse(), loadHandIns(!unit), lessons.ready()]);
  return { ...course, handIns };
}

function Progress({ done, count }: { done: number; count: number }) {
  return (
    <span className="relative grid size-[74px] flex-none place-items-center">
      <svg viewBox="0 0 74 74" aria-hidden className="absolute inset-0 -rotate-90">
        <circle cx="37" cy="37" r="33" fill="none" strokeWidth="8" className="stroke-white/18" />
        <circle
          cx="37"
          cy="37"
          r="33"
          fill="none"
          strokeWidth="8"
          pathLength={count}
          strokeDasharray={`${done} ${count}`}
          className="stroke-gold"
        />
      </svg>
      <b dir="ltr" className="text-[15px]">
        {done}/{count}
      </b>
    </span>
  );
}

function Welcome({ course, unit, done, count }: { course: Course; unit: Unit; done: number; count: number }) {
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const Next = language === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section className="hz-hero relative mb-3.5 overflow-hidden rounded-[18px] bg-linear-135 from-navy to-[#163a6b] p-[22px] text-white">
      <span
        aria-hidden
        className="absolute -end-[60px] -top-[60px] size-[220px] rounded-full bg-radial from-gold/35 to-transparent to-70%"
      />
      <div className="relative flex flex-wrap items-center gap-4">
        <Progress done={done} count={count} />
        <div className="min-w-[220px] flex-1">
          <h2 className="mt-0 mb-1.5 text-white">{course.title[language]}</h2>
          <p className="mt-0 mb-3 max-w-[720px] text-[#d9e2f2]">{course.sub[language]}</p>
        </div>
      </div>
      <ul className="relative m-0 flex list-none flex-wrap gap-1.5 p-0">
        {course.facts.map(([name, german, arabic]) => (
          <li key={name} className="rounded-2xl bg-white/12 px-2.5 py-1 text-[13px]">
            <b lang="de">{name}</b> {language === "ar" ? arabic : german}
          </li>
        ))}
      </ul>
      <button
        type="button"
        data-lgo={JSON.stringify(["hire", unit.id])}
        className={`relative mt-4 max-w-full whitespace-normal! ${appButton("gold")}`}
      >
        <span>
          {done ? texts.goOn : texts.start}: {texts.unit} {unit.n} – <German>{unit.t.de}</German>
        </span>
        <Next aria-hidden className="size-4 flex-none" />
      </button>
    </section>
  );
}

function UnitTile({
  unit,
  open,
  current,
  done,
  steps,
}: {
  unit: Unit;
  open: boolean;
  current: boolean;
  done: boolean;
  /** How many steps are done. */
  steps: number;
}) {
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const look = done ? "bg-[#1f7a4d] text-white" : current ? "bg-gold text-[#111]" : "bg-[#eef2fa] text-navy";
  return (
    <button
      type="button"
      disabled={!open}
      data-lgo={open ? JSON.stringify(["hire", unit.id]) : undefined}
      className={`hz-u flex w-full items-start gap-2.5 rounded-[14px] border border-solid border-line p-3 text-start text-[16px] leading-[1.7] text-ink ${open ? "cursor-pointer bg-white hover:border-gold hover:shadow-[0_4px_14px_rgb(11_31_58/.08)]" : "cursor-not-allowed bg-[#f9fafc]"} ${done ? "ok" : current ? "cur" : ""}`}
    >
      <span className={`grid size-[38px] flex-none place-items-center rounded-full font-bold ${look}`}>
        {done ? <Check role="img" aria-label="✓" className="size-5" /> : unit.n}
      </span>
      <span className="min-w-0">
        <German className={`block font-bold ${open ? "" : "text-muted"}`}>{unit.t.de}</German>
        <small className="block text-[13.6px] text-muted">{language === "ar" ? unit.t.ar : unit.t.en}</small>
        <small className="flex items-center gap-1 text-[13.6px] text-muted">
          {open ? (
            <bdi dir="ltr">
              {steps}/{TASKS.length}
            </bdi>
          ) : (
            <>
              <Lock aria-hidden className="size-3.5 flex-none" /> {texts.locked}
            </>
          )}
        </small>
      </span>
    </button>
  );
}

function CourseMap({
  course,
  units,
  handIns,
  progress,
  all,
}: LoadedCourse & {
  progress: HireProgress;
  /** Staff and the preview see every unit. */
  all: boolean;
}) {
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const explained = useExplained();
  const current = units.find(({ id }) => !progress[id]?.done) ?? units.at(-1);
  if (!current) return null;
  const { next } = handIns;
  const inLanguage = ([german, arabic]: [string, string]) => (language === "ar" ? arabic : german);
  const SUBHEADING = "mt-4 mb-2 text-[16px] font-bold";
  return (
    <>
      <ViewTitle>
        <Headphones aria-hidden className="me-1.5 inline size-6 align-[-4px]" />
        {texts.name}
      </ViewTitle>
      <Welcome
        course={course}
        unit={current}
        done={units.filter(({ id }) => progress[id]?.done).length}
        count={units.length}
      />
      {next && (
        <AppCard className="mb-3.5">
          <CardTitle>
            <CalendarDays aria-hidden className="size-5" /> {texts.session.title}
          </CardTitle>
          {next.miss.length ? (
            <div className={MISSING}>{texts.session.missing(next.miss.map((id) => id.toUpperCase()).join(", "))}</div>
          ) : (
            <div className={`flex flex-wrap items-center gap-2.5 ${GOOD}`}>
              {texts.session.open(next.unit.toUpperCase())}
              <a href="#sess" data-go="sess" className={appButton("gold")}>
                {texts.session.book}
              </a>
            </div>
          )}
        </AppCard>
      )}
      <AppCard className="mb-3.5">
        <b className="flex items-start gap-2">
          <Lock aria-hidden className="mt-1 size-4.5 flex-none" /> {texts.noHomework}
        </b>
      </AppCard>
      {course.phases.map((phase) => (
        <section key={phase.id}>
          <div className="mt-4.5 mb-2 flex flex-wrap items-baseline gap-2.5">
            <Pill>
              <German>
                {phase.id} · {phase.lv}
              </German>
            </Pill>
            <h3 className="m-0 text-[17px] font-bold">{explained(phase)}</h3>
            <span className="text-[14px] text-muted">{explained(phase.goal)}</span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-2.5">
            {units
              .filter(({ id }) => id.slice(0, 2) === phase.units.slice(0, 2).toLowerCase())
              .map((unit) => (
                <UnitTile
                  key={unit.id}
                  unit={unit}
                  open={isUnitOpen(units, unit, progress, all)}
                  current={unit === current}
                  done={!!progress[unit.id]?.done}
                  steps={TASKS.length - openSteps(unit.id, progress[unit.id], handIns.items).length}
                />
              ))}
          </div>
        </section>
      ))}
      <div className={`mt-4 ${TWO_COLUMNS}`}>
        <AppCard>
          <CardTitle>{texts.rules}</CardTitle>
          <ul className="my-2 list-disc ps-6">
            {course.rules.map((rule) => (
              <li key={rule[0]}>{inLanguage(rule)}</li>
            ))}
          </ul>
          <h4 className={SUBHEADING}>{texts.honest}</h4>
          {course.honest.map((note) => (
            <p key={note[0]} className="mt-0 mb-3 text-[14px] text-muted">
              {inLanguage(note)}
            </p>
          ))}
        </AppCard>
        <AppCard>
          <CardTitle>{texts.week}</CardTitle>
          {course.week.map((session) => (
            <p key={session.s} className="mt-0 mb-3">
              <b dir="ltr">
                {session.s} · {session.min} min
              </b>
              <br />
              <span className="text-[14px]">{explained(session)}</span>
            </p>
          ))}
          <h4 className={SUBHEADING}>{texts.listenDaily}</h4>
          <OutsideLinks links={course.listen} />
        </AppCard>
      </div>
    </>
  );
}

/** Train to Hire: the map of the course, or one step of a unit. A unit that is not open yet leads to the map. */
export function HirePage({
  host,
  loaded,
  place: [id, step],
}: {
  host: AppHost;
  loaded: LoadedCourse;
  place: (string | undefined)[];
}) {
  const { units, handIns } = loaded;
  const keeper = host.lessons;
  const progress = keeper.hireProgress();
  const all = !!host.access.all;
  const unit = units.find((one) => one.id === id);
  if (!unit || !isUnitOpen(units, unit, progress, all)) return <CourseMap {...loaded} progress={progress} all={all} />;
  return <UnitPage keeper={keeper} unit={unit} next={units[unit.n]} start={handIns.items} place={step} />;
}
