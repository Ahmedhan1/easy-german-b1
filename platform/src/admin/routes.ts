import { Hono } from "hono";
import { addKeys, keyList, removeKey, switchKey } from "./ai-keys";
import { freeModels, tryAssistant } from "./assistant";
import { auditLog } from "./audit";
import { changeCleaning, cleaningState } from "./clean-up";
import { answerQuestion, changeLead, changeSlots, leadList, questionList, slotList } from "./contacts";
import * as corrections from "./corrections";
import { desk, studentPage } from "./desk";
import { examList, markExam } from "./exams";
import { follow } from "./follow";
import * as library from "./library";
import { changeSessions, sessionList } from "./live-sessions";
import * as materials from "./materials";
import { conversations, writeToStudent } from "./messages";
import { capacity, overview, quality } from "./overview";
import { placementList, placementRunList, reviewPlacement } from "./placements";
import { allowStep, changeTask, closeSession, studentProgress } from "./plan-changes";
import { homeworkQueue, markHomework } from "./queue";
import { reading } from "./reading";
import { changeReading } from "./reading-changes";
import { examResults } from "./results";
import { decideOnOrder, orderList, receipt } from "./shop-orders";
import { saveShopSettings, shopSettings } from "./shop-settings";
import { changePassword, signOutStaff } from "./sign-in";
import { makeSignInLink, signInAsks } from "./sign-in-links";
import * as site from "./site";
import { type AdminApi, allowed, forAdmin, forTeam, onlyAdmin, whoAmI } from "./staff";
import { changeStudent } from "./student-actions";
import { courseOfStudent, decideOnCourse } from "./student-course";
import { exportStudents, studentList } from "./student-list";
import { bookForStudent } from "./student-sessions";
import { changeTimes, trainerTimes } from "./times";
import { changeTrainer, trainerList } from "./trainers";
import { openPreview, viewAsStudent } from "./views";
import { weekOfStudent } from "./week";

const forShop = allowed("shop", "متجر الـ PDF يحتاج صلاحية من الأدمن.");
const forPlacements = allowed("placements", "مراجعة اختبار المستوى تحتاج صلاحية من الأدمن.");

const forAdminOnly = onlyAdmin("هذه صلاحية الأدمن فقط");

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
  .get("/students", ...forTeam, studentList)
  .post("/students", ...forTeam, changeStudent)
  .get("/sign-in-links", ...forTeam, signInAsks)
  .post("/sign-in-links", ...forTeam, makeSignInLink)
  .get("/students/export", ...allowed("export", "التصدير يحتاج صلاحية «تصدير بيانات الطلاب»."), exportStudents)
  .get("/course", ...forTeam, courseOfStudent)
  .post("/course", ...forAdminOnly, decideOnCourse)
  .get("/reading", ...forAdminOnly, reading)
  .post("/reading", ...forAdminOnly, changeReading)
  .get("/follow", ...forTeam, follow)
  .get("/desk", ...forTeam, desk)
  .get("/student", ...forTeam, studentPage)
  .get("/progress", ...forTeam, studentProgress)
  .post("/step", ...forTeam, allowStep)
  .post("/task", ...forTeam, changeTask)
  .post("/session-close", ...forTeam, closeSession)
  .get("/sessions", ...forTeam, sessionList)
  .post("/sessions", ...forTeam, changeSessions)
  .get("/times", ...forTeam, trainerTimes)
  .post("/times", ...forTeam, changeTimes)
  .post("/book", ...forTeam, bookForStudent)
  .get("/week", ...forTeam, weekOfStudent)
  .get("/clean", ...forAdmin, cleaningState)
  .post("/clean", ...forAdmin, changeCleaning)
  .post("/viewas", ...forTeam, viewAsStudent)
  .post("/preview", ...forTeam, openPreview)
  .get("/shop/settings", ...forShop, shopSettings)
  .put("/shop/settings", ...forAdmin, saveShopSettings)
  .get("/shop/orders", ...forShop, orderList)
  .get("/shop/receipt", ...forShop, receipt)
  .post("/shop/order", ...forShop, decideOnOrder)
  .get("/files", ...allowed("files"), materials.teamFileList)
  .post("/files", ...allowed("files"), materials.addFile)
  .delete("/files", ...allowed("files"), materials.removeFile);
