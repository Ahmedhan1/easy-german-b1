import { Hono } from "hono";
import { requireSession, type StudentApi, upkeep } from "../api/context";
import { experience, readingList } from "./list";
import { finishArticle, readArticle, reportWord } from "./one";
import { deleteWord, reviewWord, saveWord, wordList } from "./words";

/** Under /api/me: the articles of the day, the saved words and the points for reading. */
export const reading = new Hono<StudentApi>()
  .get("/reading", upkeep, requireSession, readingList)
  .get("/reading/a", upkeep, requireSession, readArticle)
  .post("/reading/done", upkeep, requireSession, finishArticle)
  .post("/reading/report", upkeep, requireSession, reportWord)
  .get("/vocab", upkeep, requireSession, wordList)
  .post("/vocab", upkeep, requireSession, saveWord)
  .post("/vocab/review", upkeep, requireSession, reviewWord)
  .post("/vocab/del", upkeep, requireSession, deleteWord)
  .get("/xp", upkeep, requireSession, experience);
