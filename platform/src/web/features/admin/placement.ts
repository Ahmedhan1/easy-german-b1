import { internationalNumber } from "../../lib/phone";
import type { Row } from "./xlsx";

/** The parts of the placement test a trainer gives points for. */
export const SKILLS = ["Hören", "Lesen", "Schreiben", "Sprechen"] as const;
export type Skill = (typeof SKILLS)[number];
type Points = Partial<Record<Skill, number>>;

export interface Placement {
  id: number;
  created: string;
  name: string;
  first_name?: string | null;
  last_name?: string | null;
  phone?: string | null;
  email?: string | null;
  country?: string | null;
  city?: string | null;
  /** The same from the account, when there is one. */
  user_id?: number | null;
  uemail?: string | null;
  ucountry?: string | null;
  ucity?: string | null;
  birth_date?: string | null;
  birth_place?: string | null;
  goal?: string | null;
  lang?: string | null;
  level: string;
  status: string;
  note?: string | null;
  package?: string | null;
  review?: string | null;
  cert_id?: string | null;
  writing?: string | null;
  speaking_key?: string | null;
  scores?: (Partial<Record<Skill | "Grammatik", number>> & { label?: string; start?: string }) | null;
  ai?: {
    writing?: { score?: number; cefr?: string; summary?: string } | null;
    speaking?: Record<"fluency" | "grammar" | "vocabulary" | "task", number> & { cefr?: string; transcript?: string };
  } | null;
  final?: { level?: string; start?: string; note?: string; points?: Points; total?: number } | null;
}

export type Review = "released" | "pending" | "anon";
/** Results from before accounts were needed cannot be released. */
export const reviewOf = ({ review, user_id }: Placement): Review =>
  review === "released" ? "released" : user_id ? "pending" : "anon";

export const nameOf = ({ first_name, last_name, name }: Placement) =>
  [first_name, last_name].filter(Boolean).join(" ") || name;

/** What the automatic correction made of the recording, out of 100. */
const speakingOf = ({ ai }: Placement) =>
  ai?.speaking && (ai.speaking.fluency + ai.speaking.grammar + ai.speaking.vocabulary + ai.speaking.task) / 4;

/** What the trainer starts with: the points given before, or the automatic ones, out of 25. */
export function startPoints(placement: Placement): Record<Skill, number> {
  const { scores, ai, final } = placement;
  const quarter = (percent: number | null | undefined) => Math.round((percent ?? 0) * 25) / 100;
  const automatic = {
    Hören: quarter(scores?.Hören),
    Lesen: quarter(scores?.Lesen),
    Schreiben: quarter(ai?.writing?.score ?? scores?.Schreiben),
    Sprechen: quarter(speakingOf(placement)),
  };
  if (!final?.points) return automatic;
  return { Hören: 0, Lesen: 0, Schreiben: 0, Sprechen: 0, ...final.points };
}

export const STATUSES: [string, string][] = [
  ["new", "جديد"],
  ["contacted", "اتكلمنا معاه"],
  ["won", "اشترك ✓"],
  ["lost", "مش مهتم"],
];

/** Every result as a row of an Excel table, with the heading. */
export function placementTable(placements: Placement[]): Row[] {
  const column = (heading: string, value: (placement: Placement) => Row[number]) => ({ heading, value });
  const columns = [
    column("التاريخ", ({ created }) => created.slice(0, 16).replace("T", " ")),
    column("الاسم الأول", ({ first_name }) => first_name),
    column("اسم العائلة", ({ last_name }) => last_name),
    column("الاسم", ({ name }) => name),
    column("واتساب", ({ phone }) => phone),
    column("لينك واتساب", ({ phone }) => phone && `https://wa.me/${internationalNumber(phone)}`),
    column("الإيميل", ({ email, uemail }) => email || uemail),
    column("الدولة", ({ country, ucountry }) => country || ucountry),
    column("المدينة", ({ city, ucity }) => city || ucity),
    column("تاريخ الميلاد", ({ birth_date }) => birth_date),
    column("مكان الميلاد", ({ birth_place }) => birth_place),
    column("الهدف", ({ goal }) => goal),
    column("اللغة", ({ lang }) => (lang || "ar").toUpperCase()),
    column("التقدير الآلي", ({ scores, level }) => scores?.label || level),
    column("Grammatik %", ({ scores }) => scores?.Grammatik),
    column("Lesen %", ({ scores }) => scores?.Lesen),
    column("Hören %", ({ scores }) => scores?.Hören),
    column("Schreiben (AI)", ({ ai }) => ai?.writing?.score),
    column("Sprechen (AI)", (placement) => {
      const speaking = speakingOf(placement);
      return speaking === undefined || speaking === null ? null : Math.round(speaking);
    }),
    column("المستوى المعتمد", ({ final }) => final?.level),
    column("يبدأ من", ({ final, scores }) => final?.start || scores?.start),
    ...SKILLS.map((skill) => column(`${skill} /25`, ({ final }) => final?.points?.[skill])),
    column("المجموع /100", ({ final }) => final?.total),
    column("المراجعة", ({ review }) => (review === "released" ? "اتعتمد" : "مستني")),
    column("المتابعة", ({ status }) => STATUSES.find(([one]) => one === status)?.[1].replace(" ✓", "") ?? status),
    column("الباقة المقترحة", ({ package: name }) => name),
    column("رقم الشهادة", ({ cert_id }) => cert_id),
    column("ملاحظات", ({ note }) => note),
  ];
  return [columns.map(({ heading }) => heading), ...placements.map((one) => columns.map(({ value }) => value(one)))];
}
