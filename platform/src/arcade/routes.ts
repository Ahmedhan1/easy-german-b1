import { Hono } from "hono";
import { requireSession, type StudentApi, upkeep } from "../api/context";
import { answerStage, stageOverview } from "./lie-or-die";
import { overview, saveRun, startRun, startTrial } from "./runs";
import { act, resetLife, savePreferences, storyOverview } from "./story/api";

/** /api/me/arcade: the story games. */
export const arcade = new Hono<StudentApi>()
  .use(upkeep, requireSession)
  .get("/", overview)
  .post("/trial", startTrial)
  .post("/start", startRun)
  .post("/save", saveRun)
  .get("/lod", stageOverview)
  .post("/answer", answerStage)
  .get("/life", storyOverview)
  .post("/life/act", act)
  .post("/life/prefs", savePreferences)
  .post("/life/reset", resetLife);
