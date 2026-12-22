-- Daily magazine (one topic a day at A1–C1): the bank of finished articles, the topics the automation is writing, one row per
-- published day. Live lessons inside the platform: rooms, visits (minutes and attendance), recordings. Additive only.
ALTER TABLE reading_articles ADD COLUMN pack TEXT;
CREATE INDEX IF NOT EXISTS reading_topic ON reading_articles (topic);
CREATE TABLE IF NOT EXISTS magazine_bank (id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT NOT NULL, lv TEXT NOT NULL, cat TEXT, data TEXT NOT NULL, by TEXT NOT NULL DEFAULT 'editor', status TEXT NOT NULL DEFAULT 'ready', used TEXT, created TEXT NOT NULL, UNIQUE (key, lv));
CREATE TABLE IF NOT EXISTS magazine_topics (key TEXT PRIMARY KEY, title TEXT NOT NULL, ar TEXT, cat TEXT, img TEXT, facts TEXT, src TEXT, status TEXT NOT NULL DEFAULT 'writing', tries INTEGER NOT NULL DEFAULT 0, reason TEXT, created TEXT NOT NULL, updated TEXT);
CREATE TABLE IF NOT EXISTS magazine_days (day TEXT PRIMARY KEY, key TEXT NOT NULL, created TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS service_state (k TEXT PRIMARY KEY, v TEXT, at TEXT);
INSERT OR IGNORE INTO service_state (k, v) VALUES ('tick_key', lower(hex(randomblob(24))));
CREATE TABLE IF NOT EXISTS live_rooms (slot_id INTEGER PRIMARY KEY, meeting TEXT, state TEXT NOT NULL DEFAULT 'new', started TEXT, ended TEXT, note TEXT);
CREATE TABLE IF NOT EXISTS live_visits (id INTEGER PRIMARY KEY AUTOINCREMENT, slot_id INTEGER NOT NULL, who TEXT NOT NULL, name TEXT, joined TEXT NOT NULL, seen TEXT NOT NULL, secs INTEGER NOT NULL DEFAULT 0, UNIQUE (slot_id, who));
CREATE TABLE IF NOT EXISTS live_recs (id INTEGER PRIMARY KEY AUTOINCREMENT, slot_id INTEGER NOT NULL, r2_key TEXT NOT NULL, upload TEXT, parts TEXT NOT NULL DEFAULT '[]', type TEXT, bytes INTEGER NOT NULL DEFAULT 0, secs INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'open', by TEXT, created TEXT NOT NULL, done TEXT);
CREATE INDEX IF NOT EXISTS live_recs_slot ON live_recs (slot_id);
