import { useEffect, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appButton, appInput } from "../../app/ui";
import { German } from "../student/parts";
import { Cell, cairoTime, SMALL, Table, TableRow } from "./kit";

interface Missing {
  t: string;
  st: string;
  g?: number | null;
}
interface Course {
  lv: string;
  pct: number;
  done: number;
  total: number;
  /** The current week, and how many there are. */
  cur: number;
  n: number;
  override?: { upto: number; note?: string };
  weeks: { w: number; done: boolean; open: boolean; miss: Missing[] }[];
}
interface Progress {
  ok: boolean;
  error?: string;
  courses: Record<string, Course>;
  tries: { created: string; level: string; k: string; item: string; score: number }[];
}

const STATES: Record<string, string> = {
  pass: "✓",
  wait: "⏳ مستني تصحيح",
  low: "✗ أقل من 80%",
  redo: "🔁 مطلوب تعديل",
  todo: "لسه متسلّمش",
  open: "لسه",
};

/** The owner can count the first weeks as done, for somebody who comes from another course. It is written down. */
function Decision({ course, onSave }: { course: Course; onSave: (upto: number, note: string) => void }) {
  const [upto, setUpto] = useState(String(course.override?.upto ?? 0));
  const [note, setNote] = useState("");
  return (
    <details className="mt-1.5">
      <summary className={appButton("soft")}>⚑ قرار إداري (استثناء)</summary>
      <p className={`text-muted ${SMALL}`}>
        يحسب الأسابيع من 1 لحد الرقم ده كاملة للطالب ده بس (مثلاً طالب جاي من كورس تاني). بيتسجل في سجل العمليات. 0 =
        إلغاء القرار.
      </p>
      <div className="mb-2 grid grid-cols-2 gap-2 *:min-w-0">
        <input
          data-ovw={course.lv}
          type="number"
          min="0"
          max={course.n}
          aria-label="لحد الأسبوع"
          value={upto}
          onChange={({ target }) => setUpto(target.value)}
          className={appInput}
        />
        <input
          data-ovn={course.lv}
          aria-label="السبب"
          placeholder="السبب (إجباري)"
          value={note}
          onChange={({ target }) => setNote(target.value)}
          className={appInput}
        />
      </div>
      <AppButton variant="gold" data-ov={course.lv} onClick={() => onSave(Number(upto), note)}>
        حفظ القرار
      </AppButton>
    </details>
  );
}

/** Every week of the student's courses: complete, open or locked, and what is missing. */
export function StudentCourse({ host, id }: { host: AdminHost; id: number }) {
  const [progress, setProgress] = useState<Partial<Progress>>();
  const load = () =>
    host
      .load<Progress>(`course?user=${id}`)
      .catch(() => ({ error: "✗" }))
      .then(setProgress);
  useEffect(() => void load(), []);
  if (!progress?.courses) return <div id={`crs${id}`}>{progress ? (progress.error ?? "✗") : "…"}</div>;
  const decide = async (level: string, upto: number, note: string) => {
    const result = await host.send("course", { user: id, level, upto, note });
    host.notify(result.ok ? "اتسجل ✓" : (result.error ?? "✗ متحفظش"), result.ok);
    if (result.ok) await load();
  };
  const { courses, tries = [] } = progress;
  return (
    <div id={`crs${id}`}>
      {Object.values(courses).map((course) => (
        <AppCard
          key={course.lv}
          data-lv={course.lv}
          className="crsCard my-1.5 min-w-[min(320px,100%)] p-2.5 max-[901px]:p-2.5"
        >
          <b className="font-latin">{course.lv}</b> · {course.pct}% من المستوى كله ({course.done}/{course.total} درس) ·
          الأسبوع الحالي {course.cur} من {course.n}
          {course.override && (
            <div className="text-[#8a5a00]">
              ⚑ قرار إداري: الأسابيع 1–{course.override.upto} محسوبة ({course.override.note})
            </div>
          )}
          <div className="mt-1.5">
            <Table head={["الأسبوع", "الحالة", "الناقص"]} empty="">
              {course.weeks.map(({ w: week, done, open, miss }) => (
                <TableRow key={week} data-w={week}>
                  <Cell label="الأسبوع">{week}</Cell>
                  <Cell label="الحالة">{done ? "✓ كامل" : open ? "مفتوح" : "🔒 مقفول"}</Cell>
                  <Cell label="الناقص">
                    {!done &&
                      miss.slice(0, 6).map(({ t: title, st: state, g: grade }) => (
                        <div key={title}>
                          <bdi lang="de" className="font-latin">
                            {title}
                          </bdi>{" "}
                          – {STATES[state] ?? state}
                          {grade != null && ` (${grade}%)`}
                        </div>
                      ))}
                    {!done && miss.length > 6 && "…"}
                  </Cell>
                </TableRow>
              ))}
            </Table>
          </div>
          {host.isAdmin && (
            <Decision
              key={course.override?.upto}
              course={course}
              onSave={(upto, note) => decide(course.lv, upto, note)}
            />
          )}
        </AppCard>
      ))}
      {tries.length > 0 && (
        <details>
          <summary className="cursor-pointer text-muted">آخر محاولات الاختبارات ({tries.length})</summary>
          {tries.map(({ created, level, k: kind, item, score }) => (
            <div key={created + item}>
              {cairoTime(created)} ·{" "}
              <German>
                {level} {kind} {item}
              </German>{" "}
              · {score}%
            </div>
          ))}
        </details>
      )}
    </div>
  );
}
