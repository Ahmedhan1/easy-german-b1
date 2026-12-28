import { and, desc, eq, inArray, isNull, like, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { messages, notices } from "../db/schema";
import { voice } from "../notes/voice";
import { anything } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { TOO_MANY } from "../shared/texts";
import { timestamp, toInteger } from "../shared/values";

/** The conversation of a student with the team. */
const LONGEST = 6000;
const PER_DAY = 300;
const DAY_SECONDS = 86_400;
const SHOWN = 100;
const SHOWN_IN_BOOK = 60;
const TOPICS = ["hw", "book", "tech", "sess", "q"];

const TOO_LONG = {
  ar: "النص طويل: {n} حرفًا، والحد 6000. أرسله على رسالتين.",
  en: "The text is too long: {n} characters, the limit is 6,000. Send it in two messages.",
  de: "Der Text ist zu lang: {n} Zeichen, höchstens 6.000. Schicke ihn in zwei Nachrichten.",
};
const NO_RECORDING = {
  ar: "لم يصل التسجيل. سجّل مرة أخرى.",
  en: "The recording did not arrive. Please record it again.",
  de: "Die Aufnahme ist nicht angekommen. Bitte noch einmal aufnehmen.",
};

const APP_PLACE = /^#[a-z]{2,12}(\/[\w.:%~-]{1,60}){0,3}$/i;
const BOOK_PLACE =
  /^\/(band\d{1,3}\/(#k\d{1,3}(\/[a-z]{4,8}(\/[a-z]{1,2}\d{1,2})?)?|#u=[A-Z0-9-]{3,20}(&p=\d{1,3})?)?|buch\/[a-z0-9-]{3,12})$/;

/** The page a message was written on, if it is one of ours. */
function placeOf(value: unknown): string | null {
  const place = cleanText(value, 200);
  return APP_PLACE.test(place) || BOOK_PLACE.test(place) ? place : null;
}

/** A recording belongs to the student who uploaded it. */
async function isOwnRecording(bucket: R2Bucket, key: string, userId: number): Promise<boolean> {
  if (!/^msgs\/[\w.-]+$/.test(key)) return false;
  return (await bucket.head(key))?.customMetadata?.who === `u${userId}`;
}

const messageSchema = z.object({ body: anything, audio_key: anything, go: anything, q: anything, topic: anything });

export async function sendMessage(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const body = await bodyOf(c, 60_000, messageSchema);
  const { student, rows } = await accountVisit(c, countUse(db, `msg:${session.userId}`, DAY_SECONDS));
  if ((rows[0][0]?.uses ?? 0) > PER_DAY) return failure(TOO_MANY[languageOf(c)], 429);
  const key = body.audio_key ? String(body.audio_key) : "";
  const audioKey = key && (await isOwnRecording(c.env.UPLOADS, key, student.id)) ? key : null;
  const written = String(body.body ?? "").trim();
  if (!written && !audioKey) {
    const language = student.lang === "en" || student.lang === "de" ? student.lang : "ar";
    return failure(key ? NO_RECORDING[language] : "", 400);
  }
  // never cut without a word: the student sees how long it may be
  if (written.length > LONGEST) {
    return failure(TOO_LONG[languageOf(c, student.lang)].replace("{n}", String(written.length)), 400);
  }
  const [saved] = await db
    .insert(messages)
    .values({
      userId: student.id,
      created: timestamp(),
      sender: "student",
      body: written,
      go: placeOf(body.go),
      q: cleanText(body.q, 160) || null,
      audioKey,
      topic: TOPICS.find((topic) => topic === body.topic) ?? null,
    })
    .returning({ id: messages.id });
  return json({ ok: true, id: saved?.id });
}

/** The conversation, or with ?band= only what was written in this book; what is shown counts as read. */
export async function messageList(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const band = toInteger(c.req.query("band"));
  const mine = eq(messages.userId, session.userId);
  const inBook = like(messages.go, `/band${band}/%`);
  const shown = band
    ? and(
        mine,
        or(inBook, inArray(messages.re, db.select({ id: messages.id }).from(messages).where(and(mine, inBook)))),
      )
    : mine;
  const unread = and(shown, sql`${messages.sender} <> 'student'`, eq(messages.seen, 0));
  const unseenNotice = and(eq(notices.userId, session.userId), eq(notices.k, "msg"), isNull(notices.seen));
  const { rows } = await accountVisit(
    c,
    db
      .select({
        id: messages.id,
        created: messages.created,
        sender: messages.sender,
        body: messages.body,
        go: messages.go,
        re: messages.re,
        q: messages.q,
        ...(!band && { topic: messages.topic, solved: messages.solved }),
        voice: sql<number>`${messages.audioKey} IS NOT NULL`,
        voice_gone: messages.voiceGone,
      })
      .from(messages)
      .where(shown)
      .orderBy(desc(messages.id))
      .limit(band ? SHOWN_IN_BOOK : SHOWN),
    db.select({ id: messages.id }).from(messages).where(unread).limit(1),
    db.select({ id: notices.id }).from(notices).where(unseenNotice).limit(1),
  );
  const [list, hasUnread, hasNotice] = rows;
  // most visits find nothing new, and then nothing is written
  await Promise.all([
    hasUnread.length && db.update(messages).set({ seen: 1 }).where(unread),
    !band && hasNotice.length && db.update(notices).set({ seen: timestamp() }).where(unseenNotice),
  ]);
  return json({ ok: true, messages: list.reverse() });
}

export async function messageVoice(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { rows } = await accountVisit(
    c,
    db
      .select({ audioKey: messages.audioKey })
      .from(messages)
      .where(and(eq(messages.id, toInteger(c.req.query("id"))), eq(messages.userId, session.userId))),
  );
  return voice(c, rows[0][0]?.audioKey);
}
