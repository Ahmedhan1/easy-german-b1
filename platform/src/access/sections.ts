import { isForChildren } from "../shop/packages";

/** The parts of the student app a package or the free trial opens. */
export const SECTIONS = [
  "gram",
  "read",
  "hear",
  "write",
  "speak",
  "watch",
  "fun",
  "prep",
  "beruf",
  "interview",
  "hire",
  "kids",
] as const;
export type Section = (typeof SECTIONS)[number];

interface Rule {
  /** Open during the free trial. */
  trial: boolean;
  /** The packages that open it; "*" for every one. */
  pkgs: "*" | string[];
}

/** The settings row with what the team changed in these rules. */
export const PLAN_SETTING = "plan_access";

const EVERY_PACKAGE: Rule = { trial: true, pkgs: "*" };
export const DEFAULT_RULES: Record<Section, Rule> = {
  gram: EVERY_PACKAGE,
  read: EVERY_PACKAGE,
  hear: EVERY_PACKAGE,
  write: EVERY_PACKAGE,
  speak: EVERY_PACKAGE,
  watch: EVERY_PACKAGE,
  fun: EVERY_PACKAGE,
  prep: EVERY_PACKAGE,
  beruf: { trial: false, pkgs: "*" },
  interview: { trial: false, pkgs: ["pro", "ziel", "komplett", "private"] },
  hire: { trial: false, pkgs: ["hire"] },
  kids: { trial: false, pkgs: ["kids", "kids_pro", "komplett"] },
};
const MAX_PACKAGES = 40;

/** The rule of every section; throws when the setting cannot be read, because the defaults could open too much. */
function rulesOf(setting: string | undefined): [Section, Rule][] {
  const saved = (JSON.parse(setting ?? "{}") as { sections?: Record<string, Partial<Rule>> } | null)?.sections ?? {};
  return SECTIONS.map((section) => {
    const { trial, pkgs } = { ...DEFAULT_RULES[section], ...saved[section] };
    const packages = Array.isArray(pkgs) ? pkgs.map((name) => String(name).toLowerCase()).slice(0, MAX_PACKAGES) : [];
    return [section, { trial: Boolean(trial), pkgs: pkgs === "*" ? "*" : packages }];
  });
}

/** The rules as the team sees them when it picks a package for a student. */
export const planRules = (setting: string | undefined) => Object.fromEntries(rulesOf(setting));

const openFor = (setting: string | undefined, isOpen: (rule: Rule) => boolean) =>
  rulesOf(setting)
    .filter(([, rule]) => isOpen(rule))
    .map(([section]) => section);

export const trialSections = (setting: string | undefined) => openFor(setting, (rule) => rule.trial);

/** A child sees the children's course only. */
export const packageSections = (setting: string | undefined, packageName: string | null): Section[] =>
  isForChildren(packageName)
    ? ["kids"]
    : openFor(setting, ({ pkgs }) => pkgs === "*" || pkgs.includes((packageName ?? "").toLowerCase()));
