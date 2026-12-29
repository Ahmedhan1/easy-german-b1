import { useRef, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { Address, Cell, Check, type Note, Notice, noteOf, SMALL, Table, TableRow, TWO, useLoaded } from "./kit";

export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  students: number;
  status: string;
  perms?: string[];
  /** What can be allowed, with its name. */
  catalog?: Record<string, string>;
  /** Permissions of the usual roles. */
  presets?: Record<string, string[]>;
}
const ROLES: [string, string][] = [
  ["payments", "💳 مراجعة المدفوعات"],
  ["support", "🎧 دعم الطلاب"],
  ["homework", "📝 مراجعة الواجبات"],
  ["content", "📚 المحتوى"],
  ["progress", "📈 متابعة التقدّم"],
];

function Permissions({
  host,
  member,
  onClose,
}: {
  host: AdminHost;
  member: Member;
  onClose: (saved: boolean) => void;
}) {
  const [allowed, setAllowed] = useState(member.perms ?? []);
  const save = async () => {
    const result = await host.send("trainers", { perms: member.id, list: allowed });
    host.notify(result.ok ? "✓ الصلاحيات اتحفظت" : `✗ ${result.error ?? "متحفظتش"}`, result.ok);
    if (result.ok) onClose(true);
  };
  return (
    <div
      ref={(box) => void box?.scrollIntoView({ behavior: "smooth", block: "center" })}
      id="pbox"
      className="mt-3.5 rounded-[14px] border border-solid border-gold bg-white p-5"
    >
      <b>🔑 صلاحيات {member.name}</b>
      <p className={`mt-0 text-muted ${SMALL}`}>
        الترينر دايمًا بيشوف طلابه: الواجبات والتسجيلات والرسايل والامتحانات وسيشن الكلام. اختار اللي يزيد عليهم.
        الإعدادات ومفاتيح التصحيح والترينرز والتوقيع وباسورد الأدمن ليك إنت بس.
      </p>
      <div className="mt-1.5 mb-2.5 flex flex-wrap items-center gap-1.5">
        <span className={`text-muted ${SMALL}`}>دور جاهز:</span>
        {ROLES.map(([role, name]) => (
          <AppButton
            key={role}
            variant="soft"
            data-preset={role}
            onClick={() => {
              setAllowed(member.presets?.[role] ?? []);
              host.notify("اتعلّم على صلاحيات الدور ده. راجعها ودوس «احفظ الصلاحيات».", true);
            }}
          >
            {name}
          </AppButton>
        ))}
      </div>
      <div className="grid">
        {Object.entries(member.catalog ?? {}).map(([permission, name]) => (
          <Check
            key={permission}
            data-pk={permission}
            checked={allowed.includes(permission)}
            onChange={({ target }) =>
              setAllowed(target.checked ? [...allowed, permission] : allowed.filter((one) => one !== permission))
            }
          >
            {name}
          </Check>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <AppButton variant="navy" data-psave={member.id} onClick={save}>
          احفظ الصلاحيات
        </AppButton>
        <AppButton variant="soft" data-pclose onClick={() => onClose(false)}>
          قفل
        </AppButton>
        <span className={`text-muted ${SMALL}`}>بتشتغل من أول ما الترينر يفتح الصفحة تاني.</span>
      </div>
    </div>
  );
}

interface Clash {
  id: number;
  name?: string;
  role: string;
}
/** For a new member, or for the one that is changed. */
function MemberForm({
  host,
  member,
  onDone,
}: {
  host: AdminHost;
  member: Member | undefined;
  onDone: (saved: boolean) => void;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState<Note>();
  /** The number or the address belongs to a student. */
  const [clash, setClash] = useState<Clash>();
  async function send(extra: object, done: string) {
    const fields = form.current ? Object.fromEntries(new FormData(form.current)) : {};
    const result = await host.send<{ clash?: Clash }>("trainers", { ...fields, ...extra });
    setNote({ ...noteOf(result, done), ...(!result.ok && !result.error && { text: "حصلت مشكلة" }) });
    setClash(!result.ok && result.clash?.role === "student" ? result.clash : undefined);
    if (result.ok) onDone(true);
  }
  const student = clash?.name || "الطالب";
  return (
    <AppCard id="tcard" className="mt-3.5">
      <form
        ref={form}
        onSubmit={(event) => {
          event.preventDefault();
          void send(member ? { edit: member.id } : {}, member ? "اتحفظ ✓" : "اتضاف ✓");
        }}
      >
        <b id="ttl">{member ? `✏️ تعديل الترينر: ${member.name}` : "+ ترينر جديد"}</b>
        <div className={`mt-2 ${TWO}`}>
          <input
            id="tn"
            name="name"
            aria-label="الاسم"
            placeholder="الاسم"
            defaultValue={member?.name}
            // biome-ignore lint/a11y/noAutofocus: the form was opened to change this member
            autoFocus={!!member}
            className={appInput}
          />
          <input
            id="tp"
            name="phone"
            type="tel"
            aria-label="رقم الموبايل"
            placeholder="رقم الموبايل"
            defaultValue={member?.phone ?? ""}
            className={`${appInput} font-latin`}
          />
          <input
            id="te"
            name="email"
            aria-label="الإيميل"
            placeholder="الإيميل"
            defaultValue={member?.email}
            className={`${appInput} font-latin`}
          />
          <input
            id="tpw"
            name="password"
            autoComplete="new-password"
            aria-label="الباسورد"
            placeholder={member ? "باسورد جديد (سيبه فاضي لو مش عاوز تغيّره)" : "باسورد (10 حروف على الأقل)"}
            className={appInput}
          />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <AppButton variant="navy" id="tadd" type="submit">
            {member ? "احفظ التعديل" : "أضف"}
          </AppButton>
          {member && (
            <AppButton variant="soft" id="tcan" onClick={() => onDone(false)}>
              رجوع لإضافة ترينر جديد
            </AppButton>
          )}
          <Notice id="tm" note={note} />
          {clash && (
            <AppButton
              variant="soft"
              id="tpro"
              onClick={async () => {
                if (await host.ask(`حساب «${student}» هيبقى ترينر ومش هيقدر يدخل كطالب تاني. موافق؟`))
                  await send({ promote: clash.id }, "بقى ترينر ✓");
              }}
            >
              حوّل حساب «{student}» لترينر بالبيانات دي
            </AppButton>
          )}
        </div>
      </form>
    </AppCard>
  );
}

export function TeamPage({ host, start }: { host: AdminHost; start: Member[] }) {
  const [members, refresh] = useLoaded(host, "trainers", start);
  const [allowing, setAllowing] = useState<Member>();
  const [editing, setEditing] = useState<Member>();
  /** A new number brings an empty form. */
  const [form, setForm] = useState(0);
  const stop = async ({ id, students }: Member) => {
    const left = students
      ? `\nعنده ${students} طالب: واجباتهم ورسايلهم هتظهر لباقي الترينرز ولحد ما تختارلهم ترينر جديد من «الطلاب».`
      : "";
    if (!(await host.ask(`توقف الترينر ده؟ مش هيقدر يدخل لحد ما تشغّله تاني.${left}`))) return;
    await host.send("trainers", { delete: id });
    await refresh();
  };
  return (
    <>
      <h2>الترينرز وفريق الإدارة</h2>
      <p className="text-muted">
        الترينر أو مساعد الإدارة بيدخل من نفس صفحة الأدمن بالإيميل والباسورد. الترينر بيشوف طلابه بس. لمساعد إدارة
        (مراجعة مدفوعات، دعم، محتوى…) ضيفه هنا وادّيله دور جاهز من «🔑 الصلاحيات»: مش بيظهر للطلاب كترينر، ومش بياخد
        صلاحيات الأدمن (الإعدادات، المفاتيح، الفريق، الحذف النهائي) أبدًا.
      </p>
      <Table head={["الاسم", "الإيميل", "الرقم", "طلاب", "الحالة", ""]} empty="مفيش ترينرز.">
        {members.map((member) => (
          <TableRow key={member.id}>
            <Cell label="الاسم">{member.name}</Cell>
            <Cell label="الإيميل" german>
              <Address>{member.email}</Address>
            </Cell>
            <Cell label="الرقم" german>
              {member.phone}
            </Cell>
            <Cell label="طلاب">{member.students}</Cell>
            <Cell label="الحالة">{member.status === "active" ? "✅ شغال" : "⛔ موقوف"}</Cell>
            <Cell>
              <div className="flex gap-1 max-[701px]:flex-wrap">
                <AppButton
                  variant="soft"
                  data-tedit={member.id}
                  onClick={() => {
                    setEditing(member);
                    setForm(form + 1);
                  }}
                >
                  تعديل
                </AppButton>
                <AppButton variant="soft" data-tperm={member.id} onClick={() => setAllowing(member)}>
                  🔑 الصلاحيات ({member.perms?.length ?? 0})
                </AppButton>
                {member.status === "active" ? (
                  <AppButton variant="soft" data-tdel={member.id} onClick={() => stop(member)}>
                    إيقاف
                  </AppButton>
                ) : (
                  <AppButton
                    variant="navy"
                    data-ton={member.id}
                    onClick={async () => {
                      await host.send("trainers", { activate: member.id });
                      await refresh();
                    }}
                  >
                    تشغيل
                  </AppButton>
                )}
              </div>
            </Cell>
          </TableRow>
        ))}
      </Table>
      {allowing && (
        <Permissions
          key={allowing.id}
          host={host}
          member={allowing}
          onClose={(saved) => {
            setAllowing(undefined);
            if (saved) void refresh();
          }}
        />
      )}
      <MemberForm
        key={form}
        host={host}
        member={editing}
        onDone={(saved) => {
          if (saved) void refresh();
          // after an addition the note stays until the next one is written
          if (saved && !editing) return;
          setEditing(undefined);
          setForm(form + 1);
        }}
      />
    </>
  );
}
