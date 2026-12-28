import { Hono } from "hono";
import { addKeys, keyList, removeKey, switchKey } from "./ai-keys";
import { freeModels, tryAssistant } from "./assistant";
import { auditLog } from "./audit";
import { answerQuestion, changeLead, changeSlots, leadList, questionList, slotList } from "./contacts";
import * as corrections from "./corrections";
import { desk, studentPage } from "./desk";
import { examList, markExam } from "./exams";
import { follow } from "./follow";
import * as library from "./library";
import * as materials from "./materials";
import { conversations, writeToStudent } from "./messages";
import { capacity, overview, quality } from "./overview";
import { placementList, placementRunList, reviewPlacement } from "./placements";
import { allowStep, changeTask, closeSession, studentProgress } from "./plan-changes";
import { homeworkQueue, markHomework } from "./queue";
import { examResults } from "./results";
import { changePassword, signOutStaff } from "./sign-in";
import * as site from "./site";
import { type AdminApi, allowed, forAdmin, forTeam, whoAmI } from "./staff";
import { changeTrainer, trainerList } from "./trainers";

const forPlacements = allowed("placements", "مراجعة اختبار المستوى تحتاج صلاحية من الأدمن.");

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
  .post("/ai-test", ...forAdmin, tryAssistant)
  .get("/whoami", ...forTeam, whoAmI)
  .get("/ai-keys", ...forTeam, keyList)
  .post("/ai-keys", ...forTeam, addKeys)
  .patch("/ai-keys", ...forTeam, switchKey)
  .delete("/ai-keys", ...forTeam, removeKey)
  .get("/file", ...forTeam, library.studentRecording)
  .get("/hwfile", ...forTeam, library.studentRecording)
  .get("/library", ...forTeam, library.teamLibrary)
  .get("/trainer-book", ...forTeam, library.trainerBook)
  .get("/plan-pdf", ...forTeam, library.planForTeam)
  .get("/staff-file", ...forTeam, library.teamFile)
  .get("/book-pdf", ...forTeam, library.bookForTeam)
  .get("/placement-runs", ...forPlacements, placementRunList)
  .get("/placements", ...forPlacements, placementList)
  .post("/placements", ...forPlacements, reviewPlacement)
  .get("/audit", ...forAdmin, auditLog)
  .get("/trainers", ...forAdmin, trainerList)
  .post("/trainers", ...forAdmin, changeTrainer)
  .get("/notes", ...forTeam, corrections.correctionList)
  .post("/notes", ...forTeam, corrections.correct)
  .get("/note-audio", ...forTeam, corrections.correctionVoice)
  .post("/note-audio", ...forTeam, corrections.uploadCorrection)
  .get("/msg-audio", ...forTeam, corrections.voiceOfMessage)
  .get("/messages", ...forTeam, conversations)
  .post("/messages", ...forTeam, writeToStudent)
  .get("/queue", ...forTeam, homeworkQueue)
  .post("/queue", ...forTeam, markHomework)
  .get("/exams", ...forTeam, examList)
  .post("/exams", ...forTeam, markExam)
  .get("/assignments", ...forTeam, materials.assignmentList)
  .post("/assignments", ...allowed("assign", "تعديل الواجبات يحتاج صلاحية من الأدمن."), materials.saveAssignment)
  .get("/follow", ...forTeam, follow)
  .get("/desk", ...forTeam, desk)
  .get("/student", ...forTeam, studentPage)
  .get("/progress", ...forTeam, studentProgress)
  .post("/step", ...forTeam, allowStep)
  .post("/task", ...forTeam, changeTask)
  .post("/session-close", ...forTeam, closeSession)
  .get("/files", ...allowed("files"), materials.teamFileList)
  .post("/files", ...allowed("files"), materials.addFile)
  .delete("/files", ...allowed("files"), materials.removeFile);
