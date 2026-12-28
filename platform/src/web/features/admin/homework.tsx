import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appInput } from "../../app/ui";
import { German, Pill } from "../student/parts";
import { LEVELS } from "./content";
import { Check, Choices, Field, SaveButton, Switch, TextField, useLoaded } from "./kit";

export interface Homework {
  id: number;
  title: string;
  task: string;
  model: string | null;
  week: number | null;
  due_days: number;
  sort: number;
  skill: string | null;
  required: number | null;
  active: unknown;
  src?: string | null;
}
const SKILLS: [string, string][] = [
  ["lesen", "📖 قراءة"],
  ["hoeren", "🎧 استماع"],
  ["schreiben", "✍️ كتابة"],
  ["sprechen", "🎙️ كلام"],
  ["pruefung", "📝 امتحان تجريبي"],
];
const BOX = "pkE mb-3 rounded-2xl border border-solid border-line bg-white p-4";

function HomeworkBox({ host, homework }: { host: AdminHost; homework: Homework }) {
  const { id } = homework;
  const [draft, setDraft] = useState({
    ...homework,
    model: homework.model ?? "",
    skill: homework.skill ?? "",
    required: homework.required !== 0,
    active: !!homework.active,
  });
  const [saved, setSaved] = useState(draft);
  const change = (part: Partial<typeof draft>) => setDraft({ ...draft, ...part });
  async function save() {
    const { title, task, due_days, sort, active, week, skill, required, model } = draft;
    const result = await host.send("assignments", {
      ...{ id, title, task, due_days, sort, active, week, skill, required, model },
    });
    if (result.ok) setSaved(draft);
    else host.notify(`✗ ${result.error ?? "متحفظش"}`, false);
    return result.ok;
  }
  return (
    <div className={`${BOX} ${saved.active ? "" : "opacity-60"}`}>
      <div className="grid grid-cols-[2fr_80px_90px_80px] gap-3 max-[860px]:grid-cols-1">
        <Field
          label={<>العنوان {homework.src === "plan" && <Pill>من خطة الأسابيع</Pill>}</>}
          german
          data-at={id}
          value={draft.title}
          onChange={({ target }) => change({ title: target.value })}
        />
        <Field
          label="الأسبوع"
          type="number"
          min="1"
          max="52"
          data-aw={id}
          value={draft.week ?? ""}
          onChange={({ target }) => change({ week: target.value ? Number(target.value) : null })}
        />
        <Field
          label="بعد (يوم)"
          type="number"
          data-ad={id}
          value={draft.due_days}
          onChange={({ target }) => change({ due_days: Number(target.value) })}
        />
        <Field
          label="الترتيب"
          type="number"
          data-as={id}
          value={draft.sort}
          onChange={({ target }) => change({ sort: Number(target.value) })}
        />
      </div>
      <div className="my-1.5 flex flex-wrap items-center gap-2.5">
        <Choices
          aria-label="المهارة"
          data-ask={id}
          choices={[["", "— المهارة —"], ...SKILLS]}
          value={draft.skill}
          onChange={({ target }) => change({ skill: target.value })}
          className="max-w-48"
        />
        <Check data-arq={id} checked={draft.required} onChange={({ target }) => change({ required: target.checked })}>
          مطلوب للامتحان (بيتصحح)
        </Check>
      </div>
      <TextField
        label="المطلوب (بالألماني)"
        german
        rows={3}
        data-ak={id}
        value={draft.task}
        onChange={({ target }) => change({ task: target.value })}
      />
      <TextField
        label="نموذج الإجابة (اختياري – بيظهر بعد التسليم)"
        german
        rows={2}
        data-am={id}
        value={draft.model}
        onChange={({ target }) => change({ model: target.value })}
      />
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Check data-aa={id} checked={draft.active} onChange={({ target }) => change({ active: target.checked })}>
          مفعّل
        </Check>
        <SaveButton key={JSON.stringify(draft)} data-asv={id} onSave={save}>
          حفظ
        </SaveButton>
        {draft !== saved && <small className="text-[13.6px] text-muted">لسه ما اتحفظش</small>}
      </div>
    </div>
  );
}

const EMPTY = { title: "", task: "", model: "", week: 1, skill: "schreiben", required: true };
function NewHomework({ host, level, onAdded }: { host: AdminHost; level: string; onAdded: () => Promise<void> }) {
  const [draft, setDraft] = useState(EMPTY);
  const change = (part: Partial<typeof draft>) => setDraft({ ...draft, ...part });
  async function add() {
    if (draft.title.trim().length < 2 || draft.task.trim().length < 5)
      return host.notify("✗ اكتب عنوان الواجب والمطلوب فيه الأول", false);
    const result = await host.send("assignments", { level, ...draft, week: draft.week || 1 });
    if (!result.ok) return host.notify(`✗ ${result.error ?? "متحفظش"}`, false);
    setDraft(EMPTY);
    await onAdded();
  }
  return (
    <div className={BOX}>
      <b>
        + واجب جديد لـ <German>{level}</German>
      </b>
      <div className="mt-2 grid gap-2">
        <input
          id="nt"
          aria-label="العنوان"
          placeholder="Titel"
          dir="ltr"
          value={draft.title}
          onChange={({ target }) => change({ title: target.value })}
          className={`${appInput} font-latin`}
        />
        <textarea
          id="nk"
          aria-label="المطلوب (بالألماني)"
          placeholder="Aufgabe…"
          dir="ltr"
          rows={3}
          value={draft.task}
          onChange={({ target }) => change({ task: target.value })}
          className={`${appInput} font-latin`}
        />
        <div className="flex flex-wrap items-center gap-2">
          أسبوع
          <input
            id="nw"
            type="number"
            min="1"
            max="52"
            aria-label="الأسبوع"
            value={draft.week || ""}
            onChange={({ target }) => change({ week: Number(target.value) })}
            className={`${appInput} max-w-22.5`}
          />
          <Choices
            id="nsk"
            aria-label="المهارة"
            choices={SKILLS}
            value={draft.skill}
            onChange={({ target }) => change({ skill: target.value })}
            className="max-w-48"
          />
          <Check id="nrq" checked={draft.required} onChange={({ target }) => change({ required: target.checked })}>
            مطلوب للامتحان
          </Check>
        </div>
        <textarea
          id="nm"
          aria-label="نموذج الإجابة"
          placeholder="Musterlösung (اختياري)"
          dir="ltr"
          rows={2}
          value={draft.model}
          onChange={({ target }) => change({ model: target.value })}
          className={`${appInput} font-latin`}
        />
        <div>
          <AppButton variant="gold" id="nadd" onClick={add}>
            أضف
          </AppButton>
        </div>
      </div>
    </div>
  );
}

function LevelHomework({ host, level, start }: { host: AdminHost; level: string; start: Homework[] }) {
  const [homework, refresh] = useLoaded(host, `assignments?level=${level}`, start);
  return (
    <>
      {homework.map((one) => (
        <HomeworkBox key={one.id} host={host} homework={one} />
      ))}
      <NewHomework host={host} level={level} onAdded={refresh} />
    </>
  );
}

export function HomeworkPage({ host, level, start }: { host: AdminHost; level: string; start: Homework[] }) {
  return (
    <>
      <h2>الواجبات</h2>
      <p className="text-muted">
        واجبات كل مستوى أسبوع بأسبوع. ميعاد التسليم = بداية اشتراك الطالب + الأسبوع × 7 (أو عدد الأيام لو كتبته). «مطلوب
        للامتحان»: بيروح لطابور التصحيح ولازم يتسلّم قبل امتحان المستوى. «تمرين» (قراءة واستماع): بيتحسب خلصان أول ما
        الطالب يسلّمه. نموذج الإجابة بيظهر للطالب بعد ما يسلّم بس.
      </p>
      <Switch
        choices={LEVELS.map((one) => [one, one])}
        value={level}
        onChange={(next) => host.open("assign", next)}
        data="al"
      />
      <LevelHomework key={level} host={host} level={level} start={start} />
    </>
  );
}
