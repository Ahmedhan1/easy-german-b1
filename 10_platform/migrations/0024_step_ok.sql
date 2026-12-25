-- what the team allowed one student: a step of the plan counted as done (q = its key), or days opened ahead of time (q = 'reach', n = the last one) (additive)
CREATE TABLE IF NOT EXISTS step_ok (user_id INTEGER NOT NULL, v TEXT NOT NULL, q TEXT NOT NULL, n INTEGER, by_id INTEGER, by_name TEXT, at TEXT NOT NULL, PRIMARY KEY (user_id, v, q));
