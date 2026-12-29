import type { StudentAccess } from "../access/student-access";
import { parseJson } from "../shared/values";

/** The settings row of the daily reading. */
export const READING_SETTING = "reading";

const DEFAULT_RULES = {
  enabled: true,
  /** "enrolled": only accounts with a level; "all": every account. */
  who: "enrolled",
  /** How long an article stays open. */
  days: 7,
  /** Percent of right answers that finish an article. */
  pass: 60,
  /** The pipeline that writes articles every day: how many, … */
  daily: false,
  target: 5,
  /** … published straight away when they pass every check, … */
  auto: false,
  /** … from pages of the day when the team left too few briefs. */
  collect: true,
  /** The magazine that publishes a topic of its bank every day. */
  mag: true,
  /** Whether the language model fills that bank. */
  mag_ai: true,
  /** A practice text on days without an article. */
  practice: true,
};
const DEFAULT_XP = { read: 15, quiz: 20, perfect: 10, day: 10 };

export type ReadingRules = typeof DEFAULT_RULES & { xp: typeof DEFAULT_XP };

export function readingRules(setting: string | undefined): ReadingRules {
  const saved = parseJson<Partial<ReadingRules>>(setting);
  return { ...DEFAULT_RULES, ...saved, xp: { ...DEFAULT_XP, ...saved?.xp } };
}

export const mayRead = ({ enabled, who }: ReadingRules, access: StudentAccess) =>
  access.all ||
  (enabled && (!access.paid || access.sections.includes("read")) && (who === "all" || access.levels.length > 0));
