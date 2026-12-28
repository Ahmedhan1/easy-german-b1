import { serveObject } from "../edge/media";
import { json } from "../shared/http";

/** A recording of a student or a trainer; the caller has checked that it may be heard. */
export async function voice(request: Request, uploads: R2Bucket, key: string | null | undefined): Promise<Response> {
  const cacheControl = "private, max-age=3600";
  const file = key && (await serveObject(request, uploads, { key, cacheControl, defaultType: "audio/webm" }));
  return file && file.status !== 404 ? file : json({ ok: false }, 404);
}
