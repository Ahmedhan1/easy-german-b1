import { ChevronLeft, ChevronRight, Lock, Menu, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { AppButton, AppCard, ViewTitle } from "../app/ui";
import { LOCK_TEXTS } from "../features/lessons/lock-texts";
import { GoTo } from "../features/lessons/parts";
import type { Course, Step } from "../features/path/path";
import { German } from "../features/student/parts";
import { useLanguage, useTexts } from "../lib/language";
import { type Closed, type CourseState, placeInCourse } from "./course-state";
import { CourseNext, CourseReason } from "./lock-window";
import type { ProgressStore } from "./progress";

const TEXTS = {
  ar: {
    of: (level: string) => `كورس ${level}`,
    place: (week: number, lesson: number, count: number) => `الأسبوع ${week} · الدرس ${lesson} من ${count}`,
    extra: (week: number) => `الأسبوع ${week} · إضافي`,
    previous: "السابق",
    next: "التالي",
    outline: "محتوى الكورس",
    save: "احفظ الدرس",
    saved: "محفوظ",
  },
  en: {
    of: (level: string) => `${level} course`,
    place: (week: number, lesson: number, count: number) => `Week ${week} · Lesson ${lesson} of ${count}`,
    extra: (week: number) => `Week ${week} · Extra`,
    previous: "Previous",
    next: "Next",
    outline: "Course outline",
    save: "Save lesson",
    saved: "Saved",
  },
  de: {
    of: (level: string) => `Kurs ${level}`,
    place: (week: number, lesson: number, count: number) => `Woche ${week} · Lektion ${lesson} von ${count}`,
    extra: (week: number) => `Woche ${week} · Extra`,
    previous: "Zurück",
    next: "Weiter",
    outline: "Kursübersicht",
    save: "Lektion merken",
    saved: "Gemerkt",
  },
};

/** Where an open lesson stands in its course, the lessons beside it, and a bookmark. A step of the day has its own bar instead. */
export function CourseBar({
  level,
  go,
  isStep,
  loadCourse,
  progress,
}: {
  level: string;
  go: (string | null)[];
  isStep: boolean;
  loadCourse: (level: string) => Promise<Course | null>;
  progress: Pick<ProgressStore, "data" | "keepLesson">;
}) {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const [course, setCourse] = useState<Course | null>(null);
  const address = go.join("/");
  useEffect(() => {
    let isOpen = true;
    void loadCourse(level)
      .catch(() => null)
      .then((loaded) => isOpen && setCourse(loaded));
    return () => {
      isOpen = false;
    };
  }, [level, loadCourse]);
  const place = course && placeInCourse(course, go);
  if (!place) return null;
  const { lesson, number, before, after } = place;
  const Before = language === "ar" ? ChevronRight : ChevronLeft;
  return (
    <nav
      id="cNav"
      aria-label={texts.of(level)}
      hidden={isStep}
      className="cnav mb-3 [&:not([hidden])]:flex flex-wrap items-center gap-x-2 gap-y-1.5 rounded-xl border border-solid border-line bg-white px-2.5 py-2"
    >
      <span className="cpos min-w-0 flex-[1_1_180px] text-[14px] text-muted *:text-ink max-[641px]:basis-full">
        <b>{texts.of(level)}</b> · {number ? texts.place(lesson.w, number.at, number.of) : texts.extra(lesson.w)}
      </span>
      {before && (
        <GoTo to={before.go} variant="soft" arrow={false}>
          <Before aria-hidden className="size-4 flex-none" /> {texts.previous}
        </GoTo>
      )}
      {after && (
        <GoTo to={after.go} variant="navy">
          {texts.next}
        </GoTo>
      )}
      <GoTo to={["learn", level]} variant="soft" arrow={false}>
        <Menu aria-hidden className="size-4 flex-none" />{" "}
        <span className="cl max-[641px]:sr-only">{texts.outline}</span>
      </GoTo>
      <Bookmark key={address} level={level} lesson={lesson} progress={progress} />
    </nav>
  );
}

/** Kept with the progress, so it is on every device and is listed on the page of the course. */
function Bookmark({
  level,
  lesson,
  progress,
}: {
  level: string;
  lesson: Step & { go: (string | null)[] };
  progress: Pick<ProgressStore, "data" | "keepLesson">;
}) {
  const texts = useTexts(TEXTS);
  const key = `${level}|${lesson.k}|${lesson.id}`;
  const [isSaved, setSaved] = useState(Boolean(progress.data.bm?.[key]));
  const label = isSaved ? texts.saved : texts.save;
  return (
    <AppButton
      variant="soft"
      id="cBm"
      aria-pressed={isSaved}
      title={label}
      onClick={() => {
        progress.keepLesson(key, isSaved ? null : { t: lesson.t, go: lesson.go, at: Date.now() });
        setSaved(!isSaved);
      }}
    >
      <Star aria-hidden className={`size-4 flex-none ${isSaved ? "fill-current" : ""}`} />
      <span className="cl max-[641px]:sr-only">{label}</span>
    </AppButton>
  );
}

/** Stands in the place of a lesson the course has not opened: why, and which step opens it. */
export function LockedLesson({
  level,
  lesson,
  state,
}: {
  level: string;
  lesson: { t: string; lock: Closed };
  state: CourseState;
}) {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const { course } = useTexts(LOCK_TEXTS);
  const Back = language === "ar" ? ChevronRight : ChevronLeft;
  return (
    <>
      <ViewTitle
        action={
          <GoTo to={["learn", level]} variant="soft" arrow={false}>
            <Back aria-hidden className="size-4 flex-none" /> {texts.outline}
          </GoTo>
        }
      >
        {course.title}
      </ViewTitle>
      <AppCard id="cLockV" className="border-2 border-gold bg-[#fffbea]">
        <h3 className="mt-0 mb-2 flex items-center gap-1.5 text-[17px] font-bold">
          <Lock aria-hidden className="size-4 flex-none" /> <German>{lesson.t}</German>
        </h3>
        <CourseReason lock={lesson.lock} state={state} />
        <p className="mb-0 flex flex-wrap gap-2">
          <CourseNext state={state} />
          <GoTo to={["learn", level]} variant="soft" arrow={false}>
            {texts.outline}
          </GoTo>
        </p>
      </AppCard>
    </>
  );
}
