/** Which sections of the student app a package opens, and the free trial. "*" stands for every package. */
export interface Rule {
  trial: boolean;
  pkgs: "*" | string[];
}
export type Rules = Record<string, Rule>;

interface Section {
  name: string;
  about: string;
  rule: Rule;
}
const EVERYONE: Rule = { trial: true, pkgs: "*" };
export const SECTIONS: Record<string, Section> = {
  gram: { name: "القواعد", about: "شرح القواعد وتطبيقاتها", rule: EVERYONE },
  read: { name: "القراءة", about: "نصوص المستوى وأسئلة الفهم", rule: EVERYONE },
  hear: { name: "الاستماع", about: "تسجيلات وتمارين فهم المسموع", rule: EVERYONE },
  write: { name: "الكتابة", about: "موضوعات وتدريبات الكتابة", rule: EVERYONE },
  speak: { name: "الكلام", about: "تدريب النطق والمحادثة", rule: EVERYONE },
  watch: { name: "الفيديوهات", about: "فيديوهات المستوى", rule: EVERYONE },
  fun: { name: "الترفيه", about: "أنشطة الترفيه التعليمية، غير ألعاب Arcade", rule: EVERYONE },
  prep: { name: "تدريب الامتحانات", about: "نماذج تدريبية، غير الامتحان النهائي", rule: EVERYONE },
  beruf: { name: "Ausbildung والشغل", about: "اللغة المهنية والتقديم للعمل", rule: { trial: false, pkgs: "*" } },
  interview: {
    name: "محاكي الإنترفيو",
    about: "تدريب المقابلات، الصوت الذكي حسب توافر الخدمة",
    rule: { trial: false, pkgs: ["pro", "ziel", "komplett", "private"] },
  },
  hire: {
    name: "Train to Hire (كورس الكول سنتر B1→C1)",
    about: "مسار خدمة العملاء المتخصص",
    rule: { trial: false, pkgs: ["hire"] },
  },
  kids: {
    name: "كورس الأطفال (5–15 سنة)",
    about: "30 وحدة للأطفال بألعاب وقصص. باقات الأطفال تفتح هذا القسم فقط",
    rule: { trial: false, pkgs: ["kids", "kids_pro", "komplett"] },
  },
};

/** In place of a package: the free trial. */
export const TRIAL = "@trial";

export const fullRules = (saved: Record<string, Partial<Rule>> | undefined): Rules =>
  Object.fromEntries(Object.entries(SECTIONS).map(([name, { rule }]) => [name, { ...rule, ...saved?.[name] }]));

export const isOpen = (rule: Rule | undefined, plan: string): boolean =>
  !!rule && (plan === TRIAL ? rule.trial : rule.pkgs === "*" || rule.pkgs.includes(plan));

/** Opens or closes a section for one package. Taking one out of "every package" leaves all the others. */
export function withAccess(rule: Rule, plan: string, open: boolean, plans: string[]): Rule {
  if (isOpen(rule, plan) === open) return rule;
  if (plan === TRIAL) return { ...rule, trial: open };
  // Train to Hire is a package of its own that is not in every list
  const now = rule.pkgs === "*" ? [...new Set([...plans, "hire"])] : rule.pkgs;
  return { ...rule, pkgs: open ? [...now, plan] : now.filter((other) => other !== plan) };
}

/** The sections of one package as they were meant at first. */
export const withDefaults = (rules: Rules, plan: string, plans: string[]): Rules =>
  Object.fromEntries(
    Object.entries(rules).map(([name, rule]) => [
      name,
      withAccess(rule, plan, isOpen(SECTIONS[name]?.rule, plan), plans),
    ]),
  );
