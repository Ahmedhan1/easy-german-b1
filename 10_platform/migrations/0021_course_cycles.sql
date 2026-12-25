-- a level that a student starts again from the first day; the old work is kept (additive, also created on first use)
CREATE TABLE IF NOT EXISTS course_cycles (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, level TEXT NOT NULL, since TEXT NOT NULL, by TEXT, lic_key TEXT, data TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS course_cycles_user ON course_cycles(user_id, level, since);
