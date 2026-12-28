import { and, asc, eq, lt, sql } from "drizzle-orm";
import type { Context } from "hono";
import { requireSubscription, studentVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import { downloads, enrollments, files } from "../db/schema";
import { volumesOf } from "../plan/volumes";
import { failure, isLanguage, json } from "../shared/http";
import type { Texts } from "../shared/texts";
import { timestamp, toInteger } from "../shared/values";

/** So often a student may download the same file. */
const MOST_DOWNLOADS = 50;

const TOO_OFTEN: Texts = {
  ar: "وصلت للحد الأقصى لتحميل هذا الملف.",
  en: "Download limit reached for this file.",
  de: "Download-Limit für diese Datei erreicht.",
};

const ofOwnLevels = (userId: number) =>
  sql`${files.level} IN (SELECT value FROM json_each((SELECT levels FROM ${enrollments}
    WHERE user_id = ${userId} AND status = 'active' ORDER BY id DESC LIMIT 1)))`;

/** The files of the levels of the subscription. */
export async function fileList(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { rows, ...visit } = await studentVisit(c, {
    queries: [
      db
        .select({
          ...{ id: files.id, level: files.level, title: files.title, size: files.size },
          used: sql<number>`COALESCE(${downloads.n}, 0)`.as("used"),
        })
        .from(files)
        .leftJoin(downloads, and(eq(downloads.fileId, files.id), eq(downloads.userId, session.userId)))
        .where(ofOwnLevels(session.userId))
        .orderBy(asc(files.level), asc(files.id)),
    ],
  });
  requireSubscription(visit);
  return json({ ok: true, files: rows[0], max: MOST_DOWNLOADS });
}

const pdf = (file: R2ObjectBody, name: string) =>
  new Response(file.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(file.size),
      "Content-Disposition": `attachment; filename="${name}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });

export async function download(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { userId } = session;
  const id = toInteger(c.req.query("id"));
  const { rows, ...visit } = await studentVisit(c, {
    queries: [
      db
        .select({ key: files.r2Key, title: files.title, used: downloads.n })
        .from(files)
        .leftJoin(downloads, and(eq(downloads.fileId, files.id), eq(downloads.userId, userId)))
        .where(and(eq(files.id, id), ofOwnLevels(userId))),
    ],
  });
  requireSubscription(visit);
  const { lang, name } = visit.student;
  const wanted = rows[0][0];
  if (!wanted) return json({ ok: false }, 404);
  const tooOften = () => failure(TOO_OFTEN[isLanguage(lang ?? "") ? (lang as keyof Texts) : "ar"], 429);
  if ((wanted.used ?? 0) >= MOST_DOWNLOADS) return tooOften();
  const file = await c.env.UPLOADS.get(wanted.key);
  if (!file) return json({ ok: false }, 404);
  const counted = await db
    .insert(downloads)
    .values({ userId, fileId: id, n: 1, last: timestamp() })
    .onConflictDoUpdate({
      target: [downloads.userId, downloads.fileId],
      set: { n: sql`${downloads.n} + 1`, last: timestamp() },
      setWhere: lt(downloads.n, MOST_DOWNLOADS),
    })
    .returning({ n: downloads.n });
  if (!counted.length) return tooOften();
  const title = wanted.title.replace(/[^\w\-. ]+/g, "_").slice(0, 60) || "file";
  return pdf(file, `${title} - ${name.replace(/[^\w ]+/g, "")}`);
}

/** The plan of the days on paper, with boxes to tick: only the volumes of the subscription. */
export async function planAsPdf(c: Context<StudentApi>) {
  const visit = await studentVisit(c, { queries: [] });
  const subscription = requireSubscription(visit);
  const volume = c.req.query("v") ?? "";
  const isOwn = visit.access.paid && volumesOf(subscription).includes(volume);
  if (visit.student.role !== "preview" && !isOwn) return failure("plan", 403);
  const language = c.req.query("l") || visit.student.lang || "ar";
  const isPlan = /^[a-z][a-z\d-]{1,12}$/.test(volume) && isLanguage(language);
  const file = isPlan ? await c.env.UPLOADS.get(`plans/${volume}.${language}.pdf`) : null;
  return file ? pdf(file, `dabei-Deutsch-${volume}-${language}`) : failure("not found", 404);
}
