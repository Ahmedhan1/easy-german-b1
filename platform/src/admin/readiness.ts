import { and, eq, gt, inArray, like, ne, sql } from "drizzle-orm";
import type { Database, RowsOf } from "../db/client";
import { bookSyncFail, mailLog, parentMail, serviceState, settings, shopOrders, slots, users } from "../db/schema";
import { ago, parseJson, timestamp } from "../shared/values";
import { parseSettings } from "../shop/settings";

/** What the school still needs before it can sell, as a list for the overview of the admin. */
const DAY = 86_400_000;
const LATE_REPORT_DAYS = 9;
const HOW_MANY = { n: sql<number>`COUNT(*)`.as("n") };

export const readinessQueries = (db: Database) => {
  const lastReport = ago(LATE_REPORT_DAYS * DAY);
  const teachers = sql`(SELECT id FROM users WHERE role = 'trainer' AND status = 'active')`;
  return [
    db
      .select()
      .from(settings)
      .where(inArray(settings.key, ["shop", "currency", "phones", "signature", "flash"])),
    db
      .select(HOW_MANY)
      .from(users)
      .where(and(eq(users.role, "trainer"), eq(users.status, "active"))),
    db
      .select()
      .from(serviceState)
      .where(and(like(serviceState.k, "err:%"), gt(serviceState.at, ago(DAY))))
      .orderBy(sql`${serviceState.at} DESC`)
      .limit(5),
    db
      .select(HOW_MANY)
      .from(users)
      .where(
        and(
          ...[eq(users.role, "student"), eq(users.status, "active")],
          sql`(${users.trainerId} IS NULL OR ${users.trainerId} NOT IN ${teachers})`,
        ),
      ),
    db.select(HOW_MANY).from(shopOrders).where(eq(shopOrders.status, "review")),
    db.select(HOW_MANY).from(bookSyncFail),
    db
      .select(HOW_MANY)
      .from(slots)
      .where(and(eq(slots.kind, "consult"), gt(slots.startsAt, timestamp()), sql`${slots.booked} < ${slots.capacity}`)),
    db
      .select(HOW_MANY)
      .from(slots)
      .where(and(ne(slots.kind, "consult"), gt(slots.startsAt, timestamp()))),
    db
      .select(HOW_MANY)
      .from(mailLog)
      .where(and(eq(mailLog.status, "failed"), gt(mailLog.created, ago(DAY)))),
    db
      .select(HOW_MANY)
      .from(parentMail)
      .innerJoin(users, eq(users.id, parentMail.userId))
      .where(
        and(
          ...[eq(parentMail.ok, 1), eq(users.status, "active")],
          sql`COALESCE(${parentMail.sent}, ${parentMail.created}) < ${lastReport}`,
          sql`EXISTS (SELECT 1 FROM enrollments e WHERE e.user_id = ${users.id} AND e.status = 'active' AND e.end > ${lastReport})`,
        ),
      ),
  ] as const;
};

interface Hint {
  level: "ok" | "info" | "warn" | "bad";
  text: string;
}
const reasonOf = (state: string | null) => String(parseJson<{ why?: string }>(state)?.why ?? "").slice(0, 60);

export function readinessOf(rows: RowsOf<ReturnType<typeof readinessQueries>>, canSendMail: boolean): Hint[] {
  const [settingRows, [trainers], faults, ...counts] = rows;
  const [withoutTrainer, orders, closedBooks, calls, sessions, failedMails, lateReports] = counts.map(
    ([row]) => row?.n ?? 0,
  );
  const saved = <T>(key: string) => parseJson<T>(settingRows.find((row) => row.key === key)?.value);
  const { shop } = parseSettings(settingRows);
  const { handle, phone, link } = shop.instapay;
  // until the team changes it, the launch offer runs without an end
  const offer = settingRows.some(({ key }) => key === "flash")
    ? saved<{ active?: boolean; ends_at?: string }>("flash")
    : { active: true, ends_at: "" };
  const list = faults.map(({ k, v }) => `${k.slice("err:".length)} (${reasonOf(v)})`).join("، ");
  const hints: [boolean, Hint["level"], string][] = [
    [faults.length > 0, "warn", `أعطال قصيرة في آخر 24 ساعة: ${list}`],
    [
      !trainers?.n,
      "bad",
      "لا يوجد ولا ترينر متسجل. باقات «Pro + Trainer» والسيشنز وتصحيح الترينر تعتمد عليه: أضف ترينر من «الترينرز» قبل أن تبيعها.",
    ],
    [Boolean(withoutTrainer), "warn", `${withoutTrainer} طالب مفعّل بدون ترينر. اختر لهم ترينر من «الطلاب».`],
    [
      shop.active !== false && !handle && !phone && !link,
      "warn",
      "متجر كتب الـ PDF: بيانات InstaPay ما زالت فارغة، فالعميل سيدفع عن طريق واتساب فقط. اكتبها من «متجر كتب PDF ← الدفع والتواصل».",
    ],
    [Boolean(orders), "warn", `${orders} طلب كتب PDF ينتظر مراجعة الإيصال والتفعيل (من «متجر كتب PDF»).`],
    [
      Boolean(closedBooks),
      "bad",
      `${closedBooks} طالب اشتراكهم فُعّل لكن كتبهم لم تُفتح على موقع الكتب. افتح «الطلاب» واضغط «🔁 إعادة فتح الكتب» عند الطالب (الاشتراك لن يُمدَّد مرة أخرى).`,
    ],
    [
      !saved<{ img?: string }>("signature")?.img,
      "bad",
      "لا يوجد توقيع إلكتروني مرفوع. شهادات اختبار المستوى لن تصدر حتى ترفعه من «التوقيع على الشهادات».",
    ],
    [
      !calls,
      "warn",
      "لا يوجد مواعيد فارغة لمكالمة التعارف المجانية. الزوار يرون «لا يوجد مواعيد». أضف مواعيد من «المواعيد والحجوزات».",
    ],
    [
      !sessions,
      "warn",
      "لا يوجد جلسات محادثة قادمة. الطلاب المشتركين لن يجدوا ما يحجزونه. أضف جلسات من «جلسة المحادثة».",
    ],
    [
      Boolean(offer?.active && !offer.ends_at),
      "info",
      "عرض الافتتاح يعمل بدون تاريخ انتهاء، فلا يوجد عدّاد تنازلي. ضع تاريخ من «نصوص وإعدادات الموقع» لو تريد عدّاد.",
    ],
    [
      !canSendMail,
      "info",
      "رسائل البريد غير مفعّلة: تأكيد البريد الإلكتروني واسترجاع كلمة المرور التلقائي ينتظران مفتاح خدمة البريد الإلكتروني. حتى يتفعّل، استرجاع كلمة المرور يتم من الدعم على واتساب.",
    ],
    [
      canSendMail && Boolean(failedMails),
      "warn",
      `${failedMails} بريد إلكتروني فشل إرساله آخر 24 ساعة. راجع إعدادات خدمة البريد الإلكتروني.`,
    ],
    [
      canSendMail && Boolean(lateReports),
      "warn",
      `${lateReports} تقرير أسبوعي لولي أمر متأخر عن ميعاده. المنصة بتحاول تبعته تاني لوحدها كل 6 ساعات.`,
    ],
  ];
  const found = hints.filter(([isNeeded]) => isNeeded).map(([, level, text]): Hint => ({ level, text }));
  return found.length ? found : [{ level: "ok", text: "كل شيء جاهزة للبيع ✓" }];
}
