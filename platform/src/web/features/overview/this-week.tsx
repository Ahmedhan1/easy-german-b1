import {
  AudioLines,
  BookOpenText,
  CalendarDays,
  CircleCheck,
  Circle as CircleOpen,
  ClipboardCheck,
  Clock,
  Headphones,
  Mic,
  PenLine,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, CardTitle } from "../../app/ui";
import { dayAndMonth, shortDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { read, readText, writeText } from "../../lib/storage";
import { type Homework, type HomeworkAnswer, isDone } from "../homework/plan";
import { German } from "../student/parts";
import { thisWeek } from "./overview";
import { OVERVIEW_TEXTS } from "./texts";

const SKILLS = { lesen: BookOpenText, hoeren: Headphones, schreiben: PenLine, sprechen: Mic, pruefung: ClipboardCheck };
const KNOWN = "dd_onb";

function State({ item }: { item: Homework }) {
  if (isDone(item)) return <CircleCheck aria-hidden className="size-5 flex-none text-success" />;
  if (item.status === "redo") return <RotateCcw aria-hidden className="size-5 flex-none text-[#7a5200]" />;
  if (item.status === "late") return <Clock aria-hidden className="size-5 flex-none text-danger" />;
  return <CircleOpen aria-hidden className="size-5 flex-none text-muted" />;
}

function HowToLearn() {
  const { howTo: texts } = useTexts(OVERVIEW_TEXTS);
  const [known, setKnown] = useState(() => !!readText(() => localStorage, KNOWN));
  if (known) return null;
  const close = () => {
    writeText(() => localStorage, KNOWN, "1");
    setKnown(true);
  };
  return (
    <AppCard id="onbCard" className="mt-3.5">
      <CardTitle>{texts.title}</CardTitle>
      <ol className="mt-0 mb-2.5 space-y-1 ps-5">
        {texts.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <AppButton variant="gold" id="onbOk" onClick={close}>
        {texts.understood}
      </AppButton>
    </AppCard>
  );
}

/** The week of the course with its homework; in the first week also how learning works here. */
export function ThisWeek({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { week: texts } = useTexts(OVERVIEW_TEXTS);
  const [answer, setAnswer] = useState<HomeworkAnswer>();
  useEffect(() => {
    void host.load<HomeworkAnswer & { ok: boolean }>("/api/me/assignments").then(
      (loaded) => loaded?.ok && setAnswer(loaded),
      () => undefined, // the page stands without this card
    );
  }, [host]);
  if (!answer) return null;
  const { number, weeks, items, late, next } = thisWeek(answer);
  const level = String(answer.level ?? "")
    .slice(0, 2)
    .toUpperCase();
  const results = read<{ mock?: Record<string, number> }>(() => localStorage, `dd_learn_u${host.user.id}`);
  const mock = results?.mock?.[`${answer.level}:a`];
  const end = host.enrollment?.end;
  return (
    <>
      {number <= 1 && <HowToLearn />}
      <AppCard id="weekCard" className="mt-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2.5">
          <CardTitle>
            <CalendarDays aria-hidden className="size-5" /> {texts.title} · {texts.of(number, weeks)}
          </CardTitle>
          <small className="text-[13.6px] text-muted">
            {texts.course}: <German className="font-bold">{(host.enrollment?.levels ?? []).join(" → ")}</German>
            {end && ` · ${texts.ends} ${dayAndMonth(end, language)}`}
          </small>
        </div>
        <progress
          aria-label={texts.of(number, weeks)}
          value={number}
          max={weeks}
          className="mt-1.5 mb-2.5 block h-2 w-full appearance-none overflow-hidden rounded-full bg-line [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-gold"
        />
        {late > 0 && <p className="mt-0 mb-2 font-semibold text-danger">{texts.late(late)}</p>}
        <b>{texts.todo}</b>
        <ul className="my-1.5 list-none p-0">
          {items.map((item) => {
            const Skill = SKILLS[item.skill as keyof typeof SKILLS] ?? AudioLines;
            return (
              <li
                key={item.id}
                className="flex flex-wrap items-center gap-2 border-0 border-b border-dashed border-line py-[5px]"
              >
                <State item={item} />
                <span className="flex min-w-0 flex-1 items-center gap-1.5">
                  <Skill aria-hidden className="size-4 flex-none text-muted" /> <German>{item.title}</German>
                </span>
                <small className="text-[13.6px] text-muted">
                  {texts.due} {shortDay(item.due, language)}
                </small>
              </li>
            );
          })}
        </ul>
        {next ? (
          <p className="mt-2.5 mb-0">
            <b>{texts.next}:</b> <German>{next.title}</German>
          </p>
        ) : (
          <p className="mt-2.5 mb-0 text-muted">{texts.none}</p>
        )}
        <div className="mt-2.5 flex flex-wrap gap-2">
          <AppButton variant="navy" data-go="hw">
            {texts.all}
          </AppButton>
          {["A1", "A2", "B1", "B2", "C1"].includes(level) && (
            <AppButton variant="soft" data-lgo={JSON.stringify(["prep", level, "mock"])}>
              <ClipboardCheck aria-hidden className="size-4" /> {texts.mock}
              {mock != null && ` · ${mock}%`}
            </AppButton>
          )}
        </div>
      </AppCard>
    </>
  );
}
