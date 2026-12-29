import type { Closed } from "../../frame/course-state";
import type { LessonLock } from "../../frame/locks";

/** Why a lesson is closed, and what to do about it. */
export const LOCK_TEXTS = {
  ar: {
    course: {
      title: "هذا الدرس ما زال مغلقًا",
      previous: (title: string) => `يُفتح عندما تنهي الدرس الذي قبله: «${title}».`,
      week: (week: number) => `هذا الأسبوع يُفتح عندما تنهي الأسبوع ${week} كله.`,
      go: "اذهب إلى هذه الخطوة",
      close: "تمام",
    },
    order: {
      title: "أنهِ الدرس الذي قبله الأول",
      about: (title: string) => `الدروس تُفتح بالترتيب. الخطوة التي عليك الآن: «${title}».`,
      go: "اذهب إلى هذه الخطوة",
      close: "ليس الآن",
    },
    plan: {
      day: (day: number) => `يُفتح في اليوم ${day}`,
      level: (level: string) => `يُفتح مع مستوى ${level}`,
      title: "هذا الدرس في يوم قادم",
      aboutDay: (day: number, reach: number) =>
        `مكانه اليوم ${day} من خطتك. مفتوح لك الآن حتى اليوم ${reach}، وكلما تقدّمت يومًا يُفتح اليوم الذي بعده.`,
      aboutLevel: (level: string) => `هذا الدرس من مستوى ${level}. يُفتح عندما تنهي أيام مستواك الحالي.`,
      close: "تمام",
      more: (count: number) => `🔒 ${count} ${count > 10 ? "درسًا" : "دروس"} أخرى تُفتح يومًا بعد يوم مع خطتك.`,
    },
  },
  en: {
    course: {
      title: "This lesson is still locked",
      previous: (title: string) => `It opens when you finish the lesson before it: “${title}”.`,
      week: (week: number) => `This week opens when week ${week} is complete.`,
      go: "Go to that step",
      close: "OK",
    },
    order: {
      title: "Finish the lesson before this one first",
      about: (title: string) => `Lessons open one after the other. Your step now: “${title}”.`,
      go: "Go to that step",
      close: "Not now",
    },
    plan: {
      day: (day: number) => `Opens on day ${day}`,
      level: (level: string) => `Opens with level ${level}`,
      title: "This lesson comes on a later day",
      aboutDay: (day: number, reach: number) =>
        `It belongs to day ${day} of your plan. Everything up to day ${reach} is open now, and each day you work through opens the next one.`,
      aboutLevel: (level: string) =>
        `This lesson belongs to level ${level}. It opens when you finish the days of your current level.`,
      close: "OK",
      more: (count: number) => `🔒 ${count} more lessons open day by day with your plan.`,
    },
  },
  de: {
    course: {
      title: "Diese Lektion ist noch gesperrt",
      previous: (title: string) => `Sie öffnet sich, wenn du die Lektion davor abschließt: „${title}“.`,
      week: (week: number) => `Diese Woche öffnet sich, wenn Woche ${week} abgeschlossen ist.`,
      go: "Zu diesem Schritt",
      close: "OK",
    },
    order: {
      title: "Erst die Lektion davor abschließen",
      about: (title: string) => `Die Lektionen öffnen sich nacheinander. Dein Schritt jetzt: „${title}“.`,
      go: "Zu diesem Schritt",
      close: "Später",
    },
    plan: {
      day: (day: number) => `Öffnet an Tag ${day}`,
      level: (level: string) => `Öffnet mit Niveau ${level}`,
      title: "Diese Lektion kommt an einem späteren Tag",
      aboutDay: (day: number, reach: number) =>
        `Sie gehört zu Tag ${day} deines Plans. Offen ist jetzt alles bis Tag ${reach}; mit jedem Tag, den du bearbeitest, öffnet sich der nächste.`,
      aboutLevel: (level: string) =>
        `Diese Lektion gehört zu Niveau ${level}. Sie öffnet sich, wenn du die Tage deines jetzigen Niveaus geschafft hast.`,
      close: "OK",
      more: (count: number) => `🔒 ${count} weitere Lektionen öffnen sich Tag für Tag mit deinem Plan.`,
    },
  },
};

type LockTexts = (typeof LOCK_TEXTS)["ar"];

/** The course names what a lesson waits for. */
export function courseReason(texts: LockTexts, lock: Closed | null | undefined): string {
  if (!lock) return texts.course.title;
  return lock.r === "prev" ? texts.course.previous(`\u2068${lock.t}\u2069`) : texts.course.week(lock.w);
}

/** A lock in a few words, for the button. */
export function lockReason(texts: LockTexts, lesson: LessonLock): string {
  if (lesson.by === "order") return texts.order.title;
  if (lesson.by === "course") return courseReason(texts, lesson.lock);
  const { lock } = lesson;
  return "level" in lock ? texts.plan.level(lock.level) : texts.plan.day(lock.day);
}
