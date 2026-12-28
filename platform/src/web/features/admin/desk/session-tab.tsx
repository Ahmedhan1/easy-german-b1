import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { shortMoment } from "../../../../shared/cairo";
import { AppButton, appButton, appInput } from "../../../app/ui";
import { stepIcon } from "../../day/step-icons";
import { loadVolume, type PlanStep, type PlanVolume } from "../../plan/volume";
import { ChoiceField, SMALL } from "../kit";
import { Booking } from "./booking";
import { counted } from "./count";
import { Block, Line, Muted, Tag } from "./parts";
import { addressOf, type PlanDay, type Sessions, waitingHomework } from "./student";
import type { TabProps } from "./student-page";
import { TaskForm } from "./task-form";
import { type NextSession, nextSession, type TrainerBook } from "./trainer-book";
import { NextSessionCard } from "./trainer-book-page";

const HOUR = 3_600_000;
const CLOSABLE = 60 * 24 * HOUR;
const SHORTEST = 5;
const OUTSIDE = "0";

/** Booked sessions of the last weeks that nobody closed yet. */
function openSessions({ log, booked }: Sessions) {
  const closed = new Set(log.map(({ slot_id }) => slot_id));
  const now = Date.now();
  return booked.filter(({ id, starts_at }) => {
    const start = Date.parse(starts_at);
    return start < now + HOUR && start > now - CLOSABLE && !closed.has(id);
  });
}

function PlannedLessons({ day, next, page }: { day: PlanDay; next: NextSession | undefined; page: TabProps }) {
  const [plan, setPlan] = useState<PlanVolume>();
  const volume = next?.volume ?? day.v;
  useEffect(() => {
    let isLeft = false;
    loadVolume(volume, "ar").then(
      (loaded) => !isLeft && setPlan(loaded),
      () => {
        // without the plan the sessions can still be closed
      },
    );
    return () => {
      isLeft = true;
    };
  }, [volume]);
  if (!plan) return <div id="sesW" />;
  const [first, last] = next?.session.d ?? [1, 7];
  const order = (one: string) => day.vols.findIndex(({ v }) => v === one);
  const isDone = (number: number, place: number) => {
    if (volume !== day.v) return order(volume) < order(day.v);
    if (day.each) return day.each[number - 1]?.[place] === "1";
    return day.map.some(({ n, d }) => n === number && d);
  };
  const isLesson = ({ p, o, k }: PlanStep & { p?: unknown }) => (p && !o) || k === "kb" || k === "book";
  const lessons = plan.d
    .filter(({ n }) => n >= first && n <= last)
    .flatMap(({ n, tasks }) => tasks.map((step, place) => ({ step, n, done: isDone(n, place), key: `${n}/${place}` })))
    .filter(({ step }) => isLesson(step));
  return (
    <div id="sesW">
      <p className={`${SMALL} mt-1.5 mb-0`}>
        <b>
          دروس الأيام من {first} لـ {last}
        </b>
      </p>
      {lessons.map(({ step, n, done, key }) => {
        const Icon = stepIcon(step.k);
        const address = addressOf(step);
        return (
          <Line
            key={key}
            isDone={done}
            sign={done ? "✓" : <Icon className="size-4.5" />}
            actions={
              <AppButton variant="soft" data-pl={address} onClick={() => page.see(address)}>
                افتح
              </AppButton>
            }
          >
            <Muted>
              يوم {n} · {step.s}
              {step.o ? " · إضافي" : ""}
            </Muted>
            <br />
            <b>
              <bdi>{step.t}</bdi>
            </b>
          </Line>
        );
      })}
    </div>
  );
}

function CloseSession({ number, page, onClosed }: { number: number; page: TabProps; onClosed: () => void }) {
  const { host, student } = page;
  const open = openSessions(student.sessions);
  const [slot, setSlot] = useState(String(open[0]?.id ?? OUTSIDE));
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function close() {
    const summary = note.trim();
    const question = "تقفل الحصة من غير ملخص؟ الأحسن تكتب للطالب شرحتوا إيه والمطلوب منه.";
    if (summary.length < SHORTEST && !(await host.ask(question))) return;
    setBusy(true);
    const isClosed = await page.change(
      "session-close",
      { vol: student.day?.v ?? "", n: number, note: summary, ...(open.length && { slot: Number(slot) }) },
      `الحصة ${number} اتقفلت${summary && " والملخص وصل للطالب"}`,
    );
    setBusy(false);
    if (isClosed) onClosed();
  }
  return (
    <Block marked title="4) اقفل الحصة">
      {open.length > 0 && (
        <div className="mb-2">
          <ChoiceField
            id="scW"
            label="أنهي حصة بتقفلها؟"
            choices={[
              ...open.map(({ id, starts_at }): [string, string] => [
                String(id),
                `المحجوزة ${shortMoment(starts_at)} (محسوبة من رصيده مرة واحدة)`,
              ]),
              [OUTSIDE, "حصة تانية برة المنصة (بتتخصم حصة زيادة من رصيده)"],
            ]}
            value={slot}
            onChange={({ target }) => setSlot(target.value)}
          />
        </div>
      )}
      <textarea
        id="scN"
        rows={3}
        maxLength={2000}
        aria-label="ملخص الحصة"
        placeholder="ملخص الحصة: شرحنا إيه، والمطلوب قبل الحصة الجاية (بيوصل للطالب في رسالة)"
        value={note}
        onChange={({ target }) => setNote(target.value)}
        className={appInput}
      />
      <div className="mt-2">
        <AppButton id="scB" variant="gold" disabled={busy} onClick={close}>
          اقفل الحصة {number} وافتح اللي بعدها
        </AppButton>
      </div>
    </Block>
  );
}

function PastSessions({ page }: { page: TabProps }) {
  const { log } = page.student.sessions;
  if (!log.length) return null;
  const remove = async (id: number) => {
    if (await page.host.ask("تمسح الحصة دي من السجل؟")) await page.change("session-close", { del: id });
  };
  return (
    <Block title="الحصص اللي فاتت">
      {log.map(({ id, n, at, by_name, note }) => (
        <Line
          key={id}
          isDone
          sign={n || "✓"}
          actions={
            <AppButton variant="soft" data-sdel={id} aria-label="امسح من السجل" onClick={() => remove(id)}>
              <Trash2 aria-hidden className="size-4" />
            </AppButton>
          }
        >
          <b>{shortMoment(at)}</b> · {by_name}
          {note && <span className="block whitespace-pre-wrap">{note}</span>}
        </Line>
      ))}
    </Block>
  );
}

/** Prepare, teach, give homework and close the session; the next one opens. */
export function SessionTab(page: TabProps) {
  const { host, student, refresh } = page;
  const { day, pkg, sessions } = student;
  const [book, setBook] = useState<TrainerBook | null>();
  const [chosen, setChosen] = useState(0);
  const start = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let isLeft = false;
    const show = (loaded: TrainerBook | null) => void (isLeft || setBook(loaded));
    host.load<TrainerBook>("trainer-book").then(show, () => show(null));
    return () => {
      isLeft = true;
    };
  }, [host]);
  const number = chosen || (sessions.n > 1 ? sessions.n : 0);
  const next =
    book?.ok && day
      ? nextSession(
          book,
          day.vols.map(({ v }) => v),
          { chosen: { volume: day.v, number }, day: day.pos || day.N },
        )
      : undefined;
  const shown = next?.session.n ?? (chosen || sessions.n);
  const upcoming = sessions.booked.filter(({ starts_at }) => Date.parse(starts_at) > Date.now() - HOUR).pop();
  const waiting = waitingHomework(student).length;
  const choose = (session: number) => {
    setChosen(session);
    start.current?.scrollIntoView();
  };
  return (
    <div ref={start}>
      <Block
        marked
        title={
          <>
            🎥 الحصة <span id="sesN">{shown}</span>{" "}
            {sessions.total > 0 && (
              <Tag>
                استخدم {sessions.used} من {sessions.total}
              </Tag>
            )}
          </>
        }
      >
        <p className="m-0">
          {upcoming ? (
            <>
              محجوزة: <b>{shortMoment(upcoming.starts_at)}</b>{" "}
              {upcoming.link?.startsWith("https:") && (
                <a target="_blank" rel="noopener" href={upcoming.link} className={appButton("navy")}>
                  ادخل الحصة
                </a>
              )}
            </>
          ) : (
            "مفيش حصة محجوزة على المنصة. لو اتفقتوا برة المنصة، اشرح عادي واقفلها من تحت وهتتحسب."
          )}
        </p>
      </Block>
      <Block id="sesK" title="📅 حجز ونقل الحصص">
        <Booking host={host} student={student} onChanged={refresh} />
      </Block>
      <Block title="1) حضّر">
        <div id="sesB" className={next ? "" : "text-muted"}>
          {next && book ? (
            <>
              <NextSessionCard host={host} book={book} next={next} subscription={pkg} />
              <p className={`${SMALL} mt-2.5 mb-0 flex flex-wrap items-center gap-1.5`}>
                {shown > 1 && (
                  <AppButton variant="soft" data-sn={shown - 1} onClick={() => choose(shown - 1)}>
                    → الحصة {shown - 1}
                  </AppButton>
                )}
                {shown < next.all && (
                  <AppButton variant="soft" data-sn={shown + 1} onClick={() => choose(shown + 1)}>
                    الحصة {shown + 1} ←
                  </AppButton>
                )}
                لو واقفين عند حصة تانية، اختارها من هنا.
              </p>
            </>
          ) : book === undefined && day ? (
            "بيفتح كتاب المدرّب…"
          ) : (
            "مفيش كتاب حصص للباقة دي."
          )}
        </div>
        {waiting > 0 && (
          <p className={`${SMALL} mt-2 mb-0`}>
            📝 عنده {counted(waiting, "homework")} مستني تصحيح: صحّحه قبل الحصة.{" "}
            <AppButton variant="soft" data-tab="hw" onClick={() => page.open("hw")}>
              الواجبات
            </AppButton>
          </p>
        )}
      </Block>
      <Block title="2) اشرح">
        {day ? (
          <>
            <p className={`${SMALL} m-0 text-muted`}>دي دروس الحصة في خطته. افتحها وانت بتشرح، واللي عليها ✓ خلّصها.</p>
            {book !== undefined && <PlannedLessons day={day} next={next} page={page} />}
          </>
        ) : (
          <p className="m-0 text-muted">افتح الكتاب من «الكتب وملفات المدرّب».</p>
        )}
      </Block>
      <Block title="3) اديله الواجب">
        <p className={`${SMALL} m-0 text-muted`}>
          واجبات الأسبوع بتظهرله لوحدها. لو عايز تزوّد حاجة من Netzwerk أو أي كتاب، ابعتها من هنا.
        </p>
        <TaskForm key={student.tasks.length} host={host} student={student} onSent={refresh} />
      </Block>
      <CloseSession key={sessions.log.length} number={shown} page={page} onClosed={() => setChosen(0)} />
      <PastSessions page={page} />
    </div>
  );
}
