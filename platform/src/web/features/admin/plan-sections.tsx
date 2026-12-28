import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton } from "../../app/ui";
import { textIn } from "./content";
import { ChoiceField, SMALL } from "./kit";
import type { Package } from "./packages";
import { fullRules, isOpen, type Rules, SECTIONS, TRIAL, withAccess, withDefaults } from "./plan-access";
import type { Settings, Tier } from "./settings";

const GAMES: Record<string, string> = { last60: "Last 60", lieordie: "Lie or Die", germanlife: "German Life" };
const TIERS: [Tier, string][] = [
  ["entry", "أساسي"],
  ["middle", "متوسط"],
  ["top", "متقدم"],
];

interface Entitlement {
  pick?: string[];
  levels?: string[];
  months?: number;
  sessions?: number;
  trainer?: unknown;
}
export type Plan = Package & { ent?: Entitlement };
const planText = ({ pick, levels = [], months, sessions, trainer }: Entitlement) =>
  [
    pick ? `مستوى واحد من ${pick.join(" / ")}` : levels.join(" + ") || "المستويات باختيار الإدارة",
    `${months} شهر`,
    `${sessions} جلسة`,
    trainer ? "يشمل متابعة مدرّب" : "بدون متابعة مدرّب تلقائية",
  ].join(" · ");
const planName = ({ id, name }: Plan) =>
  textIn(name, "ar") || textIn(name, "en") || (typeof name === "string" && name) || id;

/** Which sections of the student app every package opens. */
export function PlanSections({
  host,
  plans,
  settings,
  onChange,
}: {
  host: AdminHost;
  plans: Plan[];
  settings: Settings;
  onChange: (part: Partial<Settings>, note?: string) => void;
}) {
  const ids = plans.map(({ id }) => id.toLowerCase());
  const [plan, setPlan] = useState(ids.includes("pro") ? "pro" : (ids[0] ?? TRIAL));
  const chosen = plans.find(({ id }) => id.toLowerCase() === plan);
  const { arcade = {}, reading } = settings;
  const rules = fullRules(settings.plan_access?.sections);
  const change = (sections: Rules, note?: string) => onChange({ plan_access: { sections } }, note);
  const tier = arcade.plan_tier?.[plan] ?? arcade.default_tier ?? "entry";
  const { games = [], daily = 99 } = arcade.tiers?.[tier] ?? {};
  const playable = arcade.enabled && arcade.staff_only === false;
  const names = Object.keys(SECTIONS);
  return (
    <div
      id="paCard"
      className="card mb-6 scroll-mt-16 rounded-[14px] border border-t-5 border-solid border-transparent border-t-[#097366] bg-white p-5 max-[860px]:scroll-mt-32 max-[900px]:p-4"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <b className="text-[21px]">صلاحيات الباقات</b>
          <p className={SMALL}>
            اختار الباقة وحدد الأقسام المتاحة لكل المشتركين فيها. لتفعيل طالب بعينه افتح «الطلاب» ثم «تفعيل».
          </p>
        </div>
        <strong id="paCount" className="rounded-[20px] bg-[#102d4e] px-3.5 py-1.5 whitespace-nowrap text-white">
          {names.filter((name) => isOpen(rules[name], plan)).length} من {names.length}
        </strong>
      </div>
      <div className="mt-1 mb-2.5 flex flex-wrap gap-1.5">
        <AppButton variant="gold" id="paStu" onClick={() => host.open("students")}>
          🎓 فعّل باقة لطالب
        </AppButton>
        <AppButton
          variant="soft"
          id="paReset"
          onClick={() => change(withDefaults(rules, plan, ids), "رجعت للأصل · اضغط «حفظ الإعدادات»")}
        >
          ↺ رجّع أقسام الباقة دي للأصل
        </AppButton>
      </div>
      <p className={`mt-0 text-muted ${SMALL}`}>
        الأقسام اللي بتعلّم عليها هنا هي نفسها اللي بتظهر في وصف الباقة في صفحة الأسعار، وهي اللي بتتفتح للطالب أول ما
        تفعّله.
      </p>
      <ChoiceField
        label="الباقة أو التجربة"
        id="paPlan"
        choices={[
          ...plans.map((one): [string, string] => [one.id.toLowerCase(), planName(one)]),
          [TRIAL, "التجربة المجانية"],
        ]}
        value={plan}
        onChange={({ target }) => setPlan(target.value)}
      />
      <p id="paInfo" className="rounded-xl bg-[#eef5fa] p-3">
        {chosen ? planText(chosen.ent ?? {}) : "عينة A1.1 فقط"}
      </p>
      <div id="paGrid" className="grid grid-cols-[repeat(auto-fit,minmax(min(225px,100%),1fr))] gap-2.5">
        {Object.entries(SECTIONS).map(([name, { name: title, about, rule }]) => (
          <label
            key={name}
            className="flex cursor-pointer gap-2.5 rounded-[14px] border border-solid border-[#d3dce7] p-3.5 has-checked:border-[#66b9a5] has-checked:bg-[#ecfaf6] has-checked:text-[#07574c]"
          >
            <input
              type="checkbox"
              data-sec={name}
              checked={isOpen(rules[name], plan)}
              onChange={({ target }) =>
                change({ ...rules, [name]: withAccess(rules[name] ?? rule, plan, target.checked, ids) })
              }
              className="size-6 flex-none accent-[#087568]"
            />
            <span>
              <b>{title}</b>
              <small className="block leading-[1.6] text-[#45556c]">{about}</small>
            </span>
          </label>
        ))}
      </div>
      {chosen && (
        <div id="paExtra">
          <p id="paRead">
            القراءة اليومية:{" "}
            {reading?.enabled === false
              ? "معطّلة من إعدادات النشر"
              : isOpen(rules.read, plan)
                ? "متاحة مع النقاط"
                : "مغلقة لهذه الباقة"}
          </p>
          <ChoiceField
            label="ألعاب الباقة"
            id="paTier"
            choices={TIERS}
            value={tier}
            onChange={({ target }) =>
              onChange({ arcade: { ...arcade, plan_tier: { ...arcade.plan_tier, [plan]: target.value as Tier } } })
            }
          />
          <p id="paGames" className={SMALL}>
            {playable ? "بعد إكمال مهمة اليوم" : "مقفولة للطلاب حاليًا"} ·{" "}
            {games.map((game) => GAMES[game] ?? game).join(" + ")} · {daily} جلسة يوميًا
          </p>
        </div>
      )}
      <p className={`text-muted ${SMALL}`}>
        إلغاء قسم مشترك يحصره في باقي الباقات الحالية. الألعاب لها حدود منفصلة بالأسفل، والقراءة اليومية لها إعدادات نشر
        مستقلة. تغيير الأقسام لا يغيّر مدة الاشتراكات الحالية أو رصيد الجلسات.
      </p>
    </div>
  );
}
