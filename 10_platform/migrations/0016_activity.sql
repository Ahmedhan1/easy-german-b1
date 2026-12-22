-- What a student did and when (trainer follow-up). The worker also creates the table on first use.
CREATE TABLE IF NOT EXISTS activity (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, items TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS activity_user ON activity(user_id, at);
