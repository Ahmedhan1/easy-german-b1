import { and, eq } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { answerAsk, newLink, openAsks, receiver } from "../account/sign-in-links";
import { bodyOf } from "../api/context";
import { users } from "../db/schema";
import { noticeQueries } from "../notes/notice";
import { flag, integer } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { auditEntry } from "./audit";
import type { AdminApi, Member } from "./staff";
import { notYours } from "./students";

/**
 * Somebody cannot get in and has no mail: the team makes a link for one use and sends it by WhatsApp to the number of the
 * account. Whoever may change the accounts can do it for everybody, a trainer for the own students. A link opens the
 * whole account, so each one stands in the log and the student is told about it.
 */
const SHOWN = 50;
const DAY = 86_400;
const HOUR = 3600;
const PER_STUDENT = 6;
const PER_MEMBER = 60;
const CLOSED = ["blocked", "archived"];

const helpsEverybody = ({ can }: Member) => can("manage_students");

/** GET /api/admin/sign-in-links: who waits for a link. */
export async function signInAsks(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const rows = await openAsks(db, helpsEverybody(member) ? undefined : member.userId, SHOWN);
  const open = rows.filter(({ status }) => !CLOSED.includes(status ?? ""));
  return json({ ok: true, asks: open.map(({ id, name, phone, asked }) => ({ id, name, phone, asked })) });
}

const schema = z.object({ user: integer(), done: flag });

/** POST /api/admin/sign-in-links: a new link for a student, or the request is settled without one. */
export async function makeSignInLink(c: Context<AdminApi>) {
  const { db, env, member } = { db: c.var.db, env: c.env, member: c.var.member };
  const { user, done } = await bodyOf(c, 500, schema);
  const [student] = await db
    .select(receiver)
    .from(users)
    .where(and(eq(users.id, user), eq(users.role, "student")));
  if (!student || !(helpsEverybody(member) || (member.userId && student.trainerId === member.userId))) {
    return notYours();
  }
  if (done) {
    await answerAsk(db, user);
    return json({ ok: true });
  }
  if (CLOSED.includes(student.status ?? "")) {
    return failure("الحساب مقفول أو في الأرشيف. رجّعه الأول وبعدين ابعت الرابط.", 409);
  }
  const [[ofStudent], [ofMember]] = await db.batch([
    countUse(db, `slu:${user}`, DAY),
    countUse(db, `slm:${member.role}:${member.userId}`, HOUR),
  ]);
  if ((ofStudent?.uses ?? 0) > PER_STUDENT || (ofMember?.uses ?? 0) > PER_MEMBER) {
    return failure("اتعملت روابط كتير للطالب ده النهارده. جرّب بكرة أو غيّر الباسورد.", 429);
  }
  const { secret, expires, queries } = await newLink(db, user, "link", null);
  await db.batch([
    ...queries,
    answerAsk(db, user),
    auditEntry(db, member, "sign_in_link", `user:${user}`, { name: student.name }),
    ...noticeQueries(db, user, { kind: "link", ref: "link", detail: {}, go: "#acc" }),
  ]);
  const { lang, phone, firstName, name } = student;
  const language = lang && isLanguage(lang) ? lang : "ar";
  // behind the # it is sent to no server, kept in no log and read by no preview of a messenger
  const url = `${env.PUBLIC_ORIGIN}/account/reset/?lang=${language}#t=${secret}`;
  return json({ ok: true, url, until: expires, phone, name: firstName || name, lang: language });
}
