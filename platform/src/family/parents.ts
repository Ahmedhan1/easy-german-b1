import { and, eq } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { type Api, bodyOf, languageOf, type StudentApi } from "../api/context";
import { constantTimeEqual, hmac } from "../auth/crypto";
import { askOldSite } from "../auth/old-site";
import { parentLinks, parentMail, users } from "../db/schema";
import { canSendMail, sendMail } from "../mail/send";
import { anything, flag, integer, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { hexNumber } from "../shared/random";
import { countUse, isLimited } from "../shared/rate-limit";
import { type Texts, TOO_MANY } from "../shared/texts";
import { timestamp } from "../shared/values";
import { packageNamesQuery } from "../shop/packages";
import { type ReportRows, reportOf, reportQueries } from "./report";
import { confirmationMail, reportAddress, reportKey } from "./report-mail";

const WRONG_EMAIL: Texts = {
  ar: "اكتب بريدًا إلكترونيًا صحيحًا.",
  en: "Please enter a valid e-mail address.",
  de: "Bitte eine gültige E-Mail-Adresse eingeben.",
};
const QUARTER_HOUR = 900;
const HOUR = 3600;
const DAY = 86_400;
const CHANGES = 20;
const CONFIRMATIONS = 3;
const REPORTS = 60;
const TOKEN_BYTES = 24;

const hashOfLink = (secret: string, token: string) => hmac(secret, `parent:${token}`);

const accessSchema = z.object({
  ...{ off: flag, state: flag },
  mail: anything.transform((value) =>
    value === undefined
      ? undefined
      : String(value ?? "")
          .trim()
          .toLowerCase()
          .slice(0, 160),
  ),
  lang: anything.transform((value) => (isLanguage(String(value)) ? (value as Language) : "ar")),
});

/** The student decides how parents follow: a private link, a weekly mail, or neither. */
export async function parentsAccess(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { off, state, mail, lang } = await bodyOf(c, 500, accessSchema);
  const { student, rows } = await accountVisit(
    c,
    countUse(db, `parent:${session.userId}`, HOUR),
    db.select().from(parentMail).where(eq(parentMail.userId, session.userId)),
  );
  const [[count], [weekly]] = rows;
  const { id } = student;
  const tooMany = () => failure(TOO_MANY[languageOf(c)], 429);
  if (student.role !== "student") return failure("student", 403);
  if ((count?.uses ?? 0) > CHANGES) return tooMany();
  if (off) {
    await db.delete(parentLinks).where(eq(parentLinks.userId, id));
    return json({ ok: true });
  }
  if (state) {
    const { mail: address = "", ok = 0, sent = null } = weekly ?? {};
    return json({ ok: true, can: canSendMail(c.env), mail: address, on: Boolean(ok), sent });
  }
  if (mail === undefined) {
    // a new link replaces the earlier one; the database keeps only its hash
    const token = hexNumber(TOKEN_BYTES);
    const link = { hash: await hashOfLink(c.env.SECRET, token), created: timestamp() };
    const row = { userId: id, ...link };
    await db.insert(parentLinks).values(row).onConflictDoUpdate({ target: parentLinks.userId, set: link });
    return json({ ok: true, token });
  }
  if (!mail) {
    await db.delete(parentMail).where(eq(parentMail.userId, id));
    return json({ ok: true });
  }
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/.test(mail)) return failure(WRONG_EMAIL[lang], 400);
  if (!canSendMail(c.env)) return json({ ok: false, code: "nomail" }, 503);
  if (await isLimited(db, `pmail:${id}`, CONFIRMATIONS, DAY)) return tooMany();
  if (await isLimited(db, `pmailto:${mail}`, CONFIRMATIONS, DAY)) return tooMany();
  // nothing is sent every week before the owner of the address agrees
  const wish = { mail, lang, ok: 0, sent: null, created: timestamp() };
  const row = { userId: id, ...wish };
  await db.insert(parentMail).values(row).onConflictDoUpdate({ target: parentMail.userId, set: wish });
  const name = (student.name ?? "").split(" ")[0] ?? "";
  const letter = confirmationMail(lang, name, await reportAddress(c.env, id, mail));
  return json({ ok: await sendMail(db, c.env, mail, "parent", letter), mail });
}

const reportSchema = z.object({ token: text(60), mail: integer(), act: anything });

/** The report for whoever has the private link or the weekly mail; there is no account behind this page. */
export async function readReport(c: Context<Api>) {
  const { db } = c.var;
  const visitor = c.req.header("CF-Connecting-IP") ?? "x";
  if (await isLimited(db, `parentv:${visitor}`, REPORTS, QUARTER_HOUR)) return failure("many", 429);
  const { token, mail: mailOf, act } = await bodyOf(c, 500, reportSchema);
  // links from before the move are signed with the secret of the old site, which answers for them from the same database
  const notFound = async () => {
    const body = JSON.stringify({ token, ...(mailOf && { mail: mailOf, act }) });
    const init = { method: "POST", headers: { "Content-Type": "application/json" }, body };
    const old = await askOldSite(c.env, "/api/parent", init);
    return old?.ok ? json((await old.json()) as object) : json({ ok: false }, 404);
  };
  if (!/^[0-9a-f]{48}$/.test(token)) return json({ ok: false }, 404);
  const show = async (userId: number) => {
    const [names, ...rows] = await db.batch([packageNamesQuery(db), ...reportQueries(db, userId)]);
    const report = reportOf(rows satisfies ReportRows, names);
    return report ? json({ ok: true, ...report }) : notFound();
  };
  if (!mailOf) {
    const [link] = await db
      .select({ userId: parentLinks.userId })
      .from(parentLinks)
      .innerJoin(users, eq(users.id, parentLinks.userId))
      .where(and(eq(parentLinks.hash, await hashOfLink(c.env.SECRET, token)), eq(users.status, "active")));
    return link ? show(link.userId) : notFound();
  }
  const isParent = eq(parentMail.userId, mailOf);
  const [weekly] = await db.select().from(parentMail).where(isParent);
  if (!weekly) return notFound();
  if (!constantTimeEqual(token, await reportKey(c.env.SECRET, mailOf, weekly.mail))) return notFound();
  if (act === "ok") {
    await db.update(parentMail).set({ ok: 1 }).where(isParent);
    return json({ ok: true, act });
  }
  if (act === "stop") {
    await db.delete(parentMail).where(isParent);
    return json({ ok: true, act });
  }
  return weekly.ok ? show(mailOf) : notFound();
}
