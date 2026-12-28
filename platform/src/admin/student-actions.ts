import { and, eq, gt, inArray, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { hashForAccount } from "../auth/password";
import { normaliseEmail, normalisePhone, phoneForms } from "../auth/phone";
import type { Student } from "../auth/student";
import { setBooksActive, syncBooks } from "../books/licences";
import { certificates, enrollments, parentNotes, settings, shopOrders, users } from "../db/schema";
import { beforeQueries, endOf, enrol, openEveryLesson } from "../enrolment/enrol";
import { activeTrainersQuery, trainerFor } from "../enrolment/trainer";
import { sendDueReports } from "../family/weekly";
import { anything, flag, integer, text } from "../shared/fields";
import { cleanText, failure, isLanguage, json } from "../shared/http";
import { isLevel, type Level } from "../shared/levels";
import { ACCESS_SETTING, lastMoment, subscriptionQuery } from "../shared/subscription";
import { parseJson, timestamp, today, toInteger } from "../shared/values";
import { isForChildren, packagesOnSale, packagesQuery } from "../shop/packages";
import { auditEntry, nameOf } from "./audit";
import { eraseStudent } from "./erase";
import { type AdminApi, PERMISSIONS_SETTING } from "./staff";

/** What the team changes at a student: POST /api/admin/students with an `action`. */
const SHORTEST_PASSWORD = 8;
const USUAL_SESSIONS = 12;
const NOTE_LENGTH = 2000;
const NEEDS_PERMISSION = "هذه العملية تحتاج صلاحية من الأدمن.";

const schema = z.object({
  ...{ action: text(30), id: integer(), name: text(80), confirm: anything, force: anything, value: flag },
  ...{ first_name: text(50), last_name: text(50), country: text(60), city: text(60), lang: text(5) },
  ...{ phone: text(30), email: text(120), password: anything.transform((value) => String(value || "")) },
  ...{ package: text(40), levels: anything, months: anything.transform(Number), days: integer(), start: anything },
  ...{ sessions: integer(USUAL_SESSIONS), catalog: flag, fresh: anything, course_gate: flag },
  ...{ status: text(20), trainer_id: anything, level: text(4), note: anything },
});
type Body = z.output<typeof schema>;
type AdminContext = Context<AdminApi>;
type Action = (c: AdminContext, student: Student, body: Body) => Promise<Response>;

const done = () => json({ ok: true });
/** Closing or opening the books must never keep the team from closing or opening the account. */
const setBooks = (c: AdminContext, { licKey }: Student, isActive: boolean) =>
  setBooksActive(c.env.LIC, licKey, isActive).catch(() => undefined);
const maskedMail = (mail: string | null) => (mail ?? "").replace(/^(.).*?(@.*)$/, "$1***$2");
const maskedPhone = (phone: string | null) =>
  (phone ?? "").replace(/^(.*)(\d{3})$/, (_, start, end) => "*".repeat(start.length) + end);

const LETTERS = "abcdefghjkmnpqrstuvwxyz23456789";
const newPassword = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(10)), (byte) => LETTERS[byte % LETTERS.length]).join("");

/** An account made by the team (a sale by phone, somebody who walks in). It opens nothing by itself. */
async function createStudent(c: AdminContext, body: Body) {
  const { db, member } = c.var;
  if (!member.can("manage_students")) return failure(NEEDS_PERMISSION, 403);
  const [firstWord = "", ...otherWords] = body.name.split(" ");
  const firstName = body.first_name || firstWord;
  const lastName = body.last_name || otherWords.join(" ");
  const phone = normalisePhone(body.phone);
  const email = normaliseEmail(body.email);
  if (!firstName || phone.length < 8 || (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))) {
    return failure("اكتب الاسم الأول ورقم هاتف صحيح (والبريد الإلكتروني لو موجود يكون صحيح).", 400);
  }
  const isTaken = or(inArray(users.phone, phoneForms(phone)), email ? eq(users.email, email) : undefined);
  const TAKEN = "الرقم أو هذا البريد الإلكتروني عليه حساب من قبل – ابحث عليه في القائمة.";
  if ((await db.select({ id: users.id }).from(users).where(isTaken).limit(1)).length) return failure(TAKEN, 409);
  if (body.password && body.password.length < SHORTEST_PASSWORD) {
    return failure("كلمة المرور 8 حروف على الأقل (أو اتركه فارغ ويتعمل تلقائي).", 400);
  }
  const password = body.password || newPassword();
  const [added] = await db
    .insert(users)
    .values({
      ...{ created: timestamp(), name: `${firstName} ${lastName}`.trim(), phone, email: email || null },
      ...{ pass: await hashForAccount(password), lang: isLanguage(body.lang) ? body.lang : "ar", firstName, lastName },
      ...{ country: body.country || null, city: body.city || null },
      note: `أنشأه ${member.role === "admin" ? "الأدمن" : member.name || "الأدمن"} من لوحة الإدارة`,
    })
    .onConflictDoNothing()
    .returning({ id: users.id });
  if (!added) return failure(TAKEN, 409);
  await auditEntry(db, member, "student_create", added.id, { phone: maskedPhone(phone), email: maskedMail(email) });
  return json({ ok: true, id: added.id, login: email || phone, password });
}

const isTrainerOf = (value: unknown, { trainerId }: Student) => String(value || "") === String(trainerId || "");

/** Starts a subscription: a package from the shop as it is sold, or levels and times the team chose. */
const enrolStudent: Action = async (c, student, body) => {
  const { db, member } = c.var;
  if (!member.can("assign_students") && !isTrainerOf(body.trainer_id, student)) {
    return failure("تغيير الترينر يحتاج صلاحية «توزيع الطلاب».", 403);
  }
  const [trainers, saved, packages, [before], passed] = await db.batch([
    activeTrainersQuery(db),
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, [PERMISSIONS_SETTING, ACCESS_SETTING])),
    packagesQuery(db),
    ...beforeQueries(db, student.id),
  ]);
  const setting = (key: string) => saved.find((row) => row.key === key)?.value;
  let { levels, months, days, sessions } = body;
  let trainerId = body.trainer_id === undefined ? student.trainerId : toInteger(body.trainer_id || 0) || null;
  let assigned: { id: number; isAutomatic: boolean } | null | undefined;
  if (body.catalog) {
    const plan = packagesOnSale(packages).find(({ id, coming_soon }) => id === body.package && !coming_soon);
    if (!plan) return failure("الباقة لم تعد متاحة. حدّث الصفحة.", 400);
    const { ent } = plan;
    if (ent.pick && !(Array.isArray(levels) && levels.length === 1 && ent.pick.includes(levels[0]))) {
      return failure("اختر مستوى واحد من مستويات الباقة", 400);
    }
    if (!ent.pick && ent.levels.length) levels = ent.levels;
    ({ months, sessions } = ent);
    days = 0;
    if (ent.trainer) {
      const chosen = toInteger(body.trainer_id || 0);
      assigned = trainerFor(trainers, setting(PERMISSIONS_SETTING), student.trainerId, chosen);
      trainerId = assigned?.id ?? trainerId;
    }
  }
  if (!Array.isArray(levels) || !levels.every(isLevel)) return failure("راجع المستويات", 400);
  if (!levels.length) return failure("اختر مستوى", 400);
  const isChosen = assigned !== undefined ? assigned !== null : Boolean(body.trainer_id);
  const trainer = trainers.find(({ id }) => id === trainerId);
  if (isChosen && !trainer) return failure("الترينر الذي اخترته موقوف. اختر ترينر متاح.", 400);
  const startsAt = body.start ? Date.parse(String(body.start)) : Date.now();
  if (Number.isNaN(startsAt)) return failure("راجع تاريخ البداية", 400);

  const start = new Date(startsAt).toISOString();
  const end = endOf(start, { days, months });
  const wanted = {
    ...{ package: body.package, levels: levels as Level[], start, end, sessions, trainerId },
    ...{ isNewStart: body.fresh === true, by: member.role === "admin" ? "admin" : nameOf(member) },
  };
  const services = { db, env: c.env };
  const { key, isBooksOk, again } = await enrol(services, student, wanted, {
    ...{ before, passed, accessSetting: setting(ACCESS_SETTING) },
  });
  if (!body.course_gate) await openEveryLesson(services, student.id, wanted.levels);
  const detail = { package: body.package, levels, end, ...(again.length && { fresh: again }) };
  await auditEntry(db, member, "student_enroll", student.id, detail);
  return json({
    ...{ ok: true, lic_key: key, levels, end, books_ok: isBooksOk },
    ...(body.fresh ? { again } : {}),
    ...(assigned !== undefined && {
      trainer: assigned && { id: assigned.id, auto: assigned.isAutomatic, name: trainer?.name ?? "" },
    }),
  });
};

/** Opens the books of the running subscription once more, after the books site did not answer. */
const resyncBooks: Action = async (c, student) => {
  const { db, member } = c.var;
  const [[subscription], [access]] = await db.batch([
    subscriptionQuery(db, student.id),
    db.select().from(settings).where(eq(settings.key, ACCESS_SETTING)),
  ]);
  if (!subscription) return failure("لا يوجد اشتراك يعمل لهذا الطالب.", 400);
  const { end } = subscription;
  const until = lastMoment(end, access?.value);
  const { ok, key } = await syncBooks({ db, env: c.env }, student, {
    levels: isForChildren(subscription.package) ? [] : (parseJson<string[]>(subscription.levels) ?? []),
    until: until === null ? null : new Date(until).toISOString(),
    hasEnd: Boolean(end),
  });
  const entry = auditEntry(db, member, "books_resync", student.id, { ok });
  if (!ok) {
    await entry;
    const error = "موقع الكتب لا يرد حتى الآن. الاشتراك كما هو. جرّب مرة أخرى بعد قليل.";
    return json({ ok: false, books_ok: false, error }, 502);
  }
  await db.batch([db.update(users).set({ licKey: key }).where(eq(users.id, student.id)), entry]);
  return json({ ok: true, books_ok: true, end });
};

const change = (c: AdminContext, { id }: Student, values: Partial<Student>) =>
  c.var.db.update(users).set(values).where(eq(users.id, id));

const STATES = ["active", "paused", "blocked", "pending"];
const setStatus: Action = async (c, student, { status }) => {
  const next = STATES.includes(status) ? status : "paused";
  await change(c, student, { status: next });
  await setBooks(c, student, next === "active");
  return done();
};

const setTrainer: Action = async (c, student, body) => {
  const trainerId = toInteger(body.trainer_id || 0) || null;
  if (body.trainer_id) {
    const isActive = and(eq(users.id, trainerId ?? 0), eq(users.role, "trainer"), eq(users.status, "active"));
    const [trainer] = await c.var.db.select({ id: users.id }).from(users).where(isActive);
    if (!trainer) return failure("هذا الترينر موقوف أو غير موجود", 400);
  }
  await change(c, student, { trainerId });
  return done();
};

const setLevel: Action = async (c, { id }, { level }) => {
  const running = sql`(SELECT id FROM enrollments e WHERE e.user_id = ${id} AND e.status = 'active' ORDER BY e.id DESC LIMIT 1)`;
  if (isLevel(level)) {
    await c.var.db.update(enrollments).set({ currentLevel: level }).where(eq(enrollments.id, running));
  }
  return done();
};

const setPassword: Action = async (c, student, { password }) => {
  if (password.length < SHORTEST_PASSWORD) return failure("8 حروف على الأقل", 400);
  await change(c, student, { pass: await hashForAccount(password), pwChanged: timestamp() });
  return done();
};

/** The parents read it in their report and in the weekly mail. */
const setParentNote: Action = async (c, { id }, body) => {
  const { db } = c.var;
  const row = { note: cleanText(body.note, 600), at: timestamp() };
  if (row.note) {
    const insert = db.insert(parentNotes).values({ userId: id, ...row });
    await insert.onConflictDoUpdate({ target: parentNotes.userId, set: row });
  } else {
    await db.delete(parentNotes).where(eq(parentNotes.userId, id));
  }
  return done();
};

const setNote: Action = async (c, student, { note }) => {
  await change(c, student, { note: cleanText(note, NOTE_LENGTH) });
  return done();
};

/** Changes the account and writes it into the log, both or neither. */
async function changeLogged(c: AdminContext, student: Student, values: Partial<Student>, action: string, detail = {}) {
  const { db, member } = c.var;
  const entry = auditEntry(db, member, action, `user:${student.id}`, { name: student.name, ...detail });
  await db.batch([change(c, student, values), entry]);
}

const markAsTest: Action = async (c, student, { value }) => {
  await changeLogged(c, student, { isTest: value ? 1 : 0 }, value ? "mark_test" : "unmark_test");
  return done();
};

const archive: Action = async (c, student) => {
  const { status, note } = student;
  if (status === "archived") return done();
  const marked = `[أرشيف ${today()} – كان: ${status}] ${note ?? ""}`.slice(0, NOTE_LENGTH);
  await changeLogged(c, student, { status: "archived", note: marked }, "archive", { was: status });
  await setBooks(c, student, false);
  return done();
};

/** Back to what the account was before; a blocked one comes back as waiting. */
const restore: Action = async (c, student) => {
  if (student.status !== "archived") return done();
  const note = student.note ?? "";
  const was = /^\[أرشيف [^\]]*كان: (\w+)\]/.exec(note)?.[1] ?? "";
  const status = ["active", "paused", "pending"].includes(was) ? was : "pending";
  await changeLogged(c, student, { status, note: note.replace(/^\[أرشيف [^\]]*\] /, "") }, "restore", { to: status });
  if (status === "active") await setBooks(c, student, true);
  return json({ ok: true, status });
};

/**
 * Only for the admin. The request names the account, so that an old list never deletes somebody else; a running
 * subscription, a confirmed payment or a certificate needs a second yes that names them.
 */
const deleteForGood: Action = async (c, student, body) => {
  const { db, member } = c.var;
  const { id, name, phone, email } = student;
  if (member.role !== "admin") {
    return failure("الحذف النهائي للأدمن (صاحب المنصة) فقط. استخدم «أرشفة».", 403);
  }
  const typed = String(body.confirm || "").trim();
  const isNamed = typed !== "" && [phone, email, name].includes(typed);
  if (!isNamed && !(typed === "حذف" && body.name === cleanText(name, 80))) {
    return failure("اكتب كلمة «حذف» لتأكيد الحذف.", 400);
  }
  const n = sql<number>`COUNT(*)`.as("n");
  const isRunning = and(eq(enrollments.status, "active"), gt(enrollments.end, timestamp()));
  const [[orders], [awards], [running]] = await db.batch([
    db
      .select({ n })
      .from(shopOrders)
      .where(and(eq(shopOrders.userId, id), eq(shopOrders.status, "approved"))),
    db.select({ n }).from(certificates).where(eq(certificates.userId, id)),
    db
      .select({ n })
      .from(enrollments)
      .where(and(eq(enrollments.userId, id), isRunning)),
  ]);
  const has = { paid: orders?.n ?? 0, certs: awards?.n ?? 0, sub: running?.n ?? 0 };
  if ((has.paid || has.certs || (has.sub && !student.isTest)) && body.force !== true) {
    const what = [
      has.sub ? "اشتراك فعّال" : "",
      has.paid ? `${has.paid} دفع مؤكد` : "",
      has.certs ? `${has.certs} شهادة` : "",
    ];
    const error = `«${name}» عليه ${what.filter(Boolean).join(" و")}. الحذف النهائي يحتاج تأكيدًا ثانيًا.`;
    return json({ ok: false, need: "force", has, error }, 409);
  }
  const counts = await eraseStudent(db, c.env, student);
  const contact = { phone: maskedPhone(phone), email: maskedMail(email) };
  await auditEntry(db, member, "delete", `user:${id}`, { name, ...contact, test: !!student.isTest, ...has, counts });
  return json({ ok: true, deleted: counts });
};

const ACTIONS = new Map<string, Action>([
  ["enroll", enrolStudent],
  ["resync_books", resyncBooks],
  ["status", setStatus],
  ["trainer", setTrainer],
  ["level", setLevel],
  ["password", setPassword],
  ["parent_note", setParentNote],
  ["note", setNote],
  ["test", markAsTest],
  ["archive", archive],
  ["restore", restore],
  ["delete", deleteForGood],
]);

export async function changeStudent(c: AdminContext) {
  const { db, member } = c.var;
  const body = await bodyOf(c, 8000, schema);
  if (body.action === "create") return createStudent(c, body);
  if (body.action === "parent_weekly") {
    if (member.role !== "admin") return json({ ok: false }, 403);
    return json({ ok: true, sent: await sendDueReports(db, c.env) });
  }
  const isStudent = and(eq(users.id, body.id), eq(users.role, "student"));
  const [student] = await db.select().from(users).where(isStudent);
  const action = ACTIONS.get(body.action);
  if (!student) return json({ ok: false }, 404);
  if (!member.can(body.action === "trainer" ? "assign_students" : "manage_students")) {
    return failure(NEEDS_PERMISSION, 403);
  }
  return action ? action(c, student, body) : failure("not found", 404);
}
