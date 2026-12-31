import { and, asc, desc, eq, getTableColumns, gte, inArray, lte, ne, or, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import { PLAN_SETTING, planRules } from "../access/sections";
import { bookSyncFail, enrollments, familyAccounts, settings, users } from "../db/schema";
import { isHelper } from "../enrolment/trainer";
import { json } from "../shared/http";
import { digitsOf, folded } from "../shared/search";
import { clamp, toInteger } from "../shared/values";
import { packagesOnSale, packagesQuery } from "../shop/packages";
import { auditEntry } from "./audit";
import { type AdminApi, PERMISSIONS_SETTING } from "./staff";
import { studentsOf } from "./students";

/** The list of the students, and all of them as a table. */
const SHOWN = { usual: 300, least: 50, most: 1500 };
const EXPORTED = 5000;

const { pass: _, googleSub: __, ...account } = getTableColumns(users);
/** The columns of an account the team may see, with their names in the database. */
const accountColumns = {
  ...Object.fromEntries(Object.values(account).map((column) => [column.name, column])),
  ...{ id: users.id, name: users.name, email: users.email, note: users.note },
  ...{ first_name: users.firstName, last_name: users.lastName },
};

const newestSubscription = eq(
  enrollments.id,
  sql`(SELECT id FROM enrollments n WHERE n.user_id = ${users.id} ORDER BY n.id DESC LIMIT 1)`,
);

interface Named {
  name: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  note: string | null;
}
/** Looks like an account somebody made to try something out: a hint only, the team's own mark counts. */
const looksLikeTest = ({ name, email, firstName, lastName, note }: Named) =>
  /@(example\.(com|org|net)|test\.|mailinator)/i.test(email ?? "") ||
  /\b(test|qa|demo|تجرب|تست)\b/i.test([name, firstName, lastName, note].join(" "));
const names = { name: users.name, email: users.email, firstName: users.firstName, lastName: users.lastName };

/** Finds a name in any spelling, an address, or a number with or without +20, 0 and spaces. */
function matches(search: string): SQL | undefined {
  const wanted = folded(search.slice(0, 80).replace(/[%_\\]/g, ""));
  if (!wanted) return;
  const like = `%${wanted}%`;
  const digits = digitsOf(wanted);
  const name = [
    ["أ", "ا"],
    ["إ", "ا"],
    ["آ", "ا"],
    ["ى", "ي"],
    ["ة", "ه"],
  ].reduce((text, [from, to]) => sql`REPLACE(${text}, ${from}, ${to})`, sql`${users.name}`);
  return or(
    sql`LOWER(${name}) LIKE ${like}`,
    sql`${users.phone} LIKE ${like}`,
    sql`LOWER(${users.email}) LIKE ${like}`,
    digits ? sql`REPLACE(REPLACE(${users.phone}, ' ', ''), '-', '') LIKE ${`%${digits}%`}` : undefined,
  );
}

const count = (query: SQL) => sql<number>`(SELECT COUNT(*) FROM ${query})`;
const learned = sql<string | null>`(SELECT summary FROM learn_progress WHERE user_id = ${users.id})`;

/** The newest students first, a part at a time; the search looks through all of them. */
export async function studentList(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { q = "", n, archived } = c.req.query();
  const mayManage = member.can("manage_students");
  const isArchived = archived === "1" ? eq(users.status, "archived") : ne(users.status, "archived");
  const wanted = and(studentsOf(member), isArchived, matches(q));
  // the page is chosen first, so that everything else is counted for its students only
  const page = db
    .select({ id: users.id })
    .from(users)
    .where(wanted)
    .orderBy(desc(users.id))
    .limit(clamp(toInteger(n, SHOWN.usual) || SHOWN.usual, SHOWN.least, SHOWN.most));
  const contact = mayManage ? sql` || ' ' || COALESCE(p.phone, p.email, '')` : sql``;
  const [[all], students, failed, trainers, saved, packages] = await db.batch([
    db
      .select({ n: sql<number>`COUNT(*)`.as("n") })
      .from(users)
      .where(wanted),
    db
      .select({
        ...accountColumns,
        eid: sql<number | null>`${enrollments.id}`.as("eid"),
        levels: enrollments.levels,
        current_level: enrollments.currentLevel,
        start: enrollments.start,
        end: enrollments.end,
        package: enrollments.package,
        sessions_total: enrollments.sessionsTotal,
        pts: sql<number>`(SELECT COALESCE(SUM(pts), 0) FROM points WHERE user_id = ${users.id})`.as("pts"),
        subs: count(sql`submissions WHERE user_id = ${users.id}`).as("subs"),
        unread: count(sql`messages WHERE user_id = ${users.id} AND sender = 'student' AND seen = 0`).as("unread"),
        book_ex: count(sql`book_progress b, json_each(b.data, '$.ex')
          WHERE b.lic_key = ${users.licKey} AND b.band > 0`).as("book_ex"),
        learn: learned.as("learn"),
        fam_kind: sql<string | null>`${familyAccounts.kind}`.as("fam_kind"),
        fam_login: sql<string | null>`${familyAccounts.login}`.as("fam_login"),
        fam_age: sql<number | null>`${familyAccounts.age}`.as("fam_age"),
        fam_parents: sql<string | null>`(SELECT GROUP_CONCAT(p.name${contact}, ' · ') FROM family_links l
          JOIN users p ON p.id = l.parent_id WHERE l.child_id = ${users.id})`.as("fam_parents"),
        fam_children: sql<string | null>`(SELECT GROUP_CONCAT(k.name, ' · ') FROM family_links l
          JOIN users k ON k.id = l.child_id WHERE l.parent_id = ${users.id})`.as("fam_children"),
        trainer_name: sql<string | null>`(SELECT t.name FROM users t
          WHERE t.id = ${users.trainerId} AND t.role = 'trainer' AND t.status = 'active')`.as("trainer_name"),
      })
      .from(users)
      .leftJoin(enrollments, newestSubscription)
      .leftJoin(familyAccounts, eq(familyAccounts.userId, users.id))
      .where(inArray(users.id, page))
      .orderBy(desc(users.id)),
    db.select({ userId: bookSyncFail.userId }).from(bookSyncFail),
    db
      .select({ id: users.id, name: users.name, phone: users.phone, email: users.email })
      .from(users)
      .where(and(eq(users.role, "trainer"), eq(users.status, "active")))
      .orderBy(asc(users.name)),
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, [PERMISSIONS_SETTING, PLAN_SETTING])),
    packagesQuery(db),
  ]);
  const setting = (key: string) => saved.find((row) => row.key === key)?.value;
  const isOffice = isHelper(setting(PERMISSIONS_SETTING));
  const withoutBooks = new Set(failed.map(({ userId }) => userId));
  const plans = packagesOnSale(packages).filter((plan) => !plan.coming_soon);
  return json({
    total: all?.n ?? 0,
    students: students.map((student) => {
      const { id, name, email, note, first_name: firstName, last_name: lastName } = student;
      const looks_test = looksLikeTest({ name, email, note, firstName, lastName });
      return { ...student, looks_test, book_sync_fail: withoutBooks.has(id) ? 1 : 0 };
    }),
    trainers: trainers.filter(({ id }) => !isOffice(id)),
    plans: mayManage ? plans.map(({ id, name, ent }) => ({ id, name, ent })) : [],
    rules: mayManage ? planRules(setting(PLAN_SETTING)) : {},
  });
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** Everybody who registered between two days, with what they learned, ordered and paid. */
export async function exportStudents(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { from = "", to = "" } = c.req.query();
  const page = db
    .select({ id: users.id })
    .from(users)
    .where(
      and(
        eq(users.role, "student"),
        gte(users.created, DAY.test(from) ? from : "0000"),
        lte(users.created, DAY.test(to) ? `${to}T99` : "9999"),
      ),
    )
    .orderBy(desc(users.created), asc(users.status), asc(users.id))
    .limit(EXPORTED + 1);
  const orders = sql`shop_orders WHERE user_id = ${users.id}`;
  const paid = (currency: string) =>
    sql<number>`(SELECT COALESCE(SUM(total), 0) FROM ${orders} AND status = 'approved' AND currency = ${currency})`;
  const found = await db
    .select({
      ...{ id: users.id, created: users.created, ...names, phone: users.phone, country: users.country },
      ...{ city: users.city, status: users.status, lastSeen: users.lastSeen, note: users.note, isTest: users.isTest },
      ...{ package: enrollments.package, levels: enrollments.levels, start: enrollments.start, end: enrollments.end },
      subscription: sql<string | null>`${enrollments.status}`.as("subscription"),
      trial: sql<string | null>`(SELECT trial_until FROM leads l
        WHERE (l.user_id = ${users.id} OR (${users.phone} IS NOT NULL AND l.phone = ${users.phone}))
          AND l.trial_until IS NOT NULL ORDER BY l.id LIMIT 1)`.as("trial"),
      placement: sql<string | null>`(SELECT level FROM leads l
        WHERE l.user_id = ${users.id} AND l.review = 'released' ORDER BY l.id DESC LIMIT 1)`.as("placement"),
      learn: learned.as("learn"),
      hw: count(sql`submissions WHERE user_id = ${users.id}`).as("hw"),
      hwDone: count(sql`submissions WHERE user_id = ${users.id} AND status = 'reviewed'`).as("hw_done"),
      exams: count(sql`exams WHERE user_id = ${users.id}`).as("exams"),
      examBest: sql<number | null>`(SELECT MAX(score) FROM exams WHERE user_id = ${users.id})`.as("exam_best"),
      booksUsed: count(sql`book_progress WHERE lic_key = ${users.licKey}`).as("books_used"),
      lastOrder: sql<string | null>`(SELECT status || '|' || total || '|' || created || '|' || currency
        FROM ${orders} AND status <> 'cancelled' ORDER BY created DESC LIMIT 1)`.as("last_order"),
      paidTotal: paid("EGP").as("paid_total"),
      paidUsd: sql<number>`ROUND(${paid("USD")}, 2)`.as("paid_usd"),
      paidOther: sql<string | null>`(SELECT GROUP_CONCAT(t || ' ' || currency, ' + ') FROM
        (SELECT ROUND(SUM(total), 2) t, currency FROM ${orders} AND status = 'approved'
          AND currency NOT IN ('EGP', 'USD') GROUP BY currency))`.as("paid_other"),
    })
    .from(users)
    .leftJoin(enrollments, newestSubscription)
    .where(inArray(users.id, page))
    .orderBy(desc(users.created), asc(users.status), asc(users.id));
  const rows = found.slice(0, EXPORTED);
  await auditEntry(db, member, "export", "students", { n: rows.length, from, to });
  return json({
    ok: true,
    ...(found.length > rows.length && { more: true }),
    rows: rows.map((row) => {
      const { firstName, lastName, lastSeen, isTest, subscription, trial, hwDone, examBest, ...rest } = row;
      const { booksUsed, lastOrder, paidTotal, paidUsd, paidOther, ...same } = rest;
      return {
        ...same,
        ...{ first_name: firstName, last_name: lastName, last_seen: lastSeen, is_test: isTest },
        ...{ estatus: subscription, trial_until: trial, hw_done: hwDone, exam_best: examBest, books_used: booksUsed },
        ...{ last_order: lastOrder, paid_total: paidTotal, paid_usd: paidUsd, paid_other: paidOther },
        looks_test: looksLikeTest(row),
      };
    }),
  });
}
