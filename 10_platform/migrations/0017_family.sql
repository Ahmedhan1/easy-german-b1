-- Parent accounts and child accounts. Both are ordinary rows in users (role 'student'); these tables say what is different
-- about them. Nothing in the existing tables changes. The worker also creates them on first use.
CREATE TABLE IF NOT EXISTS family_accounts (user_id INTEGER PRIMARY KEY, kind TEXT NOT NULL, login TEXT UNIQUE, age INTEGER, made_by INTEGER, created TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS family_links (parent_id INTEGER NOT NULL, child_id INTEGER NOT NULL, created TEXT NOT NULL, PRIMARY KEY (parent_id, child_id));
CREATE INDEX IF NOT EXISTS family_links_child ON family_links(child_id);
CREATE TABLE IF NOT EXISTS family_codes (hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL UNIQUE, exp INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS family_orders (order_id TEXT PRIMARY KEY, parent_id INTEGER NOT NULL);
