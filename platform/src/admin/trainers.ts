import { and, eq, isNotNull, ne, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { hashForAccount } from "../auth/password";
import { normaliseEmail, normalisePhone } from "../auth/phone";
import { setBooksActive } from "../books/licences";
import type { Database } from "../db/client";
import { enrollments, settings, users } from "../db/schema";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { parseJson, timestamp } from "../shared/values";
import { auditEntry } from "./audit";
import { type AdminApi, isPermission, PERMISSIONS, PERMISSIONS_SETTING, USUAL } from "./staff";

/** The trainers, and what each of them may do. */
const SHORTEST_PASSWORD = 10;
const PRESETS = {
  payments: ["shop", "overview"],
  support: ["all_students", "questions", "slots", "staff_only"],
  homework: ["all_students", "assign"],
  content: ["files", "assign", "packages", "staff_only"],
  progress: ["all_students", "overview", "export", "staff_only"],
};

type Permissions = Record<string, string[] | undefined>;
const permissionsQuery = (db: Database) => db.select().from(settings).where(eq(settings.key, PERMISSIONS_SETTING));
const readPermissions = ([row]: { value: string }[]) => parseJson<Permissions>(row?.value) ?? {};

export async function trainerList(c: Context<AdminApi>) {
  const { db } = c.var;
  const { id, name, phone, email, status } = users;
  const students = sql<number>`(SELECT COUNT(*) FROM users s WHERE s.trainer_id = users.id AND s.role = 'student')`;
  const [trainers, saved] = await db.batch([
    db
      .select({ id, name, phone, email, status, students: students.as("students") })
      .from(users)
      .where(eq(users.role, "trainer")),
    permissionsQuery(db),
  ]);
  const permissions = readPermissions(saved);
  return json(
    trainers.map((trainer) => ({
      ...trainer,
      perms: permissions[trainer.id] ?? USUAL,
      catalog: PERMISSIONS,
      presets: PRESETS,
    })),
  );
}

const trainerSchema = z.object({
  ...{ perms: integer(), list: z.array(z.unknown()).nullish(), delete: integer(), activate: integer() },
  ...{ edit: integer(), promote: integer(), name: text(80), email: text(120), phone: text(30) },
  password: anything.transform((value) => String(value || "")),
});
type Body = z.output<typeof trainerSchema>;
const isTrainer = (id: number) => and(eq(users.id, id), eq(users.role, "trainer"));
const MISSING = "هذا الترينر غير موجود";

async function savePermissions(c: Context<AdminApi>, { perms: id, list }: Body) {
  const { db, member } = c.var;
  const [[trainer], saved] = await db.batch([
    db.select({ id: users.id }).from(users).where(isTrainer(id)),
    permissionsQuery(db),
  ]);
  if (!trainer) return failure(MISSING, 404);
  const permissions = readPermissions(saved);
  const before = permissions[id] ?? USUAL;
  const after = [...new Set((list ?? []).map(String).filter(isPermission))];
  // only this trainer's entry is written: two of them changed at the same moment both stay
  const entry = sql`json_set(CASE WHEN json_valid(${settings.value}) THEN ${settings.value} ELSE '{}' END,
    ${`$."${id}"`}, json(${JSON.stringify(after)}))`;
  await db.batch([
    db
      .insert(settings)
      .values({ key: PERMISSIONS_SETTING, value: JSON.stringify({ [id]: after }) })
      .onConflictDoUpdate({ target: settings.key, set: { value: entry } }),
    auditEntry(db, member, "perms", `staff:${id}`, { before, after }),
  ]);
  return json({ ok: true, perms: after });
}

type Holder = Pick<typeof users.$inferSelect, "id" | "role" | "name" | "status">;
function describe({ role, name, status }: Holder): string {
  const kind = role === "trainer" ? "ترينر" : role === "admin" ? "أدمن" : "طالب";
  return `${kind} اسمه «${name || "بدون اسم"}»${status === "blocked" ? " (موقوف)" : ""}`;
}

/** Adds a trainer, changes one, or makes a student account one. */
async function saveTrainer({ env, var: { db } }: Context<AdminApi>, body: Body) {
  const { name, password, edit, promote } = body;
  const email = normaliseEmail(body.email);
  const phone = normalisePhone(body.phone) || null;
  const id = edit || promote;
  const [[account], [holder]] = await db.batch([
    db.select().from(users).where(eq(users.id, id)),
    db
      .select({ id: users.id, role: users.role, name: users.name, status: users.status })
      .from(users)
      .where(
        and(
          ne(users.id, id),
          or(
            email ? eq(users.email, email) : undefined,
            and(isNotNull(users.phone), phone ? eq(users.phone, phone) : sql`0`),
          ),
        ),
      )
      .limit(1),
  ]);
  const isLongEnough = password.length >= SHORTEST_PASSWORD;
  const hasNames = name.length >= 2 && email !== "";
  const contact = { name, phone, email };
  if (edit) {
    if (account?.role !== "trainer") return failure(MISSING, 404);
    if (!hasNames) return failure("الاسم والبريد الإلكتروني مطلوبان", 400);
    if (password && !isLongEnough) {
      return failure("يجب أن تكون كلمة المرور الجديدة 10 حروف على الأقل (أو اتركه فارغ)", 400);
    }
    if (holder) return failure(`البريد الإلكتروني أو هذا الرقم مستخدم في حساب ${describe(holder)}`, 409);
    const secret = password ? { pass: await hashForAccount(password), pwChanged: timestamp() } : {};
    await db
      .update(users)
      .set({ ...contact, ...secret })
      .where(eq(users.id, id));
    return json({ ok: true });
  }
  if (!hasNames || !isLongEnough) {
    return failure("الاسم والبريد الإلكتروني وكلمة المرور (10 حروف) مطلوبان", 400);
  }
  if (promote) {
    if (account?.role !== "student") return failure("هذا الحساب ليس حساب طالب", 400);
    if (holder) return failure(`البريد الإلكتروني أو هذا الرقم مستخدم أيضًا في حساب ${describe(holder)}`, 409);
    const secret = { pass: await hashForAccount(password), pwChanged: timestamp() };
    await db.batch([
      db
        .update(users)
        .set({ ...contact, ...secret, role: "trainer", status: "active", trainerId: null })
        .where(eq(users.id, id)),
      db
        .update(enrollments)
        .set({ status: "ended" })
        .where(and(eq(enrollments.userId, id), eq(enrollments.status, "active"))),
    ]);
    await setBooksActive(env.LIC, account.licKey, false).catch(() => undefined);
    return json({ ok: true });
  }
  if (holder) {
    const back = holder.status === "blocked" ? " أو رجّعه بزرار «تشغيل»." : ".";
    const hint = holder.role === "trainer" ? ` عدّله من زر «تعديل» في الجدول${back}` : "";
    const error = `البريد الإلكتروني أو هذا الرقم مستخدم في حساب ${describe(holder)}.${hint}`;
    return json({ ok: false, error, clash: { id: holder.id, role: holder.role, name: holder.name } }, 409);
  }
  const pass = await hashForAccount(password);
  const added = await db
    .insert(users)
    .values({ ...contact, pass, created: timestamp(), role: "trainer", status: "active" })
    .onConflictDoNothing()
    .returning({ id: users.id });
  return added.length ? json({ ok: true }) : failure("البريد الإلكتروني أو الرقم مستخدم من قبل", 409);
}

export async function changeTrainer(c: Context<AdminApi>) {
  const body = await bodyOf(c, 4000, trainerSchema);
  if (body.perms) return savePermissions(c, body);
  const id = body.delete || body.activate;
  if (!id) return saveTrainer(c, body);
  await c.var.db
    .update(users)
    .set({ status: body.delete ? "blocked" : "active" })
    .where(isTrainer(id));
  return json({ ok: true });
}
