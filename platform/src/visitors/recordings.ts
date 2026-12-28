import { eq } from "drizzle-orm";
import type { Context } from "hono";
import { trialOfVisitor } from "../access/trial";
import { type Api, languageOf, visitorOf } from "../api/context";
import { ADMIN_PASSWORD_SETTING, staffSession } from "../auth/staff";
import { studentSession } from "../auth/student";
import { settings, users } from "../db/schema";
import { serveObject } from "../edge/media";
import { failure, json } from "../shared/http";
import { isLimited } from "../shared/rate-limit";
import { type Texts, TOO_MANY } from "../shared/texts";

const NO_TRIAL: Texts = {
  ar: "يجب أن تأخذ اختبار المستوى الأول حتى تفتح الفصل المجاني.",
  en: "Take the placement test first to unlock the free chapter.",
  de: "Mach zuerst den Einstufungstest, um das Gratis-Kapitel freizuschalten.",
};
const HOUR = 3600;
const RECORDINGS_PER_HOUR = 60;
const BYTES = { min: 1000, max: 3e6 };
/** What a recording belongs to, and its folder in the private store. */
const FOLDERS: Record<string, string> = { hw: "hw", msg: "msgs" };
const PLACEMENT = "tests";

async function signedInStudent(c: Context<Api>) {
  const session = await studentSession(c.var.db, c.env.SECRET, c.var.cookies);
  return session?.check(await session.query);
}

/** A recorded voice, stored before the form it belongs to is sent. Never anonymous: that would fill the store. */
export async function uploadRecording(c: Context<Api>) {
  const asked = c.req.query("kind") ?? "";
  const kind = Object.hasOwn(FOLDERS, asked) ? (FOLDERS[asked] ?? PLACEMENT) : PLACEMENT;
  const language = languageOf(c);
  const visitor = visitorOf(c);
  const student = await signedInStudent(c);
  if (!student) {
    const until = kind === "hw" ? await trialOfVisitor(c.env.SECRET, c.var.cookies) : null;
    if (!until || until <= Date.now()) return failure(NO_TRIAL[language], 403);
  }
  const limit = student ? `upu:${student.id}` : `up:${visitor}`;
  if (await isLimited(c.var.db, limit, RECORDINGS_PER_HOUR, HOUR)) return failure(TOO_MANY[language], 429);
  const [type = ""] = (c.req.header("Content-Type") ?? "").split(";");
  const format = /^audio\/(webm|ogg|mp4|mpeg|wav|x-m4a|aac)$/.exec(type)?.[1];
  if (!format) return failure("unsupported", 415);
  // a far too large file is not even read
  if (Number(c.req.header("Content-Length")) > BYTES.max) return failure("size", 413);
  const recording = await c.req.arrayBuffer();
  if (recording.byteLength > BYTES.max || recording.byteLength < BYTES.min) return failure("size", 413);
  const key = `${kind}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${format.replace("x-", "")}`;
  await c.env.UPLOADS.put(key, recording, {
    httpMetadata: { contentType: type },
    customMetadata: { ip: visitor, kind, ...(student && { user: String(student.id), who: `u${student.id}` }) },
  });
  return json({ ok: true, key });
}

async function isTeam(c: Context<Api>) {
  const { db, cookies } = c.var;
  const session = await staffSession(c.env.SECRET, cookies);
  if (!session) return false;
  const [[trainer], [password]] = await db.batch([
    db.select().from(users).where(eq(users.id, session.userId)),
    db.select().from(settings).where(eq(settings.key, ADMIN_PASSWORD_SETTING)),
  ]);
  return session.check(trainer, password?.value) !== null;
}

/** The voice of a text of the reading magazine, for students and the team. */
export async function magazineVoice(c: Context<Api>) {
  const file = c.req.param("file") ?? "";
  if (!/^[a-z0-9-]+-[ABC][12]-\d{1,2}-[0-9a-f]{8}\.mp3$/.test(file)) return json({ ok: false }, 404);
  if (!(await signedInStudent(c)) && !(await isTeam(c))) return json({ ok: false }, 401);
  const voice = { key: `mag/${file}`, type: "audio/mpeg", cacheControl: "private, max-age=604800" };
  return serveObject(c.req.raw, c.env.UPLOADS, voice);
}
