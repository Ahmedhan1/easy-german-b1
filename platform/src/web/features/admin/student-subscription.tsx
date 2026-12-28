import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appInput } from "../../app/ui";
import { AGAIN_QUESTION, AgainChoice } from "./again";
import { LEVELS } from "./content";
import { ChoiceField, Choices, SMALL } from "./kit";
import { SECTIONS } from "./plan-access";
import { planName, planText } from "./plan-text";
import {
  canChoose,
  lengthInDays,
  levelsOf,
  type Student,
  type StudentList,
  subscriptionFor,
  withLevel,
} from "./students";

/** What was done with the subscription; `trainer` is only there when the package has one. */
interface Enrolled {
  books_ok?: boolean;
  again?: string[];
  lic_key?: string;
  trainer?: { name: string; auto: boolean } | null;
}

/** Changes a student; says what went wrong, and `done` when it worked. */
export async function changeStudent<T = unknown>(host: AdminHost, id: number, change: object, done?: string) {
  const result = await host.send<T>("students", { id, ...change });
  if (!result.ok) host.notify(`✗ ${result.error ?? "متحفظش"}`, false);
  else if (done) host.notify(done, true);
  return result;
}

/** The trainer of a student. For a student with a subscription a change is saved at once. */
export function TrainerChoice({
  host,
  student,
  list,
  value,
  onChange,
  onSaved,
}: {
  host: AdminHost;
  student: Student;
  list: StudentList;
  value: string;
  onChange: (trainer: string) => void;
  onSaved: () => void;
}) {
  const allowed = host.may("assign_students");
  return (
    <Choices
      data-tr={student.id}
      aria-label={`المدرّب: ${student.name}`}
      disabled={!allowed}
      title={allowed ? undefined : "تغيير الترينر محتاج صلاحية «توزيع الطلاب»"}
      choices={[["", "— بدون ترينر —"], ...list.trainers.map(({ id, name }): [string, string] => [String(id), name])]}
      value={value}
      onChange={async ({ target: { value: trainer } }) => {
        onChange(trainer);
        // with a new subscription the trainer is saved together with it
        if (student.status !== "active" && host.may("manage_students")) return;
        const done = trainer ? "✓ الترينر اتغير" : "⚠️ الطالب بقى من غير ترينر";
        const { ok } = await changeStudent(host, student.id, { action: "trainer", trainer_id: trainer }, done);
        if (ok) onSaved();
        else onChange(value);
      }}
    />
  );
}

const endOf = (days: number) =>
  new Date(Date.now() + days * 864e5).toLocaleDateString("ar-EG-u-nu-latn", {
    timeZone: "Africa/Cairo",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/** Gives a student a subscription: one of the packages, or one put together by hand. */
export function SubscriptionForm({
  host,
  student,
  list,
  onSaved,
  onChanged,
}: {
  host: AdminHost;
  student: Student;
  list: StudentList;
  onSaved: () => void;
  onChanged: () => void;
}) {
  const { id } = student;
  const planOf = (plan: string | null) => list.plans.find((one) => one.id === plan);
  const [form, setForm] = useState(() => subscriptionFor(student, planOf(student.package)));
  const [trainer, setTrainer] = useState(String(student.trainer_id ?? ""));
  const [again, setAgain] = useState(false);
  const [busy, setBusy] = useState(false);
  const plan = planOf(form.plan);
  const days = lengthInDays(form);
  const sections = Object.entries(list.rules).flatMap(([name, { pkgs }]) =>
    plan && (pkgs === "*" || pkgs.includes(plan.id.toLowerCase())) ? (SECTIONS[name]?.name ?? []) : [],
  );

  async function save() {
    if (again && !(await host.ask(AGAIN_QUESTION))) return;
    setBusy(true);
    const result = await changeStudent<Enrolled>(host, id, {
      action: "enroll",
      catalog: !!plan,
      fresh: again,
      levels: form.levels,
      package: form.package,
      months: Number(form.months),
      days: plan ? 0 : Number(form.days),
      sessions: Number(form.sessions),
      trainer_id: trainer,
    });
    setBusy(false);
    if (!result.ok) return;
    if (result.books_ok === false)
      host.notify("⚠️ الاشتراك اتفعّل، بس الكتب ما اتفتحتش على موقع الكتب. اضغط «🔁 إعادة فتح الكتب» عند الطالب.", false);
    else {
      const levels = result.again?.length
        ? `بيبدأ ${result.again.join(" + ")} من الأول، وشغله القديم محفوظ في ملفه.`
        : "";
      const books = result.lic_key ? `كود الكتب: ${result.lic_key}` : "";
      host.notify(["اتفعّل ✓", levels, books].filter(Boolean).join("\n"), true);
    }
    if (result.trainer) {
      const how = result.trainer.auto ? " (اتعيّن تلقائي – الأقل طلاب. تقدر تغيّره هنا)" : "";
      host.notify(`👤 الترينر: ${result.trainer.name}${how}`, true);
    } else if (result.trainer === null)
      host.notify("⚠️ الباقة فيها ترينر شخصي، بس مفيش ترينر مفعّل. ضيف ترينر من «الترينرز» واختاره للطالب.", false);
    else if (!trainer && Number(form.sessions) > 0)
      host.notify("⚠️ الطالب ده اتفعّل بسيشنز من غير ترينر. اختار له ترينر.", false);
    onSaved();
  }

  const typed = (field: "package" | "months" | "days" | "sessions") => ({
    value: form[field],
    readOnly: !!plan,
    onChange: ({ target }: { target: HTMLInputElement }) => setForm({ ...form, [field]: target.value }),
    className: appInput,
  });
  return (
    <>
      <ChoiceField
        label="تفعيل باقة كاملة"
        data-plan={id}
        choices={[["", "اشتراك يدوي / قديم"], ...list.plans.map((one): [string, string] => [one.id, planName(one)])]}
        value={form.plan}
        onChange={({ target }) => setForm(subscriptionFor(student, planOf(target.value)))}
      />
      {plan?.ent && (
        <div data-info={id} className={`planInfo my-2 rounded-[10px] bg-[#eef6ff] p-2.5 ${SMALL}`}>
          {[planText(plan.ent), `الأقسام المفتوحة: ${sections.join("، ")}`, "الحفظ يبدأ اشتراكًا جديدًا من اليوم."].join(
            " • ",
          )}
        </div>
      )}
      <fieldset className={`m-0 border-0 p-0 ${SMALL}`}>
        <legend className="p-0">المستويات:</legend>
        {LEVELS.map((level) => (
          <label key={level} className="me-3.5 inline-flex min-h-8 items-center gap-1">
            <input
              type={plan?.ent?.pick ? "radio" : "checkbox"}
              name={`lv${id}`}
              data-lv={id}
              value={level}
              checked={form.levels.includes(level)}
              disabled={!canChoose(level, plan)}
              onChange={({ target }) =>
                setForm({ ...form, levels: plan?.ent?.pick ? [level] : withLevel(form, level, target.checked) })
              }
            />
            {level}
          </label>
        ))}
      </fieldset>
      <div className={`grid grid-cols-2 gap-2 *:min-w-0 ${SMALL}`}>
        <label>
          كود الباقة
          <input data-pk={id} placeholder="كود الباقة اليدوية" {...typed("package")} />
        </label>
        <label>
          المدة بالشهور
          <input data-mo={id} type="number" min="0.5" step="any" {...typed("months")} />
        </label>
        {!plan && (
          <label>
            أو بالأيام
            <input data-dy={id} type="number" min="1" max="1100" placeholder="مثلًا 42" {...typed("days")} />
          </label>
        )}
        <div data-until={id} className="col-span-full text-muted">
          {days} يوم · ينتهي {endOf(days)}
        </div>
        <label>
          عدد الجلسات
          <input data-se={id} type="number" min="0" {...typed("sessions")} />
        </label>
        <div>
          المدرّب
          <TrainerChoice
            host={host}
            student={student}
            list={list}
            value={trainer}
            onChange={setTrainer}
            onSaved={onChanged}
          />
        </div>
      </div>
      {levelsOf(student).length > 0 && <AgainChoice name={`fr${id}`} again={again} onChange={setAgain} />}
      <AppButton variant="gold" data-enroll={id} disabled={busy} onClick={save}>
        حفظ وتفعيل
      </AppButton>
    </>
  );
}
