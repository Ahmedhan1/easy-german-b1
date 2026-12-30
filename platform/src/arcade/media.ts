import type { Context } from "hono";
import type { Api } from "../api/context";
import { noteVisit } from "../auth/last-seen";
import { serveObject } from "../edge/media";
import { failure } from "../shared/http";
import { today } from "../shared/values";
import { admission, readAccess } from "./access";
import { hasPass, passFor } from "./chapter-pass";

const KEPT_A_DAY = "private, max-age=86400";
const TYPES: Record<string, string> = {
  mp3: "audio/mpeg",
  webp: "image/webp",
  png: "image/png",
  json: "application/json; charset=utf-8",
};

type ChapterPath = "/arcade/media/:game/:chapter/:file" | "/arcade/media/:game/:chapter/voices";

/**
 * Files of a chapter are for accounts that may open it. `usesPass`: a lookup of the last minutes is enough, which is so for
 * pictures and voices, not for the texts.
 */
async function forPlayers(
  c: Context<Api, ChapterPath>,
  { usesPass, send }: { usesPass: boolean; send: () => Promise<Response> },
): Promise<Response> {
  const { db, sessions } = c.var;
  if (!sessions.viewed && !sessions.student && !sessions.staff) return failure("locked", 403);
  const chapter = c.req.param();
  if (usesPass && (await hasPass(c, chapter))) return send();
  const { access, student } = await readAccess(db, { sessions, day: today(), isStep: true });
  if (!admission(access, chapter.game, chapter.chapter)) return failure("locked", 403);
  if (student) noteVisit(db, c.executionCtx, student);
  const response = await send();
  response.headers.append("Set-Cookie", await passFor(c, chapter));
  return response;
}

const MAX_VOICES = 16;
/**
 * GET /arcade/media/<game>/<chapter>/voices?f=<name>,<name>: several spoken lines, one after the other, with their sizes in
 * a header. A chapter has some fifty of them, and the free plan counts every request.
 */
export async function chapterVoices(c: Context<Api, "/arcade/media/:game/:chapter/voices">): Promise<Response> {
  const names = (c.req.query("f") ?? "").split(",");
  if (names.length > MAX_VOICES || !names.every((name) => /^[\w-]+\.mp3$/.test(name)))
    return new Response("not found", { status: 404 });
  const { game, chapter } = c.req.param();
  const send = async () => {
    const files = await Promise.all(
      names.map(async (name) => (await c.env.UPLOADS.get(`arcade/${game}/${chapter}/${name}`))?.arrayBuffer()),
    );
    return new Response(new Blob(files.filter((file) => file !== undefined)), {
      headers: {
        "Content-Type": "application/octet-stream",
        "Cache-Control": KEPT_A_DAY,
        "X-Content-Type-Options": "nosniff",
        "X-Sizes": files.map((file) => file?.byteLength ?? 0).join(","),
      },
    });
  };
  return forPlayers(c, { usesPass: true, send });
}

/** GET /arcade/media/<game>/<chapter>/<file>: from the private bucket, for accounts that may open the chapter. */
export async function chapterFile(c: Context<Api, "/arcade/media/:game/:chapter/:file">): Promise<Response> {
  const { game, chapter, file } = c.req.param();
  // key.json holds the answers: only the server reads it
  if (!/^[\w.-]+$/.test(file) || /^key/i.test(file)) return new Response("not found", { status: 404 });
  const extension = file.split(".").pop() ?? "";
  const isText = extension === "json";
  const send = () =>
    serveObject(c.req.raw, c.env.UPLOADS, {
      key: `arcade/${game}/${chapter}/${file}`,
      cacheControl: isText ? "private, no-store" : KEPT_A_DAY,
      type: TYPES[extension] ?? "application/octet-stream",
    });
  return forPlayers(c, { usesPass: !isText, send });
}
