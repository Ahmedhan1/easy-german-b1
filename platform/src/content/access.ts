import { eq } from "drizzle-orm";
import type { Context } from "hono";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { PLAN_SETTING, SECTIONS, type Section, trialSections } from "../access/sections";
import { accessOf, accessQueries, settingReader } from "../access/student-access";
import { trialOfVisitor } from "../access/trial";
import type { Api } from "../api/context";
import { isSignedInTeam } from "../auth/staff";
import { studentSession } from "../auth/student";
import { courseOf, type Learner } from "../course/routes";
import { type CourseState, courseQueries } from "../course/state";
import { inGroups } from "../db/client";
import { settings } from "../db/schema";
import { type EvidenceRows, evidenceQueries } from "../plan/evidence";
import { isLevel, type Level } from "../shared/levels";

/** The folders of /learn/lv/: one for each level, and what belongs to several of them. */
const BUCKETS = ["common", "trial", "teaser", "paid", "A1", "A2", "B1", "B2", "C1"] as const;
export type Bucket = (typeof BUCKETS)[number];
export const isBucket = (name: string): name is Bucket => (BUCKETS as readonly string[]).includes(name);

/** The section of the app a file belongs to; a file without one opens with the level alone. */
const SECTION_OF: Record<string, Section> = {
  ...{ grammar: "gram", reading: "read", listening: "hear", writing: "write", speaking: "speak", videos: "watch" },
  ...{ fun: "fun", exams: "prep", beruf: "beruf", interview: "interview", hire: "hire", kids: "kids" },
};
const sectionOf = (file: string) => SECTION_OF[file.startsWith("kids-") ? "kids" : file];

/** What somebody may open of the learning content. */
interface Entitlement {
  all: boolean;
  paid: boolean;
  trial: boolean;
  /** The subscription is over. */
  expired?: unknown;
  levels: readonly Level[];
  sec: readonly Section[];
}
const EVERYTHING: Entitlement = { all: true, paid: true, trial: false, levels: [], sec: SECTIONS };

export function mayRead({ all, paid, trial, levels, sec }: Entitlement, bucket: Bucket, file: string): boolean {
  // titles only: what the free days show of the locked parts
  if (all || bucket === "teaser") return true;
  const section = sectionOf(file);
  if (section && !sec.includes(section)) return false;
  if (bucket === "common" || bucket === "trial") return paid || trial;
  // a job course can be opened for the free days as well
  if (bucket === "paid") return paid || Boolean(section);
  return levels.includes(bucket);
}

export interface Reader {
  entitlement: Entitlement;
  /** An account, not only the free days of a visitor. */
  isSignedIn: boolean;
  /** Its course of a level, and what the order of the options depends on. */
  course: (level: Level) => Promise<{ state: CourseState; seed: string } | null>;
}

/** Who asks for content, with everything about them from one batch; `wanted` are the levels whose course is needed. */
export async function readerOf(c: Context<Api>, wanted: readonly string[]): Promise<Reader> {
  const { db, cookies } = c.var;
  const nobody = { isSignedIn: false, course: async () => null };
  if (!cookies.viewed && (await isSignedInTeam(db, c.env.SECRET, cookies))) {
    return { ...nobody, entitlement: EVERYTHING };
  }
  const session = await studentSession(db, c.env.SECRET, cookies);
  if (session) {
    const levels = wanted.filter(isLevel);
    const read = [
      accessQueries(db, session),
      [lateWorkQuery(db, session.userId)],
      levels.length ? evidenceQueries(db, session.userId) : [],
      ...levels.map((level) => courseQueries(db, session.userId, level)),
    ] as const;
    const [account, [worked], evidence, ...courses] = inGroups(read, await db.batch(read.flat() as never));
    const [accounts, settingRows, [subscription], [trial]] = account;
    const student = session.check(accounts);
    if (student) {
      const setting = settingReader(settingRows);
      const access = await accessOf(student, { setting, subscription, trial }, { secret: c.env.SECRET, cookies });
      const learner: Learner = { student, access, subscription, setting };
      const isActive = student.status === "active";
      return {
        entitlement: entitlementsOf({ access, subscription, setting, isActive }, worked),
        isSignedIn: true,
        course: async (level) => {
          const rows = courses[levels.indexOf(level)];
          if (!rows) return null;
          const [progress, overrides, handedIn] = rows;
          const state = await courseOf(c, learner, level, { progress, overrides, handedIn }, evidence as EvidenceRows);
          return { state, seed: `${c.env.SECRET}|${student.id}` };
        },
      };
    }
  }
  const until = await trialOfVisitor(c.env.SECRET, cookies);
  const nothing: Entitlement = { all: false, paid: false, trial: false, levels: [], sec: [] };
  if (!until || until <= Date.now()) return { ...nobody, entitlement: nothing };
  const [rules] = await db.select().from(settings).where(eq(settings.key, PLAN_SETTING));
  return { ...nobody, entitlement: { ...nothing, trial: true, sec: trialSections(rules?.value) } };
}
