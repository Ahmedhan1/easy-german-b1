-- Mastery course (server-enforced progression, 80 % rule). Additive only: three new tables and one new nullable column.
-- The worker also creates them on first use (courseTables in public/_worker.js), like 0011_exam_attempts.
-- Nothing existing is changed or deleted. Rollback: the old code ignores these tables and the column.

-- best server-graded score per lesson; passed = when the 80 % mark was first reached
CREATE TABLE IF NOT EXISTS course_progress (
  user_id INTEGER NOT NULL, level TEXT NOT NULL, k TEXT NOT NULL, item TEXT NOT NULL,
  best INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, passed TEXT, last TEXT,
  PRIMARY KEY (user_id, level, k, item));
-- every graded attempt (limit of attempts per lesson and the trainer's view)
CREATE TABLE IF NOT EXISTS course_tries (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, level TEXT NOT NULL, k TEXT NOT NULL, item TEXT NOT NULL,
  created TEXT NOT NULL, score INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS course_tries_user ON course_tries(user_id, level, k, item, created);
-- an admin's documented decision that weeks 1..upto of a level count as complete for one student (audited)
CREATE TABLE IF NOT EXISTS course_override (
  user_id INTEGER NOT NULL, level TEXT NOT NULL, upto INTEGER NOT NULL, by TEXT, at TEXT NOT NULL, note TEXT,
  PRIMARY KEY (user_id, level));
-- the course week a speaking / trainer session belongs to (NULL: the student's next session = next week)
ALTER TABLE slots ADD COLUMN week INTEGER;
