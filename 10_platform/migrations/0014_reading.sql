-- Daily reading (docs/social_reading, milestone 1). Additive only: new tables, nothing existing changes.
-- The Worker creates the same tables on first use (readTables); this file is for review and for a fresh database.
-- NOT applied to production without the owner's approval (RISKS_AND_APPROVALS.md A1).
CREATE TABLE IF NOT EXISTS reading_articles (id INTEGER PRIMARY KEY AUTOINCREMENT, lv TEXT NOT NULL, cat TEXT, title TEXT NOT NULL, summary TEXT, paras TEXT NOT NULL, words TEXT, quiz TEXT, src TEXT, img TEXT, alt TEXT, minutes INTEGER, status TEXT NOT NULL DEFAULT 'draft', published_at TEXT, created TEXT NOT NULL, updated TEXT, by TEXT, checks TEXT, topic TEXT);
CREATE INDEX IF NOT EXISTS reading_live ON reading_articles (status, published_at);
CREATE TABLE IF NOT EXISTS reading_progress (user_id INTEGER NOT NULL, article_id INTEGER NOT NULL, opened TEXT, done TEXT, best INTEGER, tries INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, article_id));
CREATE TABLE IF NOT EXISTS user_vocab (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, lemma TEXT NOT NULL, info TEXT, sentence TEXT, article_id INTEGER, created TEXT NOT NULL, box INTEGER NOT NULL DEFAULT 0, due TEXT, UNIQUE (user_id, lemma));
CREATE INDEX IF NOT EXISTS user_vocab_due ON user_vocab (user_id, due);
CREATE TABLE IF NOT EXISTS xp_events (user_id INTEGER NOT NULL, ev TEXT NOT NULL, pts INTEGER NOT NULL, created TEXT NOT NULL, PRIMARY KEY (user_id, ev));
CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT NOT NULL, ref TEXT, note TEXT, created TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open');
CREATE INDEX IF NOT EXISTS reports_open ON reports (status, id);
-- milestone 3: the pipeline (briefs = facts and source with licence; one automatic run per UTC day)
CREATE TABLE IF NOT EXISTS reading_briefs (id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, topic TEXT NOT NULL, cat TEXT, lv TEXT, facts TEXT NOT NULL, src TEXT, status TEXT NOT NULL DEFAULT 'new', reason TEXT, article_id INTEGER);
CREATE INDEX IF NOT EXISTS reading_briefs_new ON reading_briefs (status, id);
CREATE TABLE IF NOT EXISTS reading_runs (day TEXT PRIMARY KEY, started TEXT NOT NULL, finished TEXT, state TEXT);
