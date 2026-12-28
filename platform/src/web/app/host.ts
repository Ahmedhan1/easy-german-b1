import type { Language, Localized } from "../../shared/languages";
import type { Catalog } from "../../shop/types";
import type { BookState } from "../features/books/books";
import type { DayKeeper } from "../features/day/day";
import type { LessonKeeper } from "../features/lessons/lessons";
import type { NextBooking } from "../features/live/lessons";
import type { Notice } from "../features/notes/notes";
import type { Access, Enrollment } from "../features/overview/overview";
import type { PlanKeeper } from "../features/plan/volume";
import type { Certificate } from "../features/student/certificates";

/** A course package as the settings (/api/config) list it. */
export interface CoursePackage {
  id: string;
  name: Localized;
  tagline?: Localized;
  badge?: Localized;
  duration?: Localized;
  features?: Partial<Record<"ar" | "en" | "de", string[]>>;
  price_new: number;
  price_old?: number;
  highlight?: unknown;
  active?: unknown;
  coming_soon?: unknown;
  ent?: {
    levels?: string[];
    pick?: string[] | null;
    months?: number;
    sessions?: number;
    trainer?: boolean;
    manual?: boolean;
  };
}

/** A section the student cannot open yet. */
export interface Lock {
  /** No subscription; a free trial or a plan without this section; or part of the plan from a later level. */
  reason: "account" | "trial" | "plan" | "level";
  section: string;
  name: string;
  about: string;
  level: string;
  /** The free trial has not been used. */
  mayTry: boolean;
}

/** A question about one place in the course: its name, its address and the start of the text. */
export interface PlaceQuestion {
  q: string;
  go?: string;
  t?: string;
}

/** What the existing student app hands over (scripts/app-hook.ts). */
export interface AppHost {
  view: HTMLElement;
  config: { packages?: CoursePackage[]; currency?: Localized };
  user: Partial<
    Record<
      "phone" | "email" | "first_name" | "last_name" | "country" | "city" | "birth_date" | "birth_place",
      string | null
    >
  > & { id: number; name: string; complete?: unknown; email_verified?: unknown };
  /** A trainer looking at the app as a student sees it. */
  preview: boolean;
  /** A subscription is running. */
  subscribed: boolean;
  /** Lessons are open: a subscription, the free trial or a preview. */
  canLearn: boolean;
  access: Access;
  enrollment: Enrollment | null;
  /** The end of the last free trial in milliseconds. */
  lastTrial: number | null;
  /** How long a free trial lasts, in words. */
  trialLength: string;
  placement: { review: string } | null;
  standing: { points: number; streak: number; rank: number };
  /** The homework that has to be done before the level exam. */
  examHomework: { open: number; total: number };
  /** The interactive books are open. */
  hasBooks: boolean;
  hasMagazine: boolean;
  /** The site can send e-mails. */
  sendsMail: boolean;
  /** The subscription includes this section. */
  opens: (section: string) => boolean;
  sectionName: (section: string) => string;
  /** The card of the next lesson, which the existing app draws. */
  drawToday: (place: HTMLElement) => void;
  /** The level reached in the course or in the placement test. */
  level: string;
  /** Lessons of this level are open: the subscription, the free trial or a preview has it. */
  opensLevel: (level: string) => boolean;
  /** The level of the student with its part (A1.2); `level` is only its first two characters. */
  fullLevel: string;
  language: Language;
  /** Asks again who the student is and what they have, after something changed that. */
  refresh: () => Promise<void>;
  /** Plays a German dialogue; leaving the view ends it. */
  speak: (lines: [speaker: string, text: string][], rate: number, onEnd: () => void) => void;
  /** There is a recording of this word or sentence. */
  isRecorded: (german: string) => boolean;
  stopSpeaking: () => void;
  /** The package of the running subscription. */
  currentPackage: string;
  /** For a parent. */
  family: { id: number; name: string }[];
  salesNumber: string;
  /** The first message to the sales team, with the account's details. */
  salesMessage: string;
  /** The PDF books; kept for ten minutes. */
  catalog: () => Promise<Catalog | { ok: false } | null>;
  /** Reads from the server like the rest of the app: shared answers, the way back to the sign-in, the page for a lost connection. */
  load: <T>(path: string) => Promise<T>;
  /** The same, without the answers of the last half minute. */
  loadFresh: <T>(path: string) => Promise<T>;
  /** The list behind the bell. */
  notices: { list: () => Notice[]; refresh: () => Promise<boolean>; seen: (notice: Notice) => void };
  /** Opens the messages with a question about one place. */
  ask: (question: PlaceQuestion) => void;
  plan: PlanKeeper;
  /** The contents and the progress of the lessons. */
  lessons: LessonKeeper;
  /** The progress in the C1 book, which is part of the app; empty before it is begun. */
  bookInApp: () => Promise<BookState[]>;
  /** Says a German word or sentence. */
  say: (german: string) => void;
  /** The student can open this section of the app. */
  hasSection: (section: string) => boolean;
  certificates: Certificate[];
  trainer: { name?: string | null; phone?: string | null } | null;
  /** The start of the next live session. */
  nextSession: string | null;
  /** The next booking with its room, for the card on the start page. */
  nextLesson: NextBooking | null;
  /** New messages from the trainer. */
  unread: number;
  /** The first day of the subscription, which can lie ahead. */
  subscriptionStart: string | null;
  day: DayKeeper;
  /** The subscription includes live sessions. */
  hasSessions: boolean;
  /** The app opens with the plan of the day. */
  hasDayPlan: boolean;
  /** The AI assistant is switched on. */
  assistant: boolean;
  messagesSeen: () => void;
  /** The question the student came with; it is asked once. */
  takeQuestion: () => PlaceQuestion | null;
  openPlace: (place: string) => void;
  setLanguage: (language: Language) => void;
  /** The welcome tour with the choice of a goal. */
  showTour: () => void;
  /** Sends what is not saved yet, then signs out here or on every device. */
  signOut: (everywhere: boolean) => void;
  lockOf: (section: string) => Lock;
}
