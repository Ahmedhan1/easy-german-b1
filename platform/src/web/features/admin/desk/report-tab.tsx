import { Printer } from "lucide-react";
import type { ReactNode } from "react";
import { AppButton } from "../../../app/ui";
import { German } from "../../student/parts";
import { dayAndMonth, shortMoment } from "../cairo";
import { SMALL } from "../kit";
import { Loaded } from "../loaded";
import { usePrintable } from "../print";
import { counted } from "./count";
import { Block, Line, Mixed, Muted, Nothing, NumberTile, NumberTiles, Tag, toneOfScore, WrongRight } from "./parts";
import type { Tab } from "./student";
import type { TabProps } from "./student-page";

interface Advice {
  t: string;
  d: string;
}
/** The last seven days (/api/admin/week). */
interface Week {
  ok: boolean;
  user: { name: string };
  from: string;
  at: string;
  /** Days with work. */
  days: number;
  day: { n: number; N: number } | null;
  done: { les: number; hw: number; ex: number };
  session: { starts_at: string } | null;
  /** The plan for the next session, minute by minute. */
  minutes: number;
  steps: (Advice & { m: number })[];
  advice: Advice[];
  good: string[];
  err: { bad: string; good: string; why?: string }[];
  wrong: { t: string; q: string; a: string; good?: string | null }[];
  ask: { q: string | null; body: string; at: string; solved: unknown }[];
  skills: { name: string; n: number; avg: number }[];
  open: { n: number; t: string }[];
  todo: { w: number; t: string }[];
  next: { n: number; t: string; min: number }[];
  last: { note: string | null } | null;
}

const List = ({ children }: { children: ReactNode }) => <ul className="m-0 ps-5 leading-[1.9]">{children}</ul>;
const Entry = ({ children }: { children: ReactNode }) => (
  <div className="dkE border-0 border-t border-solid border-line py-2 leading-[1.7]">{children}</div>
);

function WeekReport({ week, page }: { week: Week; page: TabProps }) {
  usePrintable();
  const { day, done, session } = week;
  const tiles: [tab: Tab, name: string, value: string | number][] = [
    ["day", "أيام ذاكرها", `${week.days} من 7`],
    ["file", "دروس حلّها", done.les],
    ["hw", "واجبات سلّمها", done.hw],
  ];
  if (done.ex) tiles.push(["file", "تمارين في الكتب", done.ex]);
  if (day) tiles.push(["day", "مكانه في الخطة", `يوم ${day.n} من ${day.N}`]);
  return (
    <>
      <Block marked title={`📋 أسبوع ${week.user.name}`}>
        <p className={`${SMALL} mt-0 mb-2 text-muted`}>
          من {dayAndMonth(week.from)} لـ {dayAndMonth(week.at)}
          {session ? (
            <>
              {" "}
              · الحصة الجاية: <b>{shortMoment(session.starts_at)}</b>
            </>
          ) : (
            " · مفيش حصة محجوزة"
          )}
        </p>
        <NumberTiles>
          {tiles.map(([tab, name, value]) => (
            <NumberTile isBelow key={name} data-tab={tab} value={value} onClick={() => page.open(tab)}>
              {name}
            </NumberTile>
          ))}
        </NumberTiles>
        <p className="mt-2.5 mb-0 flex flex-wrap gap-1.5 print:hidden">
          <AppButton variant="soft" data-pr onClick={() => window.print()}>
            <Printer aria-hidden className="size-4" /> اطبع أو احفظ PDF
          </AppButton>
          <AppButton variant="soft" data-tab="ses" onClick={() => page.open("ses")}>
            📅 احجز الحصة
          </AppButton>
        </p>
      </Block>
      <Block marked title={`🎥 خطة الحصة (${counted(week.minutes, "minute")})`}>
        {week.steps.map(({ m, t, d }, place) => (
          <div
            key={place}
            className="dkW grid grid-cols-[44px_1fr] gap-x-3 gap-y-1 border-0 border-t border-solid border-line py-2 leading-[1.7] first-of-type:border-t-0"
          >
            <b className="h-8 rounded-[10px] bg-[#1e2a44] text-center text-[14px]/8 text-white">{m} د</b>
            <div>
              <b>{t}</b>
              <br />
              <Mixed>{d}</Mixed>
            </div>
          </div>
        ))}
      </Block>
      <Block title="💡 نصايح للأسبوع ده">
        {week.advice.length ? (
          <List>
            {week.advice.map(({ t, d }) => (
              <li key={t}>
                <b>
                  <Mixed>{t}</Mixed>
                </b>
                <br />
                <Mixed>{d}</Mixed>
              </li>
            ))}
          </List>
        ) : (
          <Nothing>ماشي كويس ومفيش حاجة ناقصة. زوّدله كلام في الحصة.</Nothing>
        )}
      </Block>
      <Block title="👏 اللي عمله كويس">
        {week.good.length ? (
          <List>
            {week.good.map((text) => (
              <li key={text}>
                <Mixed>{text}</Mixed>
              </li>
            ))}
          </List>
        ) : (
          <Nothing>لسه مفيش نتايج عالية الأسبوع ده.</Nothing>
        )}
      </Block>
      <Block title="✏️ أغلاطه في الكتابة والكلام">
        {week.err.map(({ bad, good, why }, place) => (
          <Entry key={place}>
            <WrongRight wrong={bad} right={good} />
            {why && (
              <span dir="auto" className="block">
                <Muted>{why}</Muted>
              </span>
            )}
          </Entry>
        ))}
        {!week.err.length && <Nothing>مفيش أغلاط متسجلة الأسبوع ده.</Nothing>}
      </Block>
      <Block title="❌ أسئلة غلط فيها">
        {week.wrong.map(({ t, q, a, good }, place) => (
          <Entry key={place}>
            <Muted>
              <German>{t}</German>
            </Muted>
            <br />
            <German>{q}</German>
            <br />
            <WrongRight wrong={a} right={good ?? null} />
          </Entry>
        ))}
        {!week.wrong.length && <Nothing>مفيش أسئلة غلط متسجلة الأسبوع ده.</Nothing>}
      </Block>
      <Block title="❓ أسئلته ومشاكله">
        {week.ask.map(({ q, body, at, solved }, place) => (
          <Entry key={place}>
            {Boolean(solved) && "✅ "}
            {q && (
              <>
                <Muted>
                  بخصوص <German>{q}</German>
                </Muted>
                <br />
              </>
            )}
            <span dir="auto">{body}</span>
            <br />
            <Muted>{shortMoment(at)}</Muted>
          </Entry>
        ))}
        {week.ask.length ? (
          <p className="mt-2 mb-0 print:hidden">
            <AppButton variant="navy" data-tab="msg" onClick={() => page.open("msg")}>
              رد عليه
            </AppButton>
          </p>
        ) : (
          <Nothing>ما بعتش أسئلة.</Nothing>
        )}
      </Block>
      {week.skills.length > 0 && (
        <Block title="📊 نتيجته من أول محاولة">
          {week.skills.map(({ name, n, avg }) => (
            <Line key={name} actions={<Tag tone={toneOfScore(avg)}>{avg}%</Tag>}>
              <b>{name}</b> <Muted>{counted(n, "lesson")}</Muted>
            </Line>
          ))}
        </Block>
      )}
      {week.open.length + week.todo.length > 0 && (
        <Block title="⏳ ناقص عليه">
          <List>
            {week.todo.map(({ w, t }, place) => (
              <li key={`w${place}`}>
                واجب أسبوع {w}: <German>{t}</German>
              </li>
            ))}
            {week.open.map(({ n, t }, place) => (
              <li key={`d${place}`}>
                يوم {n}: <German>{t}</German>
              </li>
            ))}
          </List>
        </Block>
      )}
      <Block title="🎯 أهداف الأسبوع الجاي">
        {week.next.length ? (
          <List>
            {week.next.map(({ n, t, min }) => (
              <li key={n}>
                يوم {n}: <span dir="auto">{t}</span> <Muted>({counted(min, "minute")})</Muted>
              </li>
            ))}
          </List>
        ) : (
          <Nothing>خلّص أيام الخطة. راجعوا للامتحان.</Nothing>
        )}
      </Block>
      {week.last?.note && (
        <Block title="📝 ملخص الحصة اللي فاتت">
          <p dir="auto" className="m-0 whitespace-pre-wrap">
            {week.last.note}
          </p>
        </Block>
      )}
    </>
  );
}

/** The week of the student and the plan for the next session, made from what is stored; nothing is guessed. */
export const ReportTab = (page: TabProps) => (
  <Loaded<Week> host={page.host} path={`week?user=${page.student.user.id}`} wait="بيجهّز التقرير…">
    {(week) => <WeekReport week={week} page={page} />}
  </Loaded>
);
