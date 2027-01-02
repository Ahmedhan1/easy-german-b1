import {
  Award,
  Briefcase,
  Calendar,
  ChartLine,
  Check,
  ExternalLink,
  Globe,
  GraduationCap,
  ListChecks,
  Lock,
  type LucideIcon,
  MapPin,
  Notebook,
  Rocket,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { Localized } from "../../../shared/languages";
import type { AppHost } from "../../app/host";
import { AppButton, ViewTitle } from "../../app/ui";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { useStored } from "../../lib/use-stored";
import { German, Pill } from "./parts";
import { GERMANY_TEXTS } from "./texts";

/** German is the language to be learned: the lists are in Arabic or English, whoever chose German reads the English ones. */
interface Explained {
  ar: string[];
  en: string[];
}
type Row = [german: string, arabic: string, english: string, more?: string];

interface GuideStep {
  id: string;
  icon: string;
  level: string;
  phase: string;
  img?: string;
  t: Localized;
  x: Localized;
  table?: { head: string[]; rows: Row[] };
  words: Row[];
  dialog?: [speaker: string, german: string, arabic: string][];
  check: Explained;
  tips?: Explained;
  /** Leads on to the section about work. */
  beruf?: number;
  /** Has a course of its own. */
  weg?: number;
  links: [name: string, address: string][];
  /** Who decides. */
  by?: Localized;
}
interface Phase {
  id: string;
  img?: string;
  t: Localized;
  x?: Localized;
}
interface Credit {
  author: string;
  licence: string;
  licence_url?: string;
  page: string;
}
interface Guide {
  reviewed: string;
  phases: Phase[];
  steps: GuideStep[];
  credits: Record<string, Credit>;
}

const ICONS: Record<string, LucideIcon> = {
  award: Award,
  briefcase: Briefcase,
  calendar: Calendar,
  certificate: Award,
  "chart-line": ChartLine,
  checklist: ListChecks,
  lock: Lock,
  "map-pin": MapPin,
  notebook: Notebook,
  rocket: Rocket,
  school: GraduationCap,
  "shield-check": ShieldCheck,
  target: Target,
  users: Users,
  world: Globe,
};

let guide: Promise<Guide> | undefined;
export function loadGermany(): Promise<Guide> {
  guide ??= Promise.all([
    fetch("/app/germany.json").then((response) => response.json() as Promise<Omit<Guide, "credits">>),
    fetch("/learn/img/de/credits.json")
      .then((response) => response.json() as Promise<Guide["credits"]>)
      .catch(() => ({})),
  ]).then(([content, credits]) => ({ ...content, credits }));
  // after a lost connection the next visit asks again
  guide.catch(() => {
    guide = undefined;
  });
  return guide;
}

/** The ticks in the checklists: the id of a step and the number of the line. */
type Ticks = Record<string, boolean>;

const useExplained = () => {
  const { language } = useLanguage();
  return (lists: Explained | undefined) => lists?.[language === "ar" ? "ar" : "en"] ?? [];
};

function Photo({ name, guide, tall }: { name: string; guide: Guide; tall?: boolean }) {
  const texts = useTexts(GERMANY_TEXTS);
  const credit = guide.credits[name];
  if (!credit) return null;
  return (
    <figure className="mx-0 mt-0 mb-2.5">
      <img
        src={`/learn/img/de/${name}.webp`}
        alt=""
        loading="lazy"
        className={`block w-full rounded-xl object-cover ${tall ? "h-[220px]" : "h-[180px]"}`}
      />
      <figcaption className="mt-1 text-[13.6px] wrap-anywhere text-muted">
        {texts.photo}: {credit.author} ·{" "}
        <a href={credit.licence_url || credit.page} target="_blank" rel="noopener">
          {credit.licence}
        </a>{" "}
        ·{" "}
        <a href={credit.page} target="_blank" rel="noopener">
          Wikimedia Commons
        </a>
      </figcaption>
    </figure>
  );
}

const Heading = ({ children }: { children: string }) => <h4 className="mt-5 mb-2 text-[16px] font-bold">{children}</h4>;

function StepTable({ head, rows }: { head: string[]; rows: Row[] }) {
  const { language } = useLanguage();
  const texts = useTexts(GERMANY_TEXTS);
  const cell = "border-0 border-t border-solid border-line px-1.5 py-2 text-start align-top";
  return (
    <table className="tb w-full table-fixed border-collapse text-[14px] wrap-anywhere">
      <thead>
        <tr>
          <th scope="col" className="px-1.5 py-2 text-start">
            <German>{head[0]}</German>
          </th>
          <th scope="col" className="px-1.5 py-2 text-start">
            {texts.meaning}
          </th>
          <th scope="col" className="px-1.5 py-2 text-start">
            <German>{head[3]}</German>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([german, arabic, english, more]) => (
          <tr key={german}>
            <th scope="row" className={cell}>
              <German>{german}</German>
            </th>
            <td className={cell}>{language === "ar" ? arabic : english}</td>
            <td className={cell}>
              <German>{more}</German>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface StepCardProps {
  step: GuideStep;
  guide: Guide;
  host: AppHost;
  ticks: Ticks;
  onTick: (line: string, done: boolean) => void;
}

function StepCard({ step, guide, host, ticks, onTick }: StepCardProps) {
  const { language, localize } = useLanguage();
  const texts = useTexts(GERMANY_TEXTS);
  const explained = useExplained();
  const lines = explained(step.check);
  const tips = explained(step.tips);
  const done = lines.filter((_, index) => ticks[step.id + index]).length;
  const Icon = done === lines.length ? Check : (ICONS[step.icon] ?? Globe);
  return (
    <details
      id={`de-${step.id}`}
      className="mb-3 rounded-[14px] bg-white p-5 wrap-anywhere shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[901px]:p-4"
    >
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5">
        <b className="flex items-center gap-2 text-[18px]">
          <Icon aria-hidden className="size-5 flex-none" /> {localize(step.t)}
        </b>
        <Pill>
          <bdi dir="ltr">
            {step.level} · {done}/{lines.length} ✓
          </bdi>
        </Pill>
      </summary>
      <div className="mt-3">{step.img && <Photo name={step.img} guide={guide} />}</div>
      <p>{localize(step.x)}</p>
      {step.table && <StepTable {...step.table} />}
      <Heading>{texts.words}</Heading>
      <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {step.words.map(([german, arabic, english]) => (
          <li key={german}>
            <Pill>
              <German className="font-bold">{german}</German> · {language === "ar" ? arabic : english}
            </Pill>
          </li>
        ))}
      </ul>
      {step.dialog && (
        <>
          <Heading>{texts.dialogue}</Heading>
          <div className="rounded-[14px] bg-[#f6f7fb] p-5">
            {step.dialog.map(([speaker, german, arabic]) => (
              <p key={german} className="my-1.5">
                <German>
                  <b>{speaker}:</b> {german}
                </German>
                {language === "ar" && <small className="block text-[13.6px] text-muted">{arabic}</small>}
              </p>
            ))}
            <p className="mb-0 text-[13.6px] text-muted">{texts.practise}</p>
          </div>
        </>
      )}
      <Heading>{texts.checklist}</Heading>
      {lines.map((line, index) => (
        <label key={line} className="my-1.5 flex items-start gap-2">
          <input
            type="checkbox"
            data-ck={step.id + index}
            checked={ticks[step.id + index] ?? false}
            onChange={(event) => onTick(step.id + index, event.target.checked)}
            className="mt-1.5"
          />
          <span>{line}</span>
        </label>
      ))}
      {tips.length > 0 && (
        <div className="mt-3 rounded-[14px] border border-solid border-[#f3dfa8] bg-[#fff8e6] p-5">
          <b>{texts.tips}</b>
          <ul className="mt-1.5 mb-0 ps-5">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
      {step.beruf && (
        <p>
          <AppButton variant="soft" data-gov="beruf" onClick={() => host.openPlace(step.weg ? "#beruf/weg" : "#beruf")}>
            <Briefcase aria-hidden className="size-4" /> {step.weg ? texts.toCourse : texts.toWork}
          </AppButton>
        </p>
      )}
      <Heading>{texts.official}</Heading>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {step.links.map(([name, address]) => (
          <li key={address}>
            <a href={address} target="_blank" rel="noopener" className="text-inherit">
              <Pill>
                <German>{name}</German> <ExternalLink aria-hidden className="inline size-3.5" />
              </Pill>
            </a>
          </li>
        ))}
      </ul>
      {step.by && (
        <p data-by className="text-[13.6px] text-muted">
          {texts.checked}: <b>{longDate(guide.reviewed, language)}</b> · {texts.decidedBy}: <b>{localize(step.by)}</b>
        </p>
      )}
    </details>
  );
}

export function GermanyPage({ host, guide }: { host: AppHost; guide: Guide }) {
  const { language, localize } = useLanguage();
  const texts = useTexts(GERMANY_TEXTS);
  const explained = useExplained();
  const [ticks, setTicks] = useStored<Ticks>(() => localStorage, "dd_de_ck", {});
  const [chosen, setChosen] = useState(() => sessionStorage.getItem("dd_de_ph"));
  const phase = guide.phases.find(({ id }) => id === chosen) ?? guide.phases[0];
  if (!phase) return null;
  const stepsOf = (id: string) => guide.steps.filter((step) => step.phase === id);
  const isDone = (step: GuideStep) => explained(step.check).every((_, index) => ticks[step.id + index]);
  const choose = (id: string) => {
    sessionStorage.setItem("dd_de_ph", id);
    setChosen(id);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <ViewTitle
        action={
          <Pill>
            {texts.reviewed}: {longDate(guide.reviewed, language)}
          </Pill>
        }
      >
        {texts.title}
      </ViewTitle>
      <p className="text-muted">{texts.intro}</p>
      <div role="tablist" className="mb-3.5 grid grid-cols-3 gap-4 max-[901px]:grid-cols-1">
        {guide.phases.map((item, index) => {
          const steps = stepsOf(item.id);
          const done = steps.filter(isDone).length;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item === phase}
              data-ph={item.id}
              onClick={() => choose(item.id)}
              className={`cursor-pointer rounded-[14px] border-2 border-solid bg-white p-3 text-start text-ink [font:inherit] ${
                item === phase ? "border-gold" : "border-transparent"
              }`}
            >
              <b className="block text-[17px]">
                {index + 1}. {localize(item.t)}
              </b>
              <small className="text-[13.6px] text-muted">{texts.stepsDone(steps.length, done)}</small>
              <progress
                max={steps.length}
                value={done}
                aria-label={localize(item.t)}
                className="mt-1.5 block h-1.5 w-full appearance-none overflow-hidden rounded-md border-0 bg-[#e9ecf4] [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-[#e9ecf4] [&::-webkit-progress-value]:bg-gold"
              />
            </button>
          );
        })}
      </div>
      {phase.img && <Photo name={phase.img} guide={guide} tall />}
      {phase.x && (
        <p>
          <b>{localize(phase.x)}</b>
        </p>
      )}
      {stepsOf(phase.id).map((step) => (
        <StepCard
          key={step.id}
          step={step}
          guide={guide}
          host={host}
          ticks={ticks}
          onTick={(line, done) => setTicks({ ...ticks, [line]: done })}
        />
      ))}
      <p className="text-[13.6px] text-muted">{texts.note}</p>
    </>
  );
}
