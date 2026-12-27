import type { Language } from "../../../shared/languages";
import { arabicCount } from "../../lib/plural";

export interface Lesson {
  id: number;
  starts_at: string;
  minutes: number;
  title?: string | null;
  host_name?: string | null;
}
export interface BookedLesson extends Lesson {
  attended?: number | boolean | null;
  /** The door is open; the address of the room is only given out by the server. */
  join_ready?: boolean;
  /** The trainer has opened the room. */
  started?: string | null;
  /** Booked, but its week of the course is not finished yet. */
  shut?: boolean;
  note?: string | null;
  rec_url?: string | null;
}
export interface OpenLesson extends Lesson {
  level?: string | null;
  capacity: number;
  booked: number;
  /** The week of the course the lesson belongs to, and whether the student has reached it. */
  cw?: number | null;
  cw_ok?: boolean;
  cw_miss?: { t: string }[];
  /** The day of the plan it opens on, and the day the student is at. */
  cd?: number | null;
  cat?: number;
}
export interface Lessons {
  total: number;
  used?: number | null;
  start?: string | null;
  end?: string | null;
  mine: BookedLesson[];
  open: OpenLesson[];
}

const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;
const CANCEL_UNTIL = 12 * HOUR;
const USUAL_LENGTH = 45;

export const startOf = ({ starts_at }: Lesson) => Date.parse(starts_at);
/** Half an hour is added, because lessons run over. */
const isOver = (lesson: BookedLesson, now: number) =>
  startOf(lesson) + ((lesson.minutes || USUAL_LENGTH) + 30) * MINUTE < now;
/** What the app knows about the next booking; only live lessons have a room. */
export type NextBooking = BookedLesson & { kind?: string };
/** A live lesson that is on or less than a day away. */
export const isSoon = (booking: NextBooking | null, now = Date.now()): booking is NextBooking =>
  booking?.kind === "session" && !isOver(booking, now) && startOf(booking) - now <= 24 * HOUR;
export const canCancel = (lesson: Lesson, now = Date.now()) => startOf(lesson) - now > CANCEL_UNTIL;

export function sortLessons({ mine, open }: Lessons, now = Date.now()) {
  const isPast = (lesson: BookedLesson) => Boolean(lesson.attended) || isOver(lesson, now);
  return {
    coming: mine.filter((lesson) => !isPast(lesson)).sort((a, b) => startOf(a) - startOf(b)),
    past: mine.filter(isPast).sort((a, b) => startOf(b) - startOf(a)),
    open: open.filter(({ id }) => !mine.some((lesson) => lesson.id === id)),
  };
}

/** The door of the room opens or the lesson begins: the page has to ask the server again. */
export const changesBetween = (start: number, before: number, now: number) =>
  [start - HOUR, start].some((moment) => before < moment && now >= moment);

const UNITS: Record<Language, (days: number, hours: number, minutes: number) => [string, string, string]> = {
  ar: (days, hours, minutes) => [
    arabicCount(days, "يوم", "يومين", "أيام", "يوم"),
    arabicCount(hours, "ساعة", "ساعتين", "ساعات", "ساعة"),
    arabicCount(minutes, "دقيقة", "دقيقتين", "دقائق", "دقيقة"),
  ],
  en: (days, hours, minutes) => [`${days} d`, `${hours} h`, `${minutes} min`],
  de: (days, hours, minutes) => [`${days} T`, `${hours} Std`, `${minutes} Min`],
};

/** "2 d 3 h", and minutes on the last day. */
export function timeLeft(until: number, language: Language, now = Date.now()): string {
  const total = Math.max(0, Math.round((until - now) / MINUTE));
  const days = Math.floor(total / 1440);
  const hours = Math.floor((total % 1440) / 60);
  const minutes = total % 60;
  const [day, hour, minute] = UNITS[language](days, hours, minutes);
  return [days && day, hours && hour, !days && (minutes || !hours) && minute]
    .filter(Boolean)
    .join(language === "ar" ? " و" : " ");
}

export function calendarLink(lesson: Lesson, name: string): string {
  const stamp = (time: number) => new Date(time).toISOString().replace(/[-:]|\.\d+/g, "");
  const start = startOf(lesson);
  const end = start + (lesson.minutes || USUAL_LENGTH) * MINUTE;
  const event = {
    action: "TEMPLATE",
    text: `dabei Deutsch – ${lesson.title || name}`,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: "https://dabeideutsch.com/app/#sess",
  };
  return `https://calendar.google.com/calendar/render?${new URLSearchParams(event)}`;
}
