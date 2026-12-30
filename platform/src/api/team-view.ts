import { createMiddleware } from "hono/factory";
import { signedInTeam } from "../auth/staff";
import { readView, VIEW_COOKIE, viewerOf } from "../auth/view";
import { createDatabase } from "../db/client";
import { patientDatabase } from "../db/patient";
import { readOnly } from "../db/read-only";
import { json } from "../shared/http";
import type { Api } from "./context";

const READ_ONLY = "👀 أنت تشاهد منصة الطالب: القراءة فقط.";
/** The page saves it again and again until somebody answers: answered, and nothing is stored. */
const PROGRESS = "/api/me/learn";
/** Opened from the admin area, but it leads to the books of the student. */
const BOOKS = "/api/me/books";
const isOwnPlace = (path: string) => path.startsWith("/api/admin/") || path.startsWith("/api/auth/");

const isFromAdminArea = (referer: string | undefined) =>
  Boolean(referer && URL.canParse(referer) && new URL(referer).pathname.startsWith("/admin"));

/**
 * The team looks at the platform as one of the students. Whatever is asked is answered as for that student, from a
 * database in which nothing can be changed; whatever would change something is refused.
 */
export const teamView = createMiddleware<Api>(async (c, next) => {
  const { cookies, db, sessions } = c.var;
  const { path, method } = c.req;
  const cookie = cookies.get(VIEW_COOKIE);
  if (!cookie || isOwnPlace(path) || (path !== BOOKS && isFromAdminArea(c.req.header("Referer")))) return next();
  const view = await readView(c.env.SECRET, cookie);
  const member = view && (await signedInTeam(db, sessions));
  if (!member || viewerOf(member) !== view.viewer) return next();

  if (method !== "GET" && method !== "HEAD") {
    return path === PROGRESS
      ? json({ ok: true, updated: Date.now() })
      : json({ ok: false, error: READ_ONLY, view: true }, 403);
  }
  sessions.viewed = view.student;
  const database = patientDatabase(readOnly(c.env.DB));
  c.env = { ...c.env, DB: database };
  c.set("db", createDatabase(database));
  await next();
});
