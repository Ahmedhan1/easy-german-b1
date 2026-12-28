import type { Context } from "hono";
import type { StudentApi } from "../api/context";
import { serveObject } from "../edge/media";
import { json } from "../shared/http";

/** A recording of a student or a trainer; the caller has checked that it may be heard. */
export async function voice(c: Context<StudentApi>, key: string | null | undefined): Promise<Response> {
  const cacheControl = "private, max-age=3600";
  const file = key && (await serveObject(c.req.raw, c.env.UPLOADS, { key, cacheControl, defaultType: "audio/webm" }));
  return file && file.status !== 404 ? file : json({ ok: false }, 404);
}
