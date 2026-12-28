import { useState } from "react";
import { shortMoment } from "../../../../shared/cairo";
import { AppButton } from "../../../app/ui";
import { stepIcon } from "../../day/step-icons";
import { German } from "../../student/parts";
import { ChoiceField, SMALL } from "../kit";
import { Loaded } from "../loaded";
import { counted } from "./count";
import { Block, Line, Muted, NumberTile, NumberTiles, Tag, toneOfScore } from "./parts";
import {
  countShown,
  exerciseAddress,
  FILTERS,
  type Filter,
  inBook,
  isShown,
  type Mistake,
  mistakesOf,
  openMistakes,
  type Progress,
  type ProgressTask,
  stepsSoFar,
} from "./progress";
import { addressOf } from "./student";
import type { TabProps } from "./student-page";

const RESULTS = {
  good: "bg-[#e3f6ea] text-[#0b5f36]",
  attention: "bg-[#fff1c4] text-[#6a4300]",
  bad: "bg-[#ffe4e8] text-[#a3172e]",
};
const FAIR = 0.6;

function Exercises({ task, see }: { task: ProgressTask; see: TabProps["see"] }) {
  return (
    <div className="dkX my-1 flex flex-wrap gap-1.5">
      {task.exs?.map(({ id, no, got, max, n, first }) => {
        const look = `rounded-[10px] px-2.5 py-1 text-[14px] ${RESULTS[got === max ? "good" : got / max >= FAIR ? "attention" : "bad"]}`;
        const address = exerciseAddress(task, id);
        const text = (
          <>
            {no ? `تمرين ${no}` : "سؤال قواعد"}:{" "}
            <b>
              {got}/{max}
            </b>
            {n > 1 && ` · ${counted(n, "time")}`}
            {first !== null && ` · أول مرة ${first}`}
          </>
        );
        return address ? (
          <button
            key={id}
            type="button"
            title="افتح التمرين ده بإجاباته"
            data-ple={address}
            onClick={() => see(address)}
            className={`cursor-pointer border-0 max-[900px]:min-h-11 ${look}`}
          >
            {text}
          </button>
        ) : (
          <span key={id} className={look}>
            {text}
          </span>
        );
      })}
    </div>
  );
}

function Mistakes({
  mistakes,
  name,
  onExplain,
}: {
  mistakes: Mistake[];
  name: string;
  onExplain: (one: Mistake) => void;
}) {
  if (!mistakes.length) return null;
  return (
    <div className="dkEr mt-2 border-0 border-s-4 border-solid border-[#d93651] ps-3">
      <b>{mistakes.length === 1 ? "إجابة غلط واحدة" : `إجابات غلط (${mistakes.length})`}</b>
      {mistakes.map((mistake, place) => {
        const { exercise, question, written, right, fixed } = mistake;
        return (
          <div key={place} className="dkE border-0 border-t border-solid border-line py-2 leading-[1.7]">
            <Muted>
              {exercise > 0 && `تمرين ${exercise} · `}
              {fixed ? "✓ صححها بعد كده" : "لسه غلط في آخر مرة"}
            </Muted>
            <br />
            <German>{question}</German>
            <br />
            كتب: <German className="r text-[#b42318] line-through">{written || "ما جاوبش"}</German> · الصح:{" "}
            <German className="g font-bold text-[#0a7a3d]">{right || "—"}</German>
            <br />
            <AppButton variant="soft" data-why={`${name}/${place}`} onClick={() => onExplain(mistake)}>
              اشرحله الغلطة دي
            </AppButton>
          </div>
        );
      })}
    </div>
  );
}

function resultText({ tries = 0, first, best, at, st }: ProgressTask): string {
  const both = first !== undefined && best != null && first !== best ? `: أول مرة ${first}%، أحسن مرة ${best}%` : "";
  return [
    tries > 1 ? `عملها ${counted(tries, "time")}${both}` : tries === 1 && "عملها مرة واحدة",
    at && `آخر مرة ${shortMoment(at)}`,
    st === "submitted" ? "مستني تصحيحك" : st === "redo" && "طلبت منه يعدّل",
  ]
    .filter(Boolean)
    .join(" · ");
}

function TaskProgress({
  task,
  day,
  page,
  isOpen,
  onToggle,
  onCount,
}: {
  task: ProgressTask;
  day: number;
  page: TabProps;
  isOpen: boolean;
  onToggle: () => void;
  onCount: () => Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  const { q, k, s, t, x, o, ok, giv, best, hw, man, noer, exs = [], txt = [] } = task;
  const mistakes = mistakesOf(task);
  const open = openMistakes(task);
  const book = ok ? "" : inBook(task);
  const result = resultText(task);
  const key = `${day}/${q}`;
  const hasMore = exs.length > 0 || mistakes.length > 0 || txt.length > 0 || Boolean(noer);
  const Icon = stepIcon(k);
  const address = addressOf(task);
  function explain({ exercise, question, written, right }: Mistake) {
    page.write({
      about: { q: `${t}${exercise ? ` · Übung ${exercise}` : ""}`.slice(0, 150), go: address },
      draft: `السؤال: ${question}\nإجابتك: ${written || "—"}\nالصحيح: ${right}\nالسبب: `,
    });
  }
  return (
    <Line
      data-key={key}
      sign={ok ? "✓" : "…"}
      isDone={ok}
      className="dkT"
      actions={
        <>
          <div className="flex flex-wrap gap-1.5">
            {hasMore && (
              <AppButton variant="navy" data-mo aria-expanded={isOpen} onClick={onToggle}>
                التفاصيل والأخطاء
              </AppButton>
            )}
            {hw && (
              <AppButton variant="navy" data-hw onClick={() => page.open("hw")}>
                افتح الواجب
              </AppButton>
            )}
            {address && (
              <AppButton variant="soft" data-pl={address} onClick={() => page.see(address)}>
                افتحها
              </AppButton>
            )}
            {!o && (!ok || giv) && (
              <AppButton
                variant="soft"
                data-giv={q}
                data-off={giv ? 1 : ""}
                disabled={busy}
                onClick={() => {
                  setBusy(true);
                  void onCount().finally(() => setBusy(false));
                }}
              >
                {giv ? "الغي الاحتساب" : "احسبها له"}
              </AppButton>
            )}
          </div>
          {hasMore && isOpen && (
            <div className="dkMo flex-[1_1_100%]">
              {exs.length > 0 && <Exercises task={task} see={page.see} />}
              <Mistakes mistakes={mistakes} name={key} onExplain={explain} />
              {txt.map((text) => (
                <div
                  key={text}
                  dir="auto"
                  className="dkV mt-2 rounded-[14px] border border-solid border-line px-3.5 py-2.5 whitespace-pre-wrap"
                >
                  ✍️ {text}
                </div>
              ))}
              {noer && !mistakes.length && (
                <p className={`${SMALL} mt-1.5 mb-0 text-muted`}>
                  الإجابات سؤال بسؤال بتتسجل من 24 ديسمبر. المرة دي كانت قبلها، فالنتيجة بس هي اللي موجودة.
                </p>
              )}
              {!mistakes.length && exs.some(({ got, max }) => got < max) && (
                <p className={`${SMALL} mt-1.5 mb-0 text-muted`}>
                  فيه نقط ناقصة من حل قديم قبل ما الكتاب يبدأ يسجّل الإجابات الغلط. من دلوقتي كل غلطة بتظهر هنا.
                </p>
              )}
            </div>
          )}
        </>
      }
    >
      <Muted>
        <Icon className="me-1 inline size-4 align-[-3px]" />
        {s}
        {o && " · إضافي"}
      </Muted>
      <br />
      <b>
        <bdi>{t}</bdi>
      </b>{" "}
      {x && <Muted>{x}</Muted>}
      <br />
      {giv && <Tag tone="good">محسوبة له بقرار: {giv}</Tag>}{" "}
      {best != null && (
        <Tag tone={toneOfScore(best)}>
          {best}
          {hw ? " من 100" : "%"}
        </Tag>
      )}{" "}
      {open > 0 && <Tag tone="bad">{counted(open, "mistake")}</Tag>} {book && <Tag tone="attention">{book}</Tag>}{" "}
      {result ? (
        <Muted>{result}</Muted>
      ) : (
        !ok && !book && <Muted>{man ? "الطالب بيعلّمها بنفسه لما يخلصها" : "لسه ما بدأهاش"}</Muted>
      )}
    </Line>
  );
}

function schedule({ pos, all, due }: Progress): string {
  const lead = pos ? all - due : 0;
  if (lead > 0) return `سابق الجدول ${lead === 1 ? "بيوم واحد" : lead === 2 ? "بيومين" : `بـ ${counted(lead, "day")}`}`;
  return lead < -1 ? `متأخر عن الجدول ${counted(-lead, "day")}` : "ماشي في معاده";
}

function HowFar({
  progress,
  onFilter,
  onOpenUntil,
}: {
  progress: Progress;
  onFilter: (filter: Filter) => void;
  /** 0: back to the usual order. */
  onOpenUntil: (day: number) => void;
}) {
  const { pos, N, reach, open } = progress;
  const [until, setUntil] = useState(reach);
  const [done, all] = stepsSoFar(progress);
  const mistakes = progress.days.reduce(
    (sum, { tasks }) => sum + tasks.reduce((ofDay, task) => ofDay + openMistakes(task), 0),
    0,
  );
  const tiles: [filter: Filter, name: string, value: string | number][] = [
    ["all", "خطوات خلّصها", `${done} من ${all}`],
    ["miss", "ناقص عليه", countShown("miss", progress)],
    ["err", "أخطاء لسه ما اتصلحتش", mistakes],
    ["again", "حاجات عادها", countShown("again", progress)],
  ];
  const first = pos || N;
  const days = Array.from({ length: N - first + 1 }, (_, place) => String(first + place));
  return (
    <Block title="📈 وصل لفين">
      <NumberTiles>
        {tiles.map(([filter, name, value]) => (
          <NumberTile isBelow key={filter} data-f={filter} value={value} onClick={() => onFilter(filter)}>
            {name}
          </NumberTile>
        ))}
      </NumberTiles>
      <p className="mt-2.5 mb-0">
        واقف على{" "}
        <b>
          اليوم {first} من {N}
        </b>{" "}
        · {schedule(progress)} · مفتوح له لحد <b>اليوم {reach}</b>{" "}
        {open > 0 && <Tag tone="good">إنت فتحتله لحد يوم {open}</Tag>}
      </p>
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-[1_1_180px]">
          <ChoiceField
            id="pgR"
            label="اسمحله يذاكر مقدّم لحد اليوم"
            choices={days.map((day) => [day, day])}
            value={until}
            onChange={({ target }) => setUntil(Number(target.value))}
          />
        </div>
        <div className="grid min-h-12 flex-[1_1_180px]">
          <AppButton variant="gold" data-reach onClick={() => onOpenUntil(until)}>
            افتحها له
          </AppButton>
        </div>
        {open > 0 && (
          <div className="grid min-h-12 flex-[1_1_180px]">
            <AppButton variant="soft" data-reach0 onClick={() => onOpenUntil(0)}>
              رجّعه للترتيب العادي
            </AppButton>
          </div>
        )}
      </div>
      <p className={`${SMALL} mt-2 mb-0 text-muted`}>
        «احسبها له» جنب أي خطوة معناها إنها تتحسب خالصة، مثلًا لو حلّها معاك في الحصة. تقدر تلغيها في أي وقت، ونتايجه
        الأصلية ما بتتغيرش.
      </p>
    </Block>
  );
}

const NOTHING: Partial<Record<Filter, string>> = { err: "مفيش أخطاء متسجلة.", miss: "مفيش حاجة ناقصة عليه 🎉" };

function WholeWay({
  progress,
  page,
  refresh,
  onVolume,
}: {
  progress: Progress;
  page: TabProps;
  refresh: () => Promise<void>;
  onVolume: (volume: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [opened, setOpened] = useState<string[]>([]);
  if (!progress.days.length) return <Block>باقة الطالب ده من غير خطة يومية. شوف «ملفه الكامل».</Block>;
  async function decide(decision: object, done: string) {
    if (!(await page.change("step", { v: progress.v, ...decision }, done))) return;
    await refresh();
  }
  const { pos, v, vols } = progress;
  const days = progress.days
    .map((day) => ({ ...day, tasks: day.tasks.filter((task) => isShown(filter, progress, day.n, task)) }))
    .filter(({ tasks }) => tasks.length)
    .reverse();
  return (
    <>
      <HowFar
        key={`${v}/${progress.reach}`}
        progress={progress}
        onFilter={setFilter}
        onOpenUntil={(day) => decide({ reach: day }, day ? `الطالب يقدر يذاكر لحد اليوم ${day}` : "رجع للترتيب العادي")}
      />
      {vols.length > 1 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {vols.map((volume) => (
            <AppButton
              key={volume.v}
              variant={volume.v === v ? "navy" : "soft"}
              aria-pressed={volume.v === v}
              data-vol={volume.v}
              onClick={() => onVolume(volume.v)}
            >
              <span>
                {volume.lv ? <German>{volume.lv}</German> : volume.v === "career" ? "التوظيف" : "الخطة"} (
                {counted(volume.n, "day")})
              </span>
            </AppButton>
          ))}
        </div>
      )}
      <fieldset aria-label="اعرض" className="dkCat m-0 mb-3 flex flex-wrap gap-2 border-0 p-0">
        {FILTERS.map(([name, text]) => (
          <AppButton
            key={name}
            variant={name === filter ? "navy" : "soft"}
            aria-pressed={name === filter}
            data-f={name}
            onClick={() => setFilter(name)}
          >
            {text} ({countShown(name, progress)})
          </AppButton>
        ))}
      </fieldset>
      {days.map(({ n, title, fin, tasks }) => (
        <Block
          key={n}
          title={
            <>
              اليوم {n}: <bdi>{title}</bdi>{" "}
              {n === pos ? <Tag tone="attention">واقف هنا</Tag> : fin && <Tag tone="good">خلّصه كله</Tag>}
            </>
          }
        >
          {tasks.map((task) => {
            const key = `${n}/${task.q}`;
            const isOpen = opened.includes(key);
            return (
              <TaskProgress
                key={key}
                task={task}
                day={n}
                page={page}
                isOpen={isOpen}
                onToggle={() => setOpened(isOpen ? opened.filter((other) => other !== key) : [...opened, key])}
                onCount={() =>
                  decide({ q: task.q, off: task.giv ? 1 : 0 }, task.giv ? "الخطوة رجعت مطلوبة منه" : "الخطوة اتحسبت له")
                }
              />
            );
          })}
        </Block>
      ))}
      {!days.length && <Block>{NOTHING[filter] ?? "مفيش حاجة هنا."}</Block>}
    </>
  );
}

/** The whole way so far: every step with its result, its tries and the wrong answers, and what is allowed or counted. */
export function ProgressTab(page: TabProps) {
  const [volume, setVolume] = useState("");
  const path = `progress?id=${page.student.user.id}${volume && `&v=${volume}`}`;
  return (
    <Loaded<Progress> host={page.host} path={path} wait="بيجهّز تقدّمه…">
      {(progress, refresh) => <WholeWay progress={progress} page={page} refresh={refresh} onVolume={setVolume} />}
    </Loaded>
  );
}
