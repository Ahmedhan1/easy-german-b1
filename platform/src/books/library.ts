import type { Context } from "hono";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { isOnTrial } from "../access/student-access";
import { studentVisit } from "../access/visit";
import { languageOf, type StudentApi } from "../api/context";
import { countFinished, finishedChaptersQuery } from "../progress/books";
import { contentFile } from "../shared/content";
import { failure, json, pdf } from "../shared/http";
import type { Language } from "../shared/languages";
import { LEVELS } from "../shared/levels";
import { isLimited } from "../shared/rate-limit";
import type { Texts } from "../shared/texts";
import { parseJson, toInteger } from "../shared/values";
import { BOOKS, type Book, bookFileName, bookOf, PUBLISHER_SHELF } from "../shop/books";
import { isForChildren } from "../shop/packages";
import { type Manifest, readManifest } from "../shop/settings";

const DAY_SECONDS = 86_400;
const DOWNLOADS_PER_DAY = 8;
const DAILY_LIMIT: Texts = {
  ar: "وصلت إلى حد التحميل اليومي لهذا الكتاب. جرّب غدًا.",
  en: "Daily download limit for this book reached. Try again tomorrow.",
  de: "Tageslimit für dieses Buch erreicht. Versuch es morgen wieder.",
};
const PREPARING: Texts = {
  ar: "الملف يُجهَّز، جرّب بعد قليل.",
  en: "The file is being prepared, please try again later.",
  de: "Die Datei wird vorbereitet, bitte später erneut versuchen.",
};

interface Reader {
  levels: readonly string[];
  isTrial?: boolean;
  /** Finished chapters of each book. */
  done?: ReadonlyMap<number, number>;
}
/** Our books and those of the publishers for these levels; the free trial shows the first one. */
export const shelves = (manifest: Manifest, { levels, isTrial = false, done }: Reader) => ({
  pubs: isTrial ? [] : PUBLISHER_SHELF.filter(({ level }) => levels.includes(level)),
  books: BOOKS.filter(({ band, level }) => (isTrial ? band === 1 : levels.includes(level))).map((book) => {
    const file = manifest.get(book.band);
    return {
      ...book,
      done: Math.min(book.ch, done?.get(book.band) ?? 0),
      pdf: !isTrial && Boolean(file),
      pages: file?.pages ?? null,
      mb: file ? Math.round(file.bytes / 1e5) / 10 : null,
    };
  }),
});

/** «My books»: every book of the levels of the account, interactive and as PDF. */
export async function library(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const [{ rows, ...visit }, manifest] = await Promise.all([
    studentVisit(c, { queries: [lateWorkQuery(db, session.userId), finishedChaptersQuery(db, session.userId)] }),
    readManifest(c.env.UPLOADS),
  ]);
  const { access, subscription, student, setting } = visit;
  const [worked, finished] = rows;
  const isChild = isForChildren(subscription?.package ?? null);
  const isTrial = isOnTrial(access);
  const { sec } = entitlementsOf({ access, subscription, setting, isActive: student.status === "active" }, worked);
  const levels: readonly string[] = isChild ? [] : access.all ? LEVELS : access.levels;
  const done = new Map(finished.map(({ band, done: chapters }) => [band, countFinished(chapters)]));
  return json({
    ok: true,
    trial: isTrial,
    levels,
    kids: access.all || isChild || (access.paid && sec.includes("kids")),
    ...shelves(manifest, { levels, isTrial, done }),
  });
}

/** The PDF of a book of the own levels. */
export async function bookPdf(c: Context<StudentApi>) {
  const { access, subscription, student } = await studentVisit(c, { queries: [] });
  const book = bookOf(toInteger(c.req.query("band")));
  const isOwn = access.levels.some((level) => level === book?.level) && !isForChildren(subscription?.package ?? null);
  if (!book || !(access.all || (access.paid && isOwn))) return failure("not yours", 403);
  const language = languageOf(c);
  const name = `pdl:${student.id}:${book.band}`;
  if (await isLimited(c.var.db, name, DOWNLOADS_PER_DAY, DAY_SECONDS)) return failure(DAILY_LIMIT[language], 429);
  return sendBook(c.env.UPLOADS, book, language);
}

export async function sendBook(uploads: R2Bucket, book: Book, language: Language) {
  const file = await uploads.get(`pdf/band${book.band}.pdf`);
  return file ? pdf(file, bookFileName(book), "inline") : failure(PREPARING[language], 404);
}

export const VIDEOS_SETTING = "videos";
export const VIDEOS_FILE = "/app/videos.json";
export interface Topic {
  id: string;
  level: string;
  vids: unknown[];
}
export interface Topics {
  topics?: Topic[];
}

/** Videos for the grammar of the own levels: our list, with what the team changed in it. */
export async function videos(c: Context<StudentApi>) {
  const { access, setting } = await studentVisit(c, { settings: [VIDEOS_SETTING], queries: [] });
  const sample = isOnTrial(access) ? await contentFile<Topics>(c.env.ASSETS, "/learn/lv/trial/videos.json") : null;
  const ofTrial = new Set(sample?.topics?.map(({ id }) => id));
  const list = await contentFile<Topics>(c.env.ASSETS, VIDEOS_FILE);
  const changed = parseJson<Record<string, unknown>>(setting(VIDEOS_SETTING)) ?? {};
  const isOpen = ({ id, level }: Topic) => access.all || access.levels.some((own) => own === level) || ofTrial.has(id);
  const topics = (list?.topics ?? [])
    .filter(isOpen)
    .map((topic) => (Array.isArray(changed[topic.id]) ? { ...topic, vids: changed[topic.id], custom: true } : topic));
  const answer = json({ ok: true, topics });
  answer.headers.set("Cache-Control", "private, max-age=120");
  return answer;
}
