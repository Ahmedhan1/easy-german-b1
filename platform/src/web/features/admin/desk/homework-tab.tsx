import { type ReactNode, useRef, useState } from "react";
import { dayAndMonth, shortMoment } from "../../../../shared/cairo";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appInput } from "../../../app/ui";
import { stepIcon } from "../../day/step-icons";
import { German } from "../../student/parts";
import { BookLinks } from "../book-links";
import { SMALL, Summary } from "../kit";
import { MachineBox } from "../machine-marks";
import { GOOD_GRADE, gradeOf, SHORTEST_REQUEST } from "../queue";
import { WorkNotes } from "../work-notes";
import { Block, Line, Muted, Nothing } from "./parts";
import { type Homework, type MissingHomework, type Version, waitingHomework } from "./student";
import type { TabProps } from "./student-page";

/** The skill of a homework, by the kinds of steps of the plan. */
const KINDS: Record<string, string> = {
  lesen: "read",
  hoeren: "hear",
  schreiben: "write",
  sprechen: "speak",
  pruefung: "exam",
};
const SPOKEN = 300;
const FOLD = "dkV mt-2 rounded-[14px] border border-solid border-line px-3.5 py-2.5";

function Title({ homework }: { homework: Pick<Homework, "title" | "week" | "skill"> }) {
  const Icon = stepIcon(KINDS[homework.skill ?? ""] ?? "hw");
  return (
    <>
      <b>
        <Icon className="me-1 inline size-4.5 align-[-3px]" />
        <German>{homework.title}</German>
      </b>{" "}
      {homework.week && <Muted>أسبوع {homework.week}</Muted>}
    </>
  );
}

function Request({ host, user, homework }: { host: AdminHost; user: number; homework: Homework }) {
  const { task, model, ref, v } = homework;
  return (
    <>
      <BookLinks host={host} user={user} reference={ref} text={v[0].text ?? ""} />
      <details className="my-1.5" open={v[0].status === "submitted"}>
        <Summary quiet>المطلوب{model && " ونموذج الإجابة"}</Summary>
        <div dir="auto" className="wtext whitespace-pre-wrap">
          {task}
        </div>
        {model && (
          <div className="mt-1.5 whitespace-pre-wrap">
            💡{" "}
            <span lang="de" dir="ltr" className="font-latin">
              {model}
            </span>
          </div>
        )}
      </details>
    </>
  );
}

function Work({ page, homework, version }: { page: TabProps; homework: Homework; version: Version }) {
  const { id, text, audio_key, notes } = version;
  return (
    <WorkNotes
      host={page.host}
      work={{ user: page.student.user.id, src: "sub", id, title: homework.title }}
      text={text ?? ""}
      audio={audio_key ? `/api/admin/hwfile?key=${encodeURIComponent(audio_key)}` : undefined}
      notes={notes}
    />
  );
}

const OwnRemark = ({ children }: { children: string | null }) =>
  children ? (
    <p className={SMALL}>
      <b>ملاحظتك:</b> {children}
    </p>
  ) : null;

function EarlierVersions({ page, homework }: { page: TabProps; homework: Homework }) {
  const [, ...earlier] = homework.v;
  return earlier.map((version, place) => (
    <details key={version.id} className={FOLD}>
      <Summary>
        نسخة {earlier.length - place} · {shortMoment(version.at)}
        {version.grade !== null && ` · ${version.grade}/100`}
      </Summary>
      <Work page={page} homework={homework} version={version} />
      <OwnRemark>{version.feedback}</OwnRemark>
    </details>
  ));
}

function ToMark({ page, homework, onMarked }: { page: TabProps; homework: Homework; onMarked: () => void }) {
  const [version] = homework.v;
  const { id, at, ai } = version;
  const [grade, setGrade] = useState(String(ai?.writing?.score ?? ""));
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const gradeField = useRef<HTMLInputElement>(null);
  const feedbackField = useRef<HTMLInputElement>(null);
  const { host } = page;
  async function send(answer: object, done: string) {
    setBusy(true);
    const isSent = await page.change("queue", { id, ...answer }, done);
    setBusy(false);
    if (isSent) onMarked();
  }
  async function mark() {
    const marks = gradeOf(grade);
    if (marks === undefined) {
      gradeField.current?.focus();
      return host.notify("✗ اكتب الدرجة من 0 لـ 100 الأول", false);
    }
    const question =
      "الدرجة أقل من 80. لو عايزه يعدّل ويسلّمه تاني، ارجع ودوس «🔁 اطلب منه يعدّل». تكمّل وتقفل التصحيح بالدرجة دي؟";
    if (marks < GOOD_GRADE && !(await host.ask(question))) return;
    await send({ grade: marks, feedback }, "اتصحح ووصل للطالب");
  }
  async function askAgain() {
    if (feedback.trim().length < SHORTEST_REQUEST) {
      feedbackField.current?.focus();
      return host.notify("✗ اكتب في الملاحظة يعدّل إيه بالظبط", false);
    }
    const marks = gradeOf(grade);
    const answer = { redo: 1, feedback: feedback.trim(), ...(marks !== undefined && { grade: marks }) };
    await send(answer, "اتبعت للطالب يعدّل");
  }
  return (
    <div className={FOLD} data-hw={id}>
      <div className="flex flex-wrap justify-between gap-2">
        <span>
          <Title homework={homework} />
        </span>
        <Muted>
          سلّمه {shortMoment(at)}
          {homework.v.length > 1 && ` · دي آخر نسخة من ${homework.v.length}`}
        </Muted>
      </div>
      <Request host={page.host} user={page.student.user.id} homework={homework} />
      <Work page={page} homework={homework} version={version} />
      <MachineBox marks={ai} intro="تصحيح مبدئي:" spoken={SPOKEN} />
      <div className="mt-2 grid gap-2">
        <div className="flex flex-wrap gap-2">
          <div className="flex-[0_1_150px]">
            <input
              ref={gradeField}
              type="number"
              min="0"
              max="100"
              data-g
              aria-label="الدرجة من 100"
              placeholder="الدرجة من 100"
              value={grade}
              onChange={({ target }) => setGrade(target.value)}
              className={appInput}
            />
          </div>
          <div className="min-w-0 flex-[1_1_180px]">
            <input
              ref={feedbackField}
              data-fb
              aria-label="ملاحظة عامة"
              placeholder="ملاحظة عامة (بتوصله في إشعار)"
              value={feedback}
              onChange={({ target }) => setFeedback(target.value)}
              className={appInput}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 *:flex-[1_1_180px]">
          <div className="grid">
            <AppButton variant="gold" data-rv={id} disabled={busy} onClick={mark}>
              تم التصحيح ✓
            </AppButton>
          </div>
          <div className="grid">
            <AppButton variant="soft" data-redo={id} disabled={busy} onClick={askAgain}>
              🔁 اطلب منه يعدّل
            </AppButton>
          </div>
        </div>
      </div>
      <EarlierVersions page={page} homework={homework} />
    </div>
  );
}

function Marked({ page, homework }: { page: TabProps; homework: Homework }) {
  const { title, v } = homework;
  const [version] = v;
  const about = `#fix/sub/${version.id}`;
  return (
    <details className={FOLD}>
      <Summary>
        <Title homework={homework} /> · {version.grade === null ? "تمرين خلّصه" : <b>{version.grade}/100</b>} ·{" "}
        <Muted>
          {dayAndMonth(version.at)}
          {v.length > 1 && ` · ${v.length} نسخ`}
        </Muted>
      </Summary>
      <Request host={page.host} user={page.student.user.id} homework={homework} />
      <Work page={page} homework={homework} version={version} />
      <OwnRemark>{version.feedback}</OwnRemark>
      <AppButton
        variant="soft"
        data-fw={about}
        data-q={title}
        onClick={() => page.write({ about: { q: title, go: about } })}
      >
        ↪ ابعتله رسالة عن الواجب ده
      </AppButton>
      <EarlierVersions page={page} homework={homework} />
    </details>
  );
}

function Remind({ page, homework }: { page: TabProps; homework: Pick<Homework, "asg" | "title"> }) {
  const { asg, title } = homework;
  const go = `#hw/${asg}`;
  return (
    <AppButton variant="soft" data-fw={go} data-q={title} onClick={() => page.write({ about: { q: title, go } })}>
      ↪ فكّره برسالة
    </AppButton>
  );
}
const MissingLine = ({ page, homework }: { page?: TabProps; homework: MissingHomework }) => (
  <Line actions={page && <Remind page={page} homework={homework} />}>
    <Title homework={homework} />
  </Line>
);

type Part = "w" | "n" | "r" | "d";
/** Every homework once with its versions, in four parts; it is marked here on the page. */
export function HomeworkTab(page: TabProps) {
  const { student } = page;
  const waiting = waitingHomework(student);
  const again = student.hw.filter(({ v }) => v[0].status === "redo");
  const marked = student.hw.filter(({ v }) => !["submitted", "redo"].includes(v[0].status));
  const missing = student.todo.filter(({ now }) => now);
  const later = student.todo.filter(({ now }) => !now);
  const parts: [part: Part, name: string, count: number][] = [
    ["w", "📝 مستني تصحيحك", waiting.length],
    ["n", "⏳ لسه ما سلّمهوش", missing.length],
    ["r", "🔁 بيعدّله", again.length],
    ["d", "✅ متصحح", marked.length],
  ];
  const [shown, show] = useState<Part>(parts.find(([, , count]) => count)?.[0] ?? "d");
  const block = (part: Part, title: string, children: ReactNode) => (
    <Block data-c={part} hidden={part !== shown} marked={part === "w"} title={title}>
      {children}
    </Block>
  );
  return (
    <>
      <div role="tablist" aria-label="أقسام الواجبات" className="dkCat mb-3 flex flex-wrap gap-2">
        {parts.map(([part, name, count]) => (
          <AppButton
            key={part}
            role="tab"
            aria-selected={part === shown}
            variant={part === shown ? "navy" : "soft"}
            data-cat={part}
            onClick={() => show(part)}
          >
            {name} ({count})
          </AppButton>
        ))}
      </div>
      {block(
        "w",
        `📝 مستني تصحيحك (${waiting.length})`,
        <>
          {waiting.map((homework) => (
            <ToMark
              key={homework.v[0].id}
              page={page}
              homework={homework}
              // the list stays as long as something waits in it
              onMarked={() => waiting.length === 1 && show(missing.length ? "n" : again.length ? "r" : "d")}
            />
          ))}
          {!waiting.length && <Nothing>مفيش واجب مستني. كله متصحح 🎉</Nothing>}
        </>,
      )}
      {block(
        "r",
        "🔁 طلبت منه يعدّل",
        <>
          {again.map((homework) => (
            <Line key={homework.v[0].id} actions={<Remind page={page} homework={homework} />}>
              <Title homework={homework} />
              <br />
              <Muted>{homework.v[0].feedback}</Muted>
            </Line>
          ))}
          {!again.length && <Nothing>مفيش واجب بيتعدّل.</Nothing>}
        </>,
      )}
      {block(
        "n",
        `⏳ مطلوب منه ولسه ما سلّمهوش (${missing.length})`,
        <>
          {missing.map((homework) => (
            <MissingLine key={homework.asg} page={page} homework={homework} />
          ))}
          {!missing.length && <Nothing>سلّم كل المطلوب لحد أسبوعه الحالي.</Nothing>}
          {later.length > 0 && (
            <details className="mt-2">
              <Summary quiet>واجبات الأسابيع الجاية ({later.length})</Summary>
              {later.map((homework) => (
                <MissingLine key={homework.asg} homework={homework} />
              ))}
            </details>
          )}
        </>,
      )}
      {block(
        "d",
        `✅ متصحح أو خلصان (${marked.length})`,
        <>
          {marked.map((homework) => (
            <Marked key={homework.v[0].id} page={page} homework={homework} />
          ))}
          {!marked.length && <Nothing>لسه.</Nothing>}
        </>,
      )}
    </>
  );
}
