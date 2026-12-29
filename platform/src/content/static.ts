import type { Context } from "hono";
import type { Api } from "../api/context";

/** A file of the site; for a wrong address the page that says so, which nobody keeps: during a release a file can be missing for a moment. */
export async function staticFile(c: Context<Api>): Promise<Response> {
  const assets = c.env.ASSETS;
  const response = await assets.fetch(c.req.raw);
  if (response.status !== 404) return response;
  const page = await assets.fetch(new Request(new URL("/404", c.req.url).href, { method: c.req.method }));
  const headers = new Headers(page.headers);
  headers.set("Cache-Control", "no-store");
  headers.delete("ETag");
  return new Response(page.body, { status: 404, headers });
}
