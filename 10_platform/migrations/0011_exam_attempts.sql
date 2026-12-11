-- Level-exam attempts on the server (QA EX-05 server-side deadline, EX-08 one hand-in per attempt).
-- Additive only: no existing table or row is changed. The Worker also creates it on first use (attemptTable),
-- so production works before this file is applied. Rollback: DROP TABLE exam_attempts (the exams table keeps every result).
CREATE TABLE IF NOT EXISTS exam_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  level TEXT NOT NULL,
  started TEXT NOT NULL,
  deadline TEXT NOT NULL,
  submitted TEXT,
  exam_id INTEGER
);
CREATE INDEX IF NOT EXISTS exam_attempts_open ON exam_attempts(user_id, level, submitted);
