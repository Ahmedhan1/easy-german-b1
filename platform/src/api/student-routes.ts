import { Hono } from "hono";
import { arcade } from "../arcade/routes";
import { chatHistory, saveChat } from "../messages/coach";
import { messageList, messageVoice, sendMessage } from "../messages/student-messages";
import { noteDone, notes, noteVoice, noticeList, noticeSeen } from "../notes/student-notes";
import { leaderboard } from "../progress/ranking";
import { experience, readingList } from "../reading/list";
import { finishArticle, readArticle, reportWord } from "../reading/one";
import { deleteWord, reviewWord, saveWord, wordList } from "../reading/words";
import { requireSession, type StudentApi, upkeep } from "./context";

const signedIn = [upkeep, requireSession] as const;

/** /api/me: what the app of the student asks for. An address that is missing here is not moved yet. */
export const studentRoutes = new Hono<StudentApi>()
  .route("/arcade", arcade)
  .get("/reading", ...signedIn, readingList)
  .get("/reading/a", ...signedIn, readArticle)
  .post("/reading/done", ...signedIn, finishArticle)
  .post("/reading/report", ...signedIn, reportWord)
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
  .get("/msg-audio", ...signedIn, messageVoice)
  .get("/coach", ...signedIn, chatHistory)
  .post("/coach", ...signedIn, saveChat);
