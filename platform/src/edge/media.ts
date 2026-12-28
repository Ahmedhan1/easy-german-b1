import { isMediaPath } from "./media-paths";

const CACHE_CONTROL = "public, max-age=604800";

interface Served {
  key: string;
  cacheControl: string;
  /** When the type stored with the file is not to be trusted. */
  type?: string;
  /** For a file that was stored without a type. */
  defaultType?: string;
}

/** Serves one file of a bucket: whole, as a byte range (seeking in audio), or 304 when unchanged. */
export async function serveObject(
  request: Request,
  bucket: R2Bucket,
  { key, cacheControl, type, defaultType }: Served,
) {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405 });
  const object: R2Object | R2ObjectBody | null =
    request.method === "HEAD"
      ? await bucket.head(key)
      : await bucket.get(key, { onlyIf: request.headers, range: request.headers });
  if (!object) return new Response("not found", { status: 404, headers: { "Cache-Control": "no-store" } });

  const headers = new Headers({
    "Accept-Ranges": "bytes",
    "Cache-Control": cacheControl,
    ETag: object.httpEtag,
    "X-Content-Type-Options": "nosniff",
  });
  object.writeHttpMetadata(headers);
  headers.set("Cache-Control", cacheControl);
  if (type) headers.set("Content-Type", type);
  else if (defaultType && !headers.has("Content-Type")) headers.set("Content-Type", defaultType);
  if (request.method === "HEAD") {
    headers.set("Content-Length", String(object.size));
    return new Response(null, { headers });
  }
  // without a body: the browser's copy is still current
  const { body } = object as R2ObjectBody;
  if (!body) return new Response(null, { status: 304, headers });
  const from = /^bytes=(\d+)-/.exec(request.headers.get("Range") ?? "")?.[1];
  if (from && Number(from) >= object.size) {
    await body.cancel();
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${object.size}` } });
  }
  if (request.headers.has("Range") && object.range && "offset" in object.range) {
    const offset = object.range.offset ?? 0;
    const length = object.range.length ?? object.size - offset;
    headers.set("Content-Range", `bytes ${offset}-${offset + length - 1}/${object.size}`);
    headers.set("Content-Length", String(length));
    return new Response(body, { status: 206, headers });
  }
  headers.set("Content-Length", String(object.size));
  return new Response(body, { headers });
}

/** Serves the file of the media library that belongs to the address. */
export const serveMedia = (request: Request, bucket: R2Bucket, cacheControl = CACHE_CONTROL): Promise<Response> =>
  serveObject(request, bucket, { key: new URL(request.url).pathname.slice(1), cacheControl });

/** The page for a wrong address. It is never kept: during a release a script can be missing for a moment. */
async function missing(request: Request, assets: Fetcher): Promise<Response> {
  const page = await assets.fetch(new Request(new URL("/404", request.url).href, { method: request.method }));
  const headers = new Headers(page.headers);
  headers.set("Cache-Control", "no-store");
  headers.delete("ETag");
  return new Response(page.body, { status: 404, headers });
}

/**
 * The asset binding the existing Worker sees. Files that moved to R2 are read from there, after the Worker has checked
 * that the student may open them; everything else is a normal static asset.
 */
export const withMedia = (assets: Fetcher, bucket: R2Bucket): Pick<Fetcher, "fetch"> => ({
  fetch: async (input: Request | string | URL, init?: RequestInit) => {
    const request = input instanceof Request && !init ? input : new Request(input as string, init);
    if (isMediaPath(new URL(request.url).pathname)) return serveMedia(request, bucket, "private, no-store");
    const response = await assets.fetch(request);
    return response.status === 404 ? missing(request, assets) : response;
  },
});
