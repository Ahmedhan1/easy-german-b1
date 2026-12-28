import { useEffect, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appInput } from "../../app/ui";
import type { ApiResult } from "../../lib/api";
import { cairoTime, SMALL } from "./kit";

type Removed = "voice" | "files" | "rows";
interface Cleaning extends ApiResult {
  days: number;
  /** The last time, and what was removed then. */
  at?: string;
  last?: Partial<Record<Removed, number>>;
}
const REMOVED: [Removed, string][] = [
  ["voice", "صوت رسالة"],
  ["files", "ملف"],
  ["rows", "سطر مؤقت"],
];
function reportOf({ ok, at, last }: Cleaning): string {
  if (!ok) return "✗ ما اتحفظش. جرّب تاني.";
  if (!at) return "لسه ما اتعملش تنضيف.";
  const removed = REMOVED.flatMap(([kind, name]) => (last?.[kind] ? `${last[kind]} ${name}` : []));
  return `آخر تنضيف: ${cairoTime(at)} · ${removed.length ? `اتمسح ${removed.join(" · ")}` : "مفيش حاجة كانت محتاجة تتمسح"}`;
}

/** Temporary things are removed by the server once a day; here an administrator says after how many days. */
export function CleaningRules({ host }: { host: AdminHost }) {
  const [days, setDays] = useState("");
  const [report, setReport] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    host.load<Cleaning>("clean").then(
      (cleaning) => {
        setDays(String(cleaning.days));
        setReport(reportOf(cleaning));
      },
      () => {},
    );
  }, [host]);
  async function send(body: object, done: string) {
    setBusy(true);
    const cleaning = await host.send<Cleaning>("clean", body);
    setBusy(false);
    if (cleaning.ok) setDays(String(cleaning.days));
    setReport(cleaning.ok ? `${done} ${reportOf(cleaning)}` : reportOf(cleaning));
  }
  return (
    <>
      <p className={`text-muted ${SMALL}`}>
        النظام بينضّف لوحده مرة كل يوم: صوت الرسائل الصوتية اللي اتسمعت (الكلام المكتوب بيفضل)، ملفات اترفعت ومحدش ربطها
        بواجب أو رسالة، ومواعيد فاضية عدّى وقتها.{" "}
        <b>الواجبات والدرجات والامتحانات والفواتير والمشاكل المفتوحة ما بتتمسحش.</b>
      </p>
      <label htmlFor="keepN" className="mt-3.5 mb-1.5 block text-[14.5px] font-semibold">
        يحتفظ بالحاجات المؤقتة كام يوم؟ (0 = وقّف التنضيف)
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <div className="w-27.5">
          <input
            id="keepN"
            type="number"
            min="0"
            max="365"
            value={days}
            onChange={({ target }) => setDays(target.value)}
            className={appInput}
          />
        </div>
        <AppButton variant="navy" id="keepS" disabled={busy} onClick={() => send({ days: Number(days) }, "✓ اتحفظ.")}>
          حفظ
        </AppButton>
        <AppButton variant="soft" id="keepR" disabled={busy} onClick={() => send({ run: 1 }, "✓ خلص.")}>
          نضّف دلوقتي
        </AppButton>
      </div>
      <p id="keepM" role="status" className={SMALL}>
        {report}
      </p>
    </>
  );
}
