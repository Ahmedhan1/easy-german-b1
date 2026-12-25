-- a trainer's own times (fixed hours, days off), sessions fixed for one student, messages with voice, topic and state (additive)
CREATE TABLE IF NOT EXISTS avail_rules (id INTEGER PRIMARY KEY AUTOINCREMENT, host INTEGER NOT NULL, dow INTEGER NOT NULL, hm TEXT NOT NULL, minutes INTEGER NOT NULL DEFAULT 45, capacity INTEGER NOT NULL DEFAULT 1, level TEXT, title TEXT, created TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS avail_rules_host ON avail_rules(host, dow);
CREATE TABLE IF NOT EXISTS avail_off (id INTEGER PRIMARY KEY AUTOINCREMENT, host INTEGER NOT NULL, from_day TEXT NOT NULL, to_day TEXT NOT NULL, at TEXT, note TEXT, created TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS avail_off_host ON avail_off(host, to_day);
ALTER TABLE slots ADD COLUMN rule_id INTEGER;
ALTER TABLE slots ADD COLUMN only_user INTEGER;
ALTER TABLE slots ADD COLUMN own INTEGER;
CREATE INDEX IF NOT EXISTS slots_host ON slots(host, starts_at);
ALTER TABLE messages ADD COLUMN audio_key TEXT;
ALTER TABLE messages ADD COLUMN topic TEXT;
ALTER TABLE messages ADD COLUMN solved TEXT;
ALTER TABLE messages ADD COLUMN voice_gone INTEGER;
-- the place of a question in the lesson or book, the message it answers (created by the site since 0020 on first use)
ALTER TABLE messages ADD COLUMN re INTEGER;
ALTER TABLE messages ADD COLUMN go TEXT;
ALTER TABLE messages ADD COLUMN q TEXT;
CREATE INDEX IF NOT EXISTS messages_voice ON messages(created) WHERE audio_key IS NOT NULL;
