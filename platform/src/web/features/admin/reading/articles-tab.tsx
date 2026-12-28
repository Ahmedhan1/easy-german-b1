import { useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, AppCard } from "../../../app/ui";
import { German } from "../../student/parts";
import { Cell, cairoTime, SMALL, Table, TableRow } from "../kit";
import { Loaded } from "../loaded";
import { Buttons, sendReading, type TabProps } from "./parts";
import { type ArticleList, type ArticleRow, type ArticleState, type ReadingSettings, stateName } from "./reading";

const STATES: [ArticleState, string][] = [
  ["", "الكل"],
  ["active", "منشورة الآن"],
  ["expired", "انتهت (أكتر من 7 أيام)"],
  ["draft", "مسودات"],
  ["archived", "مؤرشفة"],
];
const ARCHIVE = "أرشفة المقال؟ مش هيظهر للطلاب الجداد، واللي فتحوه هيلاقوه في السجل.";

/** Turns the module on; its other settings stay as they are. */
async function turnOn(host: AdminHost): Promise<boolean> {
  const { reading } = await host.load<{ reading?: ReadingSettings }>("settings");
  const result = await host.send("settings", { reading: { ...reading, enabled: true } }, "PUT");
  host.notify(result.ok ? "القراءة اليومية اتشغّلت للطلاب ✓" : "✗ مااتحفظش", result.ok);
  return result.ok;
}
const TurnedOff = ({ onTurnOn }: { onTurnOn: () => void }) => (
  <AppCard id="rdOff" role="alert" tone="warning" className="mb-3">
    <b>⛔ القراءة اليومية مقفولة لكل الطلاب دلوقتي</b>
    <p className={`my-1.5 ${SMALL}`}>
      عشان كده الطالب مش بيشوف لا مقالات ولا نقاط ولا التمرين اليومي. أول ما تشغّلها، المشتركين (حسب أقسام باقتهم)
      بيلاقوا قسم «القراءة اليومية» بالنقاط، ولو مفيش مقال منشور بيظهر لهم تمرين اليوم تلقائيًا.
    </p>
    <AppButton variant="gold" id="rdOn" onClick={onTurnOn}>
      ▶️ شغّل القراءة اليومية للطلاب
    </AppButton>
  </AppCard>
);

function Articles({
  host,
  articles,
  onEdit,
  refresh,
}: {
  host: AdminHost;
  articles: ArticleRow[];
  onEdit: (id: number) => void;
  refresh: () => Promise<void>;
}) {
  async function change(action: "publish" | "republish" | "archive", id: number) {
    if (action === "archive" && !(await host.ask(ARCHIVE))) return;
    await sendReading(host, { action, id }, "تم ✓");
    await refresh();
  }
  return (
    <Table id="rdT" head={["العنوان", "المستوى", "القسم", "الحالة", "اتنشرت", ""]} empty="مفيش مقالات هنا.">
      {articles.map((article) => {
        const { id, title, lv, cat, status, active, published_at } = article;
        return (
          <TableRow key={id} data-id={id}>
            <Cell label="العنوان">
              <German>{title}</German>
            </Cell>
            <Cell label="المستوى">{lv}</Cell>
            <Cell label="القسم">{cat}</Cell>
            <Cell label="الحالة">{stateName(article)}</Cell>
            <Cell label="اتنشرت">{cairoTime(published_at) || "—"}</Cell>
            <Cell>
              <Buttons>
                <AppButton variant="soft" data-ed={id} onClick={() => onEdit(id)}>
                  تعديل
                </AppButton>
                {status === "draft" && (
                  <AppButton variant="navy" data-ra="publish" data-id={id} onClick={() => change("publish", id)}>
                    انشر
                  </AppButton>
                )}
                {status !== "draft" && !active && (
                  <AppButton variant="navy" data-ra="republish" data-id={id} onClick={() => change("republish", id)}>
                    انشر تاني (7 أيام جديدة)
                  </AppButton>
                )}
                {status !== "archived" && (
                  <AppButton variant="soft" data-ra="archive" data-id={id} onClick={() => change("archive", id)}>
                    أرشيف
                  </AppButton>
                )}
              </Buttons>
            </Cell>
          </TableRow>
        );
      })}
    </Table>
  );
}

export function ArticlesTab({ host, go }: TabProps) {
  const [only, setOnly] = useState<ArticleState>("");
  return (
    <Loaded<ArticleList> host={host} path={`reading${only && `?status=${only}`}`}>
      {({ enabled, days, active, items }, refresh) => (
        <>
          {!enabled && (
            <TurnedOff
              onTurnOn={async () => {
                if (await turnOn(host)) await refresh();
              }}
            />
          )}
          <p className={`text-muted ${SMALL}`}>
            المقالة بتفضل منشورة {days} أيام وبعدها بتنتهي لوحدها (ولا حاجة بتتمسح: الطلاب اللي فتحوها بيلاقوها في
            السجل). الوحدة{" "}
            {enabled ? (
              <>
                <b>شغالة</b> للطلاب
              </>
            ) : (
              <>
                <b>مقفولة</b> للطلاب (الأدمن والمعاينة بس)
              </>
            )}{" "}
            · منشور دلوقتي: <b>{active}</b>
          </p>
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {STATES.map(([state, name]) => (
              <AppButton
                key={state}
                variant={state === only ? "navy" : "soft"}
                aria-pressed={state === only}
                data-rf={state}
                onClick={() => setOnly(state)}
              >
                {name}
              </AppButton>
            ))}
          </div>
          <Articles host={host} articles={items} onEdit={(id) => go("edit", id)} refresh={refresh} />
        </>
      )}
    </Loaded>
  );
}
