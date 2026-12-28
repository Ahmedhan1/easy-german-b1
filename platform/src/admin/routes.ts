import { Hono } from "hono";
import { freeModels, tryAssistant } from "./assistant";
import { answerQuestion, changeLead, changeSlots, leadList, questionList, slotList } from "./contacts";
import { capacity, overview, quality } from "./overview";
import { examResults } from "./results";
import { changePassword, signOutStaff } from "./sign-in";
import * as site from "./site";
import { type AdminApi, allowed, forAdmin, forTeam } from "./staff";

/** /api/admin: what the team works with. An address that is missing here is not moved yet. */
export const adminRoutes = new Hono<AdminApi>()
  .post("/logout", ...forTeam, signOutStaff)
  .post("/password", ...forAdmin, changePassword)
  .get("/overview", ...allowed("overview"), overview)
  .get("/capacity", ...allowed("overview"), capacity)
  .get("/quality", ...allowed("overview"), quality)
  .get("/official", ...allowed("overview"), examResults)
  .get("/client-errors", ...allowed("overview"), site.browserErrors)
  .delete("/client-errors", ...allowed("overview"), site.forgetBrowserErrors)
  .get("/settings", ...forAdmin, site.siteSettings)
  .put("/settings", ...forAdmin, site.saveSettings)
  .get("/packages", ...allowed("packages"), site.packageList)
  .put("/packages", ...allowed("packages"), site.savePackages)
  .get("/videos", ...forAdmin, site.videoTopics)
  .put("/videos", ...forAdmin, site.saveVideos)
  .get("/videos/check", ...forAdmin, site.checkVideo)
  .get("/leads", ...allowed("slots"), leadList)
  .post("/leads", ...allowed("slots"), changeLead)
  .get("/questions", ...allowed("questions"), questionList)
  .post("/questions", ...allowed("questions"), answerQuestion)
  .get("/slots", ...allowed("slots"), slotList)
  .post("/slots", ...allowed("slots"), changeSlots)
  .get("/openrouter-free", ...forAdmin, freeModels)
  .post("/ai-test", ...forAdmin, tryAssistant);
