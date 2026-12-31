import { type ReactNode, useEffect, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appButton, appInput } from "../../app/ui";
import { whatsappLink } from "../../lib/whatsapp";
import { German, Pill } from "../student/parts";
import { BookLinks } from "./book-links";
import { cairoTime, SMALL, useLoaded, WRITTEN } from "./kit";
import { MachineBox } from "./machine-marks";
import {
  GOOD_GRADE,
  gradeOf,
  type HandIn,
  type LateStudent,
  type LevelExam,
  partsNotReady,
  type Queue,
  SHORTEST_REQUEST,
} from "./queue";
import { WorkNotes } from "./work-notes";

const SPOKEN = 200;
const NEWEST_EXAMS = 20;

function WorkCard({ title, details, children }: { title: ReactNode; details: ReactNode; children: ReactNode }) {
  return (
    <div className="pkE mb-3 rounded-2xl border border-solid border-line bg-white p-4">
      <div className="flex flex-wrap justify-between gap-2">
        <b>{title}</b>
        <span className={`${SMALL} text-muted`}>{details}</span>
      </div>
      {children}
    </div>
  );
}

function LateStudents({ students, checked, open }: { students: LateStudent[]; checked?: number; open: boolean }) {
  if (!students.length) return null;
  return (
    <details
      id="qLate"
      open={open}
      className="card my-3.5 rounded-[14px] border border-solid border-[#f5c2c9] bg-white p-5 max-[901px]:p-4"
    >
      <summary className="flex min-h-11 cursor-pointer items-center">
        <b>⚠️ طلاب متأخرين في الواجبات ({students.length})</b>
      </summary>
      {checked && (
        <p className={`${SMALL} my-1 text-muted`}>
          المراجعة هنا على {checked} طالب بس: طلابك الأول وبعدهم أحدث المشتركين. كل ترينر بيشوف طلابه هو أولاً.
        </p>
      )}
      {students.map(({ id, name, phone, current_level, overdue }) => (
        <div
          key={id}
          className="odrow flex flex-wrap items-start justify-between gap-2 border-0 border-b border-dashed border-line py-2"
        >
          <span className="min-w-0 flex-[1_1_100%]">
            <b>{name}</b> <German className={SMALL}>{current_level}</German>
            <details>
              <summary className={`${SMALL} cursor-pointer py-1.5`}>متأخر عليه {overdue.length} واجب</summary>
              <ul className="odl mt-1 mb-0 list-inside p-0 text-[13px]">
                {overdue.map((title, place) => (
                  <li key={place} className="de my-0.5 font-latin">
                    {title}
                  </li>
                ))}
              </ul>
            </details>
          </span>
          {phone && (
            <a
              target="_blank"
              rel="noopener"
              href={whatsappLink(
                phone,
                `أهلاً ${name} 👋 تذكير من dabei Deutsch: عندك واجبات متأخرة (${overdue.join("، ")}). خلّصهم النهارده عشان تكمّل وتدخل امتحان المستوى 💪`,
              )}
              className={`btn ${appButton("whatsapp")}`}
            >
              ذكّره
            </a>
          )}
        </div>
      ))}
    </details>
  );
}

function HandInCard({ host, handIn, onDone }: { host: AdminHost; handIn: HandIn; onDone: () => void }) {
  const { id, user_id, level, title, week, tries, created, late, model, audio_key, ai } = handIn;
  const text = handIn.text ?? "";
  const [grade, setGrade] = useState(String(ai?.writing?.score ?? ""));
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(answer: object, done: string) {
    setBusy(true);
    const result = await host.send("queue", { id, ...answer });
    setBusy(false);
    if (!result.ok) return result.error && host.notify(`✗ ${result.error}`, false);
    host.notify(done, true);
    onDone();
  }
  async function mark() {
    const marks = gradeOf(grade);
    if (marks === undefined) return host.notify("✗ اكتب الدرجة من 0 لـ 100 الأول", false);
    const question =
      "الدرجة أقل من 80. لو عايزه يعدّل ويسلّمه تاني، ارجع ودوس «🔁 اطلب من الطالب يعدّل». تكمّل وتقفل التصحيح بالدرجة دي؟";
    if (marks < GOOD_GRADE && !(await host.ask(question))) return;
    await send({ grade: marks, feedback }, "✓ اتصحح ووصل للطالب");
  }
  async function askAgain() {
    if (feedback.trim().length < SHORTEST_REQUEST) {
      document.querySelector<HTMLInputElement>(`[data-fb="${id}"]`)?.focus();
      return host.notify("✗ اكتب في الملاحظات الطالب يعدّل إيه بالظبط", false);
    }
    const marks = gradeOf(grade);
    await send(
      { redo: 1, feedback: feedback.trim(), ...(marks !== undefined && { grade: marks }) },
      "✓ اتبعت للطالب يعدّل",
    );
  }
  return (
    <WorkCard
      title={
        <>
          {handIn.name} ·{" "}
          <German>
            {level} – {title}
          </German>
        </>
      }
      details={[week && `أسبوع ${week}`, tries > 0 && `محاولة ${tries + 1}`, cairoTime(created), late && "⚠️ متأخر"]
        .filter(Boolean)
        .join(" · ")}
    >
      <BookLinks host={host} user={user_id} reference={handIn.ref} text={text} />
      <div className="mt-1.5">
        <WorkNotes
          host={host}
          work={{ user: user_id, src: "sub", id, title }}
          text={text}
          audio={audio_key ? `/api/admin/hwfile?key=${encodeURIComponent(audio_key)}` : undefined}
          notes={handIn.notes}
        />
      </div>
      {model && (
        <details className="mt-1.5">
          <summary className={`${SMALL} cursor-pointer`}>💡 نموذج الإجابة (للمقارنة)</summary>
          <div lang="de" className={WRITTEN}>
            {model}
          </div>
        </details>
      )}
      <MachineBox marks={ai} spoken={SPOKEN} />
      <div className="mt-2 grid grid-cols-[120px_1fr_auto] items-center gap-3 max-[861px]:grid-cols-1">
        <input
          type="number"
          min="0"
          max="100"
          data-g={id}
          aria-label="الدرجة"
          placeholder="الدرجة"
          value={grade}
          onChange={({ target }) => setGrade(target.value)}
          className={appInput}
        />
        <input
          data-fb={id}
          aria-label="ملاحظة عامة"
          placeholder="ملاحظة عامة (بتوصله كرسالة وإشعار)"
          value={feedback}
          onChange={({ target }) => setFeedback(target.value)}
          className={appInput}
        />
        <div>
          <AppButton variant="navy" data-rv={id} disabled={busy} onClick={mark}>
            تم التصحيح
          </AppButton>
        </div>
      </div>
      <div className="mt-1.5">
        <AppButton
          variant="soft"
          data-redo={id}
          disabled={busy}
          title="الطالب بيشوف ملاحظتك ويسلّم نسخة جديدة؛ الواجب مش بيتحسب خلصان لحد ما يتصحح"
          onClick={askAgain}
        >
          🔁 اطلب من الطالب يعدّل
        </AppButton>
      </div>
    </WorkCard>
  );
}

function ExamMarks({ host, exam, onMarked }: { host: AdminHost; exam: LevelExam; onMarked: () => Promise<void> }) {
  const { id } = exam;
  const parts = exam.detail?.detail ?? {};
  const [writing, setWriting] = useState(String(parts.Schreiben ?? ""));
  const [speaking, setSpeaking] = useState(String(parts.Sprechen ?? ""));
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function mark() {
    const [Schreiben, Sprechen] = [gradeOf(writing), gradeOf(speaking)];
    if (Schreiben === undefined || Sprechen === undefined)
      return host.notify("✗ اكتب درجة الكتابة والكلام من 0 لـ 100 (لو الطالب مسلّمش جزء اكتب 0)", false);
    const question = `تعتمد النتيجة؟ الكتابة ${Schreiben}% · الكلام ${Sprechen}%. لو نجح الشهادة هتطلع على طول.`;
    if (!(await host.ask(question))) return;
    setBusy(true);
    const result = await host.send<{ passed?: boolean; score?: number }>("exams", { id, Schreiben, Sprechen, note });
    setBusy(false);
    if (!result.ok) return result.error && host.notify(`✗ ${result.error}`, false);
    const { passed, score } = result;
    host.notify(passed ? `✓ نجح (${score}%) والشهادة طلعت` : `✓ اتسجلت النتيجة (${score}%)، معدّاش`, true);
    await onMarked();
  }
  return (
    <div className="mt-2 grid grid-cols-[110px_110px_1fr_auto] items-center gap-3 max-[861px]:grid-cols-1">
      <input
        type="number"
        min="0"
        max="100"
        data-xs={id}
        aria-label="الكتابة %"
        placeholder="الكتابة %"
        value={writing}
        onChange={({ target }) => setWriting(target.value)}
        className={appInput}
      />
      <input
        type="number"
        min="0"
        max="100"
        data-xp={id}
        aria-label="الكلام %"
        placeholder="الكلام %"
        value={speaking}
        onChange={({ target }) => setSpeaking(target.value)}
        className={appInput}
      />
      <input
        data-xn={id}
        aria-label="ملاحظة للطالب"
        placeholder="ملاحظة للطالب (اختياري)"
        value={note}
        onChange={({ target }) => setNote(target.value)}
        className={appInput}
      />
      <div>
        <AppButton variant="navy" data-xr={id} disabled={busy} onClick={mark}>
          اعتمد النتيجة
        </AppButton>
      </div>
    </div>
  );
}

function ExamResult({ exam }: { exam: LevelExam }) {
  const missing = exam.passed ? partsNotReady(exam) : [];
  return (
    <>
      <div className={SMALL}>
        {exam.passed ? "✅ نجح" : "❌ معدّاش"} · {exam.score}%{exam.detail?.form === 2 && " · النموذج الثاني"}
      </div>
      {missing.length > 0 && (
        <div className={`${SMALL} text-[#8a5a00]`}>
          لسه مش جاهز للامتحان الرسمي: <German>{missing.join(", ")}</German> أقل من 60%
        </div>
      )}
    </>
  );
}

function ExamCard({ host, exam, onMarked }: { host: AdminHost; exam: LevelExam; onMarked: () => Promise<void> }) {
  const { id, user_id, name, level, created, passed, notes } = exam;
  const { detail: parts = {}, writing, audio_key, ai = null } = exam.detail ?? {};
  return (
    <WorkCard
      title={
        <>
          {name} · امتحان <German>{level}</German>
        </>
      }
      details={cairoTime(created)}
    >
      <div className="my-1.5 flex flex-wrap gap-1">
        {Object.entries(parts).map(([part, points]) => (
          <Pill key={part}>
            <German>
              {part}: {points}%
            </German>
          </Pill>
        ))}
      </div>
      <WorkNotes
        host={host}
        work={{ user: user_id, src: "exam", id, title: `Prüfung ${level}` }}
        text={writing}
        audio={audio_key ? `/api/admin/file?key=${encodeURIComponent(audio_key)}` : undefined}
        notes={notes}
      />
      {!writing && <div className={`${SMALL} text-muted`}>من غير كتابة</div>}
      {!audio_key && <div className={`${SMALL} text-muted`}>من غير تسجيل</div>}
      <MachineBox marks={ai} spoken={SPOKEN} />
      {passed === 2 ? <ExamMarks host={host} exam={exam} onMarked={onMarked} /> : <ExamResult exam={exam} />}
    </WorkCard>
  );
}

function LevelExams({ host }: { host: AdminHost }) {
  const [exams, refresh] = useLoaded<LevelExam[] | undefined>(host, "exams", undefined);
  // once, after the homework is there
  useEffect(() => void refresh(), []);
  if (!exams) return null;
  const waiting = exams.filter(({ passed }) => passed === 2);
  const marked = exams.filter(({ passed }) => passed !== 2).slice(0, NEWEST_EXAMS);
  const cards = (list: LevelExam[]) =>
    list.map((exam) => <ExamCard key={`${exam.id}/${exam.passed}`} host={host} exam={exam} onMarked={refresh} />);
  return (
    <>
      <h2 className="mt-5.5">
        امتحانات المستوى{" "}
        {waiting.length > 0 && (
          <span className="cnt rounded-full bg-[#d7263d] px-2 text-[13px] text-white">
            {waiting.length} مستني تصحيح
          </span>
        )}
      </h2>
      {waiting.length ? cards(waiting) : <p className="text-muted">مفيش امتحانات مستنية تصحيح.</p>}
      {marked.length > 0 && (
        <details className="mt-2">
          <summary className={appButton("soft")}>آخر الامتحانات اللي اتصححت ({marked.length})</summary>
          <div className="mt-2">{cards(marked)}</div>
        </details>
      )}
    </>
  );
}

/** The homework to correct comes first; who is late with it is folded above. */
export function QueuePage({ host, start }: { host: AdminHost; start: Queue }) {
  const [items, setItems] = useState(start.items);
  const total = start.total - (start.items.length - items.length);
  const { count } = host;
  useEffect(() => count("cQu", total), [count, total]);
  return (
    <>
      <h2>طابور التصحيح</h2>
      {total > 0 && (
        <p className="text-muted">
          واجبات مستنية: <b>{total}</b>
          {total > items.length && ` · ظاهر أقدم ${items.length}، والباقي بيظهر لما تخلّصهم`} · أقدم واجب من{" "}
          {cairoTime(start.oldest)}
        </p>
      )}
      <LateStudents students={start.overdue} checked={start.checked} open={!start.items.length} />
      {items.length ? (
        items.map((handIn) => (
          <HandInCard
            key={handIn.id}
            host={host}
            handIn={handIn}
            onDone={() => setItems((all) => all.filter(({ id }) => id !== handIn.id))}
          />
        ))
      ) : (
        <p className="text-muted">مفيش واجبات مستنية تصحيح 🎉</p>
      )}
      <LevelExams host={host} />
    </>
  );
}
