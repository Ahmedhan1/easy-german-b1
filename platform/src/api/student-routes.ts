import { Hono } from "hono";
import { overview } from "../account/overview";
import { placementResult } from "../account/placement";
import { askToVerify, changeProfile, previewLevel } from "../account/settings";
import { startTrial } from "../account/trial";
import { arcade } from "../arcade/routes";
import { bookPdf, library, videos } from "../books/library";
import { openBooksSite } from "../books/sign-on";
import { reportFilm } from "../course/film-report";
import { checkAnswers, course, wordQuiz } from "../course/routes";
import { handInWork } from "../course/work";
import { officialExams, saveOfficialExam } from "../exams/official";
import { exam, sendExam } from "../exams/routes";
import { parentsAccess } from "../family/parents";
import { changeFamily, family } from "../family/routes";
import { download, fileList, planAsPdf } from "../files/routes";
import { sendBookWork, sendShadowing, shadowing } from "../homework/extra-work";
import { hireWork, sendHireWork } from "../homework/hire";
import { homework } from "../homework/list";
import { handIn } from "../homework/submit";
import { interviewAnswer } from "../interview/answer";
import { liveInterview } from "../interview/live";
import { chatHistory, saveChat } from "../messages/coach";
import { firstAnswer } from "../messages/first-answer";
import { messageList, messageVoice, sendMessage } from "../messages/student-messages";
import { noteDone, notes, noteVoice, noticeList, noticeSeen } from "../notes/student-notes";
import { day, dayOfBook, finishTask, tickInBook } from "../plan/day";
import { readOn, wordBank } from "../progress/books";
import { savedProgress, saveProgress } from "../progress/learn";
import { leaderboard } from "../progress/ranking";
import { experience, readingList } from "../reading/list";
import { finishArticle, readArticle, reportWord } from "../reading/one";
import { answerQuestion } from "../reading/talk";
import { deleteWord, reviewWord, saveWord, wordList } from "../reading/words";
import { changeSession, joinSession, sessions } from "../sessions/routes";
import { requireSession, type StudentApi, signInFirst, silentWithoutAccount, upkeep } from "./context";

const signedIn = [upkeep, requireSession] as const;

/** /api/me: what the app of the student asks for. An address that is missing here is not moved yet. */
export const studentRoutes = new Hono<StudentApi>()
  .get("/", ...signedIn, overview)
  .route("/arcade", arcade)
  .route("/ivchat", liveInterview)
  .get("/course", ...signedIn, course)
  .get("/course/voc", ...signedIn, wordQuiz)
  .post("/course/check", ...signedIn, checkAnswers)
  .get("/assignments", ...signedIn, homework)
  .post("/submit", ...signedIn, handIn)
  .get("/shadow", ...signedIn, shadowing)
  .post("/shadow", ...signedIn, sendShadowing)
  .post("/bookwork", ...signedIn, sendBookWork)
  .get("/hire", ...signedIn, hireWork)
  .post("/hire", ...signedIn, sendHireWork)
  .post("/interview", ...signedIn, interviewAnswer)
  .get("/exam", ...signedIn, exam)
  .post("/exam", ...signedIn, sendExam)
  .get("/sessions", ...signedIn, sessions)
  .post("/sessions", ...signedIn, changeSession)
  .post("/sessions/join", ...signedIn, joinSession)
  .get("/files", ...signedIn, fileList)
  .get("/file", ...signedIn, download)
  .get("/plan-pdf", ...signedIn, planAsPdf)
  .get("/official", ...signedIn, officialExams)
  .post("/official", ...signedIn, saveOfficialExam)
  .get("/library", ...signedIn, library)
  .get("/book-pdf", ...signedIn, bookPdf)
  .get("/videos", ...signedIn, videos)
  .get("/books", upkeep, signInFirst, requireSession, openBooksSite)
  .post("/trial", ...signedIn, startTrial)
  .get("/placement", ...signedIn, placementResult)
  .post("/profile", ...signedIn, changeProfile)
  .post("/verify-email", ...signedIn, askToVerify)
  .post("/preview-level", ...signedIn, previewLevel)
  .get("/family", ...signedIn, family)
  .post("/family", ...signedIn, changeFamily)
  .post("/parent", ...signedIn, parentsAccess)
  .get("/day", ...signedIn, day)
  .post("/task", ...signedIn, finishTask)
  .get("/bookday", upkeep, silentWithoutAccount, requireSession, dayOfBook)
  .post("/bookday", ...signedIn, tickInBook)
  .get("/continue", ...signedIn, readOn)
  .get("/words", ...signedIn, wordBank)
  .post("/work", ...signedIn, handInWork)
  .get("/learn", ...signedIn, savedProgress)
  .post("/learn", ...signedIn, saveProgress)
  .get("/reading", ...signedIn, readingList)
  .get("/reading/a", ...signedIn, readArticle)
  .post("/reading/done", ...signedIn, finishArticle)
  .post("/reading/talk", ...signedIn, answerQuestion)
  .post("/reading/report", ...signedIn, reportWord)
  .post("/film-report", ...signedIn, reportFilm)
  .get("/vocab", ...signedIn, wordList)
  .post("/vocab", ...signedIn, saveWord)
  .post("/vocab/review", ...signedIn, reviewWord)
  .post("/vocab/del", ...signedIn, deleteWord)
  .get("/xp", ...signedIn, experience)
  .get("/leaderboard", ...signedIn, leaderboard)
  .get("/notices", ...signedIn, noticeList)
  .post("/notices", ...signedIn, noticeSeen)
  .get("/notes", ...signedIn, notes)
  .post("/notes", ...signedIn, noteDone)
  .get("/note-audio", ...signedIn, noteVoice)
  .get("/messages", ...signedIn, messageList)
  .post("/messages", ...signedIn, sendMessage)
  .post("/messages/ai", ...signedIn, firstAnswer)
  .get("/msg-audio", ...signedIn, messageVoice)
  .get("/coach", ...signedIn, chatHistory)
  .post("/coach", ...signedIn, saveChat);
