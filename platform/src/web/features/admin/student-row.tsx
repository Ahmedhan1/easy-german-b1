import { memo, type ReactNode, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appButton } from "../../app/ui";
import { whatsappLink } from "../../lib/whatsapp";
import { German } from "../student/parts";
import { Address, Cell, cairoTime, SMALL, TableRow } from "./kit";
import { StudentCourse } from "./student-course";
import { DeleteButton, StudentEdit } from "./student-edit";
import { TrainerChoice } from "./student-subscription";
import { isTest, learnedText, levelsOf, type Student, type StudentList, searchText } from "./students";

const STATES: Record<string, string> = {
  pending: "⏳ مستني التفعيل",
  active: "✅ شغال",
  paused: "⏸ موقوف",
  blocked: "⛔ محظور",
  archived: "📦 في الأرشيف",
};

const Line = ({ children }: { children: ReactNode }) => <div className={SMALL}>{children}</div>;

const Person = ({ student }: { student: Student }) => {
  const { name, phone, email, email_verified, is_test } = student;
  return (
    <>
      {isTest(student) && (
        <span
          title={is_test ? "متعلّم عليه حساب تجربة" : "شكله حساب تجربة (إيميل example أو اسم test)"}
          className={`me-1 rounded-md px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy ${is_test ? "bg-[#ffe9c7]" : "bg-[#eceff5]"}`}
        >
          🧪 {is_test ? "تجربة" : "شكله تجربة؟"}
        </span>
      )}
      <b>{name}</b>
      <Line>
        <German>{phone}</German>
      </Line>
      {email && (
        <Line>
          <span className="text-muted">
            <German>
              <Address>{email}</Address>
            </German>{" "}
            {email_verified ? (
              <span title="الإيميل متأكد" className="text-[#16834f]">
                ✓
              </span>
            ) : (
              "(مش متأكد)"
            )}
          </span>
        </Line>
      )}
      {phone && (
        <a href={whatsappLink(phone, "")} target="_blank" rel="noopener" className={appButton("whatsapp")}>
          واتساب
        </a>
      )}
    </>
  );
};

const Family = ({ student }: { student: Student }) => {
  const { fam_kind, fam_age, fam_login, fam_parents, fam_children } = student;
  return (
    <>
      {fam_kind === "child" && (
        <>
          <Line>👧 حساب طفل{fam_age ? ` · ${fam_age} سنة` : ""}</Line>
          <Line>
            اسم الدخول: <bdi dir="ltr">{fam_login}</bdi>
          </Line>
        </>
      )}
      {fam_kind === "parent" && <Line>👪 ولي أمر</Line>}
      {fam_parents && (
        <Line>
          ولي الأمر: <bdi>{fam_parents}</bdi>
        </Line>
      )}
      {fam_children && (
        <Line>
          الأطفال: <bdi>{fam_children}</bdi>
        </Line>
      )}
    </>
  );
};

function Activity({ host, student }: { host: AdminHost; student: Student }) {
  const { id, name, pts, subs, book_ex, unread, last_seen, learn } = student;
  const [course, setCourse] = useState(false);
  const learned = learnedText(learn);
  return (
    <>
      <div className="mb-1.5 flex flex-wrap gap-1.5">
        <AppButton
          variant="gold"
          data-desk1={id}
          aria-label={`صفحته: ${name}`}
          onClick={() => host.open("student", id, "day")}
        >
          🏠 صفحته
        </AppButton>
        <AppButton
          variant="navy"
          data-sfile={id}
          aria-label={`ملفه وإجاباته: ${name}`}
          onClick={() => host.open("studentFile", id)}
        >
          📂 ملفه وإجاباته
        </AppButton>
      </div>
      <Line>⭐ {pts} نقطة</Line>
      <Line>📝 {subs} واجب</Line>
      {student.levels && student.status === "active" && (
        <div className="my-1">
          <AppButton variant="soft" data-course={id} aria-expanded={course} onClick={() => setCourse(!course)}>
            📈 تقدّم الكورس
          </AppButton>
          {course && <StudentCourse host={host} id={id} />}
        </div>
      )}
      {book_ex > 0 && <Line>📚 {book_ex} تمرين في الكتب</Line>}
      {learned && (
        <div className={SMALL} title="منطقة التعلّم: قراءة / اختبارات (متوسط) / كتابة / فيديوهات / كلمات">
          {learned}
        </div>
      )}
      {unread > 0 && <Line>💬 {unread} رسالة جديدة</Line>}
      <Line>آخر دخول: {cairoTime(last_seen) || "—"}</Line>
    </>
  );
}

const TrainerCell = (props: { host: AdminHost; student: Student; list: StudentList; onChanged: () => void }) => {
  const [trainer, setTrainer] = useState(String(props.student.trainer_id ?? ""));
  return <TrainerChoice {...props} value={trainer} onChange={setTrainer} onSaved={props.onChanged} />;
};

/** A student in the list. There can be hundreds, so what is folded away is only made when it is opened. */
export const StudentRow = memo(function StudentRow({
  host,
  student,
  list,
  hidden,
  onChanged,
}: {
  host: AdminHost;
  student: Student;
  list: StudentList;
  hidden: boolean;
  onChanged: () => void;
}) {
  const { status, trainer_name, lic_key, current_level, start, end, sessions_total } = student;
  const [editing, setEditing] = useState(false);
  const mayEdit = host.may("manage_students");
  return (
    <TableRow hidden={hidden} data-q={searchText(student)}>
      <Cell label="الطالب">
        <Person student={student} />
      </Cell>
      <Cell label="الحالة">
        {STATES[status] ?? status}
        <Family student={student} />
        <Line>{trainer_name ? `👤 ${trainer_name}` : <span className="text-[#d7263d]">⚠️ بدون ترينر</span>}</Line>
        {lic_key && (
          <Line>
            🔑 <German>{lic_key}</German>
          </Line>
        )}
      </Cell>
      <Cell label="الاشتراك">
        {student.levels ? (
          <>
            <b className="font-latin">{levelsOf(student).join(" → ")}</b>
            <div>
              الحالي: <b className="font-latin">{current_level}</b>
            </div>
            <Line>
              {cairoTime(start)} → {cairoTime(end)}
            </Line>
            <Line>
              {student.package} · {sessions_total} سيشن
            </Line>
          </>
        ) : (
          "—"
        )}
      </Cell>
      <Cell wide label="نشاط">
        <Activity host={host} student={student} />
      </Cell>
      <Cell wide label={mayEdit ? "تفعيل / تعديل" : host.may("assign_students") ? "الترينر" : ""}>
        {mayEdit ? (
          <>
            <details open={editing} onToggle={({ currentTarget }) => setEditing(currentTarget.open)}>
              <summary className={`btn ${appButton("soft")}`}>{status === "active" ? "تعديل" : "تفعيل"}</summary>
              {editing && (
                <StudentEdit
                  host={host}
                  student={student}
                  list={list}
                  onDone={() => {
                    setEditing(false);
                    onChanged();
                  }}
                  onChanged={onChanged}
                />
              )}
            </details>
            {host.isAdmin && <DeleteButton host={host} student={student} onDone={onChanged} />}
          </>
        ) : (
          host.may("assign_students") && <TrainerCell host={host} student={student} list={list} onChanged={onChanged} />
        )}
      </Cell>
    </TableRow>
  );
});
