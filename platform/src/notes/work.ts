import { and, eq } from "drizzle-orm";
import type { Student } from "../auth/student";
import type { Database } from "../db/client";
import { assignments, bookProgress, exams, studentWork, submissions } from "../db/schema";
import { parseJson, toInteger } from "../shared/values";
import { bookOf, PUBLISHER_BOOKS } from "../shop/books";

/** Something a student wrote or said that a trainer can comment on. */
export interface Work {
  title: string;
  task: string;
  text: string;
  /** The key of the recording, or empty. */
  audio: string;
  /** The answers of an exercise, one row per question. */
  q: unknown;
  at: string | null;
  grade: number | null;
  status?: string | null;
  feedback?: string;
  asg?: number | null;
  /** Its place in the app. */
  go: unknown;
  /** Its address in the books. */
  book?: string;
}

/** The licence number of an account the way the books write it: groups of four. */
const bookLicence = (key: string) =>
  key
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .replace(/(.{4})(?=.)/g, "$1-");

const bookLink = (path: string) => `/api/me/books?to=${encodeURIComponent(path)}`;

/** The page of a book that a homework belongs to; `ref` is ["book", number, page, unit]. */
function pageOfHomework(ref: unknown): string {
  if (!Array.isArray(ref) || ref[0] !== "book") return "";
  const [, book, place, unit] = ref as [string, unknown, string, string | undefined];
  const page = /^(\d+)-\d+$/.exec(place)?.[1];
  return page ? `/band${toInteger(book)}/#u=${unit}&p=${page}` : `/band${toInteger(book)}/#${place}`;
}

const LAST_OWN_BOOK = 99;

/** Older hand-ins of our own books counted the exercises without the two videos before them. */
function homeworkText(text: string | null, ref: unknown): string {
  const written = text ?? "";
  const isOwnBook = Array.isArray(ref) && ref[0] === "book" && toInteger(ref[1]) <= LAST_OWN_BOOK;
  if (!isOwnBook || /^■ /m.test(written)) return written;
  return written
    .replace(/^Übung (\d+)(?=(?:\.\d+)?(?: \(.*\))?: )/gm, (_, number: string) => `Übung ${Number(number) + 2}`)
    .replace(/^Video ([12]): (?=\d+\/\d+$)/gm, "Übung $1 (Video): ");
}

async function findHomework(db: Database, student: Student, id: number): Promise<Work | null> {
  const [row] = await db
    .select()
    .from(submissions)
    .leftJoin(assignments, eq(assignments.id, submissions.assignmentId))
    .where(and(eq(submissions.id, id), eq(submissions.userId, student.id)));
  if (!row) return null;
  const { submissions: work, assignments: assignment } = row;
  const ref = parseJson<unknown>(assignment?.ref) ?? {};
  const source = assignment?.src ?? "";
  const place = Array.isArray(ref) ? (ref as unknown[]) : [];
  const isHire = source === "hire";
  const isPlace = source !== "book" && place.length > 1;
  return {
    title: assignment?.title ?? "",
    task: assignment?.task ?? "",
    text: homeworkText(work.text, ref),
    audio: work.audioKey ?? "",
    q: null,
    at: work.created,
    grade: work.grade,
    status: work.status,
    feedback: work.feedback ?? "",
    asg: ["shadow", "book", "hire"].includes(source) ? null : work.assignmentId,
    ...(source === "book" && { book: bookLink(pageOfHomework(ref)) }),
    go: isHire ? ["hire", place[0]] : isPlace ? place : null,
  };
}

/** The section of the app an exercise belongs to. */
const SECTION_OF: Record<string, string> = {
  gram: "gram",
  read: "read",
  hear: "hear",
  write: "write",
  dict: "dict",
  fun: "fun",
  test: "prep",
  mock: "prep",
  speak: "speak",
  voc: "words",
};

function placeOfExercise({ k, lv, item }: typeof studentWork.$inferSelect): unknown[] | null {
  const chapter = k === "book" ? /^(\d+)-(\w+)$/.exec(item ?? "") : null;
  if (chapter) return ["book", chapter[1], /^(memo|write)$/.test(chapter[2] ?? "") ? "speak" : chapter[2]];
  if (k === "kids") return ["kids", String(item).replace(/-read$/, "")];
  if (k === "hire") return ["hire", item];
  return SECTION_OF[k] ? [SECTION_OF[k], lv, String(item).replace(/^[ABC][12]#\d$/, "mock")] : null;
}

async function findExercise(db: Database, student: Student, id: number): Promise<Work | null> {
  const [row] = await db
    .select()
    .from(studentWork)
    .where(and(eq(studentWork.id, id), eq(studentWork.userId, student.id)));
  if (!row) return null;
  const data = parseJson<{ task?: string; text?: string; q?: unknown }>(row.data);
  return {
    title: "",
    task: data?.task || "",
    text: data?.text || "",
    audio: "",
    q: data?.q || null,
    at: row.at,
    grade: row.score,
    go: placeOfExercise(row),
  };
}

async function findExam(db: Database, student: Student, id: number): Promise<Work | null> {
  const [row] = await db
    .select()
    .from(exams)
    .where(and(eq(exams.id, id), eq(exams.userId, student.id)));
  if (!row) return null;
  const detail = parseJson<{ writing?: string; audio_key?: string }>(row.detail);
  return {
    title: `Prüfung ${row.level}`,
    task: "",
    text: detail?.writing || "",
    audio: detail?.audio_key || "",
    q: null,
    at: row.created,
    grade: row.score,
    go: ["exam"],
  };
}

interface BookData {
  kb?: { a?: Record<string, unknown> };
  notes?: Record<string, unknown>;
  ex?: Record<string, { got: number; max: number } | undefined>;
}

/** e1 stands for exercise 3 of a chapter: its two videos come first. */
function exerciseNumber(id: string): number {
  const [, kind, number] = /^([ew])(\d+)$/.exec(id) ?? [];
  return number ? Number(number) + (kind === "e" ? 2 : 0) : 0;
}

/** The words of a sorted exercise are saved as rows of three. */
const sortedWords = (value: string) =>
  (parseJson<unknown[][]>(value) ?? [])
    .map((row) => row[2])
    .filter(Boolean)
    .join(" · ");

/** An answer in a book: `id` is <book>.<chapter>:<exercise>[:<question>]. */
async function findBookAnswer(db: Database, student: Student, id: string): Promise<Work | null> {
  const [, number, place] = /^(\d+)\.([\w:.-]{1,60})$/.exec(id) ?? [];
  if (!number || !place || !student.licKey) return null;
  const band = Number(number);
  const [row] = await db
    .select()
    .from(bookProgress)
    .where(and(eq(bookProgress.licKey, bookLicence(student.licKey)), eq(bookProgress.band, band)));
  if (!row) return null;
  const data = parseJson<BookData>(row.data) ?? {};
  const answer = String(data.kb?.a?.[place] || data.notes?.[place] || "");
  const text = place.endsWith(":w") ? sortedWords(answer) || answer : answer;
  const marks = data.ex?.[place];
  if (!text && !marks) return null;

  const [chapter = "", part = "", question = ""] = place.split(":");
  const isOwn = band <= LAST_OWN_BOOK;
  const exercise = isOwn ? exerciseNumber(part) : 0;
  const page = /^\d+$/.test(part) ? part : "";
  const folder = part.startsWith("w") ? "video" : "practice";
  const path = isOwn
    ? `/band${band}/#k${chapter}${exercise ? `/${folder}/${part}` : ""}`
    : `/band${band}/#u=${chapter}${page && `&p=${page}`}`;
  const book = bookOf(band) ?? PUBLISHER_BOOKS[band];
  const task = [
    `Kapitel ${chapter.replace(/^c0*/, "").replace(/-.*/, "")}`,
    !isOwn && page && `Seite ${page}`,
    exercise && `Übung ${exercise}${/^\d+$/.test(question) ? `, Frage ${Number(question) + 1}` : ""}`,
  ];
  return {
    title: `${book?.code ?? `Band ${band}`} · ${book?.title ?? ""}`.trim(),
    task: task.filter(Boolean).join(" · "),
    text,
    audio: "",
    q: null,
    at: row.updated ? new Date(row.updated).toISOString() : null,
    grade: marks?.max ? Math.round((marks.got / marks.max) * 100) : null,
    book: bookLink(path),
    go: null,
  };
}

/** A piece of work of this student, or null. */
export async function findWork(db: Database, student: Student, kind: unknown, id: string): Promise<Work | null> {
  if (kind === "sub") return findHomework(db, student, toInteger(id));
  if (kind === "work") return findExercise(db, student, toInteger(id));
  if (kind === "exam") return findExam(db, student, toInteger(id));
  return kind === "book" ? findBookAnswer(db, student, id) : null;
}
