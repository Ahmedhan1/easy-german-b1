import { SMALL } from "./kit";

export const AGAIN_QUESTION =
  "الطالب هيبدأ المستوى من أول يوم.\nواجباته ودرجاته وكتبه القديمة هتتحفظ في ملفه، بس مش هتتحسب في الدورة الجديدة.\nنكمّل؟";

/** Whether somebody who takes a level again goes on where they were. */
export const AgainChoice = ({
  name,
  again,
  onChange,
}: {
  name: string;
  again: boolean;
  onChange: (again: boolean) => void;
}) => (
  <fieldset className={`my-2 rounded-[10px] border border-solid border-line px-2.5 py-2 ${SMALL}`}>
    <legend>لو بيجدد نفس المستوى</legend>
    {[
      { value: "", text: "يكمّل على شغله القديم" },
      { value: "1", text: "يبدأ من الأول (القديم يتحفظ)" },
    ].map(({ value, text }) => (
      <label key={value} className="flex min-h-8 items-center gap-1.5">
        <input type="radio" name={name} value={value} checked={again === !!value} onChange={() => onChange(!!value)} />
        {text}
      </label>
    ))}
  </fieldset>
);
