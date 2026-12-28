import { and, desc, eq, gte, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { certificates, leads, messages, placementRuns, settings, users } from "../db/schema";
import { certificateNumber } from "../exams/pass";
import { noticeQueries } from "../notes/notice";
import { anything, flag, integer, text } from "../shared/fields";
import { json } from "../shared/http";
import { isLevel, LEVELS, type Level } from "../shared/levels";
import { storedRow } from "../shared/stored-row";
import { ago, clamp, parseJson, timestamp, toInteger } from "../shared/values";
import type { AdminApi } from "./staff";

/** The placement tests, and their review by the school. */
const DAY_MS = 86_400_000;
const RUNS_SHOWN = 500;
const TESTS_SHOWN = 2000;

/** Every finished test, also those of visitors, with the registration it led to. */
export async function placementRunList(c: Context<AdminApi>) {
  const days = clamp(toInteger(c.req.query("days"), 30), 1, 365);
  const { id, at, level, label, scores, goal, lang, country, mobile, minutes, userId, leadId } = placementRuns;
  const runs = await c.var.db
    .select({
      ...{ id, at, level, label, scores, goal, lang, country, mobile, minutes, user_id: userId, lead_id: leadId },
      ...{ name: leads.name, phone: leads.phone, email: leads.email, review: leads.review },
    })
    .from(placementRuns)
    .leftJoin(leads, eq(leads.id, placementRuns.leadId))
    .where(gte(placementRuns.at, ago(days * DAY_MS)))
    .orderBy(desc(placementRuns.at))
    .limit(RUNS_SHOWN);
  return json({ ok: true, days, runs: runs.map((run) => ({ ...run, scores: parseJson(run.scores) ?? {} })) });
}

export async function placementList(c: Context<AdminApi>) {
  const rows = await c.var.db
    .select({
      lead: leads,
      ...{ first_name: users.firstName, last_name: users.lastName, birth_date: users.birthDate },
      ...{ birth_place: users.birthPlace, uemail: sql<string | null>`${users.email}`.as("uemail") },
      ucountry: sql<string | null>`${users.country}`.as("ucountry"),
      ucity: sql<string | null>`${users.city}`.as("ucity"),
      ustatus: sql<string | null>`${users.status}`.as("ustatus"),
    })
    .from(leads)
    .leftJoin(users, eq(users.id, leads.userId))
    .where(and(sql`COALESCE(${leads.review}, '') <> 'trial'`, sql`COALESCE(${users.role}, 'student') <> 'preview'`))
    .orderBy(desc(leads.id))
    .limit(TESTS_SHOWN);
  return json(
    rows.map(({ lead, ...student }) => ({
      ...storedRow(leads, lead),
      ...student,
      ...{ scores: parseJson(lead.scores) ?? {}, detail: parseJson(lead.detail) ?? {} },
      ...{ ai: parseJson(lead.ai), final: parseJson(lead.final) },
    })),
  );
}

const SKILLS = { Hören: "الاستماع", Lesen: "القراءة", Schreiben: "الكتابة", Sprechen: "الكلام" };
type Skill = keyof typeof SKILLS;
type Points = Record<Skill, number>;
const SKILL_NAMES = Object.keys(SKILLS) as Skill[];
const MOST_POINTS = 25;
const LEAST_POINTS = 15;
const LEAST_TOTAL = 60;
const REASON_LETTERS = 20;

const reviewSchema = z.object({
  ...{ id: integer(), action: anything, status: text(20), note: text(2000), level: anything, start: text(10) },
  ...{ report_only: flag, points: z.record(z.string(), z.unknown()).nullish() },
});
const refused = (code: string, error: string) => json({ ok: false, code, error }, 400);

/**
 * The reviewed level may be one step above the one of the test, with a reason in the note. That one is in the label the
 * page sent («A2+»); the column of the level changes with every review.
 */
function refusalOfLevel({ scores, review, level }: typeof leads.$inferSelect, wanted: Level, note: string) {
  const label = String(parseJson<{ label?: unknown }>(scores)?.label || "").slice(0, 2);
  const tested = isLevel(label) ? label : review === "released" ? null : level;
  if (!isLevel(tested)) return null;
  const steps = LEVELS.indexOf(wanted) - LEVELS.indexOf(tested);
  if (steps > 1) {
    const text = `الاختبار الآلي حدّد ${tested}، ولا يمكن اعتماد ${wanted} (أعلى بأكثر من مستوى). لو الطالب أقوى من ذلك فعلاً، اطلب منه أن يعيد الاختبار أو أنجزه مقابلة واعتمد مستوى واحد أعلى فقط.`;
    return refused("raise2", text);
  }
  if (steps < 1 || note.length >= REASON_LETTERS) return null;
  const text = `المستوى ${wanted} أعلى من التقدير الآلي (${tested}). اكتب في الملاحظة سبب الرفع (ما الذي سمعته أو قرأته يثبت هذا المستوى) – 20 حرف على الأقل.`;
  return refused("raise", text);
}

/** A certificate needs every part, 60 of 100 points, and 60 % in each skill. */
function refusalOfCertificate(points: Points, total: number, level: Level) {
  const names = (isIt: (skill: Skill) => boolean) =>
    SKILL_NAMES.filter(isIt)
      .map((skill) => SKILLS[skill])
      .join(" و");
  const missing = names((skill) => points[skill] <= 0);
  if (missing) {
    const text = `لا يمكن تصدر شهادة: ${missing} بدون درجة. اطلب من الطالب يعيد هذا الجزء، أو اعتمد النتيجة كتقرير فقط بدون شهادة.`;
    return refused("missing", text);
  }
  if (total < LEAST_TOTAL) {
    const text = `المجموع ${total}/100 أقل من 60، فمينفعش شهادة بمستوى ${level}. حمّل المستوى لمستوى الطالب الفعلي، أو اعتمد النتيجة كتقرير فقط بدون شهادة.`;
    return refused("low", text);
  }
  const weak = names((skill) => points[skill] < LEAST_POINTS);
  if (!weak) return null;
  const text = `لا يمكن شهادة بمستوى ${level}: ${weak} أقل من 15 من 25 (60%). قاعدة شهاداتنا: كل مهارة لازم تعدّي لوحدها. حمّل المستوى، أو اعتمد النتيجة كتقرير فقط بدون شهادة.`;
  return refused("skill", text);
}
const NO_SIGNATURE = "ارفع التوقيع الإلكتروني الأول (من «التوقيع على الشهادات») قبل إصدار أي شهادة.";

/** Notes the state of a registration, or releases the reviewed result, with a certificate or as a report only. */
export async function reviewPlacement(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 10_000, reviewSchema);
  const thisLead = eq(leads.id, body.id);
  const [[lead], [student], [signature]] = await db.batch([
    db.select().from(leads).where(thisLead),
    db
      .select()
      .from(users)
      .where(inArray(users.id, db.select({ id: leads.userId }).from(leads).where(thisLead))),
    db.select().from(settings).where(eq(settings.key, "signature")),
  ]);
  if (!lead) return json({ ok: false }, 404);
  if (body.action === "status") {
    await db
      .update(leads)
      .set({ status: body.status, note: body.note.slice(0, 1000) })
      .where(thisLead);
    return json({ ok: true });
  }
  if (body.action !== "release") return json({ ok: false }, 400);

  const { note, start, report_only: isReport } = body;
  const level = isLevel(body.level) ? body.level : lead.level;
  if (!isLevel(level)) return json({ ok: false }, 400);
  const pointsOf = (skill: Skill) => {
    const given = Number(body.points?.[skill] || 0) || 0;
    return clamp(Math.round(given * 100) / 100, 0, MOST_POINTS);
  };
  const points = Object.fromEntries(SKILL_NAMES.map((skill) => [skill, pointsOf(skill)])) as Points;
  const total = Math.round(Object.values(points).reduce((sum, value) => sum + value, 0));
  const refusal = refusalOfLevel(lead, level, note) ?? (isReport ? null : refusalOfCertificate(points, total, level));
  if (refusal) return refusal;
  if (!isReport && !parseJson<{ img?: string }>(signature?.value)?.img) return refused("nosig", NO_SIGNATURE);

  const at = timestamp();
  const final = { level, start, points, total, note, reviewer: member.role, reviewed: at, report_only: isReport };
  const issued = isReport ? null : lead.certId;
  const cert = issued ?? (isReport || !student ? null : certificateNumber("PT"));
  const detail = JSON.stringify({ points, exam_date: lead.created, place: "Online", start });
  const told = `🎯 نتيجة اختبار المستوى جاهزة: ${level} (${total}/100). تبدأ من ${start || `${level}.1`}.`;
  const release = db
    .update(leads)
    .set({
      ...{ review: "released", final: JSON.stringify(final), level, certId: cert, reviewedAt: at },
      status: sql`CASE WHEN ${leads.status} = 'new' THEN 'contacted' ELSE ${leads.status} END`,
    })
    .where(thisLead);
  const forStudent = student
    ? [
        ...(issued
          ? [db.update(certificates).set({ level, score: total, detail }).where(eq(certificates.id, issued))]
          : []),
        ...(cert && !issued
          ? [
              db.insert(certificates).values({
                ...{ id: cert, userId: student.id, level, name: student.name, score: total, issued: at },
                ...{ type: "placement", detail },
                ...{ firstName: student.firstName || student.name.split(" ")[0], lastName: student.lastName || "" },
                ...{ birthDate: student.birthDate || null, birthPlace: student.birthPlace || null },
              }),
            ]
          : []),
        db.insert(messages).values({
          ...{ userId: student.id, created: at, sender: "trainer" },
          body: `${told}${isReport ? "\n(تقرير مراجعة بدون شهادة)" : ""}${note && `\n${note}`}`,
        }),
        ...noticeQueries(db, student.id, {
          ...{ kind: "placement", ref: "placement", detail: { t: level, g: total }, go: "#placement" },
        }),
      ]
    : [];
  const withdrawn =
    isReport && lead.certId
      ? [db.delete(certificates).where(and(eq(certificates.id, lead.certId), eq(certificates.type, "placement")))]
      : [];
  await db.batch([release, ...withdrawn, ...forStudent]);
  return json({ ok: true, cert_id: cert });
}
