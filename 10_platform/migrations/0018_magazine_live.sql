-- Daily magazine (one topic a day at A1–C1): the bank of finished articles, the topics the automation is writing, one row per
-- published day. Live lessons (Google Meet, Teams or Zoom, run from the platform): who holds a session, when it was opened, who came in, notes. Additive only.
ALTER TABLE reading_articles ADD COLUMN pack TEXT;
CREATE INDEX IF NOT EXISTS reading_topic ON reading_articles (topic);
CREATE INDEX IF NOT EXISTS reading_progress_opened ON reading_progress (opened);
CREATE TABLE IF NOT EXISTS magazine_bank (id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT NOT NULL, lv TEXT NOT NULL, cat TEXT, data TEXT NOT NULL, by TEXT NOT NULL DEFAULT 'editor', status TEXT NOT NULL DEFAULT 'ready', used TEXT, created TEXT NOT NULL, UNIQUE (key, lv));
CREATE TABLE IF NOT EXISTS magazine_topics (key TEXT PRIMARY KEY, title TEXT NOT NULL, ar TEXT, cat TEXT, img TEXT, facts TEXT, src TEXT, status TEXT NOT NULL DEFAULT 'writing', tries INTEGER NOT NULL DEFAULT 0, reason TEXT, created TEXT NOT NULL, updated TEXT);
CREATE TABLE IF NOT EXISTS magazine_days (day TEXT PRIMARY KEY, key TEXT NOT NULL, created TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS service_state (k TEXT PRIMARY KEY, v TEXT, at TEXT);
INSERT OR IGNORE INTO service_state (k, v) VALUES ('tick_key', lower(hex(randomblob(24))));
ALTER TABLE slots ADD COLUMN host INTEGER;
CREATE TABLE IF NOT EXISTS live_rooms (slot_id INTEGER PRIMARY KEY, started TEXT, reminded TEXT, note TEXT, rec_url TEXT);
CREATE TABLE IF NOT EXISTS live_visits (slot_id INTEGER NOT NULL, user_id INTEGER NOT NULL, joined TEXT NOT NULL, PRIMARY KEY (slot_id, user_id));
