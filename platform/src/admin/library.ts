import { and, eq, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import { sendBook, shelves } from "../books/library";
import { exams, leads, submissions, users } from "../db/schema";
import { sendPlan } from "../files/routes";
import { voice } from "../notes/voice";
import { failure, json } from "../shared/http";
import { LEVELS } from "../shared/levels";
import { toInteger } from "../shared/values";
import { bookOf } from "../shop/books";
import { readManifest } from "../shop/settings";
import type { AdminApi } from "./staff";
import { studentsOf } from "./students";

/** Books, plans and guides for the team, and the recordings of students. */
const TEAM_FILES = "staff/";
const TEAM_BOOK = `${TEAM_FILES}book/`;

/** Who may hear a recording: of the placement test with that permission, otherwise the trainer of the student. */
async function mayHear({ db, member }: AdminApi["Variables"], key: string): Promise<boolean> {
  if (member.role === "admin") return true;
  if (key.startsWith("tests/")) {
    if (!member.can("placements")) return false;
    return (await db.select({ id: leads.id }).from(leads).where(eq(leads.speakingKey, key)).limit(1)).length > 0;
  }
  const inHomework = db.select({ id: submissions.userId }).from(submissions).where(eq(submissions.audioKey, key));
  const inExam = db
    .select({ id: exams.userId })
    .from(exams)
    .where(eq(sql`json_extract(${exams.detail}, '$.audio_key')`, key));
  const isOwner = or(sql`${users.id} IN ${inHomework}`, sql`${users.id} IN ${inExam}`);
  const visible = and(isOwner, studentsOf(member));
  return (await db.select({ id: users.id }).from(users).where(visible).limit(1)).length > 0;
}

export async function studentRecording(c: Context<AdminApi>) {
  const key = c.req.query("key") ?? "";
  if (!/^(tests|hw)\/[\w.-]+$/.test(key)) return json({ ok: false }, 400);
  if (!(await mayHear(c.var, key))) return failure("هذا التسجيل ليس لطالب من طلابك", 403);
  const recording = await voice(c.req.raw, c.env.UPLOADS, key);
  return recording.status === 404 ? failure("التسجيل غير موجود", 404) : recording;
}

/** Every book, and the files for trainers: session plans and guides. */
export async function teamLibrary(c: Context<AdminApi>) {
  const { UPLOADS } = c.env;
  const [manifest, stored] = await Promise.all([
    readManifest(UPLOADS),
    UPLOADS.list({ prefix: TEAM_FILES, limit: 1000 }).catch(() => null),
  ]);
  const files = (stored?.objects ?? []).filter(({ key }) => !key.startsWith(TEAM_BOOK));
  return json({
    ...{ ok: true, trial: false, levels: LEVELS, kids: true, ...shelves(manifest, { levels: LEVELS }) },
    files: files.map(({ key, size }) => ({ key: key.slice(TEAM_FILES.length), size })),
  });
}

/** The book of the trainers: every session with its page. */
export async function trainerBook(c: Context<AdminApi>) {
  const book = await c.env.UPLOADS.get(`${TEAM_BOOK}web.json`).catch(() => null);
  if (!book) return failure("not found", 404);
  const answer = json({ ok: true, ...(await book.json<object>()) });
  answer.headers.set("Cache-Control", "private, max-age=600");
  return answer;
}

/** The plan a student follows, as a PDF. */
export const planForTeam = (c: Context<AdminApi>) =>
  sendPlan(c.env.UPLOADS, c.req.query("v") ?? "", c.req.query("l") || "ar");

export async function bookForTeam(c: Context<AdminApi>) {
  const book = bookOf(toInteger(c.req.query("band")));
  return book ? sendBook(c.env.UPLOADS, book, "ar") : json({ ok: false }, 404);
}

const WORD = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
export async function teamFile(c: Context<AdminApi>) {
  const path = c.req.query("f") ?? "";
  const isFile = /^[\w \-.+\u0600-\u06ff]+(\/[\w \-.+\u0600-\u06ff]+)*\.(pdf|docx)$/.test(path) && !path.includes("..");
  const file = isFile ? await c.env.UPLOADS.get(TEAM_FILES + path) : null;
  if (!file) return json({ ok: false }, 404);
  const isPdf = path.endsWith(".pdf");
  const name = encodeURIComponent(path.split("/").at(-1) ?? "file");
  return new Response(file.body, {
    headers: {
      "Content-Type": isPdf ? "application/pdf" : WORD,
      "Content-Disposition": `${isPdf ? "inline" : "attachment"}; filename*=UTF-8''${name}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
