-- what a student answered or wrote in an exercise; the Worker creates the table itself on first use
CREATE TABLE IF NOT EXISTS student_work (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, k TEXT NOT NULL, lv TEXT, item TEXT, score INTEGER, data TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS student_work_user ON student_work(user_id, at);
