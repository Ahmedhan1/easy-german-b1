import { and, asc, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { assignmentsOf, forgetAssignments } from "../course/assignments";
import { assignments, files } from "../db/schema";
import { anything, flag, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { storedRow } from "../shared/stored-row";
import { clamp, timestamp, toInteger } from "../shared/values";
import type { AdminApi } from "./staff";

/** What the team gives to the students: homework and files. */
const SKILLS = ["lesen", "hoeren", "schreiben", "sprechen", "pruefung"];
const WEEK_DAYS = 7;
const LAST_WEEK = 52;
const LAST_PLACE = 99;

export async function assignmentList(c: Context<AdminApi>) {
  const { db } = c.var;
  const level = c.req.query("level") || "A1";
  // the homework of the weekly plan is added when a level is read for the first time
  if (isLevel(level)) await assignmentsOf(db, c.env.ASSETS, level);
  const { week, dueDays, sort, id, src } = assignments;
  const rows = await db
    .select()
    .from(assignments)
    .where(and(eq(assignments.level, level), sql`COALESCE(${src}, '') NOT IN ('book', 'shadow')`))
    .orderBy(sql`COALESCE(${week}, (${dueDays} + 6) / 7)`, asc(sort), asc(id));
  return json(rows.map((row) => storedRow(assignments, row)));
}

const assignmentSchema = z.object({
  ...{ id: integer(), level: anything, title: text(120), task: text(2000), active: flag, sort: anything },
  ...{ week: anything, due_days: anything, skill: anything, required: anything, model: anything },
});

/** Adds or changes a homework. A field that is not sent keeps its value: old pages do not know all of them. */
export async function saveAssignment(c: Context<AdminApi>) {
  const { db } = c.var;
  const body = await bodyOf(c, 10_000, assignmentSchema);
  const { id, title, task } = body;
  if (title.length < 2 || task.length < 5) return failure("اكتب عنوان الواجب والمطلوب فيه الأول", 400);
  const [stored] = id ? await db.select().from(assignments).where(eq(assignments.id, id)) : [];
  const skill = SKILLS.find((one) => one === body.skill) ?? stored?.skill ?? null;
  const newWeek = body.week ? clamp(toInteger(body.week), 1, LAST_WEEK) : null;
  const week = body.week === undefined ? stored?.week || null : newWeek;
  const usualDays = week ? week * WEEK_DAYS : stored?.dueDays || WEEK_DAYS;
  const isWithoutDays = body.due_days === undefined || body.due_days === "";
  const values = {
    ...{ title, task, week, skill },
    dueDays: isWithoutDays ? usualDays : toInteger(body.due_days, WEEK_DAYS),
    required: (body.required === undefined ? stored?.required : body.required) === 0 || body.required === false ? 0 : 1,
    model: body.model === undefined ? stored?.model || null : text(4000).parse(body.model) || null,
  };
  if (id) {
    const changes = { ...values, active: body.active ? 1 : 0, sort: toInteger(body.sort) };
    await db.update(assignments).set(changes).where(eq(assignments.id, id));
  } else {
    await db.insert(assignments).values({
      ...values,
      level: isLevel(body.level) ? body.level : "A1",
      sort: toInteger(body.sort, LAST_PLACE),
      kind: skill === "sprechen" ? "audio" : "both",
    });
  }
  forgetAssignments();
  return json({ ok: true });
}

export async function teamFileList(c: Context<AdminApi>) {
  const downloads = sql<number>`(SELECT COALESCE(SUM(n), 0) FROM downloads WHERE file_id = files.id)`;
  const rows = await c.var.db
    .select({ file: files, dl: downloads.as("dl") })
    .from(files)
    .orderBy(asc(files.level), asc(files.id));
  return json(rows.map(({ file, dl }) => ({ ...storedRow(files, file), dl })));
}

export async function addFile(c: Context<AdminApi>) {
  const level = c.req.query("level");
  const title = text(120).parse(c.req.query("title"));
  const { body } = c.req.raw;
  const contentType = "application/pdf";
  if (!isLevel(level) || !title || !body || c.req.header("Content-Type") !== contentType) {
    return failure("PDF + مستوى + عنوان", 400);
  }
  const key = `files/${level}/${Date.now()}-${crypto.randomUUID().slice(0, 6)}.pdf`;
  const { size } = await c.env.UPLOADS.put(key, body, { httpMetadata: { contentType } });
  await c.var.db.insert(files).values({ created: timestamp(), level, title, r2Key: key, size });
  return json({ ok: true });
}

export async function removeFile(c: Context<AdminApi>) {
  const thisFile = eq(files.id, toInteger(c.req.query("id")));
  const [file] = await c.var.db.select().from(files).where(thisFile);
  if (file) {
    await c.env.UPLOADS.delete(file.r2Key);
    await c.var.db.delete(files).where(thisFile);
  }
  return json({ ok: true });
}
