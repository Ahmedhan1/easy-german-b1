/** The views of the menu, and the pages of one student. */
export type ViewName =
  | "overview"
  | "desk"
  | "times"
  | "follow"
  | "tbook"
  | "students"
  | "queue"
  | "inbox"
  | "books"
  | "groups"
  | "assign"
  | "files"
  | "trainers"
  | "keys"
  | "placements"
  | "questions"
  | "slots"
  | "shop"
  | "packages"
  | "builder"
  | "reading"
  | "videos"
  | "settings"
  | "ai"
  | "signature"
  | "account"
  | "student"
  | "studentFile"
  | "followOne";

/** Who is signed in: the administrator, or a trainer or an assistant with what they were allowed. */
export interface Staff {
  role: string;
  perms: string[];
}

export interface MenuItem {
  view: ViewName;
  label: string;
  /** The id under which the views set its number (AdminHost.count). */
  count?: string;
  /** Not for trainers, unless `needs` names a permission they can be given. */
  adminOnly?: true;
  needs?: string;
}

const ITEMS: MenuItem[] = [
  { view: "overview", label: "📊 نظرة عامة", adminOnly: true, needs: "overview" },
  { view: "desk", label: "🏠 شغلي النهارده" },
  { view: "times", label: "🗓️ مواعيدي" },
  { view: "follow", label: "📈 متابعة الطلاب اليوم" },
  { view: "tbook", label: "📕 كتاب المدرّب" },
  { view: "students", label: "🎓 الطلاب", count: "cSt" },
  { view: "queue", label: "📝 طابور التصحيح", count: "cQu" },
  { view: "inbox", label: "💬 رسايل الطلاب", count: "cIn" },
  { view: "books", label: "📚 الكتب وملفات المدرّب" },
  { view: "groups", label: "🎥 الحصص اللايف" },
  { view: "assign", label: "📚 الواجبات", adminOnly: true, needs: "assign" },
  { view: "files", label: "📄 ملفات المستويات للطلاب", adminOnly: true, needs: "files" },
  { view: "trainers", label: "👤 الترينرز", adminOnly: true },
  { view: "keys", label: "🔑 مفاتيح التصحيح" },
  { view: "placements", label: "🎯 مراجعة اختبار المستوى", count: "cLeads", needs: "placements" },
  { view: "questions", label: "✉️ الأسئلة", count: "cQ", adminOnly: true, needs: "questions" },
  { view: "slots", label: "📅 المواعيد والحجوزات", adminOnly: true, needs: "slots" },
  { view: "shop", label: "🛒 طلبات متجر الكتب", count: "cShop", adminOnly: true, needs: "shop" },
  { view: "packages", label: "💳 الباقات والأسعار", adminOnly: true, needs: "packages" },
  { view: "builder", label: "🧩 صمّم باقتك (الأسعار)", adminOnly: true },
  { view: "reading", label: "📰 القراءة اليومية", adminOnly: true },
  { view: "videos", label: "🎬 فيديوهات القواعد", adminOnly: true },
  { view: "settings", label: "⚙️ الإعدادات والباقات", adminOnly: true },
  { view: "ai", label: "🤖 التصحيح الفوري (إعدادات)", adminOnly: true },
  { view: "signature", label: "✍️ التوقيع على الشهادات", adminOnly: true },
  { view: "account", label: "🔐 الحساب", adminOnly: true },
];

/** What a trainer needs every day, in this order; the rest is folded away. */
const EVERY_DAY: ViewName[] = ["desk", "times", "queue", "inbox", "students", "groups", "tbook", "books"];

export const isAdmin = ({ role }: Staff) => role === "admin";
export const allowed = (staff: Staff, permission: string) => isAdmin(staff) || staff.perms.includes(permission);

export function menuOf(staff: Staff): { items: MenuItem[]; folded: MenuItem[] } {
  if (isAdmin(staff)) return { items: ITEMS, folded: [] };
  const theirs = ITEMS.filter(({ adminOnly, needs }) => (needs ? staff.perms.includes(needs) : !adminOnly));
  return {
    items: EVERY_DAY.flatMap((view) => theirs.filter((item) => item.view === view)),
    folded: theirs.filter(({ view }) => !EVERY_DAY.includes(view)),
  };
}

export interface Place {
  view: ViewName;
  place: string[];
}

/** The page an address stands for: `#st/12/hw` is a tab of a student, `#desk` the start page of trainers. */
export function placeAt(hash: string): Place | undefined {
  const [, id, tab] = /^#st\/(\d+)(?:\/(\w+))?/.exec(hash) ?? [];
  if (id) return { view: "student", place: tab ? [id, tab] : [id] };
  return hash === "#desk" ? { view: "desk", place: [] } : undefined;
}

/** Where the admin area opens; a mail about an order in the shop links to `#order=CODE`. */
export function firstPlace(staff: Staff, hash: string): Place {
  const [, order] = /order=([A-Z0-9]{4,20})/.exec(hash) ?? [];
  if (order && allowed(staff, "shop")) return { view: "shop", place: [order] };
  return placeAt(hash) ?? { view: isAdmin(staff) ? "overview" : "desk", place: [] };
}
