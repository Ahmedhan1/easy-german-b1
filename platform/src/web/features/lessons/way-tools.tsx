import { Check, Copy, Plus, Printer, ShieldAlert, Trash2, Volume2 } from "lucide-react";
import { useState } from "react";
import { AppButton, AppCard, AppField, appButton, appInput, CardTitle } from "../../app/ui";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { read, write } from "../../lib/storage";
import { German, Pill } from "../student/parts";
import type { LessonKeeper } from "./lessons";
import { GoTo } from "./parts";
import { WAY_TEXTS } from "./texts-way";
import {
  type Ask,
  type Case,
  CONDITIONS,
  type Cv,
  type CvRow,
  cvText,
  EMPTY_CV,
  EMPTY_ROW,
  gapsOf,
  matchingJobs,
  sectionsOf,
  timetable,
  usualStart,
  type WayTool,
} from "./way";

/** What the student does in a unit besides reading: choose an occupation, tell fraud from real offers, practise answers, write the CV. */
export function Tool({ keeper, tool }: { keeper: LessonKeeper; tool: WayTool }) {
  if (tool.k === "match") return <JobMatch jobs={tool.rows} />;
  if (tool.k === "case") return <Cases cases={tool.rows} />;
  if (tool.k === "ask") return <Questions keeper={keeper} questions={tool.rows} />;
  if (tool.k === "cv") return <CvBuilder keeper={keeper} />;
  return <Timetable />;
}

const CHOICE =
  "min-h-11 cursor-pointer rounded-full border border-solid px-3.5 py-1.5 text-[14px] font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb]";
const choiceLook = (chosen: boolean) =>
  chosen ? "border-navy bg-navy text-white" : "border-[#c6cfdd] bg-white text-navy hover:bg-soft";

function JobMatch({ jobs }: { jobs: Extract<WayTool, { k: "match" }>["rows"] }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS).match;
  const [chosen, setChosen] = useState<string[]>([]);
  const found = matchingJobs(jobs, chosen);
  return (
    <AppCard id="wayMatch">
      <CardTitle>{texts.title}</CardTitle>
      <p className="mt-0 text-[14px] text-muted">{texts.about}</p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(texts.tags).map(([tag, label]) => (
          <button
            key={tag}
            type="button"
            data-tag={tag}
            aria-pressed={chosen.includes(tag)}
            className={`${CHOICE} ${choiceLook(chosen.includes(tag))}`}
            onClick={() => setChosen((now) => (now.includes(tag) ? now.filter((one) => one !== tag) : [...now, tag]))}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-3">
        {!found.length && <p className="mb-0 text-muted">{texts.choose}</p>}
        <ul className="m-0 grid list-none gap-2.5 p-0 min-[601px]:grid-cols-2">
          {found.map(({ job, fits, against }) => (
            <li key={job.id} data-job={job.id} className="rounded-xl border border-solid border-line p-3.5">
              <German className="block font-bold">{job.t.de}</German>
              {language !== "de" && <span className="block text-muted">{job.t[language]}</span>}
              <span className="my-1.5 block text-[14px]">
                {texts.years(job.years)} · {texts.level} <bdi>{job.lv}</bdi>
              </span>
              <span className="mb-2 flex flex-wrap gap-1.5">
                <Pill>{texts.fits(fits.length)}</Pill>
                {CONDITIONS.filter((tag) => against.includes(tag)).map((tag) => (
                  <span key={tag} className="rounded-md bg-[#fff3d6] px-2 py-0.5 text-[13px]/[1.6] font-semibold">
                    {texts.against[tag]}
                  </span>
                ))}
              </span>
              <GoTo to={["beruf", job.f]} variant="soft">
                {texts.toField}
              </GoTo>
            </li>
          ))}
        </ul>
      </div>
    </AppCard>
  );
}

const Cases = ({ cases }: { cases: Case[] }) => {
  const texts = useTexts(WAY_TEXTS).cases;
  return (
    <AppCard id="wayCases">
      <CardTitle>
        <ShieldAlert aria-hidden className="size-5" /> {texts.title}
      </CardTitle>
      <p className="mt-0 text-[14px] text-muted">{texts.about}</p>
      {cases.map((one) => (
        <OneCase key={one.t.de} one={one} />
      ))}
    </AppCard>
  );
};

function OneCase({ one }: { one: Case }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS).cases;
  const [said, setSaid] = useState<boolean>();
  return (
    <div data-case={one.ok ? "ok" : "bad"} className="border-0 border-t border-solid border-line py-3">
      <p lang="de" dir="ltr" className="m-0 text-left font-latin font-bold">
        {one.t.de}
      </p>
      {language !== "de" && <p className="mt-1 mb-0 text-[14px] text-muted">{one.t[language]}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {[true, false].map((ok) => (
          <button
            key={String(ok)}
            type="button"
            aria-pressed={said === ok}
            className={`${CHOICE} ${choiceLook(said === ok)}`}
            onClick={() => setSaid(ok)}
          >
            {ok ? texts.ok : texts.bad}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {said !== undefined && (
          <p className={`mt-2 mb-0 rounded-[10px] px-3.5 py-2.5 ${said === one.ok ? "bg-[#eff9f3]" : "bg-[#fff3f3]"}`}>
            <b>{said === one.ok ? texts.right : texts.wrong}</b> {one.x[language]}
          </p>
        )}
      </div>
    </div>
  );
}

const Questions = ({ keeper, questions }: { keeper: LessonKeeper; questions: Ask[] }) => {
  const texts = useTexts(WAY_TEXTS).ask;
  return (
    <AppCard id="wayAsk">
      <CardTitle>{texts.title}</CardTitle>
      <p className="mt-0 text-[14px] text-muted">{texts.about}</p>
      {questions.map((question, number) => (
        <OneQuestion key={question.t.de} keeper={keeper} question={question} number={number + 1} />
      ))}
    </AppCard>
  );
};

function OneQuestion({ keeper, question, number }: { keeper: LessonKeeper; question: Ask; number: number }) {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS).ask;
  const [shown, setShown] = useState(false);
  const say = (who: string, text: string) => keeper.sayParts([[who, text]], 1);
  const answer = `way-ask-${number}`;
  return (
    <div className="border-0 border-t border-solid border-line py-3">
      <p lang="de" dir="ltr" className="m-0 text-left font-latin font-bold">
        {number}. {question.t.de}
      </p>
      {language !== "de" && <p className="mt-1 mb-0 text-[14px] text-muted">{question.t[language]}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        <AppButton variant="soft" onClick={() => say("C", question.t.de)}>
          <Volume2 aria-hidden className="size-4" /> {texts.listen}
        </AppButton>
        <AppButton variant="soft" aria-expanded={shown} aria-controls={answer} onClick={() => setShown(!shown)}>
          {shown ? texts.hide : texts.show}
        </AppButton>
      </div>
      <div id={answer} hidden={!shown} className="mt-2 rounded-[10px] bg-[#f6f7fb] px-3.5 py-2.5">
        <p lang="de" dir="ltr" className="mt-0 mb-2 text-left font-latin leading-[1.7]">
          {question.model}
        </p>
        <AppButton variant="soft" onClick={() => say("D", question.model)}>
          <Volume2 aria-hidden className="size-4" /> {texts.answer}
        </AppButton>
        <p className="mt-2 mb-0">{question.x[language]}</p>
      </div>
    </div>
  );
}

const day = (date: Date) => date.toISOString();
const FITS = {
  good: "border-[#bfe3cd] bg-[#eff9f3]",
  tight: "border-[#f2d98a] bg-[#fffbea]",
  late: "border-[#f0c2c6] bg-[#fff3f3]",
};

function Timetable() {
  const { language } = useLanguage();
  const texts = useTexts(WAY_TEXTS).plan;
  const [today] = useState(() => new Date());
  const [start, setStart] = useState(() => usualStart(today));
  const [level, setLevel] = useState(0);
  const [hours, setHours] = useState(1.5);
  const first = new Date(start);
  const plan = Number.isNaN(first.getTime()) ? null : timetable(first, today, level, hours);
  const rows = plan && [
    ...plan.steps.map(({ id, date, past }) => ({ id: id as string, date, past, label: texts.steps[id] })),
    ...(plan.hours ? [{ id: "b1", date: plan.certificate, past: false, label: texts.certificate }] : []),
  ];
  rows?.sort((one, other) => one.date.getTime() - other.date.getTime());
  const field = "grid gap-1 text-[14px] font-semibold";
  return (
    <AppCard id="wayPlan">
      <CardTitle>{texts.title}</CardTitle>
      <div className="grid gap-3 min-[601px]:grid-cols-3">
        <label className={field}>
          {texts.start}
          <input
            type="date"
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className={`${appInput} min-h-11`}
          />
        </label>
        <label className={field}>
          {texts.level}
          <select
            value={level}
            onChange={(event) => setLevel(Number(event.target.value))}
            className={`${appInput} min-h-11`}
          >
            {texts.levels.map((name, number) => (
              <option key={name} value={number}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className={field}>
          {texts.hours}
          <select
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className={`${appInput} min-h-11`}
          >
            {[0.5, 1, 1.5, 2, 3, 4].map((number) => (
              <option key={number} value={number}>
                {number.toLocaleString(language === "de" ? "de" : "en")}
              </option>
            ))}
          </select>
        </label>
      </div>
      {plan && rows && (
        <div aria-live="polite">
          <p data-fit={plan.fit} className={`rounded-xl border border-solid px-3.5 py-2.5 ${FITS[plan.fit]}`}>
            {texts[plan.fit]} {plan.fit === "late" && (plan.needed ? texts.needed(plan.needed) : texts.later)}
          </p>
          <ol className="m-0 list-none p-0">
            {rows.map(({ id, date, past, label }) => (
              <li
                key={id}
                className="flex flex-wrap justify-between gap-x-4 border-0 border-b border-solid border-line py-2"
              >
                <span className={id === "b1" ? "font-bold" : ""}>{label}</span>
                <span>
                  {longDate(day(date), language)}
                  {past && <b className="block text-[13.6px] text-danger">{texts.past}</b>}
                </span>
              </li>
            ))}
          </ol>
          <p className="mb-0 text-[13.6px] text-muted">{texts.rule(plan.hours)}</p>
        </div>
      )}
    </AppCard>
  );
}

const LINES = ["name", "born", "place", "phone", "mail", "goal"] as const;
const AREAS = ["languages", "computer", "interests"] as const;
/** What stands in the empty fields, in German, because the CV is German. */
const EXAMPLES: Record<(typeof LINES)[number] | (typeof AREAS)[number], string> = {
  name: "Karim Adel",
  born: "14.03.2004",
  place: "Alexandria, Ägypten",
  phone: "+20 …",
  mail: "karim.adel@example.com",
  goal: "Ausbildung zum Elektroniker ab September",
  languages: "Arabisch (Muttersprache), Deutsch B1, Englisch A2",
  computer: "Word, Excel",
  interests: "Fußball im Verein",
};

/** The CV stays on the device of the student. */
function CvBuilder({ keeper }: { keeper: LessonKeeper }) {
  const texts = useTexts(WAY_TEXTS).cv;
  const key = keeper.draftKey("cv");
  const [cv, setCv] = useState<Cv>(() => ({ ...EMPTY_CV, ...read<Cv>(() => localStorage, key) }));
  const [copied, setCopied] = useState<boolean>();
  const change = (part: Partial<Cv>) => {
    const now = { ...cv, ...part };
    setCv(now);
    setCopied(undefined);
    write(() => localStorage, key, now);
  };
  const gaps = gapsOf(cv, new Date());
  const copy = () =>
    navigator.clipboard.writeText(cvText(cv)).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  return (
    <AppCard id="wayCv">
      <CardTitle>{texts.title}</CardTitle>
      <p className="mt-0 text-[14px] text-muted">{texts.about}</p>
      <div className="grid gap-x-3 min-[601px]:grid-cols-2">
        {LINES.map((name) => (
          <AppField
            key={name}
            id={`cv-${name}`}
            label={texts[name]}
            value={cv[name]}
            dir="auto"
            autoComplete="off"
            placeholder={EXAMPLES[name]}
            onChange={(event) => change({ [name]: event.target.value })}
          />
        ))}
      </div>
      <CvRows name="work" rows={cv.work} onChange={(work) => change({ work })} />
      <CvRows name="school" rows={cv.school} onChange={(school) => change({ school })} />
      {AREAS.map((name) => (
        <AppField
          key={name}
          id={`cv-${name}`}
          label={texts[name]}
          value={cv[name]}
          dir="auto"
          placeholder={EXAMPLES[name]}
          onChange={(event) => change({ [name]: event.target.value })}
        />
      ))}
      {gaps.length > 0 && (
        <div id="cvGaps" className="rounded-xl border border-solid border-[#f2d98a] bg-[#fffbea] px-3.5 py-2.5">
          {texts.gaps}{" "}
          <bdi dir="ltr" className="font-bold">
            {gaps.join(", ")}
          </bdi>
        </div>
      )}
      <h4 className="mt-4 mb-2 text-[15px] font-bold">{texts.sheet}</h4>
      <CvSheet cv={cv} />
      <div className="mt-3 flex flex-wrap gap-2">
        <AppButton variant="navy" disabled={!cv.name.trim()} onClick={() => window.print()}>
          <Printer aria-hidden className="size-4" /> {texts.print}
        </AppButton>
        <AppButton variant="soft" disabled={!cv.name.trim()} onClick={() => void copy()}>
          <Copy aria-hidden className="size-4" /> {texts.copy}
        </AppButton>
        <AppButton variant="danger" onClick={() => change(EMPTY_CV)}>
          <Trash2 aria-hidden className="size-4" /> {texts.clear}
        </AppButton>
      </div>
      <p role="status" className="mb-0 font-semibold">
        {copied !== undefined && (copied ? texts.copied : texts.failed)}
      </p>
    </AppCard>
  );
}

function CvRows({
  name,
  rows,
  onChange,
}: {
  name: "work" | "school";
  rows: CvRow[];
  onChange: (rows: CvRow[]) => void;
}) {
  const texts = useTexts(WAY_TEXTS).cv;
  const set = (number: number, part: Partial<CvRow>) =>
    onChange(rows.map((row, place) => (place === number ? { ...row, ...part } : row)));
  return (
    <fieldset className="mx-0 my-3 rounded-xl border border-solid border-line p-3.5">
      <legend className="px-1.5 text-[15px] font-bold">{texts[name]}</legend>
      {rows.map((row, number) => (
        // the lines have no name of their own, and they never change their order
        <div key={number} className="mb-3 grid items-end gap-2 min-[601px]:grid-cols-[1fr_1.4fr_1.6fr_auto]">
          {(["time", "what", "more"] as const).map((part) => (
            <input
              key={part}
              data-cv={`${name}-${part}`}
              value={row[part]}
              aria-label={`${texts[part]} (${number + 1})`}
              placeholder={texts[part]}
              dir="auto"
              onChange={(event) => set(number, { [part]: event.target.value })}
              className={`${appInput} min-h-11`}
            />
          ))}
          <button
            type="button"
            aria-label={`${texts.remove} ${number + 1}`}
            disabled={rows.length === 1}
            onClick={() => onChange(rows.filter((_, place) => place !== number))}
            className={`${appButton("soft")} justify-self-end`}
          >
            <Trash2 aria-hidden className="size-4" />
          </button>
        </div>
      ))}
      <AppButton variant="soft" onClick={() => onChange([...rows, EMPTY_ROW])}>
        <Plus aria-hidden className="size-4" /> {texts.add}
      </AppButton>
    </fieldset>
  );
}

const CvSheet = ({ cv }: { cv: Cv }) => (
  <div
    id="cvSheet"
    lang="de"
    dir="ltr"
    className="rounded-xl border border-solid border-line bg-white p-5 text-left font-latin text-[15px] wrap-anywhere shadow-[0_1px_4px_rgb(16_24_40/.12)]"
  >
    <p className="m-0 text-[13px] tracking-wide text-muted uppercase">Lebenslauf</p>
    <p className="mt-0 mb-1 text-[22px] font-bold">{cv.name || "Vorname Nachname"}</p>
    <p className="mt-0 text-muted">
      {[cv.born && `geboren am ${cv.born}`, cv.place, cv.phone, cv.mail].filter(Boolean).join(" · ")}
    </p>
    {cv.goal && (
      <p className="mt-0">
        <b>Berufsziel:</b> {cv.goal}
      </p>
    )}
    {sectionsOf(cv).map(({ title, rows, text }) => (
      <div key={title} className="mt-3">
        <p className="m-0 border-0 border-b-2 border-solid border-gold pb-0.5 font-bold text-navy">{title}</p>
        {rows?.map((row, number) => (
          <div key={number} className="grid gap-x-3 pt-1.5 min-[601px]:grid-cols-[150px_1fr]">
            <span className="text-muted">{row.time}</span>
            <span>
              <b>{row.what}</b>
              {row.more && <span className="block">{row.more}</span>}
            </span>
          </div>
        ))}
        {text && <p className="mt-1.5 mb-0">{text}</p>}
      </div>
    ))}
  </div>
);

/** A point the student ticks; kept with the progress of the account. */
export function Tick({ keeper, point, children }: { keeper: LessonKeeper; point: string; children: string }) {
  const [done, setDone] = useState(() => keeper.ticked(point));
  return (
    <label className="my-1 flex min-h-11 cursor-pointer items-center gap-2.5">
      <input
        type="checkbox"
        data-tick={point}
        checked={done}
        onChange={(event) => {
          setDone(event.target.checked);
          keeper.tick(point, event.target.checked);
        }}
        className="size-6 flex-none accent-navy"
      />
      <span>{children}</span>
      {done && <Check aria-hidden className="size-4 flex-none text-success" />}
    </label>
  );
}
