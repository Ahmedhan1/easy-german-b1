import { ChevronDown, ExternalLink, Flag, Info } from "lucide-react";
import { Fragment } from "react";
import { AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { DialogueLesson } from "./dialogue-lesson";
import type { LessonKeeper, Word } from "./lessons";
import { BackTo, GoTo, Picture, Say } from "./parts";
import { Bar, Done, SaveWords, WordGrid } from "./practice-parts";
import { Quiz } from "./quiz";
import { Task } from "./speaking";
import { WAY_TEXTS } from "./texts-way";
import { exercisesOf, questionsOf, readiness, tickOf, unitProgress, type Way, type WayFact, type WayUnit } from "./way";
import { Tick, Tool } from "./way-tools";
import { WritingTask } from "./work";

const WAY = ["beruf", "weg"];
const pictureOf = (unit: WayUnit) => `/learn/img/gen/${unit.img}.webp`;

/** The next unit with something open; the first one for somebody new. */
const nextOf = (way: Way, keeper: LessonKeeper) =>
  way.units.find((unit) => {
    const { done, of } = unitProgress(unit, keeper);
    return done < of;
  });

/** The course on the page about work: it comes before the occupations, because everybody needs it. */
export function WayCard({ keeper, way }: { keeper: LessonKeeper; way: Way }) {
  const texts = useTexts(WAY_TEXTS);
  return (
    <AppCard id="wayCard" tone="soft" className="mb-3.5">
      <div className="grid items-center gap-4 min-[901px]:grid-cols-[1fr_260px]">
        <div>
          <CardTitle>
            <Flag aria-hidden className="size-5" /> {texts.title}
          </CardTitle>
          <p className="mt-0 max-w-[68ch]">{texts.about}</p>
          <Progress keeper={keeper} units={way.units} />
          <div className="mt-3">
            <GoTo to={WAY} variant="navy">
              {texts.open}
            </GoTo>
          </div>
        </div>
        <Picture
          src="/learn/img/gen/bf-azubi.webp"
          className="aspect-3/2 h-auto w-full rounded-[14px] max-[901px]:hidden"
        />
      </div>
    </AppCard>
  );
}

function Progress({ keeper, units }: { keeper: LessonKeeper; units: WayUnit[] }) {
  const texts = useTexts(WAY_TEXTS);
  const all = units.map((unit) => unitProgress(unit, keeper));
  const done = all.reduce((sum, one) => sum + one.done, 0);
  const of = all.reduce((sum, one) => sum + one.of, 0);
  return (
    <>
      <Bar percent={Math.round((done / of) * 100)} label={texts.of(done, of)} />
      <p className="mt-1 mb-0 text-[14px] text-muted">{texts.of(done, of)}</p>
    </>
  );
}

const Legal = () => (
  <p className="my-3.5 flex items-start gap-2 rounded-xl border border-solid border-[#c9d3f0] bg-[#f4f6fd] px-3.5 py-2.5 text-[14px]">
    <Info aria-hidden className="mt-0.5 size-4 flex-none" /> <span>{useTexts(WAY_TEXTS).legal}</span>
  </p>
);

export function WayPage({ keeper, way, id }: { keeper: LessonKeeper; way: Way; id: string | undefined }) {
  const unit = way.units.find((one) => one.id === id || exercisesOf(one, keeper).some((part) => part.id === id));
  if (!unit) return <Overview keeper={keeper} way={way} />;
  const back = [...WAY, unit.id];
  if (unit.talk && id === unit.talk.id)
    return <DialogueLesson keeper={keeper} kind="beruf" dialogue={unit.talk} back={back} />;
  if (unit.write && id === unit.write.id) return <WritingTask key={id} keeper={keeper} task={unit.write} back={back} />;
  if (unit.say && id === unit.say.id)
    return <Task key={id} keeper={keeper} level={unit.say.lv} task={unit.say} back={back} />;
  return <Unit key={unit.id} keeper={keeper} way={way} unit={unit} />;
}

function Overview({ keeper, way }: { keeper: LessonKeeper; way: Way }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS);
  const next = nextOf(way, keeper);
  return (
    <>
      <ViewTitle action={<BackTo to={["beruf"]} />}>{texts.title}</ViewTitle>
      <p className="mt-0 max-w-[75ch]">{texts.about}</p>
      <AppCard>
        <Progress keeper={keeper} units={way.units} />
        {next && (
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <GoTo to={[...WAY, next.id]}>{texts.next}</GoTo>
            <b>{next.t[language]}</b>
          </div>
        )}
      </AppCard>
      <Legal />
      {way.stages.map((stage, number) => (
        <div key={stage.t.de} data-stage={number + 1} className="mb-4">
          <h3 className="mt-5 mb-2 flex flex-wrap items-center gap-2 text-[18px] font-bold">
            <span className="text-muted">{texts.stage(number + 1)}</span> {stage.t[language]}
            <Pill>
              <German>{stage.lv}</German>
            </Pill>
          </h3>
          <div className="grid gap-3.5 min-[601px]:grid-cols-2 min-[1101px]:grid-cols-3">
            {stage.units.map((id) => {
              const unit = way.units.find((one) => one.id === id);
              return unit && <UnitCard key={id} keeper={keeper} unit={unit} />;
            })}
          </div>
        </div>
      ))}
      <Ready keeper={keeper} way={way} />
    </>
  );
}

function UnitCard({ keeper, unit }: { keeper: LessonKeeper; unit: WayUnit }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS);
  const { done, of } = unitProgress(unit, keeper);
  return (
    <AppCard className="pc *:flex-none [&:not([hidden])]:flex flex-col items-start">
      <Picture
        src={pictureOf(unit)}
        className="mb-2.5 aspect-3/2 h-auto w-full rounded-xl object-cover max-[601px]:hidden"
      />
      <b className="text-[16px]">{unit.t[language]}</b>
      {language !== "de" && <German className="text-[14px] text-muted">{unit.t.de}</German>}
      <p className="mt-1 mb-2 text-[14px] text-muted">{texts.of(done, of)}</p>
      <div className="mt-auto w-full">
        <Bar percent={Math.round((done / of) * 100)} label={unit.t[language]} />
      </div>
      <span className="mt-2.5">
        <GoTo to={[...WAY, unit.id]} variant={done ? "soft" : "gold"}>
          {done ? texts.again : texts.start}
        </GoTo>
      </span>
    </AppCard>
  );
}

/** Three honest answers: may I apply, sign, travel? Each names what is missing and leads there. */
function Ready({ keeper, way }: { keeper: LessonKeeper; way: Way }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS);
  return (
    <AppCard id="wayReady" className="mt-5">
      <CardTitle>{texts.ready}</CardTitle>
      <p className="mt-0 max-w-[75ch] text-[14px] text-muted">{texts.readyAbout}</p>
      <div className="grid items-start gap-3 min-[901px]:grid-cols-3">
        {readiness(way, keeper).map(({ id, open }) => (
          <div
            key={id}
            data-milestone={id}
            className={`rounded-xl border border-solid p-3.5 ${open.length ? "border-line" : "border-[#bfe3cd] bg-[#eff9f3]"}`}
          >
            <b>{texts.milestones[id]}</b>
            <p className="my-1.5">{open.length ? texts.missing(open.length) : `✓ ${texts.isReady}`}</p>
            {open.length > 0 && (
              <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-navy">
                  {texts.show} <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
                </summary>
                {open.map(({ unit, checks, exercises }) => (
                  <div key={unit.id} className="border-0 border-t border-solid border-line py-2.5">
                    <b>{unit.t[language]}</b>
                    <ul className="my-1.5 ps-5 text-[14px]">
                      {checks.map((check) => (
                        <li key={check.de}>{check[language]}</li>
                      ))}
                      {exercises.length > 0 && (
                        <li>
                          {texts.exercises}:{" "}
                          {exercises.map(({ kind }) => texts.kinds[kind]).join(language === "ar" ? "، " : ", ")}
                        </li>
                      )}
                    </ul>
                    <GoTo to={[...WAY, unit.id]} variant="soft">
                      {texts.again}
                    </GoTo>
                  </div>
                ))}
              </details>
            )}
          </div>
        ))}
      </div>
    </AppCard>
  );
}

function Unit({ keeper, way, unit }: { keeper: LessonKeeper; way: Way; unit: WayUnit }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS);
  const next = way.units[way.units.indexOf(unit) + 1];
  const pages = exercisesOf(unit, keeper).filter(({ kind }) => kind !== "read");
  const titles = { talk: unit.talk?.t, read: unit.read?.t, write: unit.write?.t, say: unit.say?.title };
  return (
    <>
      <ViewTitle action={<BackTo to={WAY} />}>{unit.t[language]}</ViewTitle>
      <div className="mb-3.5 grid items-center gap-4.5 min-[901px]:grid-cols-[minmax(0,320px)_1fr]">
        <Picture
          src={pictureOf(unit)}
          className="aspect-3/2 h-auto w-full rounded-[14px] max-[901px]:max-h-44 max-[901px]:object-cover"
        />
        <div>
          <p className="mt-0 mb-1.5 flex flex-wrap items-center gap-2">
            <Pill>
              <German>{unit.lv}</German>
            </Pill>
            {language !== "de" && <German className="text-muted">{unit.t.de}</German>}
          </p>
          <b>{texts.goals}</b>
          <ul className="my-1 ps-5">
            {unit.goals.map((goal) => (
              <li key={goal.de}>{goal[language]}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid items-start gap-3.5 min-[1001px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="grid min-w-0 gap-3.5">
          <AppCard className="text-[16px] leading-[1.75]">
            {unit.info[language].map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="first:mt-0 last:mb-0">
                {paragraph}
              </p>
            ))}
          </AppCard>
          {unit.tools.map((tool) => (
            <Tool key={tool.k} keeper={keeper} tool={tool} />
          ))}
          <AppCard>
            <CardTitle>{texts.exercises}</CardTitle>
            {pages.map(({ kind, id, done }) => (
              <div
                key={id}
                className="flex flex-wrap items-center gap-2.5 border-0 border-b border-solid border-[#eef0f5] py-2 last:border-b-0"
              >
                <span className="min-w-40 flex-1">
                  <small className="block text-muted">{texts.kinds[kind]}</small>
                  <German className="font-bold">{titles[kind]}</German>
                </span>
                <Done score={done ? 100 : undefined} />
                <GoTo to={[...WAY, id]} variant={done ? "soft" : "gold"}>
                  {texts.start}
                </GoTo>
              </div>
            ))}
          </AppCard>
          {unit.read && <Reading keeper={keeper} level={unit.lv} read={unit.read} />}
        </div>
        <div className="grid min-w-0 gap-3.5">
          {unit.facts.length > 0 && <Facts facts={unit.facts.flatMap((id) => way.facts[id] ?? [])} />}
          <AppCard>
            <CardTitle>{texts.words}</CardTitle>
            <SaveWords keeper={keeper} words={unit.w} />
            <WordGrid keeper={keeper} words={unit.w} />
          </AppCard>
          <Phrases keeper={keeper} phrases={unit.p} />
        </div>
      </div>
      <AppCard id="wayChecks" tone="hint" className="mt-3.5">
        <CardTitle>{texts.checks}</CardTitle>
        {unit.checks.map((check, number) => (
          <Tick key={check.de} keeper={keeper} point={tickOf(unit, number)}>
            {check[language]}
          </Tick>
        ))}
      </AppCard>
      <AppCard className="mt-3.5">
        {unit.see.length > 0 && (
          <>
            <CardTitle>{texts.more}</CardTitle>
            <div className="flex flex-wrap gap-2">
              {unit.see.map(({ to, t }) => (
                <GoTo key={to.join("/")} to={to} variant="soft">
                  {t[language]}
                </GoTo>
              ))}
            </div>
          </>
        )}
        {unit.links.length > 0 && (
          <p>
            <b>{texts.links}:</b>{" "}
            {unit.links.map(([name, address], number) => (
              <Fragment key={address}>
                {number > 0 && " · "}
                <Source name={name} address={address} />
              </Fragment>
            ))}
          </p>
        )}
        {next && (
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <GoTo to={[...WAY, next.id]}>{texts.nextUnit}</GoTo>
            <b>{next.t[language]}</b>
          </div>
        )}
      </AppCard>
      <Legal />
    </>
  );
}

const Source = ({ name, address }: { name: string; address: string }) => (
  <a href={address} target="_blank" rel="noopener" className="text-navy wrap-anywhere">
    <German>{name}</German> <ExternalLink aria-hidden className="inline size-3.5" />
  </a>
);

/** Every figure with the page it comes from, the day it was checked, and how. */
function Facts({ facts }: { facts: WayFact[] }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS);
  return (
    <AppCard id="wayFacts">
      <CardTitle>{texts.facts}</CardTitle>
      {facts.map((fact) => (
        <div
          key={fact.t.de}
          data-state={fact.s}
          className="border-0 border-b border-solid border-line py-2.5 first-of-type:pt-0 last:border-b-0 last:pb-0"
        >
          <p className="m-0">{fact.t[language]}</p>
          <small className="block text-[13px] text-muted">
            {fact.s === "open-question" && <b className="text-danger">{texts.states[fact.s]} · </b>}
            <Source name={fact.src} address={fact.url} /> · {longDate(fact.d, language)}
            {fact.s !== "open-question" && ` · ${texts.states[fact.s]}`}
          </small>
        </div>
      ))}
    </AppCard>
  );
}

function Phrases({ keeper, phrases }: { keeper: LessonKeeper; phrases: Word[] }) {
  const { language } = useLanguage();
  return (
    <AppCard>
      <CardTitle>{useTexts(WAY_TEXTS).phrases}</CardTitle>
      {phrases.map(([german, arabic, english]) => (
        <div key={german} className="my-2 flex items-start gap-2.5">
          <Say text={german} keeper={keeper} />
          <span className="min-w-0 flex-1">
            <German className="font-bold">{german}</German>
            {language !== "de" && <small className="block text-muted">{language === "ar" ? arabic : english}</small>}
          </span>
        </div>
      ))}
    </AppCard>
  );
}

function Reading({ keeper, level, read }: { keeper: LessonKeeper; level: string; read: NonNullable<WayUnit["read"]> }) {
  const texts = useTexts(WAY_TEXTS);
  const best = keeper.best("beruf", read.id);
  return (
    <AppCard id="wayRead">
      <CardTitle>
        <span>
          {texts.kinds.read}: <German>{read.t}</German>
        </span>{" "}
        <Done score={best || undefined} />
      </CardTitle>
      <div
        lang="de"
        dir="ltr"
        className="rounded-xl bg-[#f6f7fb] px-4 py-3 text-left font-latin text-[16px] leading-[1.75]"
      >
        {read.text.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="first:mt-0 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
      <Quiz
        name={read.id}
        questions={questionsOf(read.q)}
        place={{ k: "beruf", lv: level, id: read.id }}
        byServer={false}
        keeper={keeper}
        onScore={(score) => keeper.mark("beruf", read.id, Math.max(score, best ?? 0))}
      />
    </AppCard>
  );
}
