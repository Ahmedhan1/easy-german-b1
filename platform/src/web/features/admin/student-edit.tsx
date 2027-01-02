import { type ReactNode, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appInput } from "../../app/ui";
import { LEVELS } from "./content";
import { Choices, SaveButton, SMALL } from "./kit";
import { SignInLinkButton } from "./sign-in-links";
import { changeStudent, SubscriptionForm } from "./student-subscription";
import type { Student, StudentList } from "./students";

/** What makes the server ask a second time before a student is deleted. */
interface Kept {
  sub: number;
  paid: number;
  certs: number;
}

/** Deletes a student with everything they did. Only for the owner; the word has to be typed. */
export function DeleteButton({ host, student, onDone }: { host: AdminHost; student: Student; onDone: () => void }) {
  const { id, name, phone, email } = student;
  async function erase() {
    const contact = [phone, email].filter(Boolean).join(" · ");
    const confirm = await host.askText(
      `⚠️ حذف نهائي\n\n${name}\n${contact}\n\nهيتمسح كل حاجة: التقدّم، الواجبات، التسجيلات، الرسايل، الحجوزات وكود الكتب. مفيش رجوع.\n\nاكتب كلمة: حذف`,
    );
    if (!confirm) return;
    const request = { id, action: "delete", confirm, name };
    let result = await host.send<{ need?: string; has?: Kept }>("students", request);
    if (result.need === "force" && result.has) {
      const { sub, paid, certs } = result.has;
      const kept = [
        sub && "اشتراك شغال",
        paid && `${paid} دفع متأكد (المبلغ والتاريخ بس هيفضلوا في الحسابات من غير اسمه)`,
        certs && `${certs} شهادة`,
      ].filter(Boolean);
      if (!(await host.ask(`«${name}» عليه:\n• ${kept.join("\n• ")}\n\nمتأكد إنك عايز تمسحه نهائي؟`))) return;
      result = await host.send("students", { ...request, force: true });
    }
    host.notify(result.ok ? `✓ «${name}» اتمسح نهائي` : `✗ ${result.error ?? ""}`, result.ok);
    if (result.ok) onDone();
  }
  return (
    <div className="mt-2">
      <AppButton variant="danger" data-del={id} onClick={erase}>
        🗑 مسح نهائي
      </AppButton>
    </div>
  );
}

const Buttons = ({ children }: { children: ReactNode }) => (
  <div className="mt-2 flex flex-wrap gap-1.5">{children}</div>
);

/** Everything the team can change about a student. */
export function StudentEdit({
  host,
  student,
  list,
  onDone,
  onChanged,
}: {
  host: AdminHost;
  student: Student;
  list: StudentList;
  /** The form can be closed. */
  onDone: () => void;
  onChanged: () => void;
}) {
  const { id, name, status, current_level } = student;
  const [note, setNote] = useState(student.note ?? "");
  const [toParents, setToParents] = useState("");
  const [opening, setOpening] = useState(false);
  const change = async (what: object, done?: string) => {
    if ((await changeStudent(host, id, what, done)).ok) onChanged();
  };
  const setStatus = (next: string) => change({ action: "status", status: next });
  async function setPassword() {
    const password = await host.askText("الباسورد الجديد (8 حروف على الأقل):", "password");
    if (password) await changeStudent(host, id, { action: "password", password }, "اتغير ✓ ابعته للطالب على واتساب.");
  }
  async function archive() {
    const question = `تأرشف «${name}»؟\nمش هيقدر يدخل، وكتبه هتتقفل، وهيختفي من القايمة. كل بياناته بتفضل وتقدر ترجّعه من «الأرشيف».`;
    if (await host.ask(question)) await change({ action: "archive" }, "✓ اتأرشف");
  }
  return (
    <div className="mt-2 min-w-[min(260px,100%)]">
      <SubscriptionForm host={host} student={student} list={list} onSaved={onDone} onChanged={onChanged} />
      {!!student.book_sync_fail && (
        <div className={`mt-1.5 rounded-[10px] bg-[#fff5f6] p-2.5 text-[#a3142a] ${SMALL}`}>
          ⚠️ الكتب ما اتفتحتش على موقع الكتب.{" "}
          <AppButton
            variant="soft"
            data-resync={id}
            disabled={opening}
            onClick={async () => {
              setOpening(true);
              await change({ action: "resync_books" }, "✓ الكتب اتفتحت. الاشتراك زي ما هو.");
              setOpening(false);
            }}
          >
            🔁 إعادة فتح الكتب
          </AppButton>
        </div>
      )}
      <Buttons>
        {status === "active" && (
          <AppButton variant="soft" data-st={id} onClick={() => setStatus("paused")}>
            إيقاف
          </AppButton>
        )}
        {status === "paused" && (
          <AppButton variant="soft" data-st={id} onClick={() => setStatus("active")}>
            رجوع
          </AppButton>
        )}
        <AppButton variant="soft" data-pw={id} onClick={setPassword}>
          باسورد جديد
        </AppButton>
        <SignInLinkButton host={host} id={id} />
        {current_level && (
          <div className="w-20">
            {" "}
            <Choices
              data-cl={id}
              aria-label="المستوى الحالي"
              choices={LEVELS.map((one) => [one, one])}
              value={current_level}
              onChange={({ target }) => change({ action: "level", level: target.value }, "✓ المستوى الحالي اتغير")}
            />
          </div>
        )}
      </Buttons>
      <textarea
        data-note={id}
        aria-label="ملاحظة"
        rows={2}
        placeholder="ملاحظة"
        value={note}
        onChange={({ target }) => setNote(target.value)}
        className={`${appInput} my-2`}
      />
      <SaveButton
        key={note}
        variant="soft"
        data-savenote={id}
        onSave={async () => (await changeStudent(host, id, { action: "note", note })).ok}
      >
        حفظ الملاحظة
      </SaveButton>
      <details className="mt-1.5">
        <summary className={`cursor-pointer ${SMALL}`}>👪 رسالة لولي الأمر</summary>
        <textarea
          data-pnote={id}
          aria-label="رسالة لولي الأمر"
          rows={2}
          maxLength={600}
          placeholder="تظهر في تقرير ولي الأمر وفي البريد الأسبوعي. احفظها فارغة لحذفها."
          value={toParents}
          onChange={({ target }) => setToParents(target.value)}
          className={`${appInput} my-2`}
        />
        <SaveButton
          key={toParents}
          variant="soft"
          data-savepnote={id}
          onSave={async () => (await changeStudent(host, id, { action: "parent_note", note: toParents })).ok}
        >
          حفظ رسالة ولي الأمر
        </SaveButton>
      </details>
      <div className="mt-2.5 border-0 border-t border-dashed border-line">
        <Buttons>
          <AppButton
            variant="soft"
            data-tst={id}
            onClick={() => change({ action: "test", value: student.is_test ? 0 : 1 }, "✓ اتحفظ")}
          >
            {student.is_test ? "مش حساب تجربة" : "🧪 علّم حساب تجربة"}
          </AppButton>
          {status === "archived" ? (
            <AppButton variant="soft" data-rst={id} onClick={() => change({ action: "restore" }, "✓ رجع")}>
              ↩ استرجاع من الأرشيف
            </AppButton>
          ) : (
            <AppButton variant="soft" data-arc={id} onClick={archive}>
              📦 أرشفة
            </AppButton>
          )}
        </Buttons>
      </div>
    </div>
  );
}
