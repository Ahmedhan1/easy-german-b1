import { type Context, Hono } from "hono";
import type { Api } from "../api/context";
import { isCourseFile, type LessonFile, lessonsFor } from "../course/cards";
import { serveMedia } from "../edge/media";
import { isMediaPath } from "../edge/media-paths";
import { contentFile, contentText } from "../shared/content";
import { isLevel, type Level } from "../shared/levels";
import { type Bucket, isBucket, mayRead, type Reader, readerOf } from "./access";
import { staticFile } from "./static";

/** The learning content: files of the site that only open with a subscription or in the free days. */
const NEVER_KEPT = { "Cache-Control": "private, no-store" };
/** The same for every student who may read it: ten minutes in this browser, and asked again after another sign-in. */
const KEPT_HERE = { "Cache-Control": "private, max-age=600", Vary: "Cookie" };
const TYPE = { "Content-Type": "application/json; charset=utf-8" };

const refusal = (more: object = {}) =>
  Response.json({ ok: false, error: "subscribers only", ...more }, { status: 403, headers: NEVER_KEPT });

/** Files that every student gets in an own version: locked lessons are cards, open ones have no answers. */
const isPersonal = ({ entitlement }: Reader, bucket: Bucket, file: string): bucket is Level =>
  !entitlement.all && isLevel(bucket) && isCourseFile(file) && mayRead(entitlement, bucket, file);

type Course = Awaited<ReturnType<Reader["course"]>>;
async function personalFile(assets: Fetcher, course: Course, level: Level, name: string) {
  const file = await contentFile<LessonFile>(assets, `/learn/lv/${level}/${name}.json`);
  return course && file ? JSON.stringify(await lessonsFor(course, name, file)) : null;
}

const MOST_BUCKETS = 8;
const PACK = "/learn/pack/:files{[\\w-]+(?:,[\\w-]+)*\\.json}";
/**
 * One part of the app in one request: the files of /learn/lv/ from the asked folders, as a list in their order, or with
 * several names an object of such lists. What this account may not read is an empty object there.
 */
async function pack(c: Context<Api>) {
  const names =
    c.req
      .param("files")
      ?.replace(/\.json$/, "")
      .split(",") ?? [];
  const wanted = [...new Set((c.req.query("b") ?? "").split(","))].filter(isBucket).slice(0, MOST_BUCKETS);
  const reader = await readerOf(c, names.some(isCourseFile) ? wanted : []);
  const { entitlement } = reader;
  if (!wanted.some((bucket) => names.some((name) => mayRead(entitlement, bucket, name)))) {
    return refusal({ why: entitlement.paid ? "plan" : entitlement.expired ? "ended" : "none" });
  }
  const assets = c.env.ASSETS;
  const personal = wanted.filter((bucket) => names.some((name) => isPersonal(reader, bucket, name)));
  const courses = new Map<Bucket, Course>();
  for (const level of personal) if (isLevel(level)) courses.set(level, await reader.course(level));
  const fileOf = async (bucket: Bucket, name: string) => {
    if (!mayRead(entitlement, bucket, name)) return "{}";
    if (!isPersonal(reader, bucket, name)) {
      return (await contentText(assets, `/learn/lv/${bucket}/${name}.json`)) ?? "{}";
    }
    return (await personalFile(assets, courses.get(bucket) ?? null, bucket, name)) ?? "{}";
  };
  const listOf = async (name: string) =>
    `[${(await Promise.all(wanted.map((bucket) => fileOf(bucket, name)))).join(",")}]`;
  const lists = await Promise.all(names.map(listOf));
  const several = names.map((name, index) => `${JSON.stringify(name)}:${lists[index]}`);
  const body = names.length === 1 ? lists[0] : `{${several.join(",")}}`;
  return new Response(body, { headers: { ...TYPE, ...(personal.length ? NEVER_KEPT : KEPT_HERE) } });
}

/** One file of a level; a PDF comes from the media library. */
async function levelFile(c: Context<Api>) {
  const { bucket = "", file = "" } = c.req.param();
  const [, name = "", type] = /^([\w-]+)\.(json|pdf)$/.exec(file) ?? [];
  if (!isBucket(bucket) || !type) return wholeFile(c);
  const reader = await readerOf(c, isCourseFile(name) ? [bucket] : []);
  if (!mayRead(reader.entitlement, bucket, name)) {
    // a book opened from a link: a page instead of an error
    if (type !== "pdf" || c.req.header("Sec-Fetch-Mode") !== "navigate") return refusal();
    const place = reader.isSignedIn ? "/app/#shop" : `/account/?next=${encodeURIComponent("/app/")}`;
    return new Response(null, { status: 302, headers: { Location: place, ...NEVER_KEPT } });
  }
  if (type === "json" && isPersonal(reader, bucket, name)) {
    const own = await personalFile(c.env.ASSETS, await reader.course(bucket), bucket, name);
    if (own) return new Response(own, { headers: { ...TYPE, ...NEVER_KEPT } });
  }
  const { path } = c.req;
  const response = isMediaPath(path)
    ? await serveMedia(c.req.raw, c.env.PAPERS, KEPT_HERE["Cache-Control"])
    : await staticFile(c);
  return response.ok ? withHeaders(response, KEPT_HERE) : response;
}

function withHeaders(response: Response, headers: Record<string, string>) {
  const result = new Response(response.body, response);
  for (const [name, value] of Object.entries(headers)) result.headers.set(name, value);
  return result;
}

/** The files with every level in them are for the team and its preview account only. */
async function wholeFile(c: Context<Api>) {
  const { entitlement } = await readerOf(c, []);
  return entitlement.all ? withHeaders(await staticFile(c), NEVER_KEPT) : refusal();
}

export const contentRoutes = new Hono<Api>()
  .get(PACK, pack)
  .get("/learn/lv/:bucket/:file", levelFile)
  .get("/learn/lv/*", wholeFile)
  // the list of recordings is public; the placement test needs it too
  .get("/learn/voice.json", staticFile)
  .get("/learn/:file{[\\w-]+\\.json}", wholeFile)
  .get("/app/videos.json", wholeFile);
