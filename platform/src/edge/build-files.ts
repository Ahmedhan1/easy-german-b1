/** The scripts, styles and pictures of /build/ that a deploy has replaced, or not yet brought here (scripts/keep-build.ts). */
export const BUILD_TYPES: Record<string, string> = {
  js: "text/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  webp: "image/webp",
};
const BUILD_FILE = /^\/(build\/[\w-]+-[\w-]{8}\.(?:js|css|webp))$/;

export const buildKey = (pathname: string): string | undefined => BUILD_FILE.exec(pathname)?.[1];

/** The file from the bucket, or nothing. A static file never gets here: Cloudflare answers those before the Worker. */
export async function keptBuildFile(request: Request, bucket: R2Bucket): Promise<Response | undefined> {
  const key = buildKey(new URL(request.url).pathname);
  if (!key || (request.method !== "GET" && request.method !== "HEAD")) return;
  const object = await bucket.get(key);
  if (!object) return;
  return new Response(request.method === "HEAD" ? null : object.body, {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Length": String(object.size),
      "Content-Type": BUILD_TYPES[key.split(".").pop() ?? ""] ?? "",
      ETag: object.httpEtag,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
