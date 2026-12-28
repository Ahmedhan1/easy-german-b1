import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { sendPlacement } from "../account/placement";
import { openTrial, signInForTrial, trialStatus } from "../account/trial";
import { serviceStatus } from "../admin/quality";
import { adminRoutes } from "../admin/routes";
import { signInStaff } from "../admin/sign-in";
import { assessPlacement, chat, checkHomework } from "../ai/routes";
import { chapterFile } from "../arcade/media";
import { certificate } from "../exams/certificate";
import { readReport } from "../family/parents";
import { shopApi } from "../shop/api";
import { siteConfig } from "../site/config";
import { countActivity, countPlacementRun, reportError } from "../visitors/activity";
import { askQuestion, bookCall, freeCalls, register } from "../visitors/forms";
import { magazineVoice, uploadRecording } from "../visitors/recordings";
import { type Api, prepare, requireSession, upkeep } from "./context";
import { existingWorker } from "./existing-worker";
import { studentRoutes } from "./student-routes";

/** The cookie with which the team looks at the platform as one of the students. */
const VIEW_COOKIE = "ddv";

const moved = new Hono<Api>()
  .use("/api/shop/*", upkeep)
  .all("/api/shop/*", (c) => shopApi(c.req.raw, c.env, c.var.cookies))
  .get("/arcade/media/:game/:chapter/:file", chapterFile)
  .post("/api/placement", upkeep, requireSession, sendPlacement)
  .post("/api/parent", upkeep, readReport)
  .get("/trial/book-data.js", upkeep, signInForTrial, requireSession, openTrial)
  .get("/api/trial/status", upkeep, trialStatus)
  .get("/api/cert", upkeep, certificate)
  .post("/api/ai/assess", upkeep, assessPlacement)
  .post("/api/ai/homework", upkeep, checkHomework)
  .post("/api/ai/chat", upkeep, chat)
  .get("/api/config", upkeep, siteConfig)
  .post("/api/activity", upkeep, countActivity)
  .post("/api/placement/run", upkeep, countPlacementRun)
  .post("/api/client-error", upkeep, reportError)
  .post("/api/lead", upkeep, register)
  .post("/api/question", upkeep, askQuestion)
  .get("/api/slots", upkeep, freeCalls)
  .post("/api/book", upkeep, bookCall)
  .post("/api/upload", upkeep, uploadRecording)
  .get("/api/mag/:file", upkeep, magazineVoice)
  .get("/api/status", upkeep, serviceStatus)
  .post("/api/admin/login", upkeep, signInStaff)
  .route("/api/admin", adminRoutes)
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
