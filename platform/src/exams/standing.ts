import { and, asc, desc, eq, gt } from "drizzle-orm";
import type { Assignment } from "../course/assignments";
import { homeworkMark } from "../course/homework";
import { restartedAt } from "../course/state";
import type { Database, RowsOf } from "../db/client";
import { exams, submissions } from "../db/schema";
import { currentLevelQuery } from "../shared/subscription";
import { parseJson } from "../shared/values";

/** The settings row with the rule that a trainer has to see every homework before the exam. */
export const RULES_SETTING = "rules";

const DAY_MS = 86_400_000;
const WAIT_DAYS = 3;
export const FAILED = 0;
export const PASSED = 1;
/** Handed in; the trainer still marks the speaking part. */
export const PENDING = 2;

/** What decides whether a student may take the exam of the current level. */
export function examQueries(db: Database, userId: number) {
  const level = currentLevelQuery(userId);
  const restarted = restartedAt(userId, level);
  return [
    db
      .select({
        id: submissions.id,
        assignmentId: submissions.assignmentId,
        status: submissions.status,
        grade: submissions.grade,
      })
      .from(submissions)
      .where(and(eq(submissions.userId, userId), gt(submissions.created, restarted)))
      .orderBy(asc(submissions.id)),
    db
      .select()
      .from(exams)
      .where(and(eq(exams.userId, userId), eq(exams.level, level), gt(exams.created, restarted)))
      .orderBy(desc(exams.id))
      .limit(1),
  ] as const;
}

interface ExamRules {
  homework: readonly Assignment[];
  rulesSetting: string | undefined;
  /** Only homework the trainer has graded well enough counts (COURSE_FINAL_GRADES). */
  needsTrainer: boolean;
  /** The preview account of the team opens every exam at any time. */
  isPreview: boolean;
}

export function examStanding(
  { homework, rulesSetting, needsTrainer, isPreview }: ExamRules,
  [handedIn, [last]]: RowsOf<ReturnType<typeof examQueries>>,
) {
  const required = homework.filter((task) => task.required);
  const mustBeSeen = Boolean(parseJson<{ exam_review?: unknown }>(rulesSetting)?.exam_review);
  const lastHandIns = new Map(handedIn.map((row) => [row.assignmentId, row]));
  const counts = (row: (typeof handedIn)[number]) => {
    if (needsTrainer) return homeworkMark({ ...row, ai: null }, true).st === "pass";
    return mustBeSeen ? row.status === "reviewed" : row.status !== "redo";
  };
  const missing = required.filter(({ id }) => {
    const row = lastHandIns.get(id);
    return !row || !counts(row);
  });
  const unseen = missing.filter(({ id }) => (lastHandIns.get(id)?.status ?? "redo") !== "redo").length;
  const open = missing.length;
  const isPassed = last?.passed === PASSED;
  const pending = last?.passed === PENDING;
  const result = parseJson<{ detail?: Marks }>(last?.detail);
  const endOfWait = last?.passed === FAILED ? Date.parse(last.created) + WAIT_DAYS * DAY_MS : 0;
  const wait = Math.max(0, endOfWait - Date.now());
  return {
    open,
    total: required.length,
    ...(mustBeSeen && unseen > 0 && { unseen }),
    eligible: !open && !wait && !pending && !isPassed,
    passed: isPassed,
    pending,
    wait_ms: wait,
    last_score: last && !pending ? last.score : null,
    ...(isPassed && { weak: result ? weakParts(result.detail) : [] }),
    ...(isPreview && { eligible: true, open: 0, wait_ms: 0, pending: false, passed: false, last_score: null }),
  };
}

type Marks = Record<string, unknown>;
const PARTS = ["Lesen", "Hören", "Schreiben", "Sprechen"];
const OFFICIAL_PASS_MARK = 60;

/**
 * Our exam asks for 60 on average, the official ones ask for 60 in every part: a part below that says that a student who
 * passed here is not ready there.
 */
export const weakParts = (marks: Marks | undefined): string[] =>
  PARTS.filter((part) => !(Number(marks?.[part]) >= OFFICIAL_PASS_MARK));
