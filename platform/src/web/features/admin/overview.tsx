import { type ReactNode, useEffect, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard } from "../../app/ui";
import { German } from "../student/parts";
import { Cell, cairoTime, Figure, Figures, Light, SMALL, Table, TableRow } from "./kit";

type Count = Record<
  | "placements_pending"
  | "questions_new"
  | "students_pending"
  | "queue"
  | "unread"
  | "shop_review"
  | "runs_24h"
  | "runs_7d"
  | "leads_total"
  | "leads_24h"
  | "leads_7d"
  | "leads_new"
  | "won"
  | "trials_active"
  | "bookings_next"
  | "ai_today"
  | "students_active"
  | "certs",
  number
>;
export interface Overview extends Count {
  activity: Record<"visits" | "started" | "finished" | "sent", number>;
  ready?: { level: string; text: string }[];
  levels?: { level: string | null; n: number }[];
  goals?: { goal: string | null; n: number }[];
  ai_ready: { groq: number; openrouter: number; gemini: number; mock?: unknown };
}
interface Quality {
  ok: boolean;
  good: number;
  items: { k: string; n: number; h: number; ok: boolean }[];
}
interface Official {
  ok: boolean;
  levels: {
    level: string;
    n: number;
    passed: number;
    /** Passed here, and of these also officially. */
    hp: number;
    hpp: number;
    here: number | null;
    there: number | null;
  }[];
  items: {
    name: string;
    level: string;
    inst: string;
    day: string;
    passed: unknown;
    score: number | null;
    here: number | null;
  }[];
  marks?: { level: string; n: number; same: number; near: number; far: number; diff: number; pass: number }[];
}
interface BrowserErrors {
  ok: boolean;
  items: { at: string; path: string; msg: string; ua: string }[];
}
interface Capacity {
  caps?: { label: string; used: number; limit: number; unit: string; pct: number; fix: string }[];
}

const HEADING = "mt-4.5 mb-2.5";
const TONES: Record<string, [look: string, sign: string]> = {
  bad: ["border-[#f5c2c9] bg-[#fff5f6]", "⛔"],
  warn: ["border-[#f2d98a] bg-[#fff9e6]", "⚠️"],
  info: ["border-[#dce1ee] bg-[#f3f5fb]", "ℹ️"],
  ok: ["border-[#9ed9b8] bg-[#f1fbf5]", "✅"],
};
const Line = ({ tone, children }: { tone: string; children: ReactNode }) => {
  const [look, sign] = TONES[tone] ?? ["border-[#dce1ee] bg-[#f3f5fb]", "ℹ️"];
  return (
    <div className={`mb-2 rounded-xl border border-solid px-3.5 py-2.5 ${look}`}>
      {sign} {children}
    </div>
  );
};

/** A part of the page that comes from its own address; nothing when it cannot be read. */
function usePart<T>(host: AdminHost, path: string): T | undefined | null {
  const [part, setPart] = useState<T | null>();
  useEffect(() => {
    host.load<T>(path).then(setPart, () => setPart(null));
  }, [host, path]);
  return part;
}

const shareOf = (part: number, all: number) => `${Math.round((100 * part) / all)}%`;

function size(value: number, unit: string) {
  if (unit !== "بايت") return value.toLocaleString("en-US");
  return value >= 1024 ** 3 ? `${(value / 1024 ** 3).toFixed(2)} GB` : `${(value / 1024 ** 2).toFixed(1)} MB`;
}
const LOAD = [
  { from: 85, text: "text-[#c81f37]", bar: "fill-[#c81f37]" },
  { from: 60, text: "text-[#8a6100]", bar: "fill-[#8a6100]" },
  { from: 0, text: "text-[#14774a]", bar: "fill-[#14774a]" },
];
function CapacityToday({ host }: { host: AdminHost }) {
  const capacity = usePart<Capacity>(host, "capacity");
  if (capacity === null) return null;
  const caps = capacity?.caps ?? [];
  const nearlyFull = caps.filter(({ pct }) => pct >= 80);
  return (
    <div id="capBox">
      <h3 className="mt-1.5 mb-2.5">سعة المنصة النهارده</h3>
      {!capacity && <p className={`text-muted ${SMALL}`}>بيتحمّل…</p>}
      {nearlyFull.length > 0 && (
        <div className="mb-2.5 rounded-xl border border-solid border-[#f5c2c9] bg-[#fff5f6] px-3.5 py-2.5">
          🚨 <b>تنبيه:</b> {nearlyFull.map(({ label, pct }) => `${label} ${pct}%`).join(" · ")}. الحل مكتوب تحت كل بند.
          اتبعتلك إيميل لو حاطط إيميل التنبيهات في الإعدادات.
        </div>
      )}
      {caps.map(({ label, used, limit, unit, pct, fix }) => {
        const look = LOAD.find(({ from }) => pct >= from) ?? LOAD[2];
        return (
          <div key={label} className="mb-2 rounded-xl border border-solid border-line bg-white px-3.5 py-2.5">
            <div className="flex flex-wrap justify-between gap-2">
              <b>{label}</b>
              <span className={`font-latin font-bold ${look?.text}`}>
                <bdi dir="ltr">
                  {size(used, unit)} / {size(limit, unit)} · {pct}%
                </bdi>
              </span>
            </div>
            <svg
              viewBox="0 0 100 8"
              preserveAspectRatio="none"
              aria-hidden
              className="mt-2 mb-1 block h-2 w-full -scale-x-100 rounded-full bg-[#eef1f7]"
            >
              <rect width={Math.min(100, pct)} height="8" className={look?.bar} />
            </svg>
            {pct >= 60 && <div className={`${SMALL} ${look?.text}`}>{fix}</div>}
          </div>
        );
      })}
      {capacity && (
        <p className={`text-muted ${SMALL}`}>
          الحدود دي حدود الخطط المجانية وبتتجدد يوميًا الساعة 2 الفجر بتوقيت القاهرة. الطلبات تقديرية. للنقل لسيرفر تاني
          استخدم أداة dabei-ops.
        </p>
      )}
    </div>
  );
}

const QUALITY: Record<string, [name: string, since?: string]> = {
  hw: ["واجبات مستنية تصحيح", "أقدم واحد من"],
  msg: ["رسايل طلاب ماتقرتش", "أقدم واحدة من"],
  exam: ["امتحانات مستنية تصحيح", "أقدم واحد من"],
  err: ["أعطال في السيرفر آخر 24 ساعة"],
  ce: ["أخطاء في متصفحات المستخدمين آخر 24 ساعة"],
  mail: ["إيميلات ماوصلتش آخر 24 ساعة"],
  books: ["طلاب كتبهم ماتفتحتش"],
  data: ["سجلات بيانات مش سليمة"],
  tick: ["المهام التلقائية", "آخر مرة من"],
  clean: ["تنضيف الملفات القديمة", "آخر مرة من"],
};
/** These run by themselves: how long ago matters, not how many. */
const isTask = (name: string) => name === "tick" || name === "clean";
const ago = (hours: number) =>
  hours < 1 ? "أقل من ساعة" : hours < 48 ? `${hours} ساعة` : `${Math.round(hours / 24)} يوم`;
function QualityToday({ host }: { host: AdminHost }) {
  const quality = usePart<Quality>(host, "quality");
  if (!quality?.ok) return null;
  return (
    <div id="qBox">
      <h3 className={HEADING}>
        جودة التشغيل{" "}
        <span className={`text-muted ${SMALL}`}>
          ({quality.good} من {quality.items.length} تمام)
        </span>
      </h3>
      <Figures>
        {quality.items.map(({ k, n, h, ok }) => {
          const [name, since] = QUALITY[k] ?? [k];
          return (
            <Figure key={k} good={ok} value={isTask(k) ? (ok ? "✓" : "✗") : n}>
              {name}
              {since && (n > 0 || isTask(k)) && (
                <>
                  <br />
                  <span className={`text-muted ${SMALL}`}>{h < 0 ? "لسه ما اشتغلتش" : `${since} ${ago(h)}`}</span>
                </>
              )}
            </Figure>
          );
        })}
      </Figures>
    </div>
  );
}

const INSTITUTES: Record<string, string> = {
  goethe: "Goethe",
  telc: "telc",
  oesd: "ÖSD",
  testdaf: "TestDaF",
  other: "جهة تانية",
};
function OfficialResults({ host }: { host: AdminHost }) {
  const official = usePart<Official>(host, "official");
  if (!official?.ok) return null;
  const { levels, items, marks = [] } = official;
  const average = (value: number | null) => (value === null ? "—" : `${value}%`);
  const HEAD = ["المستوى", "بلّغوا", "نجحوا رسمي", "نجحوا عندنا ونجحوا رسمي", "متوسطنا", "المتوسط الرسمي"];
  const MARKS = [
    "المستوى",
    "واجبات متقارنة",
    "المدرب ساب الدرجة زي ما هي",
    "الفرق 10 درجات أو أقل",
    "الفرق أكتر من 20",
    "متوسط فرق المدرب",
    "نفس قرار النجاح (80)",
  ];
  return (
    <div id="offBox">
      <h3 className={HEADING}>نتايج الامتحانات الرسمية</h3>
      {levels.length ? (
        <>
          <Table head={HEAD} empty="">
            {levels.map((one) => (
              <TableRow key={one.level}>
                {[
                  <German key="level">{one.level}</German>,
                  one.n,
                  `${one.passed} (${shareOf(one.passed, one.n)})`,
                  one.hp ? `${one.hpp} من ${one.hp}` : "—",
                  average(one.here),
                  average(one.there),
                ].map((value, place) => (
                  <Cell key={HEAD[place]} label={HEAD[place]}>
                    {value}
                  </Cell>
                ))}
              </TableRow>
            ))}
          </Table>
          <p className={`text-muted ${SMALL}`}>
            المتوسطين محسوبين للطلاب اللي عندهم الدرجتين بس. تحت 20 طالب في المستوى الأرقام مجرد مؤشر.
          </p>
          <details>
            <summary className="cursor-pointer">آخر النتايج</summary>
            {items.slice(0, 50).map((one, place) => (
              <p key={place} className={`my-1.5 ${SMALL}`}>
                {one.name} · <German>{`${one.level} ${INSTITUTES[one.inst] ?? ""}`}</German> · <bdi>{one.day}</bdi> ·{" "}
                {one.passed ? "نجح" : "ما نجحش"}
                {one.score !== null && ` · ${one.score}/100`}
                {one.here !== null && ` · عندنا ${one.here}%`}
              </p>
            ))}
          </details>
        </>
      ) : (
        <p className={`text-muted ${SMALL}`}>
          لسه مفيش. الطالب بيسجلها من صفحة «شهاداتي»، والمنصة بتسأله بعد 3 أسابيع من امتحان المستوى.
        </p>
      )}
      <h3 id="calib" className={HEADING}>
        التصحيح الآلي مقابل درجة المدرب
      </h3>
      {marks.length ? (
        <>
          <Table head={MARKS} empty="">
            {marks.map((one) => (
              <TableRow key={one.level}>
                {[
                  <German key="level">{one.level}</German>,
                  one.n,
                  one.same,
                  `${one.near} (${shareOf(one.near, one.n)})`,
                  one.far,
                  <bdi key="diff">{`${one.diff > 0 ? "+" : ""}${one.diff}`}</bdi>,
                  `${one.pass} (${shareOf(one.pass, one.n)})`,
                ].map((value, place) => (
                  <Cell key={MARKS[place]} label={MARKS[place]}>
                    {value}
                  </Cell>
                ))}
              </TableRow>
            ))}
          </Table>
          <p className={`text-muted ${SMALL}`}>
            خانة الدرجة عند المدرب بتيجي مليانة بدرجة التصحيح الآلي، فـ«زي ما هي» مش دليل لوحدها. محتاجين 60 واجب في
            المستوى على الأقل عشان نحكم. لو الفرق ثابت في اتجاه واحد، التقدير الآلي محتاج ضبط.
          </p>
        </>
      ) : (
        <p className={`text-muted ${SMALL}`}>لسه مفيش واجبات متصححة من المدرب والتصحيح الآلي مع بعض.</p>
      )}
    </div>
  );
}

function ErrorsInBrowsers({ host }: { host: AdminHost }) {
  const errors = usePart<BrowserErrors>(host, "client-errors");
  const [cleared, setCleared] = useState(false);
  if (!errors?.ok || !errors.items.length || cleared) return null;
  return (
    <div id="ceBox">
      <div className="my-3 rounded-[14px] border border-solid border-[#f5c2c9] bg-white p-4.5">
        <b>⚠️ أخطاء ظهرت عند المستخدمين ({errors.items.length})</b>{" "}
        <span className={`text-muted ${SMALL}`}>
          بتتسجل لوحدها من متصفحات الزوار والطلاب وإنت، علشان تتصلّح. ابعتها للمطوّر.
        </span>
        <section
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a long list that is scrolled with the keyboard
          tabIndex={0}
          aria-label="الأخطاء"
          className="mt-2 max-h-55 overflow-auto p-0"
        >
          {errors.items.slice(0, 30).map(({ at, path, msg, ua }) => (
            <div
              key={at + path + msg}
              className={`border-0 border-b border-dashed border-line py-1.5 wrap-anywhere ${SMALL}`}
            >
              <b>{cairoTime(at)}</b> · <German>{path}</German>
              <br />
              <German>{msg}</German>
              <br />
              <German className="text-muted">{ua}</German>
            </div>
          ))}
        </section>
        <div className="mt-2">
          <AppButton
            id="ceClr"
            variant="soft"
            onClick={async () => setCleared((await host.send("client-errors", undefined, "DELETE")).ok)}
          >
            امسح القايمة
          </AppButton>
        </div>
      </div>
    </div>
  );
}

/** The numbers in the menu come with the overview. */
export function showCounts(host: AdminHost, overview: Overview) {
  const counts: [string, keyof Count][] = [
    ["cLeads", "placements_pending"],
    ["cQ", "questions_new"],
    ["cSt", "students_pending"],
    ["cQu", "queue"],
    ["cIn", "unread"],
    ["cShop", "shop_review"],
  ];
  for (const [id, name] of counts) host.count(id, overview[name]);
}

const NUMBERS: [keyof Count, string][] = [
  ["runs_24h", "خلّصوا الاختبار · 24 ساعة"],
  ["runs_7d", "خلّصوا الاختبار · 7 أيام"],
  ["leads_total", "سابوا بياناتهم بعد الاختبار"],
  ["leads_24h", "آخر 24 ساعة"],
  ["leads_7d", "آخر 7 أيام"],
  ["leads_new", "لسه ما اتكلمناش معاهم"],
  ["won", "اشتركوا ✓"],
  ["trials_active", "فصل مجاني شغال دلوقتي"],
  ["questions_new", "أسئلة جديدة"],
  ["bookings_next", "مكالمات جاية"],
  ["ai_today", "طلبات AI النهارده"],
  ["students_active", "طلاب شغالين"],
  ["students_pending", "حسابات مستنية تفعيل"],
  ["queue", "واجبات مستنية تصحيح"],
  ["unread", "رسايل طلاب جديدة"],
  ["certs", "شهادات اتصدرت"],
];
const Provider = ({ name, keys }: { name: string; keys: number }) => (
  <>
    <Light on={keys > 0} />
    {name} ({keys})
  </>
);

export function OverviewPage({ host, overview }: { host: AdminHost; overview: Overview }) {
  const { activity, ready = [], levels = [], goals = [], ai_ready: ai } = overview;
  return (
    <>
      <h2>نظرة عامة</h2>
      <AppCard id="activityToday" className="mb-3">
        <b>مسار تحديد المستوى اليوم · UTC</b>
        <Figures>
          <Figure value={activity.visits}>زيارات المنصة</Figure>
          <Figure value={activity.started}>بدأوا الاختبار</Figure>
          <Figure value={activity.finished}>وصلوا للنهاية</Figure>
          <Figure value={activity.sent}>أرسلوا النتيجة</Figure>
        </Figures>
        <p className={`mb-0 text-muted ${SMALL}`}>
          الزيارات تقديرية لكل تبويب والأرقام تعدّ المحاولات، وقد يكرّر الشخص الاختبار. بيانات من أرسلوا النتيجة في
          «اختبار المستوى». طلبات التواصل الاختيارية في «الأسئلة».
        </p>
      </AppCard>
      <CapacityToday host={host} />
      <QualityToday host={host} />
      <OfficialResults host={host} />
      <ErrorsInBrowsers host={host} />
      {ready.length > 0 && <h3 className={HEADING}>جاهزية البيع</h3>}
      {ready.map(({ level, text }) => (
        <Line key={text} tone={level}>
          {text}
        </Line>
      ))}
      <Figures>
        {NUMBERS.map(([name, text]) => (
          <Figure key={name} value={overview[name]}>
            {text}
          </Figure>
        ))}
      </Figures>
      <h3 className="mt-6">المستويات</h3>
      {levels.length ? (
        <Figures>
          {levels.map(({ level, n }) => (
            <Figure key={level} value={<German>{level || "؟"}</German>}>
              {n} شخص
            </Figure>
          ))}
        </Figures>
      ) : (
        <p className="text-muted">لسه مفيش.</p>
      )}
      <h3 className="mt-6">الأهداف</h3>
      <Figures>
        {goals.map(({ goal, n }) => (
          <Figure key={goal} value={n}>
            {goal || "—"}
          </Figure>
        ))}
      </Figures>
      <p className="mt-6 text-muted">
        المدرّب الذكي: <Provider name="Groq" keys={ai.groq} /> · <Provider name="OpenRouter" keys={ai.openrouter} /> ·{" "}
        <Provider name="Gemini" keys={ai.gemini} /> {!!ai.mock && "· (وضع تجربة)"}
      </p>
    </>
  );
}
