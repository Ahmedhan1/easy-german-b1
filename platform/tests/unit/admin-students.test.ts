import { describe, expect, it } from "vitest";
import { folded } from "../../src/shared/search";
import {
  canChoose,
  type Exported,
  isOfKind,
  learnedText,
  lengthInDays,
  matcher,
  type Student,
  studentTable,
  subscriptionFor,
  withLevel,
} from "../../src/web/features/admin/students";

const student: Student = {
  id: 1,
  name: "أحمد فتحى",
  phone: "01012345678",
  email: "ahmad@example.com",
  status: "active",
  note: null,
  trainer_id: null,
  trainer_name: null,
  lic_key: null,
  last_seen: null,
  levels: '["A1","A2"]',
  current_level: "A2",
  start: null,
  end: null,
  package: "pro",
  sessions_total: 8,
  pts: 0,
  subs: 0,
  unread: 0,
  book_ex: 0,
  learn: null,
  fam_kind: null,
  fam_login: null,
  fam_age: null,
  fam_parents: null,
  fam_children: null,
};
const PLAN = { price_old: 0, price_new: 0, highlight: 0, coming_soon: 0, active: 1 };
const ONE_LEVEL = { ...PLAN, id: "pro", name: "Pro", ent: { pick: ["A1", "A2", "B1"], months: 3, sessions: 12 } };
const ALL_LEVELS = {
  ...PLAN,
  id: "komplett",
  name: "Komplett",
  ent: { levels: ["A1", "A2", "B1"], months: 12, sessions: 40 },
};
const FREE_CHOICE = {
  ...PLAN,
  id: "private",
  name: "Private",
  ent: { levels: [] as string[], months: 1, sessions: 4 },
};

describe("search", () => {
  it("does not mind how a name is written", () => {
    expect(folded(" فَاطِمة  الشَّاذلى ")).toBe("فاطمه الشاذلي");
    for (const text of ["احمد", "أحمد فتحي", "AHMAD@", ""]) expect(matcher(text)(student), text).toBe(true);
    expect(matcher("منى")(student)).toBe(false);
  });
  it("finds a number with or without the country, spaces and in Arabic digits", () => {
    for (const number of ["+20 101 234 5678", "0101234", "٠١٠١٢٣٤٥٦٧٨", "1012345678"])
      expect(matcher(number)(student), number).toBe(true);
    expect(matcher("01112345678")(student)).toBe(false);
  });
  it("tells subscribers from the others", () => {
    const kinds = (change: Partial<Student>) =>
      (["all", "trial", "active", "test"] as const).filter((kind) => isOfKind({ ...student, ...change }, kind));
    expect(kinds({})).toEqual(["all", "active"]);
    expect(kinds({ status: "pending", looks_test: true })).toEqual(["all", "trial", "test"]);
    expect(kinds({ levels: null })).toEqual(["all", "trial"]);
  });
});

describe("a new subscription", () => {
  it("starts with what the student has when it is put together by hand", () => {
    expect(subscriptionFor(student, undefined)).toEqual({
      plan: "",
      package: "pro",
      levels: ["A1", "A2"],
      months: "3",
      days: "",
      sessions: "8",
    });
    expect(subscriptionFor({ ...student, levels: null, sessions_total: null }, undefined)).toMatchObject({
      levels: [],
      sessions: "12",
    });
  });
  it("follows the package", () => {
    expect(subscriptionFor(student, ONE_LEVEL)).toMatchObject({ levels: ["A2"], months: "3", sessions: "12" });
    expect(subscriptionFor(student, ALL_LEVELS)).toMatchObject({ levels: ["A1", "A2", "B1"], months: "12" });
    expect(subscriptionFor(student, FREE_CHOICE)).toMatchObject({ package: "private", levels: [] });
    expect([ONE_LEVEL, ALL_LEVELS, FREE_CHOICE, undefined].map((plan) => canChoose("B2", plan))).toEqual([
      false,
      false,
      true,
      true,
    ]);
  });
  it("keeps the levels in their order", () => {
    const form = subscriptionFor({ ...student, levels: '["B1"]' }, undefined);
    expect(withLevel(form, "A1", true)).toEqual(["A1", "B1"]);
    expect(withLevel(form, "B1", false)).toEqual([]);
  });
  it("counts the days like the server", () => {
    const days = (months: string, count = "", plan = "") => lengthInDays({ plan, months, days: count });
    expect([days("3"), days("0.5"), days("12"), days(""), days("3", "42"), days("3", "42", "pro")]).toEqual([
      90, 15, 365, 90, 42, 90,
    ]);
  });
});

describe("what was learned", () => {
  it("leaves out what was not touched", () => {
    expect(learnedText('{"read":2,"tests":3,"avg":0,"streak":4}')).toBe(
      "📖 2 نص · ✅ 3 اختبار (0%) · 🔤 0 كلمة · 🔥 4 يوم",
    );
    expect([learnedText(null), learnedText("{")]).toEqual(["", ""]);
  });
});

it("the export has a value for every column", () => {
  const exported: Exported = {
    name: "Lina",
    first_name: "Lina",
    last_name: "Test",
    email: "lina@example.com",
    phone: "0101",
    country: "Egypt",
    city: null,
    created: "2026-07-01T22:30:00Z",
    last_seen: null,
    status: "active",
    is_test: 0,
    looks_test: true,
    placement: null,
    trial_until: "2020-01-01T00:00:00Z",
    learn: '{"tests":2,"avg":70}',
    books_used: 0,
    hw: 2,
    hw_done: 1,
    exams: 0,
    exam_best: null,
    package: "pro",
    levels: '["A1","A2"]',
    start: null,
    end: null,
    last_order: "approved|260|2026-07-02T10:00:00Z|SAR",
    paid_total: 0,
    paid_usd: 0,
    paid_other: "260 SAR",
    note: null,
  };
  const [head = [], row = []] = studentTable([exported]);
  expect(row).toHaveLength(head.length);
  const value = (name: string) => row[head.indexOf(name)];
  // after midnight in Cairo
  expect(value("تاريخ التسجيل")).toBe("2026-07-02");
  expect(value("الاسم")).toBe("Lina Test");
  expect(value("حساب تجربة؟")).toBe("غالبًا");
  expect(value("التجربة المجانية")).toBe("خلصت 2020-01-01");
  expect(value("استخدم المنصة؟")).toBe("نعم");
  expect(value("اختبارات (متوسط)")).toBe("2 (70%)");
  expect(value("واجبات (اتصححت)")).toBe("2 (1)");
  expect(value("آخر طلب دفع")).toBe("approved · 260 SAR · 2026-07-02");
  expect(value("المدفوع USD")).toBe("0 + 260 SAR");
});
