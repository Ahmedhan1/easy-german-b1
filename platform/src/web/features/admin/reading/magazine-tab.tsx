import { type SubmitEvent, useState } from "react";
import { AppButton, AppCard } from "../../../app/ui";
import { German } from "../../student/parts";
import { Cell, cairoTime, Field, FoldCard, SMALL, Table, TableRow } from "../kit";
import { Loaded } from "../loaded";
import { Buttons, CategoryField, sendReading, type TabProps } from "./parts";
import { isLate, type Magazine, type MagazineText, planOf, type Topic } from "./reading";

const TODAY = "الموضوع ده يبقى موضوع النهارده لكل الطلاب؟ (موضوع النهارده الحالي بيفضل موجود تحته)";

function Topics({
  topics,
  today,
  canHold,
  onRead,
  onChange,
}: {
  topics: Topic[];
  today: string | undefined;
  /** Those that come can be held back. */
  canHold?: boolean;
  onRead: (key: string) => void;
  onChange: (change: "today" | "hold" | "ready", key: string) => void;
}) {
  return (
    <Table head={["الموضوع", "القسم", "اتكتب", "الصوت", "الحالة", ""]} empty="مفيش مواضيع.">
      {topics.map(({ key, ar, title, cat, by, au, used, ok }) => (
        <TableRow key={key}>
          <Cell label="الموضوع">
            <b>{ar}</b>
            <br />
            <German className={`text-muted ${SMALL}`}>{title || key}</German>
          </Cell>
          <Cell label="القسم">{cat}</Cell>
          <Cell label="اتكتب">{by === "ai" ? "آلي" : "مكتوب بالإيد"}</Cell>
          <Cell label="الصوت">{au ? "🎧 صوت" : "—"}</Cell>
          <Cell label="الحالة">{used ? cairoTime(used) : ok ? "جاهز" : "موقوف"}</Cell>
          <Cell>
            <Buttons>
              <AppButton variant="soft" data-mv={key} onClick={() => onRead(key)}>
                اقرأه
              </AppButton>
              {key !== today && (
                <AppButton variant="navy" data-mo="today" data-k={key} onClick={() => onChange("today", key)}>
                  خليه موضوع النهارده
                </AppButton>
              )}
              {canHold && (
                <AppButton
                  variant="soft"
                  data-mo={ok ? "hold" : "ready"}
                  data-k={key}
                  onClick={() => onChange(ok ? "hold" : "ready", key)}
                >
                  {ok ? "وقّفه" : "رجّعه"}
                </AppButton>
              )}
            </Buttons>
          </Cell>
        </TableRow>
      ))}
    </Table>
  );
}

function OwnTopic({ host, categories, onAdded }: Omit<TabProps, "go"> & { onAdded: () => Promise<void> }) {
  const [category, setCategory] = useState("Gesellschaft");
  async function add(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, ar } = Object.fromEntries(new FormData(form));
    const body = { action: "mag", op: "topic", title, ar, cat: category };
    const result = await sendReading(host, body, "اتضاف، والكتابة هتبدأ لوحدها ✓");
    if (!result.ok) return;
    form.reset();
    await onAdded();
  }
  return (
    <FoldCard title="+ اطلب موضوع">
      <form onSubmit={add}>
        <p className={`text-muted ${SMALL}`}>
          اكتب اسم صفحة من ويكيبيديا الألمانية. البرنامج بياخد منها المعلومات ويكتب الموضوع بخمس مستويات ويفحصه.
        </p>
        <Field label="اسم الصفحة بالألماني" german lang="de" id="mtT" name="title" placeholder="Fahrrad" />
        <Field label="العنوان بالعربي" id="mtA" name="ar" />
        <CategoryField id="mtC" categories={categories} value={category} onChoose={setCategory} />
        <div className="mt-2">
          <AppButton variant="navy" id="mtGo" type="submit">
            ضيفه
          </AppButton>
        </div>
      </form>
    </FoldCard>
  );
}

function Overview({
  host,
  categories,
  go,
  magazine,
  refresh,
}: TabProps & { magazine: Magazine; refresh: () => Promise<void> }) {
  const { key, today, next, past } = planOf(magazine, new Date().toISOString().slice(0, 10));
  async function change(op: string, topic: string) {
    if (op === "today" && !(await host.ask(TODAY))) return;
    await sendReading(host, { action: "mag", op, key: topic }, "تم ✓");
    await refresh();
  }
  const shared = { today: key, onChange: change, onRead: (topic: string) => go("mag", topic) };
  return (
    <>
      <AppCard id="mgNow" className="mb-3.5">
        <small className="text-muted">موضوع النهارده</small>
        <h3 className="my-1">{today || "لسه"}</h3>
        <p className={`m-0 ${SMALL}`}>
          موضوع واحد كل يوم بخمس مستويات (A1 لحد C1): نص، صوت، كلمات، قاعدة، أسئلة، وسؤال الطالب بيجاوبه ويتصحّح. كله
          بيتنشر لوحده.
        </p>
        <p className="mt-2.5 mb-0">
          <b>{next.filter(({ ok }) => ok).length}</b> موضوع جاهز للأيام الجاية · التشغيل الآلي:{" "}
          {isLate(magazine, Date.now()) ? (
            <>
              <b className="text-[#b91c1c]">ما اشتغلش من ساعة</b> (الموضوع بيتنشر برضه مع أول طالب يفتح)
            </>
          ) : (
            <>
              <b className="text-[#166534]">شغال</b>، آخر مرة {cairoTime(magazine.tick?.at)}
            </>
          )}
        </p>
      </AppCard>
      <h3>الأيام الجاية بالترتيب</h3>
      {next.length ? (
        <Topics topics={next} canHold {...shared} />
      ) : (
        <p className="text-muted">الاحتياطي خلص. الكتابة الآلية بتجهّز مواضيع جديدة، ولحد ما تخلص بيرجع أقدم موضوع.</p>
      )}
      {magazine.topics.length > 0 && (
        <>
          <h3>بيتكتب دلوقتي</h3>
          <Table head={["الموضوع", "الحالة", "محاولات", "آخر ملاحظة من الفحص", ""]} empty="">
            {magazine.topics.map(({ key: topic, title, status, tries, reason }) => (
              <TableRow key={topic}>
                <Cell label="الموضوع">
                  <German>{title}</German>
                </Cell>
                <Cell label="الحالة">{status === "writing" ? "بيتكتب" : "اتوقف"}</Cell>
                <Cell label="محاولات">{tries}</Cell>
                <Cell label="آخر ملاحظة من الفحص">
                  <span dir="ltr" className={SMALL}>
                    {reason}
                  </span>
                </Cell>
                <Cell>
                  {status === "writing" && (
                    <AppButton variant="soft" data-mo="drop" data-k={topic} onClick={() => change("drop", topic)}>
                      إلغاء
                    </AppButton>
                  )}
                </Cell>
              </TableRow>
            ))}
          </Table>
        </>
      )}
      <OwnTopic host={host} categories={categories} onAdded={refresh} />
      <h3>الطلاب بيقروا قد إيه</h3>
      {magazine.reads.length ? (
        <Table head={["اليوم", "طلاب", "مقالات اتفتحت", "خلصوها"]} empty="">
          {magazine.reads.map(({ day, readers, opened, done }) => (
            <TableRow key={day}>
              <Cell label="اليوم">
                <bdi>{day}</bdi>
              </Cell>
              <Cell label="طلاب">{readers}</Cell>
              <Cell label="مقالات اتفتحت">{opened}</Cell>
              <Cell label="خلصوها">{done}</Cell>
            </TableRow>
          ))}
        </Table>
      ) : (
        <p className="text-muted">لسه محدش قرا في آخر 14 يوم.</p>
      )}
      {past.length > 0 && (
        <>
          <h3>اتنشر قبل كده</h3>
          <Topics topics={past} {...shared} />
        </>
      )}
    </>
  );
}

/** What is on today, what comes next, what the automation is writing, and how many students read. */
export const MagazineTab = (props: TabProps) => (
  <Loaded<Magazine> host={props.host} path="reading?mag=1">
    {(magazine, refresh) => <Overview {...props} magazine={magazine} refresh={refresh} />}
  </Loaded>
);

/** One topic on its five levels, as the students get it. */
export const TopicText = ({ host, topic, onBack }: Pick<TabProps, "host"> & { topic: string; onBack: () => void }) => (
  <Loaded<{ items: MagazineText[] }> host={host} path={`reading?magtext=${encodeURIComponent(topic)}`}>
    {({ items }) => (
      <>
        <h2>📰 {items[0]?.ar || topic}</h2>
        <p>
          <AppButton variant="soft" data-rt="mag" onClick={onBack}>
            رجوع
          </AppButton>
        </p>
        {items.map(({ lv, title, summary, paras, quiz, gloss = [] }) => (
          <AppCard key={lv} className="mb-3">
            <b>{lv}</b>
            <div lang="de" dir="ltr" className="text-left">
              <h3>{title}</h3>
              <p>
                <i>{summary}</i>
              </p>
              {paras.map((text) => (
                <p key={text} className="leading-[1.7]">
                  {text}
                </p>
              ))}
              <ol>
                {quiz.map(({ q, o, a }) => (
                  <li key={q}>
                    {q} <b>{o[a]}</b>
                  </li>
                ))}
              </ol>
            </div>
            <p className={SMALL}>
              {gloss.map(({ g, l, ar }, place) => (
                <span key={l}>
                  {place > 0 && " · "}
                  <bdi lang="de">{g ? `${g} ${l}` : l}</bdi> = {ar}
                </span>
              ))}
            </p>
          </AppCard>
        ))}
      </>
    )}
  </Loaded>
);
