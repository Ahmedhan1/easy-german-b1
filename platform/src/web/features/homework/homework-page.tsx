import { Book, BookOpen, CircleCheck, FileText, MailCheck, Mic, PenLine, RotateCcw } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { dayAndMonth, shortDay } from "../../lib/dates";
import { type Language, useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import {
  CorrectionsLink,
  cardBox,
  Fold,
  FoldedCard,
  HomeworkCard,
  Line,
  lineBox,
  StatusChip,
  type Subjects,
  TrainerNote,
} from "./homework-card";
import {
  type BookExercise,
  type BookHandIn,
  type BookPlan,
  groupHomework,
  type HomeworkAnswer,
  type HomeworkStatus,
  openBookExercises,
} from "./plan";
import { HOMEWORK_TEXTS } from "./texts";

/** A task the trainer wrote for this student. */
interface TrainerTask {
  id: number;
  title: string;
  note?: string;
  due?: string;
  go?: string;
  done?: boolean;
}
interface Day {
  tasks?: TrainerTask[];
  /** Version of the study plan and the day the student has reached. */
  v?: string;
  day?: unknown;
  n: number;
}
interface Loaded {
  answer: HomeworkAnswer;
  subjects: Subjects;
  tasks: TrainerTask[];
  bookPlan: BookPlan | null;
}

const file = async <T extends object>(path: string): Promise<Partial<T>> => {
  const response = await fetch(path).catch(() => null);
  return response?.ok ? ((await response.json().catch(() => ({}))) as Partial<T>) : {};
};

export async function loadHomework(host: AppHost, language: Language): Promise<Loaded> {
  // a slow answer about the day does not hold up the homework
  const day = host.hasDayPlan
    ? Promise.race([
        host.load<Day>(`/api/me/day?l=${language}`).catch(() => null),
        new Promise<null>((resolve) => setTimeout(resolve, 3000, null)),
      ])
    : null;
  const [answer, subjects, today] = await Promise.all([
    host.load<HomeworkAnswer>("/api/me/assignments"),
    file<Subjects>("/app/hwt.json"),
    day,
  ]);
  let bookPlan: BookPlan | null = null;
  if (today?.v && today.day) {
    const [exercises, plan] = await Promise.all([
      file<BookPlan["exercises"]>("/app/bookwrite.json"),
      file<{ d: BookPlan["days"] }>(`/learn/daily/${today.v}.${language}.json`),
    ]);
    bookPlan = { day: today.n, days: plan.d ?? [], exercises: exercises as BookPlan["exercises"] };
  }
  const tasks = (today?.tasks ?? []).filter((task) => !task.done);
  return { answer: { ...answer, items: answer.items ?? [] }, subjects: subjects as Subjects, tasks, bookPlan };
}

const Group = ({
  id,
  title,
  count,
  note,
  children,
}: {
  id: string;
  title: ReactNode;
  count?: number;
  note?: string;
  children: ReactNode;
}) => (
  <section id={id} className="hwg mb-[22px] [&#hw-now_.hwr]:border-[#e3c15a]">
    <h3 className="mt-0 mb-1 flex items-center gap-2 text-[17px] font-bold">
      {title} {count !== undefined && <Pill>{count}</Pill>}
    </h3>
    {note && <p className="mt-0 text-[13.6px] text-muted">{note}</p>}
    {children}
  </section>
);

const FoldedGroup = ({
  id,
  title,
  count,
  open,
  children,
}: {
  id: string;
  title: string;
  count: number;
  open: boolean;
  children: ReactNode;
}) =>
  count > 0 && (
    <details id={id} open={open} className="hwg fold mb-[22px]">
      <summary className="mb-2.5 min-h-12 cursor-pointer rounded-[14px] border border-solid border-line bg-white px-4 py-3">
        <b>{title}</b>{" "}
        <span className="ms-2">
          <Pill>{count}</Pill>
        </span>
      </summary>
      {children}
    </details>
  );

/** The writing exercises and pages of the books that the study plan has reached. */
function BookExercises({ exercises, host }: { exercises: BookExercise[]; host: AppHost }) {
  const { book } = useTexts(HOMEWORK_TEXTS);
  if (!exercises.length) return null;
  return (
    <Group
      id="hw-book"
      title={
        <>
          <BookOpen aria-hidden className="size-5" /> {book.title}
        </>
      }
      note={book.note}
    >
      {exercises.map((item) => {
        const written = "exercise" in item;
        const title = written ? (
          <>
            {book.exercise(item.exercise[0])}: <German>{item.exercise[1]}</German>
          </>
        ) : (
          book.pages(...item.pages)
        );
        return (
          <div key={item.to} className={`${cardBox} ${lineBox} flex-wrap`}>
            <Line icon={PenLine} title={title} details={<German>{item.chapter}</German>}>
              <AppButton variant="navy" data-pl={item.to} onClick={() => host.openPlace(item.to)}>
                {written ? book.write : book.open}
              </AppButton>
            </Line>
          </div>
        );
      })}
    </Group>
  );
}

/** What was handed in from the interactive books. */
function BookHandIns({ items, host }: { items: BookHandIn[]; host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(HOMEWORK_TEXTS);
  if (!items.length) return null;
  const icons: Partial<Record<HomeworkStatus, typeof Book>> = { redo: RotateCcw, submitted: MailCheck };
  return (
    <Group
      id="hw-books"
      count={items.length}
      title={
        <>
          <Book aria-hidden className="size-5" /> {texts.books.title}
        </>
      }
    >
      {items.map((item) => (
        <FoldedCard
          key={item.id}
          status={item.status}
          line={
            <Line
              icon={icons[item.status] ?? CircleCheck}
              title={<German>{item.title}</German>}
              details={dayAndMonth(item.created, language)}
            >
              <StatusChip status={item.status}>
                {item.status === "submitted"
                  ? `✓ ${texts.arrived}`
                  : item.status === "reviewed" && item.grade != null
                    ? `${item.grade}/100`
                    : texts.status[item.status]}
              </StatusChip>
            </Line>
          }
        >
          {item.feedback && <TrainerNote title={texts.trainerSays}>{item.feedback}</TrainerNote>}
          <p className="flex flex-wrap gap-2">
            <CorrectionsLink version={item} />
            <AppButton variant="navy" data-pl={item.to} onClick={() => host.openPlace(item.to)}>
              {texts.books.openPlace}
            </AppButton>
          </p>
          <Fold title={texts.yourAnswer}>
            <div dir="ltr" lang="de" className="text-left font-latin whitespace-pre-wrap">
              {item.text}
            </div>
          </Fold>
        </FoldedCard>
      ))}
    </Group>
  );
}

interface Shadowing {
  id: number;
  created: string;
  text: string | null;
  status: HomeworkStatus;
  grade: number | null;
  feedback: string | null;
}

/** Recordings that were sent from the books. */
function ShadowingRecordings({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { shadowing } = useTexts(HOMEWORK_TEXTS);
  const [items, setItems] = useState<Shadowing[]>([]);
  useEffect(() => {
    void host.load<{ items?: Shadowing[] }>("/api/me/shadow").then(
      (answer) => setItems(answer.items ?? []),
      () => undefined,
    );
  }, [host]);
  if (!items.length) return null;
  return (
    <AppCard id="shdC" className="mt-3">
      <CardTitle>
        <Mic aria-hidden className="size-5" /> {shadowing.title}
      </CardTitle>
      {items.map((item) => (
        <div key={item.id} className="border-0 border-t border-solid border-line py-2">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-[13.6px]">
              <German>{item.text}</German>
            </span>
            <StatusChip status={["reviewed", "redo"].includes(item.status) ? item.status : "submitted"}>
              {item.status === "reviewed"
                ? `${shadowing.reviewed}${item.grade != null ? ` · ${item.grade}/100` : ""}`
                : item.status === "redo"
                  ? shadowing.redo
                  : shadowing.submitted}
            </StatusChip>
          </div>
          <small className="text-[13.6px] text-muted">{shortDay(item.created, language)}</small>
          {item.feedback && <div className="mt-1.5 rounded-xl bg-soft p-3">{item.feedback}</div>}
        </div>
      ))}
    </AppCard>
  );
}

export function HomeworkPage({
  host,
  loaded,
  wanted: first,
}: {
  host: AppHost;
  loaded: Loaded;
  wanted: string | undefined;
}) {
  const { language } = useLanguage();
  const texts = useTexts(HOMEWORK_TEXTS);
  const [{ answer, subjects, tasks, bookPlan }, setLoaded] = useState(loaded);
  const [wanted, setWanted] = useState(first);
  const { items, groups, required, requiredDone } = groupHomework(answer, wanted);
  const books = answer.books ?? [];

  const reload = async (id?: string) => {
    const next = await loadHomework(host, language).catch(() => null);
    if (!next) return;
    setLoaded(next);
    setWanted(id);
  };
  // again after the hand-in, when the homework stands in another group
  useEffect(() => {
    if (wanted) document.getElementById(`a${wanted}`)?.scrollIntoView({ block: "start" });
  }, [wanted, answer]);

  const cards = (list: typeof items) =>
    list.map((item) => (
      <HomeworkCard
        // a new hand-in starts with an empty form
        key={`${item.id}-${item.submission?.id ?? 0}`}
        item={item}
        host={host}
        subjects={subjects}
        open={String(item.id) === wanted}
        gate={Boolean(answer.course?.gate)}
        receipts={answer.receipts}
        onSent={() => void reload(String(item.id))}
      />
    ));
  const holds = (list: typeof items) => list.some((item) => String(item.id) === wanted);
  const toDo = groups.now.length + tasks.length;

  return (
    <>
      <ViewTitle>
        {texts.title} · <German>{answer.level}</German>
      </ViewTitle>
      {answer.before && (
        <p id="hwAgain" className="mt-0 mb-3 font-semibold text-success">
          {texts.again(dayAndMonth(answer.before.since, language))}
        </p>
      )}
      {toDo > 0 && (
        <Group id="hw-now" title={texts.now} count={toDo} note={texts.nowNote}>
          {tasks.map((task) => (
            <div key={task.id} data-task={task.id} className={`${cardBox} ${lineBox} flex-wrap`}>
              <Line
                icon={FileText}
                title={task.title}
                details={`${texts.fromTrainer}${task.due ? ` · ${texts.due}: ${dayAndMonth(`${task.due}T12:00:00`, language)}` : ""}`}
              >
                {task.note && <span className="order-last w-full whitespace-pre-wrap">{task.note}</span>}
                {task.go && (
                  <AppButton variant="navy" data-pl={task.go} onClick={() => host.openPlace(task.go ?? "")}>
                    {texts.open}
                  </AppButton>
                )}
                <AppButton
                  variant="soft"
                  data-tdone={task.id}
                  onClick={async () => {
                    const result = await post("/api/me/task", { id: task.id, done: true }, language);
                    if (result.ok) await reload();
                  }}
                >
                  {texts.markDone}
                </AppButton>
              </Line>
            </div>
          ))}
          {cards(groups.now)}
        </Group>
      )}
      {toDo === 0 && !books.some((item) => item.status === "redo") && (
        <AppCard id="hw-now" className="mb-3.5 text-center">
          <b>{texts.nothing}</b>
        </AppCard>
      )}
      {bookPlan && <BookExercises exercises={openBookExercises(bookPlan, books)} host={host} />}
      <BookHandIns items={books} host={host} />
      {groups.waiting.length > 0 && (
        <Group id="hw-wait" title={texts.waiting} count={groups.waiting.length} note={texts.waitingNote}>
          {cards(groups.waiting)}
        </Group>
      )}
      {(["done", "extra", "next"] as const).map((name) => (
        <FoldedGroup
          key={name}
          id={`hw-${name}`}
          title={texts[name]}
          count={groups[name].length}
          open={holds(groups[name])}
        >
          {cards(groups[name])}
        </FoldedGroup>
      ))}
      {items.length === 0 && <AppCard>{texts.none}</AppCard>}
      <p id="hwSum" className="text-[13.6px] text-muted">
        {texts.required(required, requiredDone)}
      </p>
      <ShadowingRecordings host={host} />
    </>
  );
}
