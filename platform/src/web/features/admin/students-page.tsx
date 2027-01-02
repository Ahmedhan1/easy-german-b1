import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { SMALL, Table } from "./kit";
import { SignInAsks } from "./sign-in-links";
import { StudentRow } from "./student-row";
import { type AuditEntry, AuditLog, NewStudent, StudentExport } from "./student-tools";
import { isOfKind, type Kind, matcher, type StudentList } from "./students";

const KINDS: [Kind, string][] = [
  ["all", "الكل"],
  ["trial", "تجربة مجانية / مش مشترك"],
  ["active", "مشترك"],
  ["test", "🧪 حسابات تجربة"],
];
const MOST = 1500;

interface Query {
  archived: boolean;
  /** What the server looked for, among all students. */
  find: string;
  /** At most so many, the newest first. */
  many: number;
}
export const NEWEST: Query = { archived: false, find: "", many: 300 };
export const studentsPath = ({ archived, find, many }: Query) =>
  `students?${new URLSearchParams({ n: String(many), ...(archived && { archived: "1" }), ...(find && { q: find }) })}`;

export function StudentsPage({ host, start }: { host: AdminHost; start: StudentList }) {
  const [list, setList] = useState(start);
  const [query, setQuery] = useState(NEWEST);
  const [text, setText] = useState("");
  const [kind, setKind] = useState<Kind>("all");
  const [entries, setEntries] = useState<AuditEntry[]>();
  const shown = useRef(query);
  const last = useRef(0);

  const read = useCallback(
    async (change: Partial<Query> = {}) => {
      const next = { ...shown.current, ...change };
      const own = ++last.current;
      // a lost connection was reported; what is there stays
      const answer = await host.load<StudentList>(studentsPath(next)).catch(() => undefined);
      if (!answer || own !== last.current) return;
      shown.current = next;
      setQuery(next);
      setList(answer);
    },
    [host],
  );
  const refresh = useCallback(() => void read(), [read]);

  const { archived, find, many } = query;
  const search = text.trim();
  const visible = useMemo(() => {
    const matches = matcher(search);
    return new Set(list.students.filter((one) => matches(one) && isOfKind(one, kind)).map(({ id }) => id));
  }, [list, search, kind]);
  // the page holds the newest ones, the server looks through all of them
  const isPart = list.total > list.students.length || !!find;
  const canFindMore = isPart && search !== find;
  const mustFindMore = canFindMore && (search ? !visible.size : true);
  useEffect(() => {
    if (!mustFindMore) return;
    const timer = setTimeout(() => void read({ find: search }), 600);
    return () => clearTimeout(timer);
  }, [mustFindMore, search, read]);

  const showArchive = () => {
    setText("");
    setKind("all");
    void read({ ...NEWEST, archived: !archived });
  };
  return (
    <>
      <h2>{archived ? "📦 أرشيف الطلاب" : "الطلاب"}</h2>
      <p className="text-muted">
        الطالب بيعمل حساب من الموقع، وإنت بتفعّله هنا بعد الدفع: تختار المستويات والترينر والمدة، و
        <b>كود الكتب بيتعمل لوحده</b>. حسابات التجربة: علّم عليها 🧪، وبعدين أرشفها أو امسحها نهائي بزرار 🗑 (للأدمن بس).
      </p>
      {host.may("manage_students") && !archived && <NewStudent host={host} onCreated={refresh} />}
      {!archived && <SignInAsks host={host} />}
      <AppCard className="mb-2.5 flex flex-wrap items-center gap-2">
        <input
          id="flt"
          aria-label="بحث بالاسم أو الرقم أو الإيميل"
          placeholder="بحث بالاسم أو الرقم أو الإيميل…"
          value={text}
          onChange={({ target }) => setText(target.value)}
          onKeyDown={({ key }) => key === "Enter" && canFindMore && void read({ find: search })}
          className={`${appInput} max-w-70`}
        />
        {canFindMore && !mustFindMore && (
          <AppButton variant="navy" id="stA" onClick={() => read({ find: search })}>
            🔎 دوّر في كل الطلاب
          </AppButton>
        )}
        <span id="stN" role="status" className={`text-muted ${SMALL}`}>
          {list.students.length} من {list.total} طالب
        </span>
        {KINDS.map(([one, name]) => (
          <AppButton
            key={one}
            variant={one === kind ? "navy" : "soft"}
            data-sk={one}
            aria-pressed={one === kind}
            onClick={() => setKind(one)}
          >
            {name}
          </AppButton>
        ))}
        <AppButton variant="soft" data-arch={archived ? "" : "1"} onClick={showArchive}>
          {archived ? "↩ الطلاب" : "📦 الأرشيف"}
        </AppButton>
        {host.may("export") && <StudentExport host={host} />}
        {host.isAdmin && (
          <AppButton
            variant="soft"
            id="audB"
            onClick={async () => {
              const audit = await host.load<{ rows: AuditEntry[] }>("audit").catch(() => undefined);
              if (audit) setEntries(audit.rows);
            }}
          >
            🧾 سجل العمليات
          </AppButton>
        )}
      </AppCard>
      <div id="audBox">{entries && <AuditLog entries={entries} />}</div>
      <Table
        id="stT"
        head={[
          "الطالب",
          "الحالة",
          "الاشتراك",
          "نشاط",
          host.may("manage_students") ? "تفعيل / تعديل" : host.may("assign_students") ? "الترينر" : "",
        ]}
        empty="لسه مفيش طلاب."
      >
        {list.students.map((student) => (
          <StudentRow
            key={student.id}
            host={host}
            student={student}
            list={list}
            hidden={!visible.has(student.id)}
            onChanged={refresh}
          />
        ))}
      </Table>
      {list.total > list.students.length && many < MOST && (
        <p className="text-center">
          <AppButton variant="soft" id="stMore" onClick={() => read({ many: Math.min(MOST, many * 2) })}>
            اعرض طلاب أكتر ({list.total - list.students.length})
          </AppButton>
        </p>
      )}
    </>
  );
}
