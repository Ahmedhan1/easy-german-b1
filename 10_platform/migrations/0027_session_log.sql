-- Tasks for one student and the log of held sessions. The worker makes both on first use, but /api/admin/follow reads
-- session_log before that: on a new database the first call answered 503. Rollback: DROP TABLE session_log; DROP TABLE student_tasks;
CREATE TABLE IF NOT EXISTS student_tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, by_id INTEGER, by_name TEXT, title TEXT NOT NULL, note TEXT, go TEXT, due TEXT, done TEXT, answer TEXT, ok TEXT);
CREATE INDEX IF NOT EXISTS student_tasks_user ON student_tasks(user_id, id);
CREATE TABLE IF NOT EXISTS session_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, by_id INTEGER, by_name TEXT, vol TEXT, n INTEGER, slot_id INTEGER, note TEXT);
CREATE INDEX IF NOT EXISTS session_log_user ON session_log(user_id, id);
