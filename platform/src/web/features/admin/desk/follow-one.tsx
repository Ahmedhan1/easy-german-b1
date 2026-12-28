import { useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appButton } from "../../../app/ui";
import { whatsappLink } from "../../../lib/whatsapp";
import { dayName, hourOf } from "../cairo";
import { Cell, SMALL, Summary, Table, TableRow } from "../kit";
import { Loaded } from "../loaded";
import { usePrintable } from "../print";
import { ago, counted } from "./count";
import {
  eventName,
  eventResult,
  type Followed,
  type FollowUp,
  followUp,
  GOOD,
  kindOf,
  PERIODS,
  packageName,
  periodName,
  reportText,
  type StudyEvent,
} from "./follow";
import { nextSession, type TrainerBook } from "./trainer-book";
import { NextSessionCard } from "./trainer-book-page";

export const CARD = "card rounded-[14px] bg-white p-5 max-[900px]:p-4 print:break-inside-avoid";
const KIDS_UNITS = 24;
const FIRST_OPEN = 12;
const FIRST_LATE = 6;
const OPEN_DAYS = 3;

export const Score = ({ children }: { children: number | null | undefined }) =>
  children == null ? null : <b className={children >= GOOD ? "text-[#0a7a3d]" : "text-[#b45309]"}>{children}%</b>;

const Events = ({ events, course }: { events: StudyEvent[]; course: Followed["course"] }) => (
  <ul className="fwL m-0 list-none p-0">
    {events.map((event, place) => {
      const [icon, kind] = kindOf(event.k);
      const name = eventName(event, course);
      const { text, score } = eventResult(event);
      return (
        <li key={place} className="flex items-baseline gap-2.5 border-0 border-b border-dashed border-line py-2">
          <time dateTime={event.at} className={`${SMALL} whitespace-nowrap text-muted`}>
            {hourOf(event.at)}
          </time>
          <span className="min-w-0 flex-1">
            {icon} {kind}
            {name && (
              <>
                {" "}
                · <bdi lang="de">{name}</bdi>
              </>
            )}
          </span>
          <span className={SMALL}>
            {text}
            <Score>{score}</Score>
          </span>
        </li>
      );
    })}
  </ul>
);

function StillOpen({ followed, figures }: { followed: Followed; figures: FollowUp }) {
  const { open, week } = figures;
  const late = followed.hw.slice(0, FIRST_LATE);
  return (
    <div className={CARD} id="fwOpen">
      <h3 className="mt-0">⏳ لسه عليه{week !== undefined && ` (أسبوع ${week} من الكورس)`}</h3>
      {open.length ? (
        <ul className="m-0 list-none p-0">
          {open.slice(0, FIRST_OPEN).map(({ k, id, t, st, g, best }) => {
            const score = g ?? best;
            const state = { wait: "ينتظر التصحيح", redo: "مطلوب تعديل" }[st];
            return (
              <li
                key={`${k}/${id}`}
                className="flex items-baseline gap-2.5 border-0 border-b border-dashed border-line py-2"
              >
                <span>⬜</span>
                <span className="min-w-0 flex-1">
                  {kindOf(k)[1]} · <bdi lang="de">{t}</bdi>
                </span>
                <span className={`${SMALL} text-muted`}>
                  {state ?? (score == null ? "لم يبدأ" : `آخر درجة ${score}%`)}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-muted">
          {followed.kids ? "تابع الوحدات في كورس الأطفال." : "لا شيء متبقٍّ في هذا المستوى 🎉"}
        </p>
      )}
      {late.length > 0 && (
        <p className={`${SMALL} mb-0 text-[#b91c1c]`}>
          <b>واجبات متأخرة:</b> <bdi lang="de">{late.join(" · ")}</bdi>
        </p>
      )}
    </div>
  );
}

function Bars({ figures }: { figures: FollowUp }) {
  const { range, byDay, active, span } = figures;
  const counts = range.map((day) => byDay.get(day)?.length ?? 0);
  const most = Math.max(1, ...counts);
  const width = 100 / range.length;
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={`${counted(active, "day")} مذاكرة من ${span}`}
      className="fwBar block h-[90px] w-full"
    >
      {range.map((day, place) => {
        const count = counts[place] ?? 0;
        const height = count ? Math.max(8, (count / most) * 100) : 3;
        return (
          <rect
            key={day}
            x={place * width}
            y={100 - height}
            width={width * 0.85}
            height={height}
            className={count ? "fill-[#57be82]" : "fill-[#e6eaf2]"}
          >
            <title>{`${dayName(day)}: ${count}`}</title>
          </rect>
        );
      })}
    </svg>
  );
}

function NextBookSession({ host, followed }: { host: AdminHost; followed: Followed }) {
  if (!followed.vols.length) return null;
  return (
    <Loaded<TrainerBook> host={host} path="trainer-book" wait="">
      {(book) => {
        const next = nextSession(book, followed.vols, { held: followed.sessions_used });
        return (
          next && (
            <div className={`${CARD} mb-3.5 print:hidden`} id="fwBook">
              <NextSessionCard host={host} book={book} next={next} subscription={followed.pkg} />
            </div>
          )
        );
      }}
    </Loaded>
  );
}

function figureList(followed: Followed, figures: FollowUp): [value: string | number, name: string][] {
  const { steps, active, span, streak, lessons, exercises, average, homework, sessions, course } = figures;
  const list: [value: string | number, name: string][] = [
    [`${active}/${span}`, "أيام المذاكرة"],
    [streak, "أيام متتالية"],
    [lessons, "دروس وتدريبات"],
    [exercises, "تمارين محلولة في الكتب"],
    [average === null ? "—" : `${average}%`, "متوسط الدرجات"],
    [homework, "واجبات مسلّمة"],
    [`${sessions}/${followed.sessions_total || 0}`, "حصص تمت"],
  ];
  if (steps) list.unshift([`${steps.share}%`, `من خطته لحد دلوقتي (${steps.done} من ${counted(steps.all, "step")})`]);
  if (course) {
    const share = Math.round((course.done / course.all) * 100);
    list.push([`${course.done}/${course.all}`, `دروس كورس ${followed.level} كله (${share}%)`]);
  } else if (followed.kids) list.push([`${Object.keys(followed.kids).length}/${KIDS_UNITS}`, "وحدات بدأها"]);
  return list;
}

function Report({
  host,
  followed,
  days,
  onDays,
  onFile,
}: {
  host: AdminHost;
  followed: Followed;
  days: number;
  onDays: (days: number) => void;
  onFile: () => void;
}) {
  usePrintable();
  const [isPrinting, setPrinting] = useState(false);
  const { user, pkg, level, end, course } = followed;
  const figures = followUp(followed, days);
  const report = reportText(followed, figures, days);
  const today = figures.byDay.get(figures.today) ?? [];
  const timeline = [...figures.byDay].sort(([one], [other]) => other.localeCompare(one));
  async function copy() {
    try {
      await navigator.clipboard.writeText(report);
      host.notify("التقرير اتنسخ ✓", true);
    } catch {
      host.notify("✗ النسخ مشتغلش، حدّد النص وانسخه", false);
    }
  }
  function print() {
    // on paper every day is open
    setPrinting(true);
    setTimeout(() => window.print());
  }
  return (
    <>
      <div className="mb-2.5 flex flex-wrap gap-2 print:hidden">
        <AppButton variant="soft" id="fwB" onClick={() => host.open("follow")}>
          → كل الطلاب
        </AppButton>
        {PERIODS.map(([length, name]) => (
          <AppButton
            key={length}
            variant={length === days ? "navy" : "soft"}
            aria-pressed={length === days}
            data-fd={length}
            onClick={() => onDays(length)}
          >
            {name}
          </AppButton>
        ))}
        <AppButton variant="navy" id="fwF" onClick={onFile}>
          📂 ملفه بالتفصيل: إجاباته وتسجيلاته
        </AppButton>
        <AppButton variant="gold" id="fwP" onClick={print}>
          🖨️ اطبع / PDF
        </AppButton>
        {user.phone && (
          <a target="_blank" rel="noopener" href={whatsappLink(user.phone, report)} className={appButton("whatsapp")}>
            📲 ابعت التقرير واتساب
          </a>
        )}
        <AppButton variant="soft" id="fwC" onClick={copy}>
          📋 انسخ التقرير
        </AppButton>
      </div>
      <h2 className="mb-0">{user.name}</h2>
      <p className="mt-0 text-muted">
        {[packageName(pkg), level, end && `الاشتراك حتى ${end.slice(0, 10)}`, `آخر دخول ${ago(user.last_seen)}`]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <div className="fwK mb-3.5 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
        {figureList(followed, figures).map(([value, name]) => (
          <div key={name} className="rounded-[14px] border border-solid border-line bg-white px-3.5 py-3 text-[14px]">
            <b className="block text-[24px]">{value}</b>
            {name}
          </div>
        ))}
      </div>
      <NextBookSession host={host} followed={followed} />
      <div className="grid grid-cols-2 gap-3.5 max-[800px]:grid-cols-1">
        <div className={CARD}>
          <h3 className="mt-0">✅ عمل إيه النهارده</h3>
          {today.length ? (
            <Events events={today} course={course} />
          ) : (
            <p className="text-muted">لا يوجد نشاط اليوم حتى الآن.</p>
          )}
        </div>
        <StillOpen followed={followed} figures={figures} />
      </div>
      <div className={`${CARD} mt-3.5`}>
        <h3 className="mt-0">📊 نشاط {periodName(days)}</h3>
        <Bars figures={figures} />
        {figures.skills.length > 0 && (
          <div className="mt-3">
            <Table head={["المهارة", "عدد المحاولات", "المتوسط"]} empty="">
              {figures.skills.map(({ k, n, average }) => (
                <TableRow key={k}>
                  <Cell label="المهارة">{kindOf(k).join(" ")}</Cell>
                  <Cell label="عدد المحاولات">{n}</Cell>
                  <Cell label="المتوسط">
                    <Score>{average}</Score>
                  </Cell>
                </TableRow>
              ))}
            </Table>
          </div>
        )}
      </div>
      <div className={`${CARD} mt-3.5`}>
        <h3 className="mt-0">🕒 الخط الزمني</h3>
        {timeline.map(([day, events], place) => (
          <details key={`${day}${isPrinting}`} open={isPrinting || place < OPEN_DAYS}>
            <Summary>
              <b>{dayName(day)}</b> <span className={`${SMALL} text-muted`}>· {events.length} نشاط</span>
            </Summary>
            <Events events={events} course={course} />
          </details>
        ))}
        {!timeline.length && <p className="text-muted">لا يوجد نشاط في هذه الفترة.</p>}
      </div>
      <div className={`${CARD} mt-3.5 print:hidden`}>
        <h3 className="mt-0">📄 نص التقرير</h3>
        <div id="fwR" className="text-[16px] leading-[1.8] whitespace-pre-wrap">
          {report}
        </div>
      </div>
    </>
  );
}

/** One student: today, what is still open, the days with their hours, and a report to send or print. */
export function FollowOne({ host, user, onFile }: { host: AdminHost; user: number; onFile: () => void }) {
  const [days, setDays] = useState(30);
  return (
    <Loaded<Followed> key={days} host={host} path={`follow?user=${user}&days=${days}`}>
      {(followed) => <Report host={host} followed={followed} days={days} onDays={setDays} onFile={onFile} />}
    </Loaded>
  );
}
