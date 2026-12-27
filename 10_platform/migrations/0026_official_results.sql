-- Results of official exams (Goethe, telc, …) told by the students themselves, to compare them with the results on the platform (audit R-19).
-- The worker also creates the table on first use. Rollback: DROP TABLE official_results.
CREATE TABLE IF NOT EXISTS official_results (user_id INTEGER NOT NULL, level TEXT NOT NULL, inst TEXT NOT NULL, day TEXT NOT NULL, score INTEGER, passed INTEGER NOT NULL, at TEXT NOT NULL, PRIMARY KEY (user_id, level, day));
