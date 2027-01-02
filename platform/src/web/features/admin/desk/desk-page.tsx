import { useEffect, useState } from "react";
import { dayAndMonth, shortMoment } from "../../../../shared/cairo";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appInput } from "../../../app/ui";
import { stepIcon } from "../../day/step-icons";
import { German } from "../../student/parts";
import { openAsStudent } from "../open-as-student";
import { SignInAsks } from "../sign-in-links";
import { ago, counted } from "./count";
import { byUrgency, type Desk, type DeskStudent, GROUPS, type Group, nextStep } from "./desk";
import { MoreStudents } from "./more-students";
import { Tag } from "./parts";
import { achievementsOf, paceOf } from "./student";

const SEARCH_FROM = 9;
const EDGES = { do: "border-t-gold", late: "border-t-[#d93651]", ok: "border-t-[#1b7353]" };

function DaySteps({ day }: { day: NonNullable<DeskStudent["day"]> }) {
  return (
    <div role="img" aria-label="خطوات اليوم" className="dkS flex flex-wrap gap-1.5">
      {day.steps.map(({ k, t, ok }, place) => {
        const Icon = stepIcon(k);
        return (
          <span
            key={place}
            title={t}
            className={`inline-flex items-center gap-1 rounded-[10px] border border-solid px-2 py-1 text-[14px] ${ok ? "k border-[#a9dbbe] bg-[#e3f6ea]" : "border-[#dce3ef] bg-white"}`}
          >
            <Icon className="size-4.5" />
            {ok && "✓"}
          </span>
        );
      })}
    </div>
  );
}

function StudentCard({ host, student }: { host: AdminHost; student: DeskStudent }) {
  const { id, name, level, trainer, day, sum, tasks, sessions } = student;
  const next = nextStep(student);
  const isAhead = student.start !== null && Date.parse(student.start) > Date.now();
  const pace =
    day &&
    paceOf(
      { ...day, isFinished: day.end },
      isAhead && student.start ? { inWords: dayAndMonth(student.start) } : undefined,
    );
  const state = next.isDue ? "do" : pace?.tone === "bad" || pace?.tone === "attention" ? "late" : "ok";
  const back = tasks.filter(({ done }) => done).length;
  const waiting = tasks.length - back;
  return (
    <article
      data-id={id}
      className={`dkC ${state} flex flex-col gap-2 rounded-[18px] border border-t-[5px] border-solid border-line bg-white px-4 py-3.5 ${EDGES[state]}`}
    >
      <div>
        <h3 className="m-0 text-[18px] wrap-anywhere">{name}</h3>
        <span className="text-[14px] leading-[1.7] text-[#5a6785]">
          {level}
          {!trainer ? (
            <>
              {" "}
              · <b className="text-[#a3172e]">من غير مدرّب</b>
            </>
          ) : (
            host.isAdmin && ` · المدرّب: ${trainer}`
          )}{" "}
          · آخر نشاط {ago(student.last ?? student.seen)}
        </span>
      </div>
      {day && pace ? (
        <>
          <div>
            <b>
              اليوم {day.n} من {day.N} <German>{day.lv}</German>
            </b>{" "}
            <Tag tone={pace.tone}>{pace.text}</Tag>
            <br />
            <span className="text-[14px] leading-[1.7] text-[#5a6785]">{day.title}</span>
          </div>
          <DaySteps day={day} />
        </>
      ) : (
        <span className="text-[14px] text-[#5a6785]">باقته من غير خطة يومية.</span>
      )}
      {sum && (
        <div data-sum className="text-[14px] leading-[1.7] text-[#5a6785]">
          من الأول:{" "}
          {achievementsOf(sum).map(({ icon, value, text }, place) => (
            <span key={text}>
              {place > 0 && " · "}
              {icon} <b>{value}</b> {text}
            </span>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-x-1.5">
        {student.to_grade > 0 && <Tag tone="attention">📝 {student.to_grade} للتصحيح</Tag>}
        {student.exams > 0 && <Tag tone="attention">🏆 امتحان مستني</Tag>}
        {student.unread > 0 && <Tag tone="attention">💬 {counted(student.unread, "message")}</Tag>}
        {back > 0 && <Tag tone="attention">📌 خلّص {back} مهمة</Tag>}
        {waiting > 0 && <Tag>📌 {waiting} مهمة عنده</Tag>}
        {student.redo > 0 && <Tag>🔁 {student.redo} بيعدّله</Tag>}
        {student.next_session && <Tag>🎥 {shortMoment(student.next_session)}</Tag>}
        {sessions[1] ? (
          <Tag>
            الحصص {sessions[0]}/{sessions[1]}
          </Tag>
        ) : null}
      </div>
      <div className="go mt-auto flex flex-wrap gap-2">
        <div className="grid flex-[1_1_150px]">
          <AppButton
            variant={next.isDue ? "gold" : "navy"}
            data-op={`${id}/${next.tab}`}
            onClick={() => host.open("student", id, next.tab)}
          >
            {next.text}
          </AppButton>
        </div>
        {next.tab !== "day" && (
          <AppButton variant="soft" data-op={`${id}/day`} onClick={() => host.open("student", id, "day")}>
            صفحته
          </AppButton>
        )}
        <AppButton
          variant="soft"
          data-see={id}
          title="افتح المنصة زي ما الطالب شايفها"
          onClick={() => openAsStudent(host, id, "#home")}
        >
          👀 منصته
        </AppButton>
      </div>
    </article>
  );
}

/** So many students are loaded without being asked for: every part of the list is one more question to the server. */
const CARDS_AT_ONCE = 300;

/** The group that was chosen stays chosen when the trainer comes back from a student. */
let lastGroup: Group = "";

/** Every student as one card with the one next thing to do. */
export function DeskPage({ host, start }: { host: AdminHost; start: Desk }) {
  const [students, setStudents] = useState(start.students);
  const [group, setGroup] = useState(lastGroup);
  const [search, setSearch] = useState("");
  const [following, setFollowing] = useState(start.more);
  const [wantedCards, setWantedCards] = useState(CARDS_AT_ONCE);
  // the first cards are on the screen; the rest of this part follow without holding them up
  useEffect(() => {
    if (!following || following >= wantedCards) return;
    let isLeft = false;
    host
      .load<Desk>(`desk?o=${following}`)
      .then((page) => {
        if (isLeft) return;
        setStudents((all) => [...all, ...(page.students ?? [])]);
        setFollowing(page.more);
      })
      .catch(() => {
        // the lost connection was reported by the page
        if (!isLeft) setWantedCards(following);
      });
    return () => {
      isLeft = true;
    };
  }, [host, following, wantedCards]);

  const names = Object.keys(GROUPS) as Group[];
  const total = (key: "to_grade" | "unread") => students.reduce((sum, student) => sum + (student[key] || 0), 0);
  const [toMark, unread] = [total("to_grade"), total("unread")];
  const wanted = search.trim().toLowerCase();
  const shown = byUrgency(
    students.filter((student) => GROUPS[group].has(student) && (student.name ?? "").toLowerCase().includes(wanted)),
  );
  return (
    <>
      <h2>🏠 شغلي النهارده</h2>
      <p className="text-muted">
        كل طالب في كارت: هو في أنهي يوم من خطته، عمل إيه النهارده، وإيه اللي مستنيه منك. ابدأ من أول كارت ودوس على
        الزرار الأصفر.
      </p>
      <SignInAsks host={host} />
      <div className="mb-2.5 flex flex-wrap gap-2">
        <Tag tone={toMark ? "attention" : "good"}>📝 {toMark ? `${toMark} للتصحيح` : "مفيش تصحيح مستني"}</Tag>
        <Tag tone={unread ? "attention" : "good"}>💬 {unread ? `${unread} رسالة جديدة` : "مفيش رسايل جديدة"}</Tag>
      </div>
      <fieldset className="m-0 mb-3.5 flex flex-wrap items-center gap-2 border-0 p-0" aria-label="اعرض">
        {names.map((name) => (
          <AppButton
            key={name}
            variant={name === group ? "navy" : "soft"}
            aria-pressed={name === group}
            data-f={name}
            onClick={() => {
              lastGroup = name;
              setGroup(name);
            }}
          >
            {GROUPS[name].name} ({students.filter((student) => GROUPS[name].has(student)).length})
          </AppButton>
        ))}
        {students.length >= SEARCH_FROM && (
          <div className="w-55">
            <input
              id="dkS"
              aria-label="ابحث بالاسم"
              placeholder="🔍 ابحث بالاسم"
              value={search}
              onChange={({ target }) => setSearch(target.value)}
              className={appInput}
            />
          </div>
        )}
      </fieldset>
      <div className="dkG grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-3.5 max-[861px]:grid-cols-1">
        {shown.map((student) => (
          <StudentCard key={student.id} host={host} student={student} />
        ))}
        {!shown.length && (
          <p className="card m-0 rounded-[14px] bg-white p-5">
            {students.length ? "مفيش طلاب هنا." : "لسه مفيش طلاب باشتراك شغّال."}
          </p>
        )}
      </div>
      {following && (
        <MoreStudents
          shown={students.length}
          busy={following < wantedCards}
          onMore={() => setWantedCards(following + CARDS_AT_ONCE)}
        />
      )}
    </>
  );
}
