-- The existing Worker creates these tables when somebody first needs them; a database can therefore have them already.
CREATE TABLE IF NOT EXISTS coach_chat (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, q TEXT NOT NULL, a TEXT);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS coach_chat_user ON coach_chat(user_id, at);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS official_results (user_id INTEGER NOT NULL, level TEXT NOT NULL, inst TEXT NOT NULL, day TEXT NOT NULL, score INTEGER, passed INTEGER NOT NULL, at TEXT NOT NULL, PRIMARY KEY (user_id, level, day));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS parent_links (user_id INTEGER PRIMARY KEY, hash TEXT NOT NULL UNIQUE, created TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS parent_mail (user_id INTEGER PRIMARY KEY, mail TEXT NOT NULL, lang TEXT NOT NULL, ok INTEGER NOT NULL DEFAULT 0, sent TEXT, created TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS parent_notes (user_id INTEGER PRIMARY KEY, note TEXT NOT NULL, at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS book_sync_fail (user_id INTEGER PRIMARY KEY, at TEXT NOT NULL, error TEXT);
