import { type ReactNode, useEffect, useRef, useState } from "react";
import { shortMoment } from "../../../../shared/cairo";
import type { AdminHost } from "../../../admin/host";
import type { ViewName } from "../../../admin/menu";
import { AppButton, type AppButtonVariant } from "../../../app/ui";
import { SpeakingFeedback, WritingFeedback } from "../../student/feedback";
import { German, Pill } from "../../student/parts";
import { Cell, SMALL, Table, TableRow, WRITTEN } from "../kit";
import { openAsStudent } from "../open-as-student";
import { WorkNotes } from "../work-notes";
import { ago, counted } from "./count";
import { kindOf } from "./follow";
import { CARD, Score } from "./follow-one";
import {
  type Cycle,
  chaptersOf,
  type FiledExam,
  type FiledHomework,
  type FiledWork,
  lessonOf,
  type Marks,
  type OpenedBook,
  type OpenedChapter,
  placeOf,
  type StudentFile,
  shareOf,
  type WorkAnswers,
} from "./student-file";

interface FileProps {
  host: AdminHost;
  file: StudentFile;
}
const recording = (key: string | null | undefined) =>
  key ? `/api/admin/file?key=${encodeURIComponent(key)}` : undefined;
const Muted = ({ children }: { children: ReactNode }) => <span className={`${SMALL} text-muted`}>{children}</span>;

/** The student's page: as an address of the app (#…) or of a book (/band…). The tests look for the full address. */
const Open = ({ host, file, go, children }: FileProps & { go: string; children: ReactNode }) => (
  <AppButton
    variant="soft"
    data-op={go.startsWith("#") ? `/app/${go}` : `/api/me/books?to=${go}`}
    onClick={() => void openAsStudent(host, file.user.id, go)}
  >
    {children}
  </AppButton>
);

/** One line that opens; `later`: what is inside is read from the server when it is opened for the first time. */
function Entry({
  title,
  children,
  hidden,
  later = false,
  ...entry
}: {
  title: ReactNode;
  children: ReactNode;
  hidden?: boolean;
  later?: boolean;
  "data-wk"?: string | number;
}) {
  const [wasOpened, setOpened] = useState(!later);
  return (
    <details
      {...entry}
      hidden={hidden}
      onToggle={({ currentTarget }) => currentTarget.open && setOpened(true)}
      className="fwS border-0 border-b border-solid border-line"
    >
      <summary className="min-h-11 cursor-pointer py-2.5 leading-[1.8] font-bold">
        <span>{title}</span>
      </summary>
      {wasOpened && <div className="pb-3.5">{children}</div>}
    </details>
  );
}

const STATES: Record<OpenedChapter["state"], string> = {
  done: "✅ أنهاه",
  exercises: "بدأ حل تمارينه",
  opened: "فتحه",
};
const GOOD_SHARE = 0.8;

function ChapterExercises({ host, file, book, chapter }: FileProps & { book: OpenedBook; chapter: OpenedChapter }) {
  if (!chapter.exercises.length) return "—";
  return (
    <div className="flex flex-wrap gap-1">
      {chapter.exercises.map(({ id, number, got, max }) => {
        const look = `rounded-full bg-[#eef1f6] px-2.5 py-1 text-[13.5px] ${got >= max * GOOD_SHARE ? "text-[#0a6b35]" : "text-[#8a4a00]"}`;
        const points = <bdi dir="ltr">{`${got}/${max}`}</bdi>;
        if (book.band === "C1" || !number)
          return (
            <span key={id} className={look}>
              {book.band === "C1" ? <German>{id}</German> : "سؤال القواعد"}: {points}
            </span>
          );
        const go = `/band${book.band}/#k${chapter.chapter}/${id.startsWith("w") ? "video" : "practice"}/${id}`;
        return (
          <button
            key={id}
            type="button"
            title="افتح التمرين بإجاباته"
            data-op={`/api/me/books?to=${go}`}
            onClick={() => void openAsStudent(host, file.user.id, go)}
            className={`cursor-pointer border-0 max-[901px]:min-h-11 ${look}`}
          >
            تمرين {number}: {points}
          </button>
        );
      })}
    </div>
  );
}

const COMMENTABLE = /^[\w:.-]{1,60}$/;
function BookEntry({ host, file, book }: FileProps & { book: OpenedBook }) {
  const { band, code, title, ch, at, ex, ans, kbDone, updated } = book;
  const chapters = chaptersOf(book);
  const finished = chapters.filter(({ state }) => state === "done").length;
  const progress = ch
    ? `${finished ? `أنهى ${finished}` : `بدأ ${chapters.length}`} من ${ch} فصل`
    : kbDone
      ? `أنهى ${counted(kbDone, "exercise")}`
      : "فتحه";
  const details = [
    progress,
    at && `وصل لصفحة ${at}`,
    ex.length > 0 && `${counted(ex.length, "exercise")} (${shareOf(book)}%)`,
    ans.length > 0 && `${ans.length} إجابة مكتوبة`,
    `آخر مرة ${ago(new Date(updated).toISOString())}`,
  ];
  return (
    <Entry
      title={
        <>
          📚 {code && <Pill>{code}</Pill>} <German>{title}</German>{" "}
          <Muted>· {details.filter(Boolean).join(" · ")}</Muted>
        </>
      }
    >
      <p>
        <Open host={host} file={file} go={band === "C1" ? "#book" : `/band${band}/`}>
          افتح كتابه بإجاباته ↗
        </Open>
      </p>
      {chapters.length > 0 && (
        <Table head={["الفصل", "الحالة", "التمارين ودرجاتها"]} empty="">
          {chapters.map((chapter) => (
            <TableRow key={chapter.chapter}>
              <Cell label="الفصل">الفصل {chapter.chapter}</Cell>
              <Cell label="الحالة">
                {STATES[chapter.state]}
                {chapter.at && (
                  <>
                    <br />
                    <Muted>{shortMoment(chapter.at)}</Muted>
                  </>
                )}
              </Cell>
              <Cell label="التمارين ودرجاتها" wide>
                <ChapterExercises host={host} file={file} book={book} chapter={chapter} />
              </Cell>
            </TableRow>
          ))}
        </Table>
      )}
      {ans.length > 0 && (
        <>
          <h4>✍️ ما كتبه في الكتاب</h4>
          <ul className="fwQ m-0 list-none p-0">
            {ans.map(([key, text]) => {
              const id = `${band}.${key}`;
              return (
                <li key={key} className="border-0 border-b border-dashed border-line py-2">
                  <Muted>{placeOf(key)}</Muted>
                  {typeof band === "number" && COMMENTABLE.test(key) ? (
                    <WorkNotes
                      host={host}
                      work={{ user: file.user.id, src: "book", id, title }}
                      text={text}
                      notes={file.notes[`book/${id}`]}
                    />
                  ) : (
                    <div lang="de" dir="ltr" className={WRITTEN}>
                      {text}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </Entry>
  );
}

const Machine = ({ marks }: { marks: Marks | null | undefined }) =>
  marks ? (
    <>
      <WritingFeedback data={marks.writing} />
      <SpeakingFeedback data={marks.speaking} />
    </>
  ) : null;
const Task = ({ children }: { children: string }) => (
  <p dir="ltr" lang="de" className={`${SMALL} text-left whitespace-pre-wrap text-muted`}>
    {children}
  </p>
);

const HOMEWORK_STATES: Record<string, string> = {
  submitted: "ينتظر التصحيح",
  redo: "طُلب تعديله",
  done: "✅ خلّصه",
  reviewed: "✅ اتصحح",
};
function HomeworkEntry({ host, file, homework }: FileProps & { homework: FiledHomework }) {
  const { id, title, created, late, grade, status, task, text, audio_key, ai, feedback } = homework;
  return (
    <Entry
      title={
        <>
          {audio_key ? "🎙️" : "📝"} <German>{title ?? ""}</German>{" "}
          <Muted>
            · {shortMoment(created)}
            {Boolean(late) && " · متأخر"}
          </Muted>{" "}
          {grade === null ? <Pill>{HOMEWORK_STATES[status ?? ""] ?? status}</Pill> : <Score>{grade}</Score>}
        </>
      }
    >
      {task && <Task>{task}</Task>}
      <WorkNotes
        host={host}
        work={{ user: file.user.id, src: "sub", id, title: title ?? "" }}
        text={text ?? ""}
        audio={recording(audio_key)}
        notes={file.notes[`sub/${id}`]}
      />
      <Machine marks={ai} />
      {feedback && (
        <p>
          <b>ملاحظة المدرّب:</b> {feedback}
        </p>
      )}
    </Entry>
  );
}

function ExamEntry({ host, file, exam }: FileProps & { exam: FiledExam }) {
  const { id, level, created, score, passed, detail } = exam;
  return (
    <Entry
      title={
        <>
          🏆 امتحان {level} <Score>{score}</Score>{" "}
          <Muted>
            · {shortMoment(created)} · {passed === 2 ? "ينتظر تصحيحك" : passed ? "نجح" : "لم ينجح"}
          </Muted>
        </>
      }
    >
      <p className="flex flex-wrap gap-1.5">
        {Object.entries(detail.detail ?? {}).map(([part, share]) => (
          <Pill key={part}>
            <German>{part}</German>: {share}%
          </Pill>
        ))}
      </p>
      <WorkNotes
        host={host}
        work={{ user: file.user.id, src: "exam", id, title: `Prüfung ${level}` }}
        text={detail.writing}
        audio={recording(detail.audio_key)}
        notes={file.notes[`exam/${id}`]}
      />
      <Machine marks={detail.ai} />
    </Entry>
  );
}

function Answers({ host, file, work }: FileProps & { work: FiledWork }) {
  const [answers, setAnswers] = useState<WorkAnswers["data"] | null>();
  const isOld = typeof work.id === "string";
  const read = () => {
    setAnswers(undefined);
    host.load<WorkAnswers>(`follow?user=${file.user.id}&work=${work.id}`).then(
      ({ ok, data }) => setAnswers(ok ? data : null),
      () => setAnswers(null),
    );
  };
  useEffect(() => {
    if (!isOld) read();
  }, []);
  if (isOld)
    return (
      <div data-wb className={`${SMALL} text-muted`}>
        الدرجة محفوظة. إجابات الأسئلة واحدة واحدة بتتحفظ من 24 ديسمبر 2026، والتمرين ده اتحل قبلها. لو فيه نص أو تسجيل
        هتلاقيه في «الواجبات والتسجيلات» فوق.
      </div>
    );
  if (!answers)
    return (
      <div data-wb>
        {answers === undefined ? (
          "…"
        ) : (
          <AppButton variant="soft" onClick={read}>
            ✗ لم تفتح. اضغط مرة أخرى.
          </AppButton>
        )}
      </div>
    );
  const { task, text, q, ai, sum, better } = answers;
  return (
    <div data-wb>
      {task && <Task>{task}</Task>}
      <WorkNotes
        host={host}
        work={{ user: file.user.id, src: "work", id: work.id, title: work.t ?? "" }}
        questions={q}
        text={text}
        notes={file.notes[`work/${work.id}`]}
      />
      <WritingFeedback data={ai} />
      {sum && <p>{sum}</p>}
      {better && (
        <>
          <p className={`${SMALL} text-muted`}>إجابة أقوى:</p>
          <div lang="de" dir="ltr" className={WRITTEN}>
            {better}
          </div>
        </>
      )}
    </div>
  );
}

function WorkEntry({ host, file, work, hidden }: FileProps & { work: FiledWork; hidden: boolean }) {
  const [icon, kind] = kindOf(work.k);
  const lesson = lessonOf(work);
  return (
    <Entry
      later
      data-wk={work.id}
      hidden={hidden}
      title={
        <>
          {icon} {kind} · <German>{work.t ?? ""}</German> <Score>{work.score}</Score>{" "}
          {work.at && <Muted>· {shortMoment(work.at)}</Muted>}
        </>
      }
    >
      {lesson && (
        <p>
          <Open host={host} file={file} go={lesson}>
            {work.k === "book" ? "افتح الصفحة ↗" : "افتح الدرس ↗"}
          </Open>
        </p>
      )}
      <Answers host={host} file={file} work={work} />
    </Entry>
  );
}

function Exercises({ host, file }: FileProps) {
  const [shown, show] = useState("");
  const kinds = [...new Set(file.work.map(({ k }) => k))];
  return (
    <>
      {kinds.length > 1 && (
        <fieldset aria-label="النوع" className="m-0 mb-2 flex flex-wrap gap-1.5 border-0 p-0 print:hidden">
          {["", ...kinds].map((kind) => (
            <AppButton
              key={kind}
              variant={kind === shown ? "navy" : "soft"}
              aria-pressed={kind === shown}
              data-kf={kind}
              onClick={() => show(kind)}
            >
              {kind ? kindOf(kind).join(" ") : "الكل"}
            </AppButton>
          ))}
        </fieldset>
      )}
      {file.work.map((work) => (
        <WorkEntry key={work.id} host={host} file={file} work={work} hidden={shown !== "" && work.k !== shown} />
      ))}
    </>
  );
}

const CycleEntry = ({ cycle: { level, since, les, hw, ex, books } }: { cycle: Cycle }) => (
  <Entry
    title={
      <>
        <Pill>{level}</Pill> بدأه من جديد {shortMoment(since)}{" "}
        <Muted>
          · قبلها: {les.length} درس، {counted(hw, "homework")}
          {ex > 0 && `، ${ex} امتحان`}
        </Muted>
      </>
    }
  >
    {books.length > 0 && (
      <>
        <h4>📚 الكتب</h4>
        <ul className="m-0 list-none p-0">
          {books.map((book) => (
            <li key={book.band} className="py-1">
              <Pill>{book.code}</Pill> <German>{book.title}</German>{" "}
              <Muted>
                · أنهى {book.done}
                {book.ch > 0 && ` من ${book.ch}`} فصل · {counted(book.ex, "exercise")}
              </Muted>{" "}
              <Score>{book.pc}</Score>
            </li>
          ))}
        </ul>
      </>
    )}
    {les.length > 0 && (
      <>
        <h4>✅ الدروس</h4>
        <ul className="m-0 list-none p-0">
          {les.map(([kind, item, best, , title]) => (
            <li key={`${kind}/${item}`} className="py-1">
              {kindOf(kind).join(" ")} · <German>{title}</German> <Score>{best}</Score>
            </li>
          ))}
        </ul>
      </>
    )}
  </Entry>
);

const EXAM_CENTRES: Record<string, string> = { goethe: "Goethe", telc: "telc", oesd: "ÖSD", testdaf: "TestDaF" };
const readingResult = ({ done, best }: StudentFile["reading"][number]) => {
  if (!done) return "لم يحل الأسئلة";
  return best === null ? "✅" : <Score>{best}</Score>;
};

function Section({
  name,
  title,
  count,
  empty,
  children,
}: {
  name: string;
  title: string;
  count: number;
  empty?: string;
  children: ReactNode;
}) {
  return (
    <section id={`fs-${name}`} className={`${CARD} mt-3.5 scroll-mt-4`}>
      <h3 className="mt-0">
        {title} <Muted>({count})</Muted>
      </h3>
      {count || !empty ? children : <p className={`${SMALL} text-muted`}>{empty}</p>}
    </section>
  );
}

/** Everything one student did; each line opens: the answers one by one, what was written, the voice. */
export function StudentFilePage({ host, file }: FileProps) {
  const page = useRef<HTMLDivElement>(null);
  const { user, books, subs, work, exams, reading, words, cycles = [], official = [] } = file;
  const allWords = words.bank + words.saved + words.course;
  const parts: [name: string, count: number, text: string][] = [
    ["books", books.length, "📚 كتب فتحها"],
    ["hw", subs.length, "📤 واجبات وتسجيلات"],
    ["work", work.length, "✅ تمارين محلولة"],
    ["exam", exams.length, "🏆 امتحانات"],
    ["read", reading.length, "📰 مقالات"],
    ["words", allWords, "🔤 كلمات محفوظة"],
  ];
  const ways: [id: string, view: ViewName, variant: AppButtonVariant, name: string][] = [
    ["fwB", "follow", "soft", "→ كل الطلاب"],
    ["fwO", "followOne", "navy", "📈 المتابعة والتقرير"],
  ];
  return (
    <div ref={page}>
      <div className="mb-2.5 flex flex-wrap gap-2 print:hidden">
        {ways.map(([id, view, variant, name]) => (
          <AppButton key={id} id={id} variant={variant} onClick={() => host.open(view, user.id)}>
            {name}
          </AppButton>
        ))}
      </div>
      <h2 className="mb-0">📂 {user.name}</h2>
      <p className="mt-0 text-muted">
        كل حاجة الطالب عملها. اضغط على أي سطر يفتح: إجاباته سؤال سؤال، اللي كتبه، وتسجيل صوته.
      </p>
      <div className="fwK grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5 print:hidden">
        {parts.map(([name, count, text]) => (
          <button
            key={name}
            type="button"
            data-fs={name}
            onClick={() =>
              page.current?.querySelector(`#fs-${name}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="cursor-pointer rounded-[14px] border border-solid border-line bg-white px-3.5 py-3 text-start text-[14px] text-ink"
          >
            <b className="block text-[24px]">{count}</b>
            {text}
          </button>
        ))}
      </div>
      {cycles.length > 0 && (
        <section id="fs-cyc" className={`${CARD} mt-3.5 border-0 border-s-4 border-solid border-gold`}>
          <h3 className="mt-0">🔁 بدأ من الأول</h3>
          <p className={`${SMALL} mt-0 text-muted`}>
            شغله قبل البداية الجديدة محفوظ هنا. الواجبات والامتحانات القديمة تحت في مكانها بتاريخها.
          </p>
          {cycles.map((cycle) => (
            <CycleEntry key={cycle.since} cycle={cycle} />
          ))}
        </section>
      )}
      <Section name="books" title="📚 الكتب التفاعلية" count={books.length} empty="لم يفتح أي كتاب حتى الآن.">
        {books.map((book) => (
          <BookEntry key={book.band} host={host} file={file} book={book} />
        ))}
      </Section>
      <Section name="hw" title="📤 الواجبات والتسجيلات" count={subs.length} empty="لم يسلّم أي واجب حتى الآن.">
        {subs.map((homework) => (
          <HomeworkEntry key={homework.id} host={host} file={file} homework={homework} />
        ))}
      </Section>
      <Section name="work" title="✅ التمارين سؤال سؤال" count={work.length} empty="لسه ما حلّش أي تمرين.">
        <Exercises host={host} file={file} />
      </Section>
      <Section name="exam" title="🏆 امتحانات المستوى" count={exams.length} empty="لم يدخل امتحان مستوى حتى الآن.">
        {exams.map((exam) => (
          <ExamEntry key={exam.id} host={host} file={file} exam={exam} />
        ))}
      </Section>
      {official.length > 0 && (
        <Section name="off" title="🎓 نتيجة الامتحان الرسمي (الطالب كتبها)" count={official.length}>
          {official.map(({ level, inst, day, passed, score }) => (
            <p key={`${day}${level}${inst}`} className="my-1.5">
              <Pill>{level}</Pill> {EXAM_CENTRES[inst] ?? "جهة تانية"} · {shortMoment(day)} ·{" "}
              {passed ? "✅ نجح" : "ما نجحش"}
              {score !== null && (
                <>
                  {" "}
                  · <bdi dir="ltr">{score}/100</bdi>
                </>
              )}
            </p>
          ))}
        </Section>
      )}
      <Section name="read" title="📰 المقالات اليومية" count={reading.length} empty="لم يقرأ أي مقال حتى الآن.">
        <Table head={["المقال", "فتحه", "النتيجة"]} empty="">
          {reading.map((article) => (
            <TableRow key={`${article.lv}${article.title}${article.opened}`}>
              <Cell label="المقال">
                <German>{article.title}</German> <Pill>{article.lv}</Pill>
              </Cell>
              <Cell label="فتحه">{article.opened && shortMoment(article.opened)}</Cell>
              <Cell label="النتيجة">{readingResult(article)}</Cell>
            </TableRow>
          ))}
        </Table>
      </Section>
      <Section name="words" title="🔤 الكلمات" count={allWords}>
        <p>
          من الكتب: <b>{words.bank}</b> · من الدروس: <b>{words.course}</b> · من المقالات: <b>{words.saved}</b>
          {words.saved > 0 && ` (يعرف منها ${words.known ?? 0})`}
        </p>
      </Section>
    </div>
  );
}
