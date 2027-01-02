import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput, CardTitle } from "../../app/ui";
import { German } from "../student/parts";
import { downloadTable, today } from "./download";
import { Cell, cairoTime, SMALL, Table, TableRow } from "./kit";
import { type Exported, studentTable } from "./students";

/** An account for somebody who pays by hand, or to try something. It opens nothing by itself. */
export function NewStudent({ host, onCreated }: { host: AdminHost; onCreated: () => void }) {
  const [account, setAccount] = useState<{ login: string; password: string }>();
  const [error, setError] = useState("");
  async function create(form: HTMLFormElement) {
    const result = await host.send<{ login: string; password: string }>("students", {
      action: "create",
      ...Object.fromEntries(new FormData(form)),
    });
    setError(result.ok ? "" : (result.error ?? "فشل"));
    setAccount(result.ok ? result : undefined);
    if (!result.ok) return;
    form.reset();
    host.notify("✓ اتعمل حساب الطالب", true);
    onCreated();
  }
  const look = { className: appInput };
  return (
    <details
      id="newStu"
      className="card mb-2.5 rounded-[14px] border border-solid border-transparent bg-white p-5 max-[901px]:p-4"
    >
      <summary className="cursor-pointer font-bold">➕ إنشاء حساب طالب (بيع يدوي أو تجربة)</summary>
      <p className={`text-muted ${SMALL}`}>
        الحساب بيتعمل <b>من غير أي اشتراك</b> – بعد ما يدفع فعّله من الجدول تحت زي أي طالب. لو سبت الباسورد فاضي هيتعمل
        باسورد تلقائي ويظهرلك مرة واحدة عشان تبعته للطالب.
      </p>
      <form
        id="nsF"
        onSubmit={(event) => {
          event.preventDefault();
          void create(event.currentTarget);
        }}
        className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2 *:min-w-0"
      >
        <input name="first_name" aria-label="الاسم الأول" placeholder="الاسم الأول *" required {...look} />
        <input name="last_name" aria-label="اسم العائلة" placeholder="اسم العائلة" {...look} />
        <input name="phone" type="tel" aria-label="الموبايل" placeholder="الموبايل *" required {...look} />
        <input name="email" type="email" aria-label="الإيميل" placeholder="الإيميل" {...look} />
        <input
          name="password"
          autoComplete="new-password"
          aria-label="باسورد"
          placeholder="باسورد (اختياري، 8 حروف+)"
          {...look}
        />
        <input name="country" aria-label="الدولة" placeholder="الدولة" defaultValue="Egypt" {...look} />
        <AppButton variant="filled" type="submit">
          إنشاء الحساب
        </AppButton>
      </form>
      <div id="nsOut" role="status" className={`mt-2 ${SMALL}`}>
        {error && <span className="text-[#b00020]">✗ {error}</span>}
        {account && (
          <>
            ✓ الحساب اتعمل. الدخول: <b dir="ltr">{account.login}</b> · الباسورد:{" "}
            <b dir="ltr" id="nsPw">
              {account.password}
            </b>{" "}
            <AppButton
              variant="soft"
              id="nsCp"
              onClick={() => navigator.clipboard?.writeText(`${account.login}\n${account.password}`)}
            >
              نسخ
            </AppButton>{" "}
            – ابعتهم للطالب، وبعدين فعّله من الجدول.
          </>
        )}
      </div>
    </details>
  );
}

const monthAgo = () => new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);

const Day = ({
  id,
  name,
  value,
  onChange,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (day: string) => void;
}) => (
  <label className={SMALL}>
    {name}{" "}
    <input
      id={id}
      type="date"
      value={value}
      onChange={({ target }) => onChange(target.value)}
      className={`${appInput} w-auto`}
    />
  </label>
);

/** Everybody who registered between two days, with what they did, as an Excel file. */
export function StudentExport({ host }: { host: AdminHost }) {
  const [from, setFrom] = useState(monthAgo);
  const [to, setTo] = useState(today);
  const [busy, setBusy] = useState(false);
  async function save() {
    setBusy(true);
    try {
      const result = await host.load<{ ok: boolean; error?: string; rows: Exported[]; more?: boolean }>(
        `students/export?${new URLSearchParams({ from, to })}`,
      );
      if (!result.ok) return host.notify(`✗ ${result.error ?? "فشل"}`, false);
      await downloadTable(studentTable(result.rows), "Students", `dabei-students-${from || "all"}_${to || "all"}`);
      const { rows, more } = result;
      if (more) return host.notify(`⚠️ اتصدّر أحدث ${rows.length} طالب بس. صغّر الفترة وصدّر الباقي لوحده.`, false);
      host.notify(`✓ اتصدّر ${rows.length} طالب`, true);
    } catch {
      // the page has said what went wrong
    } finally {
      setBusy(false);
    }
  }
  return (
    <span className="ms-auto inline-flex flex-wrap items-center gap-1.5">
      <Day id="exF" name="من" value={from} onChange={setFrom} />
      <Day id="exT" name="لحد" value={to} onChange={setTo} />
      <AppButton variant="gold" id="exX" disabled={busy} onClick={save}>
        ⬇ Excel
      </AppButton>
    </span>
  );
}

export interface AuditEntry {
  created: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
}
const ACTIONS: Record<string, string> = {
  archive: "أرشفة",
  restore: "استرجاع",
  sign_in_link: "رابط دخول للطالب",
  delete: "حذف نهائي",
  export: "تصدير Excel",
  perms: "تغيير صلاحيات",
  mark_test: "علامة تجربة",
  unmark_test: "شيل علامة التجربة",
};

/** Who changed what that cannot be undone or concerns personal data. */
export const AuditLog = ({ entries }: { entries: AuditEntry[] }) => (
  <AppCard className="mb-2.5">
    <CardTitle>🧾 سجل العمليات الحساسة</CardTitle>
    <Table head={["الوقت", "مين", "العملية", "على", "تفاصيل"]} empty="لسه مفيش.">
      {entries.map(({ created, actor, action, target, detail }) => (
        <TableRow key={created + action + target}>
          <Cell label="الوقت">{cairoTime(created)}</Cell>
          <Cell label="مين">
            <German>{actor}</German>
          </Cell>
          <Cell label="العملية">{ACTIONS[action] ?? action}</Cell>
          <Cell label="على">
            <German>{target}</German>
          </Cell>
          <Cell label="تفاصيل">
            <German className="block max-w-90 wrap-anywhere">{detail}</German>
          </Cell>
        </TableRow>
      ))}
    </Table>
  </AppCard>
);
