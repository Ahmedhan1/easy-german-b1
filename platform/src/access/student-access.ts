import { inArray } from "drizzle-orm";
import type { StudentSession } from "../auth/student";
import type { Database } from "../db/client";
import { type enrollments, settings } from "../db/schema";
import { isLevel, LEVELS, type Level } from "../shared/levels";
import { ACCESS_SETTING, hasEnded, subscriptionQuery } from "../shared/subscription";
import { parseJson } from "../shared/values";
import { PLAN_SETTING, packageSections, SECTIONS, type Section, trialSections } from "./sections";
import { trialOfVisitor, trialQuery } from "./trial";

type Student = NonNullable<ReturnType<StudentSession["check"]>>;

/** Which learning content an account may open. */
export interface StudentAccess {
  /** The preview account of the team. */
  all: boolean;
  /** A running subscription; it opens its levels. */
  paid: boolean;
  levels: readonly Level[];
  sections: readonly Section[];
  /** When the free days of an account without a subscription end or ended; null when it never had any. */
  trialUntil: number | null;
}

export const isOnTrial = ({ paid, trialUntil }: StudentAccess) =>
  !paid && trialUntil !== null && trialUntil > Date.now();

/**
 * What the rules need, as queries for the first batch of a route: `db.batch([...accessQueries(…), …])`.
 * `settingKeys` are the settings the route itself wants from the same query.
 */
export const accessQueries = (db: Database, session: StudentSession, settingKeys: readonly string[] = []) =>
  [
    session.query,
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, [ACCESS_SETTING, PLAN_SETTING, ...settingKeys])),
    subscriptionQuery(db, session.userId),
    trialQuery(db, session.userId),
  ] as const;

interface AccessRows {
  setting: (key: string) => string | undefined;
  subscription: typeof enrollments.$inferSelect | undefined;
  trial: { until: string | null } | undefined;
}

export const settingReader = (rows: readonly (typeof settings.$inferSelect)[]) => (key: string) =>
  rows.find((row) => row.key === key)?.value;

const EVERYTHING: StudentAccess = { all: true, paid: true, levels: LEVELS, sections: SECTIONS, trialUntil: null };
const NOTHING: StudentAccess = { all: false, paid: false, levels: [], sections: [], trialUntil: null };

export async function accessOf(
  student: Student,
  { setting, subscription, trial }: AccessRows,
  { secret, cookies }: { secret: string; cookies: Map<string, string> },
): Promise<StudentAccess> {
  if (student.role === "preview") return EVERYTHING;
  if (student.status === "active" && subscription) {
    if (hasEnded(subscription.end, setting(ACCESS_SETTING))) return NOTHING;
    const levels = parseJson<unknown[]>(subscription.levels)?.filter(isLevel) ?? [];
    const sections = packageSections(setting(PLAN_SETTING), subscription.package);
    return { ...NOTHING, paid: true, levels, sections };
  }
  const until = trial ? Date.parse(trial.until ?? "") : await trialOfVisitor(secret, cookies);
  if (!until) return NOTHING;
  if (until <= Date.now()) return { ...NOTHING, trialUntil: until };
  return { ...NOTHING, trialUntil: until, sections: trialSections(setting(PLAN_SETTING)) };
}
