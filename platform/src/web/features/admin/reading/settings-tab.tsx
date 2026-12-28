import { type ComponentProps, useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppCard } from "../../../app/ui";
import { Check, ChoiceField, NumberField, SaveButton, SMALL, TWO } from "../kit";
import { Loaded } from "../loaded";
import type { TabProps } from "./parts";
import { checkedSettings, READING_DEFAULTS, type ReadingSettings } from "./reading";

const UNREAD = "النشر التلقائي معناه إن مقالات هتوصل للطلاب من غير ما حد يقراها. متأكد؟";
const Line = (props: ComponentProps<typeof Check>) => (
  <div className="flex min-h-11 items-center">
    <Check {...props} />
  </div>
);

function Settings({ host, start }: { host: AdminHost; start: ReadingSettings }) {
  const [saved, setSaved] = useState(start);
  const [draft, setDraft] = useState(start);
  const change = (part: Partial<ReadingSettings>) => setDraft({ ...draft, ...part });
  async function save() {
    if (draft.auto && !saved.auto && !(await host.ask(UNREAD))) return false;
    const reading = checkedSettings(draft);
    const result = await host.send("settings", { reading }, "PUT");
    host.notify(result.ok ? "اتحفظ ✓" : `✗ ${result.error ?? "مااتحفظش"}`, result.ok);
    if (result.ok) setSaved(reading);
    return result.ok;
  }
  return (
    <AppCard>
      <Line id="rsE" checked={draft.enabled} onChange={({ target }) => change({ enabled: target.checked })}>
        الوحدة شغالة للطلاب
      </Line>
      <Line id="rsMag" checked={draft.mag} onChange={({ target }) => change({ mag: target.checked })}>
        موضوع جديد كل يوم بخمس مستويات
      </Line>
      <Line id="rsMagAi" checked={draft.mag_ai} onChange={({ target }) => change({ mag_ai: target.checked })}>
        الكتابة الآلية تجهّز مواضيع جديدة لما الاحتياطي يقل (كل نص لازم يعدّي الفحوصات)
      </Line>
      <Line id="rsPractice" checked={draft.practice} onChange={({ target }) => change({ practice: target.checked })}>
        تمرين يومي بنقاط لو مفيش مقال منشور
      </Line>
      <p className={SMALL}>
        الأخبار محتاجة مصادر وملخصات معتمدة في قسم النشر. التمرين مستقل عن الأخبار ولا يستخدم رصيد الذكاء الاصطناعي.
      </p>
      <ChoiceField
        label="مين يقرا"
        id="rsW"
        choices={[
          ["enrolled", "الطلاب المشتركين في مستوى"],
          ["all", "كل الطلاب المسجلين"],
        ]}
        value={draft.who}
        onChange={({ target }) => change({ who: target.value === "all" ? "all" : "enrolled" })}
      />
      <div className={TWO}>
        <NumberField
          label="المقال يفضل منشور (أيام)"
          id="rsD"
          min="1"
          max="30"
          value={draft.days}
          onNumber={(days) => change({ days })}
        />
        <NumberField
          label="درجة النجاح في الأسئلة %"
          id="rsP"
          min="30"
          max="100"
          value={draft.pass}
          onNumber={(pass) => change({ pass })}
        />
      </div>
      <Line id="rsA" checked={draft.auto} onChange={({ target }) => change({ auto: target.checked })}>
        انشر لوحده المقال اللي يعدّي كل الفحوصات (من غير مراجعة)
      </Line>
      <Line id="rsY" checked={draft.daily} onChange={({ target }) => change({ daily: target.checked })}>
        التشغيل اليومي (أول زيارة في اليوم بتشغّله)
      </Line>
      <NumberField
        label="عدد المقالات في اليوم"
        id="rsG"
        min="1"
        max="10"
        value={draft.target}
        onNumber={(target) => change({ target })}
      />
      <div className="mt-2.5">
        <SaveButton key={JSON.stringify(draft)} id="rsSave" onSave={save}>
          احفظ
        </SaveButton>
      </div>
    </AppCard>
  );
}

export const SettingsTab = ({ host }: TabProps) => (
  <Loaded<{ reading?: ReadingSettings }> host={host} path="settings">
    {({ reading }) => <Settings host={host} start={{ ...READING_DEFAULTS, ...reading }} />}
  </Loaded>
);
