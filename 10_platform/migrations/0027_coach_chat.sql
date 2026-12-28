-- What a student asks the chat assistant and its answer (a = NULL: no answer came), read by the trainer in «see as this student».
-- The worker also creates the table on first use. Rollback: DROP TABLE coach_chat.
CREATE TABLE IF NOT EXISTS coach_chat (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, q TEXT NOT NULL, a TEXT);
CREATE INDEX IF NOT EXISTS coach_chat_user ON coach_chat(user_id, at);
