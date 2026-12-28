import { and, desc, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { exams, messages, users, workNotes } from "../db/schema";
import { certificateNumber, type Detail, passQueries, resultOf } from "../exams/pass";
import { FAILED, PASSED, PENDING } from "../exams/standing";
import { noticeQueries } from "../notes/notice";
import { noteRow } from "../notes/student-notes";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { subscriptionQuery } from "../shared/subscription";
import { parseJson, timestamp } from "../shared/values";
import { nameOf } from "./audit";
import type { AdminApi } from "./staff";
import { studentsOf } from "./students";

/** The level exams, and the parts the assistant could not mark. */
const SHOWN = 250;
const NOTES_READ = 500;

export async function examList(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const isPending = sql`${exams.passed} = ${PENDING}`;
  const [rows, notes] = await db.batch([
    db
      .select({
        ...{ id: exams.id, user_id: exams.userId, level: exams.level, created: exams.created, score: exams.score },
        ...{ detail: exams.detail, passed: exams.passed, name: users.name, phone: users.phone },
      })
      .from(exams)
      .innerJoin(users, eq(users.id, exams.userId))
      .where(studentsOf(member))
      // those that wait come first, the oldest at the top; then the newest results
      .orderBy(desc(isPending), sql`CASE WHEN ${isPending} THEN ${exams.id} ELSE -${exams.id} END`)
      .limit(SHOWN),
    db.select().from(workNotes).where(eq(workNotes.src, "exam")).orderBy(desc(workNotes.id)).limit(NOTES_READ),
  ]);
  const notesOn = Map.groupBy(notes.reverse(), ({ srcId }) => srcId);
  return json(
    rows.map((row) => ({
      ...row,
      detail: parseJson(row.detail) ?? {},
      notes: (notesOn.get(String(row.id)) ?? []).map(noteRow),
    })),
  );
}

const OPEN_PARTS = { Schreiben: "الكتابة", Sprechen: "الكلام" };
const markSchema = z.object({ id: integer(), Schreiben: anything, Sprechen: anything, note: text(2000) });
const resultText = (level: string, score: number, isPassed: boolean) =>
  `${isPassed ? "🎉" : "📋"} نتيجة امتحان ${level}: ${score}% – ${
    isPassed ? "نجحت! الشهادة في «الشهادات»." : "هذه المرة لم تنجح. راجع مع الترينر ويمكنك أن تعيد بعد 3 أيام."
  }`;
const marked = () => failure("هذا الامتحان صُحّح من قبل", 409);

/** Marks the open parts of an exam: with that the result is there, and the certificate when it is passed. */
export async function markExam(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 4000, markSchema);
  const [found] = await db
    .select({ exam: exams, student: users })
    .from(exams)
    .innerJoin(users, eq(users.id, exams.userId))
    .where(and(eq(exams.id, body.id), studentsOf(member)));
  if (!found) return failure("هذا الامتحان ليس لطالب من طلابك", 403);
  const { exam, student } = found;
  const { level } = exam;
  if (exam.passed !== PENDING) return marked();
  const stored = parseJson<{ detail?: Detail }>(exam.detail);
  const detail: Detail = { ...stored?.detail };
  for (const part of ["Schreiben", "Sprechen"] as const) {
    const given = body[part];
    if (given === undefined || given === null || given === "") {
      if (detail[part] === undefined) return failure(`اكتب درجة ${OPEN_PARTS[part]} من 0 لـ 100`, 400);
      continue;
    }
    const mark = Number(given);
    if (!(mark >= 0 && mark <= 100)) return failure("الدرجات من 0 لـ 100", 400);
    detail[part] = Math.round(mark);
  }
  const { score, isPassed } = resultOf(detail);
  const at = timestamp();
  const thisExam = eq(exams.id, exam.id);
  const whole = JSON.stringify({ ...stored, detail, reviewer: nameOf(member), reviewed: at, note: body.note });
  // the days until the next try count from the result
  const created = isPassed ? exam.created : at;
  const [claimed, [subscription]] = await db.batch([
    db
      .update(exams)
      .set({ score, passed: isPassed ? PASSED : FAILED, detail: whole, created })
      .where(and(thisExam, eq(exams.passed, PENDING)))
      .returning({ id: exams.id }),
    subscriptionQuery(db, student.id),
  ]);
  if (!claimed.length) return marked();
  const cert = isPassed ? certificateNumber(level) : null;
  try {
    const rewards =
      cert && isLevel(level) ? passQueries(db, { cert, student, subscription, level, score, detail }) : [];
    const note = body.note && `\n${body.note}`;
    await db.batch([
      db.insert(messages).values({
        ...{ userId: student.id, created: at, sender: member.role },
        body: `${resultText(level, score, isPassed)}${note}`,
      }),
      ...rewards,
      ...noticeQueries(db, student.id, {
        kind: "exam",
        ref: `exam/${exam.id}`,
        detail: { t: level, g: score, p: isPassed ? 1 : 0 },
        go: isPassed ? "#certs" : `#fix/exam/${exam.id}`,
      }),
    ]);
  } catch (error) {
    // no certificate was stored: the exam waits again
    const { score: before, passed, detail: open } = exam;
    await db.update(exams).set({ score: before, passed, detail: open, created: exam.created }).where(thisExam);
    throw error;
  }
  return json({ ok: true, score, passed: isPassed, cert });
}
