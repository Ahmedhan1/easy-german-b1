import { useState } from "react";
import { dayName, shortMoment } from "../../../../shared/cairo";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appInput } from "../../../app/ui";
import { Cell, SMALL, Table, TableRow } from "../kit";
import { ago, counted } from "./count";
import {
  type Activity,
  activityOf,
  byAbsence,
  type FollowedStudent,
  type FollowList,
  followPath,
  lastDays,
  packageName,
} from "./follow";
import { MoreStudents } from "./more-students";

const WEEK = 7;
const BUSY = 4;
const NAMES: Record<Activity, string> = {
  on: "🟢 ذاكروا اليوم",
  mid: "🟡 لم يذاكروا اليوم بعد",
  off: "🔴 غائبون 3 أيام أو أكثر",
};
type Shown = "" | Activity | "grade";

function LastDays({ days, range }: { days: FollowedStudent["days"]; range: string[] }) {
  return (
    <span className="fwD inline-flex gap-[3px] [direction:ltr]">
      {range.map((day, place) => {
        const count = days[day]?.n ?? 0;
        const look = count >= BUSY ? "bg-[#1b7353] text-white" : count ? "bg-[#cdeedb] text-[#0b5f36]" : "bg-[#eef1f7]";
        return (
          <span
            key={day}
            title={`${dayName(day)}: ${count}`}
            className={`grid size-[22px] place-items-center rounded-md text-[12px] font-bold ${look} ${place === range.length - 1 ? "outline-2 outline-gold" : ""}`}
          >
            {count || ""}
          </span>
        );
      })}
    </span>
  );
}

function StudentRow({ host, student, list }: { host: AdminHost; student: FollowedStudent; list: FollowList }) {
  const { id, name, current_level, trainer, days, tot, to_grade, unread, next_session } = student;
  const today = days[list.today];
  const waiting = [
    to_grade > 0 && `📝 ${counted(to_grade, "homework")}`,
    unread > 0 && `💬 ${counted(unread, "message")}`,
    next_session && `👥 جلسة ${shortMoment(next_session)}`,
  ].filter((text) => typeof text === "string");
  return (
    <TableRow data-n={(name ?? "").toLowerCase()}>
      <Cell label="الطالب">
        <b>{name}</b>
        <br />
        <span className={`${SMALL} text-muted`}>
          {[packageName(student.package), current_level, trainer].filter(Boolean).join(" · ")}
        </span>
      </Cell>
      <Cell label="اليوم">
        {today ? (
          <>
            <span className="font-bold text-[#0a7a3d]">
              ✅ {today.n} {today.n > 10 ? "مهمة" : "مهام"}
            </span>
            {today.c > 0 && <span className={`${SMALL} block text-muted`}>متوسط {Math.round(today.s / today.c)}%</span>}
          </>
        ) : (
          <span className="text-muted">⏳ لسه</span>
        )}
      </Cell>
      <Cell label="آخر 7 أيام">
        <LastDays days={days} range={lastDays(list.today, WEEK)} />
      </Cell>
      <Cell label="من أول الاشتراك">
        {tot && (
          <div data-tot className={SMALL}>
            📘 {counted(tot.les, "lesson")} وتدريب
            <br />📤 {counted(tot.hw, "homework")}
            <br />📚 {counted(tot.ex, "exercise")} في الكتب
            {tot.kb > 0 && (
              <>
                <br />📗 {tot.kb} إجابة في Netzwerk
              </>
            )}
          </div>
        )}
      </Cell>
      <Cell label="آخر نشاط">
        {activityOf(student, list.today) === "off" && "🔴 "}
        {ago(student.last ?? student.last_seen)}
      </Cell>
      <Cell label="مطلوب منك">
        <div className={SMALL}>
          {waiting.map((text) => (
            <div key={text}>{text}</div>
          ))}
          {!waiting.length && "—"}
        </div>
      </Cell>
      <Cell>
        <div className="flex flex-wrap gap-1.5">
          <AppButton variant="navy" data-fu={id} onClick={() => host.open("followOne", id)}>
            افتح المتابعة
          </AppButton>
          <AppButton variant="soft" data-ff={id} onClick={() => host.open("studentFile", id)}>
            📂 ملفه وإجاباته
          </AppButton>
        </div>
      </Cell>
    </TableRow>
  );
}

/** The group that was chosen stays chosen when the trainer comes back from a student. */
let lastShown: Shown = "";

/** Who studied today and who did not, with the last days of everyone. */
export function FollowPage({ host, list: start }: { host: AdminHost; list: FollowList }) {
  const [list, setList] = useState(start);
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState(lastShown);
  const [search, setSearch] = useState("");
  const students = byAbsence(list);
  const { more } = list;
  async function loadMore() {
    setBusy(true);
    try {
      const next = await host.load<FollowList>(followPath(more));
      setList((all) => ({ ...next, students: [...all.students, ...(next.students ?? [])] }));
    } catch {
      // the page has said what went wrong; the button stays
    } finally {
      setBusy(false);
    }
  }
  const isIn = (group: Shown) => (student: FollowedStudent) =>
    group === "" || (group === "grade" ? student.to_grade > 0 : activityOf(student, list.today) === group);
  const groups: [group: Shown, name: string][] = [
    ["", "كل الطلاب المشتركين"],
    ["on", NAMES.on],
    ["mid", NAMES.mid],
    ["off", NAMES.off],
    ["grade", "📝 عندهم واجب ينتظر تصحيحك"],
  ];
  const wanted = search.trim().toLowerCase();
  const visible = students.filter(isIn(shown)).filter(({ name }) => (name ?? "").toLowerCase().includes(wanted));
  return (
    <>
      <h2>📈 متابعة الطلاب اليوم</h2>
      <p className="text-muted">
        مين ذاكر النهارده ومين لسه، وآخر نشاط لكل طالب. اضغط على الطالب عشان تشوف عمل إيه بالساعة، وإيه اللي ناقص،
        وتقرير الأسبوع والشهر.
      </p>
      <div className="fwK mb-3.5 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
        {groups.map(([group, name]) => (
          <button
            key={group}
            type="button"
            data-fw={group}
            aria-pressed={group === shown}
            onClick={() => {
              lastShown = group;
              setShown(group);
            }}
            className={`cursor-pointer rounded-[14px] border border-solid px-3.5 py-3 text-start text-[14px] text-ink ${group === shown ? "on border-navy bg-[#f3f6ff] ring-1 ring-navy" : "border-line bg-white"}`}
          >
            <b className="block text-[24px]">{students.filter(isIn(group)).length}</b>
            {name}
          </button>
        ))}
      </div>
      <div className="mb-2.5 max-w-90">
        <input
          id="fwQ"
          aria-label="ابحث بالاسم"
          placeholder="🔍 ابحث بالاسم"
          value={search}
          onChange={({ target }) => setSearch(target.value)}
          className={appInput}
        />
      </div>
      <Table
        id="fwT"
        head={["الطالب", "اليوم", "آخر 7 أيام", "من أول الاشتراك", "آخر نشاط", "مطلوب منك", ""]}
        empty={students.length ? "لا يوجد طلاب في هذه المجموعة." : "لا يوجد طلاب باشتراك فعّال حتى الآن."}
      >
        {visible.map((student) => (
          <StudentRow key={student.id} host={host} student={student} list={list} />
        ))}
      </Table>
      {more && <MoreStudents shown={list.students.length} busy={busy} onMore={loadMore} />}
    </>
  );
}
