import { useEffect, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppCard } from "../../app/ui";
import { whatsappLink } from "../../lib/whatsapp";
import { German } from "../student/parts";
import { Cell, Choices, cairoTime, SMALL, Table, TableRow } from "./kit";

interface Run {
  at: string;
  level: string | null;
  label: string | null;
  scores?: Partial<Record<"Grammatik" | "Lesen" | "Hören" | "Schreiben", number>> | null;
  goal: string | null;
  country: string | null;
  mobile: unknown;
  minutes: number | null;
  /** Of those who left their contact. */
  lead_id: number | null;
  name?: string | null;
  phone?: string | null;
}
interface Runs {
  days: number;
  runs?: Run[];
}

const PERIODS: [string, string][] = [
  ["1", "آخر 24 ساعة"],
  ["7", "آخر 7 يوم"],
  ["30", "آخر 30 يوم"],
  ["90", "آخر 90 يوم"],
];
const HEAD = [
  ...["الوقت", "المستوى", "Gram.", "Lesen", "Hören", "Schr."],
  ...["الهدف", "الدولة", "الجهاز", "دقايق", "التواصل"],
];

/** The most frequent values with their counts. */
function Counts({ name, values }: { name: string; values: (string | null)[] }) {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value || "—", (counts.get(value || "—") ?? 0) + 1);
  const most = [...counts].sort(([, a], [, b]) => b - a).slice(0, 8);
  return (
    <div>
      <b>{name}:</b>{" "}
      {most.map(([value, count]) => (
        <span key={value} className="m-0.5 inline-block rounded-full bg-[#eef2f7] px-2 py-0.5">
          {value} · {count}
        </span>
      ))}
    </div>
  );
}

/** Everyone who finished the placement test, also visitors who left no contact. */
export function PlacementRuns({ host }: { host: AdminHost }) {
  const [days, setDays] = useState("7");
  const [answer, setAnswer] = useState<Runs | null>();
  useEffect(() => {
    let left = false;
    host.load<Runs>(`placement-runs?days=${days}`).then(
      (runs) => left || setAnswer(runs),
      () => left || setAnswer(null),
    );
    return () => {
      left = true;
    };
  }, [host, days]);
  if (!answer)
    return (
      <AppCard id="runsBox" className="mt-4">
        <p className={`text-muted ${SMALL}`}>{answer === null ? "تعذّر تحميل قائمة الاختبارات." : "بيحمّل…"}</p>
      </AppCard>
    );
  const runs = answer.runs ?? [];
  const percent = (value: number | null | undefined) => (value === null || value === undefined ? "–" : `${value}%`);
  return (
    <AppCard id="runsBox" className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="m-0">
          كل اللي خلّصوا الاختبار <span className={`text-muted ${SMALL}`}>({runs.length})</span>
        </h3>
        <div>
          <Choices
            id="runDays"
            aria-label="المدة"
            choices={PERIODS}
            value={days}
            onChange={({ target }) => setDays(target.value)}
          />
        </div>
      </div>
      <p className={`text-muted ${SMALL}`}>
        كل اختبار اتقفل للآخر، حتى لو الزائر ما سابش بياناته. بنسجّل المستوى ودرجات كل جزء والهدف والدولة (من Cloudflare،
        من غير IP) ونوع الجهاز. اللي سجّل بعدها بيظهر اسمه. سابوا بياناتهم:{" "}
        <b>{runs.filter(({ lead_id }) => lead_id).length}</b> من {runs.length}.
      </p>
      <div className={`mb-2.5 grid gap-1.5 ${SMALL}`}>
        <Counts name="المستوى" values={runs.map(({ label, level }) => label || level)} />
        <Counts name="الدولة" values={runs.map(({ country }) => country)} />
        <Counts name="الهدف" values={runs.map(({ goal }) => goal)} />
      </div>
      <div className="overflow-x-auto">
        <Table head={HEAD} empty="مفيش اختبارات في الفترة دي.">
          {runs.map((run, place) => (
            <TableRow key={place}>
              {[
                cairoTime(run.at),
                <b key="level">
                  <German>{run.label || run.level || "–"}</German>
                </b>,
                percent(run.scores?.Grammatik),
                percent(run.scores?.Lesen),
                percent(run.scores?.Hören),
                percent(run.scores?.Schreiben),
                run.goal || "–",
                run.country || "–",
                run.mobile ? "📱" : "💻",
                run.minutes ?? "–",
                run.lead_id ? (
                  <span key="contact">
                    {run.name}{" "}
                    {run.phone && (
                      <a href={whatsappLink(run.phone, "")} target="_blank" rel="noopener">
                        <German>{run.phone}</German>
                      </a>
                    )}
                  </span>
                ) : (
                  <span key="visitor" className="text-muted">
                    زائر
                  </span>
                ),
              ].map((value, column) => (
                <Cell key={HEAD[column]} label={HEAD[column] ?? ""}>
                  {value}
                </Cell>
              ))}
            </TableRow>
          ))}
        </Table>
      </div>
    </AppCard>
  );
}
