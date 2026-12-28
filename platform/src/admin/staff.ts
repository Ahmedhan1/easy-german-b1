import { eq, inArray } from "drizzle-orm";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import { type Api, upkeep } from "../api/context";
import { ADMIN_PASSWORD_SETTING, staffSession } from "../auth/staff";
import { settings, users } from "../db/schema";
import { failure, json } from "../shared/http";
import { parseJson } from "../shared/values";

/** What the admin can allow a trainer; never the settings, the keys, the trainers, the signature or the password. */
export const PERMISSIONS = {
  assign_students: "توزيع الطلاب على الترينرز (ويرى كل الطلاب)",
  all_students: "يرى كل الطلاب وواجباتهم ورسائلهم وامتحاناتهم، ليس طلابه فقط",
  manage_students: "تفعيل وإيقاف الطلاب، وتغيير المستوى وكلمة المرور والملاحظات",
  sessions: "إضافة وحذف جلسات المحادثة",
  placements: "مراجعة اختبار المستوى (فيها بيانات الزوار)",
  assign: "تعديل الواجبات",
  files: "رفع وحذف ملفات PDF",
  questions: "أسئلة الزوار",
  slots: "مواعيد مكالمة التعارف والحجوزات",
  packages: "الباقات والأسعار",
  shop: "متجر كتب الـ PDF: مراجعة الطلبات والإيصالات وتفعيلها",
  overview: "نظرة عامة والإحصائيات",
  export: "تصدير بيانات الطلاب (Excel)",
  staff_only: "مساعد إدارة، لا ترينر: لا يظهر في اختيار الترينر للطلاب",
};
export type Permission = keyof typeof PERMISSIONS;
export const isPermission = (name: string): name is Permission => Object.hasOwn(PERMISSIONS, name);

/** The settings row with the permissions of every trainer: id → names. */
export const PERMISSIONS_SETTING = "trainer_perms";
export const USUAL: readonly Permission[] = ["placements"];

export interface Member {
  role: "admin" | "trainer";
  /** 0 for the shared administrator login. */
  userId: number;
  /** What a student reads under a task or a step this member set. */
  name: string;
  permissions: readonly Permission[];
  can: (permission: Permission) => boolean;
}
/** What the routes of the admin area work with. */
export interface AdminApi {
  Bindings: Api["Bindings"];
  Variables: Api["Variables"] & { member: Member };
}

const NOT_ALLOWED = "غير مسموح لك بهذه الصفحة. اطلب الصلاحية من الأدمن.";

/** Lets only signed-in members of the team through. */
const requireMember = createMiddleware<AdminApi>(async (c, next) => {
  const { db, cookies } = c.var;
  const session = await staffSession(c.env.SECRET, cookies);
  if (!session) return failure("login", 401);
  const { userId } = session;
  const [[trainer], rows] = await db.batch([
    db.select().from(users).where(eq(users.id, userId)),
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, [ADMIN_PASSWORD_SETTING, PERMISSIONS_SETTING])),
  ]);
  const setting = (key: string) => rows.find((row) => row.key === key)?.value;
  const staff = session.check(trainer, setting(ADMIN_PASSWORD_SETTING));
  if (!staff) return failure("login", 401);
  const isAdmin = staff.role === "admin";
  const allowed = parseJson<Record<string, string[]>>(setting(PERMISSIONS_SETTING))?.[userId] ?? USUAL;
  const permissions = isAdmin ? (Object.keys(PERMISSIONS) as Permission[]) : allowed.filter(isPermission);
  const name = isAdmin ? "الإدارة" : (trainer?.name ?? "");
  c.set("member", { ...staff, name, permissions, can: (permission) => isAdmin || permissions.includes(permission) });
  await next();
});

export const forTeam = [upkeep, requireMember] as const;

/** Lets the admin through, and trainers with this permission. */
const requirePermission = (permission?: Permission, refusal = NOT_ALLOWED) =>
  createMiddleware<AdminApi>(async (c, next) => {
    const { role, can } = c.var.member;
    if (role !== "admin" && !(permission && can(permission))) return failure(refusal, 403);
    await next();
  });
export const allowed = (permission: Permission, refusal?: string) =>
  [...forTeam, requirePermission(permission, refusal)] as const;
export const onlyAdmin = (refusal?: string) => [...forTeam, requirePermission(undefined, refusal)] as const;
export const forAdmin = onlyAdmin();

/** Who is signed in, and what they may do: the admin area shows only that. */
export function whoAmI({ var: { member } }: Context<AdminApi>) {
  return json({ ok: true, role: member.role, uid: member.userId, perms: member.permissions });
}
