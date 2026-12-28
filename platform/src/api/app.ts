import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import legacy from "../../../10_platform/public/_worker.js";
import { chapterFile } from "../arcade/media";
import { forgetAssignments } from "../course/assignments";
import { withMedia } from "../edge/media";
import { shopApi } from "../shop/api";
import { type Api, prepare, upkeep } from "./context";
import { studentRoutes } from "./student-routes";

/** The cookie with which the team looks at the platform as one of the students. */
const VIEW_COOKIE = "ddv";

/** What is not moved yet answers as before. */
const existingWorker = (request: Request, env: Api["Bindings"], ctx: Pick<ExecutionContext, "waitUntil">) => {
  if (request.method !== "GET" && new URL(request.url).pathname.startsWith("/api/admin/")) forgetAssignments();
  return legacy.fetch(request, { ...env, ASSETS: withMedia(env.ASSETS, env.MEDIA) }, ctx as ExecutionContext);
};

const moved = new Hono<Api>()
  .use("/api/shop/*", upkeep)
  .all("/api/shop/*", (c) => shopApi(c.req.raw, c.env, c.var.cookies))
  .get("/arcade/media/:game/:chapter/:file", chapterFile)
  .route("/api/me", studentRoutes);

const app = new Hono<Api>()
  .use(prepare)
  .use(async (c, next) => {
    // that view belongs to the admin area, which is not moved yet
    if (c.var.cookies.has(VIEW_COOKIE)) return existingWorker(c.req.raw, c.env, c.executionCtx);
    await next();
  })
  .route("/", moved)
  .notFound((c) => existingWorker(c.req.raw, c.env, c.executionCtx))
  .onError((error) => {
    if (error instanceof HTTPException) return error.getResponse();
    throw error;
  });

const ATTEMPTS = 4;
const isBusy = (error: unknown) =>
  /D1_|SQLITE|database|network connection lost|storage|timed? ?out|overloaded|reset/i.test(String(error));
/** Up to half a second first, then up to about one and three seconds: not everybody asks again at the same moment. */
const pause = (attempt: number) =>
  new Promise((resolve) => setTimeout(resolve, 150 + Math.random() * 350 * 3 ** attempt));

/**
 * Every address of the API. With many students in the same second the database refuses some of the queries; what only
 * reads is then asked again a little later.
 */
export async function answerApi(request: Request, env: Api["Bindings"], ctx: ExecutionContext): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await app.fetch(request, env, ctx);
    } catch (error) {
      const cause = error instanceof Error ? (error.cause ?? error) : error;
      if (request.method !== "GET" || attempt === ATTEMPTS || !isBusy(cause)) throw error;
      await pause(attempt - 1);
    }
  }
}
