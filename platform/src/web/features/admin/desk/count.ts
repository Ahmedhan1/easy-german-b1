import { arabicCount } from "../../../lib/plural";

/** One, two, 3–10 and more, in the Egyptian Arabic of the team pages. */
const FORMS = {
  day: ["يوم واحد", "يومين", "أيام", "يوم"],
  step: ["خطوة واحدة", "خطوتين", "خطوات", "خطوة"],
  lesson: ["درس واحد", "درسين", "دروس", "درس"],
  exercise: ["تمرين واحد", "تمرينين", "تمارين", "تمرين"],
  homework: ["واجب واحد", "واجبين", "واجبات", "واجب"],
  message: ["رسالة واحدة", "رسالتين", "رسائل", "رسالة"],
  time: ["مرة واحدة", "مرتين", "مرات", "مرة"],
  minute: ["دقيقة واحدة", "دقيقتين", "دقائق", "دقيقة"],
  hour: ["ساعة واحدة", "ساعتين", "ساعات", "ساعة"],
  mistake: ["غلطة واحدة", "غلطتين", "غلطات", "غلطة"],
} as const;

export function counted(count: number, thing: keyof typeof FORMS): string {
  const [one, two, few, many] = FORMS[thing];
  return arabicCount(count, one, two, few, many);
}

/** "من 5 دقائق": how long ago something was. */
export function ago(iso: string | number | null | undefined, now = Date.now()): string {
  if (!iso) return "لسه ما بدأش";
  const minutes = Math.round((now - new Date(iso).getTime()) / 60_000);
  if (minutes < 60) return `من ${counted(Math.max(1, minutes), "minute")}`;
  if (minutes < 1440) return `من ${counted(Math.round(minutes / 60), "hour")}`;
  return `من ${counted(Math.round(minutes / 1440), "day")}`;
}
