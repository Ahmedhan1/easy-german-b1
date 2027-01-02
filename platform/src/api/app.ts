import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { sendPlacement } from "../account/placement";
import { authRoutes } from "../account/routes";
import { openTrial, signInForTrial, trialStatus } from "../account/trial";
import { serviceStatus } from "../admin/quality";
import { adminRoutes } from "../admin/routes";
import { signInStaff } from "../admin/sign-in";
import { forTeam } from "../admin/staff";
import { assessPlacement, chat, checkHomework } from "../ai/routes";
import { chapterFile, chapterVoices } from "../arcade/media";
import { readSessions } from "../auth/sessions";
import { contentRoutes } from "../content/routes";
import { staticFile } from "../content/static";
import { wasRefused } from "../db/patient";
import { certificate } from "../exams/certificate";
import { readReport } from "../family/parents";
import { magazineFacts, magazinePages, magazineSitemap } from "../magazine/pages";
import { failure } from "../shared/http";
import { shopRoutes } from "../shop/routes";
import { siteConfig } from "../site/config";
import { cronTick } from "../upkeep/cron";
import { countActivity, countPlacementRun, reportError } from "../visitors/activity";
import { askQuestion, bookCall, freeCalls, register } from "../visitors/forms";
import { magazineVoice, uploadRecording } from "../visitors/recordings";
import { type Api, prepare, requireSession, upkeep } from "./context";
import { sameSiteOnly } from "./same-site";
import { studentRoutes } from "./student-routes";
import { teamView } from "./team-view";

const ANY = ["GET", "POST", "PUT", "DELETE"];
const unknownAddress = () => failure("not found", 404);

const moved = new Hono<Api>()
  .get("/arcade/media/:game/:chapter/voices", chapterVoices)
  .get("/arcade/media/:game/:chapter/:file", chapterFile)
  .get("/magazin/*", magazinePages)
  .get("/llms-full.txt", magazineFacts)
  .get("/sitemap-magazin.xml", magazineSitemap)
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
  .post("/api/cron/tick", upkeep, cronTick)
  .post("/api/admin/login", upkeep, signInStaff)
  .route("/api/auth", authRoutes)
  .route("/api/admin", adminRoutes)
  .route("/api/me", studentRoutes)
  .route("/api/shop", shopRoutes)
  // a wrong address behind the sign-in: somebody who is signed out hears that first
  .on(ANY, ["/api/me/*", "/api/auth/*", "/api/cert"], requireSession, unknownAddress)
  .on(ANY, "/api/admin/*", ...forTeam, unknownAddress)
  .route("/", contentRoutes);

const app = new Hono<Api>()
  .use(sameSiteOnly)
  .use(prepare)
  .use(readSessions)
  .use(teamView)
  .route("/", moved)
  .notFound((c) => (c.req.path.startsWith("/api/") ? unknownAddress() : staticFile(c)))
  .onError((error) => {
    if (error instanceof HTTPException) return error.getResponse();
    throw error;
  });

// Hono builds its table of addresses with the first match: while the Worker starts, not while the first student waits
app.router.match("GET", "/api/config");

const ATTEMPTS = 4;
const isBusy = (error: unknown) =>
  /D1_|SQLITE|database|network connection lost|storage|timed? ?out|reset/i.test(String(error));
/** Up to half a second first, then up to about one and three seconds: not everybody asks again at the same moment. */
const pause = (attempt: number) =>
  new Promise((resolve) => setTimeout(resolve, 150 + Math.random() * 350 * 3 ** attempt));

/**
 * Every address of the API. A query the database refuses is asked again by itself (db/patient.ts). After any other failure
 * of the database only a request that just reads is answered from the beginning.
 */
export async function answerApi(request: Request, env: Api["Bindings"], ctx: ExecutionContext): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await app.fetch(request, env, ctx);
    } catch (error) {
      const cause = error instanceof Error ? (error.cause ?? error) : error;
      if (request.method !== "GET" || attempt === ATTEMPTS || wasRefused(error) || !isBusy(cause)) throw error;
      await pause(attempt - 1);
    }
  }
}
