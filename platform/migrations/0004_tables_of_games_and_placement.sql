-- The existing Worker creates these tables when somebody first needs them; a new or a restored database has none of them.
CREATE TABLE IF NOT EXISTS placement_runs (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, sid TEXT NOT NULL UNIQUE, level TEXT, label TEXT, scores TEXT, goal TEXT, lang TEXT, country TEXT, mobile INTEGER NOT NULL DEFAULT 0, minutes INTEGER, user_id INTEGER, lead_id INTEGER);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS placement_runs_at ON placement_runs(at);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS arcade_runs (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, game TEXT NOT NULL, chapter TEXT NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL, status TEXT NOT NULL, created TEXT NOT NULL, updated TEXT NOT NULL, ver INTEGER DEFAULT 0, state TEXT, idem TEXT NOT NULL, srv TEXT);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS arcade_runs_idem ON arcade_runs(user_id, idem);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS arcade_runs_user ON arcade_runs(user_id, game, chapter);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS arcade_daily (user_id INTEGER NOT NULL, day TEXT NOT NULL, allowance INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0, plan TEXT, updated TEXT, PRIMARY KEY (user_id, day));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS arcade_trial (user_id INTEGER PRIMARY KEY, game TEXT NOT NULL, chapter TEXT NOT NULL, started TEXT NOT NULL, expires TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS arcade_best (user_id INTEGER NOT NULL, game TEXT NOT NULL, chapter TEXT NOT NULL, best INTEGER NOT NULL, secs INTEGER, week TEXT NOT NULL, week_best INTEGER NOT NULL, week_secs INTEGER, updated TEXT NOT NULL, PRIMARY KEY (user_id, game, chapter));
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS arcade_best_week ON arcade_best(game, week);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS life_state (user_id INTEGER PRIMARY KEY, ver INTEGER NOT NULL DEFAULT 0, state TEXT NOT NULL, updated TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS life_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, idem TEXT NOT NULL, ep TEXT, beat TEXT, act TEXT, delta TEXT, at TEXT NOT NULL);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS life_log_idem ON life_log(user_id, idem);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS l60_state (user_id INTEGER PRIMARY KEY, ver INTEGER NOT NULL DEFAULT 0, state TEXT NOT NULL, updated TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS l60_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, idem TEXT NOT NULL, ep TEXT, beat TEXT, act TEXT, delta TEXT, at TEXT NOT NULL);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS l60_log_idem ON l60_log(user_id, idem);
