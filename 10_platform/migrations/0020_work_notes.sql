-- the trainer's comments on one exact place of a student's work, and the student's notifications; the Worker creates both on first use
CREATE TABLE IF NOT EXISTS work_notes (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, by_id INTEGER, by_role TEXT, src TEXT NOT NULL, src_id TEXT NOT NULL, part TEXT NOT NULL, a REAL, b REAL, quote TEXT, fix TEXT, body TEXT, audio_key TEXT, title TEXT, seen TEXT, done TEXT);
CREATE INDEX IF NOT EXISTS work_notes_user ON work_notes(user_id, src, src_id);
CREATE TABLE IF NOT EXISTS notices (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, k TEXT NOT NULL, ref TEXT, d TEXT, go TEXT, seen TEXT);
CREATE INDEX IF NOT EXISTS notices_user ON notices(user_id, id);
