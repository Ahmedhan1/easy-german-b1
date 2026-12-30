import { and, eq, inArray } from "drizzle-orm";
import type { BatchItem, BatchResponse } from "drizzle-orm/batch";
import type { Sessions } from "../auth/sessions";
import { ADMIN_PASSWORD_SETTING, staffSession } from "../auth/staff";
import { studentSession } from "../auth/student";
import type { Database } from "../db/client";
import { arcadeDaily, arcadeTrial, learnProgress, settings, users } from "../db/schema";
import { ACCESS_SETTING, hasEnded, subscriptionQuery } from "../shared/subscription";
import { parseJson, toInteger } from "../shared/values";
import { isForChildren } from "../shop/packages";
import { type ArcadeRules, GAMES, isGame, rulesOf } from "./rules";

type Trial =
  | { game: string; chapter: string; expires: string; active: boolean }
  | { available: true; game: string; chapter: string; hours: number };

/** Who may play what on a day, as the pages of the arcade get it. */
export interface Access {
  open: boolean;
  /** The preview account or a signed-in member of the team: everything, without a limit. */
  staff: boolean;
  flag: { enabled: boolean; staff_only: boolean };
  day: string;
  released: ArcadeRules["released"];
  demo: ArcadeRules["demo"];
  games: string[];
  daily: number;
  used: number;
  tier: string | null;
  mission: { done: boolean; n: number; goal: number } | null;
  trial: Trial | null;
  paid: boolean;
  reason: string;
}

type Query = BatchItem<"sqlite">;

const STAFF_SESSIONS = 99;
const NOBODY = -1;

function missionOf(rules: ArcadeRules, day: string, progress: string | undefined): Access["mission"] {
  const saved = parseJson<{ goal?: unknown; days?: Record<string, unknown> }>(progress);
  const goal = Math.max(1, toInteger(saved?.goal, rules.mission_goal));
  const done = toInteger(saved?.days?.[day]);
  return { done: !toInteger(rules.mission_goal) || done >= goal, n: done, goal };
}

function trialOf(rules: ArcadeRules, started: typeof arcadeTrial.$inferSelect | undefined, paid: boolean) {
  if (started) {
    const { game, chapter, expires } = started;
    return { game, chapter, expires, active: Date.parse(expires) > Date.now() };
  }
  const { game, chapter, hours } = rules.demo;
  return paid ? null : ({ available: true, game, chapter, hours } as const);
}

/** Why an account without a subscription cannot play, unless its free day is running. */
function lockReason(trial: Trial | null, ended: boolean): string {
  if (trial && "active" in trial && trial.active) return ended ? "expired" : "";
  if (ended) return "expired";
  return trial && "available" in trial ? "trial" : "subscribe";
}

/**
 * The student behind a request and what they may play; `student` is null for a member of the team without a student
 * account, `accounts` is the row it comes from. Everything is read in one batch: the games ask with every step, and each separate query costs its own way to
 * the database. That is also why a route hands in its own `queries`; their `rows` come back in the same order.
 *
 * `isStep`: one step inside a chapter that is already open. The sessions of the day and the daily exercise were checked
 * when it was opened, so they are not read again (`used` and `mission` say nothing then).
 */
export async function readAccess<const Queries extends readonly Query[] = []>(
  db: Database,
  { sessions, day, queries, isStep }: { sessions: Sessions; day: string; queries?: Queries; isStep?: boolean },
) {
  const session = studentSession(db, sessions);
  const team = staffSession(sessions);
  const userId = session?.userId ?? NOBODY;
  const own = queries ?? [];
  const ofToday = [
    db
      .select({ used: arcadeDaily.used })
      .from(arcadeDaily)
      .where(and(eq(arcadeDaily.userId, userId), eq(arcadeDaily.day, day))),
    db.select({ data: learnProgress.data }).from(learnProgress).where(eq(learnProgress.userId, userId)),
  ];
  const [settingRows, userRows, subscriptions, trials, ...others] = await db.batch([
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, ["arcade", ACCESS_SETTING, ADMIN_PASSWORD_SETTING])),
    db
      .select()
      .from(users)
      .where(inArray(users.id, [userId, team?.userId ?? NOBODY])),
    subscriptionQuery(db, userId),
    db.select().from(arcadeTrial).where(eq(arcadeTrial.userId, userId)),
    ...own,
    ...(isStep ? [] : ofToday),
  ]);
  // TypeScript loses the types of the queries behind the first four
  const rows = others.slice(0, own.length) as unknown as BatchResponse<Queries>;
  const [days, progress] = others.slice(own.length) as [{ used: number }[]?, { data: string }[]?];
  const setting = (key: string) => settingRows.find((row) => row.key === key)?.value;
  const rules = rulesOf(parseJson<Partial<ArcadeRules>>(setting("arcade")));
  const accounts = userRows.filter((row) => row.id === userId);
  const student = session?.check(accounts) ?? null;
  const member = team?.check(
    userRows.find((row) => row.id === team.userId),
    setting(ADMIN_PASSWORD_SETTING),
  );
  const staff = student?.role === "preview" || Boolean(member);
  const access: Access = {
    open: staff || (rules.enabled && !rules.staff_only),
    staff,
    flag: { enabled: Boolean(rules.enabled), staff_only: Boolean(rules.staff_only) },
    day,
    released: rules.released,
    demo: rules.demo,
    games: [],
    daily: 0,
    used: 0,
    tier: null,
    mission: null,
    trial: null,
    paid: false,
    reason: "",
  };
  const answer = { student, accounts, access, rules, rows };
  if (!access.open) access.reason = "closed";
  else if (staff) {
    const mission = { done: true, n: 0, goal: 0 };
    Object.assign(access, { games: [...GAMES], daily: STAFF_SESSIONS, tier: "staff", paid: true, mission });
  } else if (student) {
    const subscription = student.status === "active" ? subscriptions[0] : undefined;
    const ended = Boolean(subscription && hasEnded(subscription.end, setting(ACCESS_SETTING)));
    if (subscription && !ended) {
      const plan = subscription.package ?? "";
      const tier = rules.plan_tier[plan.toLowerCase()] || rules.default_tier;
      const { games, daily } = rules.tiers[tier] ?? rules.tiers.entry ?? { games: [], daily: 0 };
      access.paid = true;
      access.tier = tier;
      // the story games are for adults
      access.games = isForChildren(plan) ? [] : games.filter(isGame);
      access.daily = Math.max(0, toInteger(daily, 2));
      access.mission = missionOf(rules, day, progress?.[0]?.data);
    }
    access.trial = trialOf(rules, trials[0], access.paid);
    access.used = days?.[0]?.used ?? 0;
    if (!access.paid) access.reason = lockReason(access.trial, ended);
  }
  return answer;
}

/** How this account may open a chapter right now, or null. */
export function admission(access: Access, game: string, chapter: string): "staff" | "paid" | "trial" | null {
  if (!access.open || !isGame(game)) return null;
  if (access.staff) return "staff";
  if (!access.released[game]?.includes(chapter)) return null;
  if (access.paid && access.games.includes(game)) return "paid";
  const { trial } = access;
  const onTrial = trial && "active" in trial && trial.active && trial.game === game && trial.chapter === chapter;
  return onTrial ? "trial" : null;
}

export const sessionsLeft = (access: Access) => Math.max(0, access.daily - access.used);
