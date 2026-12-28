import { aliasedTable, and, asc, eq, gt, notInArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { PLAN_SETTING } from "../access/sections";
import { accessOf, isOnTrial, settingReader } from "../access/student-access";
import { trialQuery } from "../access/trial";
import { accountVisit } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { hmac } from "../auth/crypto";
import { hashForAccount } from "../auth/password";
import type { Student } from "../auth/student";
import type { Database, RowsOf } from "../db/client";
import { familyAccounts, familyCodes, familyLinks, settings, users } from "../db/schema";
import { eventQueries, eventsOf } from "../progress/events";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { secretLetters } from "../shared/random";
import { countUse, isLimited } from "../shared/rate-limit";
import { ACCESS_SETTING, subscriptionQuery } from "../shared/subscription";
import { TOO_MANY } from "../shared/texts";
import { ago, timestamp } from "../shared/values";
import { packageNamesQuery } from "../shop/packages";
import { reportOf, reportQueries } from "./report";

type Problem = "name" | "age" | "login" | "taken" | "pw" | "max" | "child" | "code" | "own";
const TEXTS: Record<Language, Record<Problem, string>> = {
  ar: {
    name: "اكتب اسم الطفل.",
    age: "العمر من 4 إلى 17 سنة.",
    login: "اسم الدخول من 4 إلى 24 حرفًا إنجليزيًا أو رقمًا، وفيه حرف واحد على الأقل. مثال: adam2016",
    taken: "اسم الدخول مستخدم. جرّب اسمًا آخر.",
    pw: "كلمة المرور 6 أحرف على الأقل.",
    max: "وصلت إلى الحد الأقصى: 6 حسابات أطفال.",
    child: "حساب الطفل لا يمكنه أن يتابع حسابات أخرى.",
    code: "الرمز غير صحيح أو انتهت صلاحيته. اطلب رمزًا جديدًا.",
    own: "هذا رمز حسابك أنت.",
  },
  en: {
    name: "Please enter the child's name.",
    age: "The age must be between 4 and 17.",
    login: "The user name needs 4–24 English letters or digits with at least one letter, for example adam2016.",
    taken: "This user name is taken. Please try another one.",
    pw: "The password needs at least 6 characters.",
    max: "You have reached the limit of 6 child accounts.",
    child: "A child's account cannot follow other accounts.",
    code: "This code is wrong or has expired. Please ask for a new one.",
    own: "This is the code of your own account.",
  },
  de: {
    name: "Bitte den Namen des Kindes eingeben.",
    age: "Das Alter muss zwischen 4 und 17 liegen.",
    login: "Der Benutzername braucht 4–24 Buchstaben oder Ziffern, davon mindestens einen Buchstaben, z. B. adam2016.",
    taken: "Dieser Benutzername ist vergeben. Bitte einen anderen wählen.",
    pw: "Das Passwort braucht mindestens 6 Zeichen.",
    max: "Es sind höchstens 6 Kinderkonten möglich.",
    child: "Ein Kinderkonto kann keinen anderen Konten folgen.",
    code: "Der Code ist falsch oder abgelaufen. Bitte einen neuen anfordern.",
    own: "Das ist der Code deines eigenen Kontos.",
  },
};

const HOUR = 3600;
const DAY_MS = 86_400_000;
const CHANGES = 40;
const GUESSES = 10;
const MAX_CHILDREN = 6;
const EVENTS_SHOWN = 40;
const CODE_LENGTH = 8;
const CLOSED = ["blocked", "archived"];
/** With a letter, so that no user name is ever taken for a phone number. */
const CHILD_LOGIN = /^(?=.*[a-z])[a-z0-9._-]{4,24}$/;

const ownAccountQuery = (db: Database, userId: number) =>
  db.select().from(familyAccounts).where(eq(familyAccounts.userId, userId));
const parents = aliasedTable(users, "parents");

/** The settings and packages that all children share, then the rows of each child. */
const sharedQueries = (db: Database) =>
  [
    db.select().from(settings).where(sql`${settings.key} IN (${ACCESS_SETTING}, ${PLAN_SETTING})`),
    packageNamesQuery(db),
  ] as const;
const childQueries = (db: Database, childId: number, from: string) =>
  [trialQuery(db, childId), ...reportQueries(db, childId), ...eventQueries(db, childId, from)] as const;
type ChildRows = RowsOf<ReturnType<typeof childQueries>>;

/** The children (or other students) this account follows, and who follows the account itself. */
export async function family(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { student, rows } = await accountVisit(
    c,
    ownAccountQuery(db, session.userId),
    db
      .select({ child: users, login: familyAccounts.login, age: familyAccounts.age, madeBy: familyAccounts.madeBy })
      .from(familyLinks)
      .innerJoin(users, eq(users.id, familyLinks.childId))
      .leftJoin(familyAccounts, eq(familyAccounts.userId, users.id))
      .where(and(eq(familyLinks.parentId, session.userId), notInArray(users.status, CLOSED)))
      .orderBy(asc(familyLinks.created)),
    db
      .select({ id: parents.id, name: parents.name })
      .from(familyLinks)
      .innerJoin(parents, eq(parents.id, familyLinks.parentId))
      .where(eq(familyLinks.childId, session.userId)),
  );
  const [[own], children, followers] = rows;
  const from = ago(DAY_MS);
  const queries = children.flatMap(({ child }) => childQueries(db, child.id, from));
  const [saved, names, ...found] = children.length ? await db.batch([...sharedQueries(db), ...queries]) : [[], []];
  const perChild = queries.length / (children.length || 1);
  const setting = settingReader(saved);

  const view = async ({ child, login, age, madeBy }: (typeof children)[number], index: number) => {
    // TypeScript loses which rows belong to which query
    const own = found.slice(index * perChild, (index + 1) * perChild) as unknown as ChildRows;
    const [[trial], student, [subscription], sessions, passed, handedIn, books, ...events] = own;
    const report = reportOf([student, subscription ? [subscription] : [], sessions, passed, handedIn, books], names);
    // the free days of the parent's own browser are not those of the child
    const access = await accessOf(
      child,
      { setting, subscription, trial },
      { secret: c.env.SECRET, cookies: new Map() },
    );
    const today = eventsOf(events, from).filter(({ k }) => k !== "msg");
    return {
      ...{ id: child.id, name: child.name, login: login || "", age: age || null },
      ...{ mine: madeBy === session.userId, active: access.paid, trial: isOnTrial(access) },
      ...{ seen: Date.parse(child.lastSeen ?? "") || null, report },
      today: today
        .slice(0, EVENTS_SHOWN)
        .map(({ at, k, id, score, st, band, lv }) => ({ at, k, id, score, st, band, lv })),
    };
  };
  const answer = { ok: true, name: student.name, kind: own?.kind ?? "", login: own?.login ?? null };
  return json({ ...answer, children: await Promise.all(children.map(view)), parents: followers });
}

const changeSchema = z.object({
  act: anything,
  ...{ name: text(50), login: text(40), code: text(20) },
  password: anything.transform((value) => String(value || "")),
  ...{ age: integer(), child: integer(), parent: integer() },
});

/** Everything an action works with. */
interface Change {
  c: Context<StudentApi>;
  db: Database;
  student: Student;
  body: z.output<typeof changeSchema>;
  /** How many accounts this one follows. */
  following: number;
  /** The first child also makes the account that of a parent; one with a subscription of its own stays a student. */
  becomesParent: boolean;
  /** The link to `body.child`. */
  link: { madeBy: number | null } | undefined;
  language: Language;
  refuse: (problem: Problem, status?: number) => Response;
}

const isPassword = (value: string) => value.length >= 6 && value.length <= 100;
const DONE = () => json({ ok: true });
const NOT_YOURS = () => json({ ok: false }, 403);
const hashOfCode = (secret: string, code: string) => hmac(secret, `family:${code}`);
const linkBetween = (parentId: number, childId: number) =>
  and(eq(familyLinks.parentId, parentId), eq(familyLinks.childId, childId));
const markAsParent = ({ db, student, becomesParent }: Change) =>
  becomesParent
    ? [
        db
          .insert(familyAccounts)
          .values({ userId: student.id, kind: "parent", created: timestamp() })
          .onConflictDoNothing(),
      ]
    : [];

/** The student gives a parent this code: valid for a day, for one use. */
async function showCode({ c, db, student }: Change) {
  const code = secretLetters(CODE_LENGTH);
  const fresh = { hash: await hashOfCode(c.env.SECRET, code), exp: Date.now() + DAY_MS };
  const row = { userId: student.id, ...fresh };
  await db.insert(familyCodes).values(row).onConflictDoUpdate({ target: familyCodes.userId, set: fresh });
  return json({ ok: true, code: `${code.slice(0, 4)}-${code.slice(4)}` });
}

/** The student ends the view of a parent. */
async function leaveParent({ db, student, body }: Change) {
  await db.delete(familyLinks).where(linkBetween(body.parent, student.id));
  return DONE();
}

async function addChild(change: Change) {
  const { db, student, body, language, refuse } = change;
  const login = body.login.toLowerCase();
  if (body.name.length < 2) return refuse("name");
  if (body.age < 4 || body.age > 17) return refuse("age");
  if (!CHILD_LOGIN.test(login)) return refuse("login");
  if (!isPassword(body.password)) return refuse("pw");
  if (change.following >= MAX_CHILDREN) return refuse("max", 409);
  const isLogin = eq(familyAccounts.login, login);
  if ((await db.select({ id: familyAccounts.userId }).from(familyAccounts).where(isLogin)).length) {
    return refuse("taken", 409);
  }
  const at = timestamp();
  const [firstName = "", ...others] = body.name.split(" ");
  const lastName = others.join(" ") || student.lastName || "";
  const pass = await hashForAccount(body.password);
  try {
    // one transaction: when two parents ask for the same name in the same second, nothing remains of the later account
    const [[child]] = await db.batch([
      db
        .insert(users)
        .values({ created: at, name: body.name, pass, lang: language, firstName, lastName })
        .returning({ id: users.id }),
      db
        .insert(familyAccounts)
        .select(sql`SELECT last_insert_rowid(), 'child', ${login}, ${body.age}, ${student.id}, ${at}`),
      db
        .insert(familyLinks)
        .select(sql`SELECT ${student.id}, user_id, ${at} FROM ${familyAccounts} WHERE login = ${login}`),
      ...markAsParent(change),
    ]);
    return json({ ok: true, id: child?.id, login });
  } catch (error) {
    const isTaken = /unique/i.test(String(error instanceof Error ? (error.cause ?? error) : error));
    if (isTaken) return refuse("taken", 409);
    throw error;
  }
}

async function setChildPassword({ db, student, body, link, refuse }: Change) {
  if (link?.madeBy !== student.id) return NOT_YOURS();
  if (!isPassword(body.password)) return refuse("pw");
  const changes = { pass: await hashForAccount(body.password), pwChanged: timestamp() };
  await db.update(users).set(changes).where(eq(users.id, body.child));
  return DONE();
}

/** The parent types the code of the student. */
async function followByCode(change: Change) {
  const { c, db, student, body, following, refuse } = change;
  if (await isLimited(db, `famc:${student.id}`, GUESSES, HOUR)) return failure(TOO_MANY[languageOf(c)], 429);
  const hash = await hashOfCode(c.env.SECRET, body.code.toUpperCase().replace(/[^A-Z0-9]/g, ""));
  const isValid = and(eq(familyCodes.hash, hash), gt(familyCodes.exp, Date.now()));
  const [code] = await db.select().from(familyCodes).where(isValid);
  if (!code) return refuse("code", 404);
  if (code.userId === student.id) return refuse("own");
  if (following >= MAX_CHILDREN) return refuse("max", 409);
  // whoever takes the code away gets the link: it works once, also for two parents at the same moment
  const [, used] = await db.batch([
    db
      .insert(familyLinks)
      .select(sql`SELECT ${student.id}, user_id, ${timestamp()} FROM ${familyCodes} WHERE ${isValid}`)
      .onConflictDoNothing(),
    db.delete(familyCodes).where(eq(familyCodes.hash, hash)).returning({ userId: familyCodes.userId }),
    ...markAsParent(change),
  ]);
  return used.length ? DONE() : refuse("code", 404);
}

/** Only for links made with a code: a child without phone and mail would lose its only adult. */
async function stopFollowing({ db, student, body, link }: Change) {
  if (!link || link.madeBy === student.id) return NOT_YOURS();
  await db.delete(familyLinks).where(linkBetween(student.id, body.child));
  return DONE();
}

const ACTIONS: Record<string, (change: Change) => Promise<Response>> = {
  code: showCode,
  leave: leaveParent,
  child: addChild,
  pass: setChildPassword,
  link: followByCode,
  unlink: stopFollowing,
};

export async function changeFamily(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const body = await bodyOf(c, 1000, changeSchema);
  const { student, rows } = await accountVisit(
    c,
    countUse(db, `fam:${session.userId}`, HOUR),
    ownAccountQuery(db, session.userId),
    subscriptionQuery(db, session.userId),
    db
      .select({ childId: familyLinks.childId, madeBy: familyAccounts.madeBy })
      .from(familyLinks)
      .leftJoin(familyAccounts, eq(familyAccounts.userId, familyLinks.childId))
      .where(eq(familyLinks.parentId, session.userId)),
  );
  const [[count], [own], [subscription], links] = rows;
  if (student.role !== "student") return failure("student", 403);
  if ((count?.uses ?? 0) > CHANGES) return failure(TOO_MANY[languageOf(c)], 429);
  const language = languageOf(c, student.lang);
  const refuse = (problem: Problem, status = 400) => failure(TEXTS[language][problem], status);
  const act = String(body.act);
  if (own?.kind === "child" && act !== "code") return refuse("child", 403);
  const action = Object.hasOwn(ACTIONS, act) ? ACTIONS[act] : undefined;
  if (!action) return json({ ok: false }, 400);
  const link = links.find(({ childId }) => childId === body.child);
  const becomesParent = !own && !subscription;
  return action({ c, db, student, body, following: links.length, becomesParent, link, language, refuse });
}
