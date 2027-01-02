import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  ChefHat,
  Clapperboard,
  ExternalLink,
  GraduationCap,
  Headset,
  HeartPulse,
  Laptop,
  type LucideIcon,
  MessageCircle,
  Plane,
  ShoppingCart,
  Stethoscope,
  Truck,
  Zap,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { AppButton, AppCard, appButton, appInput, CardTitle, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { readText, writeText } from "../../lib/storage";
import { German, Pill } from "../student/parts";
import { countWords } from "./check-writing";
import { DialogueLesson } from "./dialogue-lesson";
import type { Dialogue, Explained, LessonKeeper, LevelNote, Question, Word, WorkTask } from "./lessons";
import { LevelNoteCard } from "./level-note";
import { BackTo, GoTo, Picture, Say } from "./parts";
import { Bar, CARD_PICTURE, Done, LISTS, SaveWords, WordGrid } from "./practice-parts";
import { Quiz } from "./quiz";
import { PRACTICE_TEXTS } from "./texts-practice";
import { WORK_TEXTS } from "./texts-work";
import { WRITING_TEXTS } from "./texts-writing";
import { YouTubeVideo } from "./video-player";
import type { Way } from "./way";
import { WayCard, WayPage } from "./way-page";
import { usedWords, wordQuestions } from "./work-words";

/** A field of work: nursing, IT, the way to a visa … */
interface WorkField {
  id: string;
  icon: string;
  /** The levels it is for, such as "A2–B1". */
  lv: string;
  de: string;
  t: Explained;
  x: Explained;
  facts: [name: string, german: string, arabic: string, english: string][];
  links: [name: string, address: string][];
  vids: [id: string, title: string, channel: string][];
  w: Word[];
  p: Word[];
  units: Dialogue[];
  tasks: WorkTask[];
}

interface LoadedWork {
  /** Set while the subscription does not contain this section. */
  locked: LevelNote | null;
  fields: WorkField[];
  field?: WorkField;
  dialogue?: Dialogue;
  task?: WorkTask;
  way?: Way;
  /** A unit of the way, or one of its exercises. */
  step?: string;
}

export async function loadWork(
  keeper: LessonKeeper,
  fieldId: string | undefined,
  id: string | undefined,
): Promise<LoadedWork> {
  await keeper.ready();
  const locked = keeper.workLocked();
  if (locked) return { locked, fields: [] };
  const { fields, way } = await keeper.contents<{ fields: WorkField[]; way?: Way }>("beruf");
  if (way && fieldId === "weg") return { locked, fields: [], way, ...(id && { step: id }) };
  const field = fields.find((one) => one.id === fieldId);
  const dialogue = field?.units.find((one) => one.id === id);
  const task = field?.tasks.find((one) => one.id === id);
  return {
    locked,
    fields,
    ...(way && { way }),
    ...(field && { field }),
    ...(dialogue && { dialogue }),
    ...(task && { task }),
  };
}

const ICONS: Record<string, LucideIcon> = {
  certificate: Award,
  plane: Plane,
  headset: Headset,
  "heart-rate-monitor": HeartPulse,
  stethoscope: Stethoscope,
  "device-laptop": Laptop,
  building: Building2,
  "chef-hat": ChefHat,
  "shopping-cart": ShoppingCart,
  truck: Truck,
  car: Car,
  bolt: Zap,
  school: GraduationCap,
};
const FieldIcon = ({ field }: { field: WorkField }) => {
  const Icon = ICONS[field.icon] ?? Briefcase;
  return <Icon aria-hidden className="size-5 flex-none" />;
};

const wordTestOf = (field: WorkField) => `${field.id}:w`;

export function WorkPage({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedWork }) {
  const { locked, field, dialogue, task } = loaded;
  const texts = useTexts(WORK_TEXTS);
  if (locked)
    return (
      <>
        <ViewTitle>{texts.title}</ViewTitle>
        <LevelNoteCard note={locked} />
      </>
    );
  const { way, step } = loaded;
  if (way && !loaded.fields.length) return <WayPage keeper={keeper} way={way} id={step} />;
  if (!field) return <Fields keeper={keeper} fields={loaded.fields} way={way} />;
  const back = ["beruf", field.id];
  if (dialogue) return <DialogueLesson keeper={keeper} kind="beruf" dialogue={dialogue} back={back} />;
  if (task) return <WritingTask key={task.id} keeper={keeper} task={task} back={back} />;
  return <Field key={field.id} keeper={keeper} field={field} />;
}

function Fields({ keeper, fields, way }: { keeper: LessonKeeper; fields: WorkField[]; way: Way | undefined }) {
  const { language } = useLanguage();
  const texts = useTexts(WORK_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <p className="mt-0 mb-4 max-w-[68ch] text-[15px] text-muted">{texts.about}</p>
      {way && <WayCard keeper={keeper} way={way} />}
      <AppCard className="mb-3.5 [&:not([hidden])]:flex flex-wrap items-center justify-between gap-2.5">
        <span>{texts.way}</span>
        <a href="#germany" data-go="germany" className={appButton("soft")}>
          {texts.openGuide}
        </a>
      </AppCard>
      <div className={LISTS}>
        {fields.map((field) => {
          const steps = [...field.units, ...field.tasks, { id: wordTestOf(field) }];
          const done = steps.filter(({ id }) => keeper.best("beruf", id)).length;
          return (
            <AppCard key={field.id} className="pc *:flex-none [&:not([hidden])]:flex flex-col flex-nowrap items-start">
              <Picture src={`/learn/img/gen/bf-${field.id}.webp`} className={CARD_PICTURE} />
              <CardTitle>
                <FieldIcon field={field} /> <FieldName field={field} />
              </CardTitle>
              <p className="mt-0 mb-2 flex flex-wrap items-center gap-2 text-muted">
                <Pill>
                  <German>{field.lv}</German>
                </Pill>
                {language !== "de" && <German>{field.de}</German>}
              </p>
              <p className="mt-0 mb-2 text-[14px] text-muted">
                {texts.dialoguesCount(field.units.length)} · {practice.words(field.w.length)}
                {done > 0 && (
                  <>
                    {" "}
                    · <bdi dir="ltr">{`✓ ${done}/${steps.length}`}</bdi>
                  </>
                )}
              </p>
              <div className="mt-auto w-full">
                <Bar percent={Math.round((done / steps.length) * 100)} label={nameOf(field, language)} />
              </div>
              <span className="mt-2.5">
                <GoTo to={["beruf", field.id]} variant="soft">
                  {texts.start}
                </GoTo>
              </span>
            </AppCard>
          );
        })}
      </div>
    </>
  );
}

const nameOf = (field: WorkField, language: "ar" | "en" | "de") =>
  language === "de" ? field.de : (field.t[language] ?? field.t.en ?? field.de);

/** The Arabic name can have a German one in brackets, which keeps its direction. */
const FieldName = ({ field }: { field: WorkField }) => {
  const { language } = useLanguage();
  const [, name = "", german] = /^(.*?)(?:\s*\((.+)\))?$/.exec(nameOf(field, language)) ?? [];
  return (
    <span>
      {name}
      {german && (
        <>
          {" "}
          (<bdi>{german}</bdi>)
        </>
      )}
    </span>
  );
};

const FactRow = ({ name, children }: { name: string; children: ReactNode }) => (
  <tr>
    <th
      scope="row"
      className="w-[34%] border-0 border-b border-solid border-line px-1.5 py-2 text-start align-top font-bold"
    >
      <German>{name}</German>
    </th>
    <td className="border-0 border-b border-solid border-line px-1.5 py-2 align-top">{children}</td>
  </tr>
);

const FACT = { de: 1, ar: 2, en: 3 } as const;

/** One field: facts, dialogues, writing, videos, words with their test, phrases and the official sources. */
function Field({ keeper, field }: { keeper: LessonKeeper; field: WorkField }) {
  const { language } = useLanguage();
  const texts = useTexts(WORK_TEXTS);
  const meaning = ([, arabic, english]: Word) => (language === "ar" ? arabic : english);
  const name = `${field.id}-w`;
  // ten words a day, the same ones all day long
  const [questions] = useState((): Question[] => {
    const all = wordQuestions(field.w, meaning);
    const mixed = keeper.shuffled(
      all.map(({ q = "" }) => q),
      field.id + new Date().toDateString(),
    );
    return mixed.slice(0, 10).flatMap(([, number]) => all[number] ?? []);
  });
  const best = (id: string) => keeper.best("beruf", id);
  return (
    <>
      <ViewTitle action={<BackTo to={["beruf"]} />}>
        <span className="inline-flex items-center gap-1.5">
          <FieldIcon field={field} /> <FieldName field={field} />
        </span>
      </ViewTitle>
      <div className="mb-4 grid items-center gap-4.5 has-[img]:min-[901px]:grid-cols-[minmax(0,320px)_1fr]">
        <Picture src={`/learn/img/gen/bf-${field.id}.webp`} className="aspect-3/2 h-auto w-full rounded-[14px]" />
        <p className="m-0 text-[16px] leading-[1.7]">{field.x[language] ?? field.x.en}</p>
      </div>
      <div className="grid items-start gap-3.5 min-[901px]:grid-cols-2">
        <div className="grid min-w-0 gap-3.5">
          <AppCard>
            <CardTitle>{texts.facts}</CardTitle>
            <table className="tb w-full table-fixed border-collapse text-[15px] wrap-anywhere">
              <tbody>
                {field.facts.map((fact) => (
                  <FactRow key={fact[0]} name={fact[0]}>
                    {fact[FACT[language]]}
                  </FactRow>
                ))}
              </tbody>
            </table>
            <p className="mb-0 text-[14px] text-muted">{texts.factsNote}</p>
            {field.id === "pflege" && (
              <p className="mb-0">
                <a href={`/api/me/books?to=${encodeURIComponent("/band109/")}`} className="text-navy">
                  <BookOpen aria-hidden className="inline size-4" /> {texts.careBook}{" "}
                  <ExternalLink aria-hidden className="inline size-3.5" />
                </a>
              </p>
            )}
          </AppCard>
          {field.units.length > 0 && (
            <AppCard>
              <CardTitle>{texts.dialogues}</CardTitle>
              {field.units.map((unit) => (
                <Step
                  key={unit.id}
                  picture={`/learn/img/gen/${unit.id}.webp`}
                  level={unit.lv}
                  title={unit.t}
                  about={unit.sit[language] ?? unit.sit.en}
                  score={best(unit.id)}
                  to={["beruf", field.id, unit.id]}
                />
              ))}
            </AppCard>
          )}
          {field.tasks.length > 0 && (
            <AppCard>
              <CardTitle>{texts.tasks}</CardTitle>
              {field.tasks.map((task) => (
                <Step
                  key={task.id}
                  level={task.lv}
                  title={task.t}
                  score={best(task.id)}
                  to={["beruf", field.id, task.id]}
                />
              ))}
            </AppCard>
          )}
          {field.vids.length > 0 && (
            <AppCard>
              <CardTitle>
                <Clapperboard aria-hidden className="size-5" /> {texts.videos}
              </CardTitle>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3.5">
                {field.vids.map(([id, title, channel]) => (
                  <YouTubeVideo key={id} id={id} title={title} details={channel} />
                ))}
              </div>
            </AppCard>
          )}
        </div>
        <div className="grid min-w-0 gap-3.5">
          <AppCard>
            <CardTitle>{texts.keyWords}</CardTitle>
            <SaveWords keeper={keeper} words={field.w} />
            <WordGrid keeper={keeper} words={field.w} />
          </AppCard>
          {field.p.length > 0 && (
            <AppCard>
              <CardTitle>{texts.phrases}</CardTitle>
              {field.p.map((phrase) => (
                <div key={phrase[0]} className="my-2 flex items-start gap-2.5">
                  <Say text={phrase[0]} keeper={keeper} />
                  <span className="min-w-0 flex-1">
                    <German className="font-bold">{phrase[0]}</German>
                    {language !== "de" && <small className="block text-muted">{meaning(phrase)}</small>}
                  </span>
                </div>
              ))}
            </AppCard>
          )}
          <AppCard>
            <CardTitle>{texts.sources}</CardTitle>
            <ul className="m-0 list-none p-0">
              {field.links.map(([title, address]) => (
                <li key={address} className="my-1.5">
                  <a href={address} target="_blank" rel="noopener" className="text-navy wrap-anywhere">
                    <German>{title}</German> <ExternalLink aria-hidden className="inline size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </AppCard>
        </div>
      </div>
      <AppCard className="mt-3.5">
        <CardTitle>
          {texts.wordTest} <Done score={best(wordTestOf(field)) || undefined} />
        </CardTitle>
        <Quiz
          name={name}
          questions={questions}
          place={{ k: "beruf", lv: "", id: wordTestOf(field) }}
          byServer={false}
          keeper={keeper}
          onScore={(score) => keeper.mark("beruf", wordTestOf(field), Math.max(score, best(wordTestOf(field)) ?? 0))}
        />
      </AppCard>
    </>
  );
}

function Step({
  picture,
  level,
  title,
  about,
  score,
  to,
}: {
  picture?: string;
  level: string;
  title: string;
  about?: string;
  score: number | undefined;
  to: string[];
}) {
  const texts = useTexts(WORK_TEXTS);
  return (
    <div className="flex flex-wrap items-center gap-2.5 border-0 border-b border-solid border-[#eef0f5] py-2 last:border-b-0">
      {picture && <Picture src={picture} className="h-12 w-[72px] flex-none rounded-lg" />}
      <span className="min-w-40 flex-1">
        <Pill>
          <German>{level}</German>
        </Pill>{" "}
        <German className="font-bold">{title}</German>
        {about && <small className="block text-muted">{about}</small>}
      </span>
      <Done score={score || undefined} />
      <GoTo to={to} variant={score ? "soft" : "gold"}>
        {texts.start}
      </GoTo>
    </div>
  );
}

/** The step is done with all the words in a text of this length. */
const ENOUGH_WORDS = 40;
const SHORTEST = 20;

export function WritingTask({ keeper, task, back }: { keeper: LessonKeeper; task: WorkTask; back: string[] }) {
  const { language } = useLanguage();
  const texts = useTexts(WORK_TEXTS);
  const writing = useTexts(WRITING_TEXTS);
  const draft = `dd_beruf_${task.id}`;
  const [text, setText] = useState(() => readText(() => localStorage, draft) ?? "");
  const [modelShown, setModelShown] = useState(false);
  const [sending, setSending] = useState<{ busy?: boolean; ok?: boolean; note?: string }>({});
  const used = usedWords(task.need, text);
  const words = countWords(text);

  function change(value: string) {
    setText(value);
    writeText(() => localStorage, draft, value);
    if (keeper.best("beruf", task.id)) return;
    if (countWords(value) < ENOUGH_WORDS || usedWords(task.need, value).length < task.need.length) return;
    keeper.mark("beruf", task.id, 100);
    keeper.keepText({ k: "beruf", lv: task.lv, id: task.id }, task.t, value);
  }
  async function toTrainer() {
    if (text.trim().length < SHORTEST) return document.getElementById("btA")?.focus();
    setSending({ busy: true });
    const body = `${texts.title}: ${task.t} (${task.lv})\n\n${text.trim()}`;
    const result = await post("/api/me/messages", { body }, language);
    setSending({ ok: result.ok, note: result.ok ? writing.sent : result.error || "✗" });
  }
  return (
    <>
      <ViewTitle action={<BackTo to={back} />}>
        <German>{task.t}</German>
      </ViewTitle>
      <AppCard className="max-w-[860px]">
        <p className="mt-0">
          <Pill>
            <German>{task.lv}</German>
          </Pill>{" "}
          <b>{texts.task}:</b> {task.task[language] ?? task.task.en}
        </p>
        <p id="btN" className="flex flex-wrap items-center gap-1.5 text-[14px]">
          <b>{texts.useWords}:</b>
          {task.need.map((word) => (
            <span
              key={word}
              data-need={word}
              className={`rounded-md px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy ${used.includes(word) ? "bg-[#ddf3e4]" : "bg-[#eceff5]"}`}
            >
              {used.includes(word) && "✓ "}
              <German>{word}</German>
            </span>
          ))}
        </p>
        <textarea
          id="btA"
          lang="de"
          dir="ltr"
          rows={9}
          spellCheck={false}
          placeholder={writing.write}
          aria-label={writing.write}
          value={text}
          onChange={(event) => change(event.target.value)}
          className={`${appInput} text-left font-latin leading-[1.7]`}
        />
        <p id="btC" className="text-[14px] text-muted">
          {texts.wordCount}: {words} · <bdi dir="ltr">{`${used.length}/${task.need.length} ✓`}</bdi>
        </p>
        <div className="flex flex-wrap gap-2">
          <AppButton id="btM" variant="soft" aria-expanded={modelShown} onClick={() => setModelShown(true)}>
            {writing.showModel}
          </AppButton>
          <AppButton id="btTr" variant="navy" disabled={sending.busy} onClick={() => void toTrainer()}>
            <MessageCircle aria-hidden className="size-4" /> {writing.toTrainer}
          </AppButton>
        </div>
        <p id="btR" role="status" className={`font-semibold ${sending.ok ? "text-success" : "text-danger"}`}>
          {sending.note}
        </p>
        {modelShown && (
          <div id="btMod" className="mt-3 rounded-[14px] bg-[#f6f7fb] p-4">
            <b>{writing.model}</b>
            <p lang="de" dir="ltr" className="de mb-0 text-left font-latin">
              {task.model}
            </p>
          </div>
        )}
      </AppCard>
    </>
  );
}
