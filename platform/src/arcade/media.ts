import type { Context } from "hono";
import type { Api } from "../api/context";
import { noteVisit } from "../auth/last-seen";
import { REALMS } from "../auth/legacy-cookies";
import { serveObject } from "../edge/media";
import { failure } from "../shared/http";
import { today } from "../shared/values";
import { admission, readAccess } from "./access";

const TYPES: Record<string, string> = {
  mp3: "audio/mpeg",
  webp: "image/webp",
  png: "image/png",
  json: "application/json; charset=utf-8",
};

/** GET /arcade/media/<game>/<chapter>/<file>: from the private bucket, for accounts that may open the chapter. */
export async function chapterFile(c: Context<Api, "/arcade/media/:game/:chapter/:file">): Promise<Response> {
  const { game, chapter, file } = c.req.param();
  // key.json holds the answers: only the server reads it
  if (!/^[\w.-]+$/.test(file) || /^key/i.test(file)) return new Response("not found", { status: 404 });
  const { db, cookies } = c.var;
  const isSignedIn = Object.values(REALMS).some(({ cookie }) => cookies.has(cookie));
  const visit = isSignedIn ? await readAccess(db, { secret: c.env.SECRET, cookies, day: today() }) : null;
  if (!visit || !admission(visit.access, game, chapter)) return failure("locked", 403);
  if (visit.student) noteVisit(db, c.executionCtx, visit.student);
  const extension = file.split(".").pop() ?? "";
  return serveObject(c.req.raw, c.env.UPLOADS, {
    key: `arcade/${game}/${chapter}/${file}`,
    cacheControl: extension === "json" ? "private, no-store" : "private, max-age=86400",
    type: TYPES[extension] ?? "application/octet-stream",
  });
}
