-- Structure of the production database (no rows), read on 2026-12-27. Staging, tests and the Drizzle schema start from this file.
CREATE TABLE activity (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, items TEXT NOT NULL);
CREATE TABLE arcade_best (user_id INTEGER NOT NULL, game TEXT NOT NULL, chapter TEXT NOT NULL, best INTEGER NOT NULL, secs INTEGER, week TEXT NOT NULL, week_best INTEGER NOT NULL, week_secs INTEGER, updated TEXT NOT NULL, PRIMARY KEY (user_id, game, chapter));
CREATE TABLE arcade_daily (user_id INTEGER NOT NULL, day TEXT NOT NULL, allowance INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0, plan TEXT, updated TEXT, PRIMARY KEY (user_id, day));
CREATE TABLE arcade_runs (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, game TEXT NOT NULL, chapter TEXT NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL, status TEXT NOT NULL, created TEXT NOT NULL, updated TEXT NOT NULL, ver INTEGER DEFAULT 0, state TEXT, idem TEXT NOT NULL, srv TEXT);
CREATE TABLE arcade_trial (user_id INTEGER PRIMARY KEY, game TEXT NOT NULL, chapter TEXT NOT NULL, started TEXT NOT NULL, expires TEXT NOT NULL);
CREATE TABLE assignments (id INTEGER PRIMARY KEY AUTOINCREMENT, level TEXT NOT NULL, sort INTEGER DEFAULT 0, title TEXT NOT NULL, task TEXT NOT NULL, kind TEXT DEFAULT 'both', due_days INTEGER DEFAULT 7, active INTEGER DEFAULT 1, week INTEGER, skill TEXT, model TEXT, ref TEXT, required INTEGER DEFAULT 1, src TEXT);
CREATE TABLE audit (id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, actor TEXT, action TEXT NOT NULL, target TEXT, detail TEXT);
CREATE TABLE avail_off (id INTEGER PRIMARY KEY AUTOINCREMENT, host INTEGER NOT NULL, from_day TEXT NOT NULL, to_day TEXT NOT NULL, at TEXT, note TEXT, created TEXT NOT NULL);
CREATE TABLE avail_rules (id INTEGER PRIMARY KEY AUTOINCREMENT, host INTEGER NOT NULL, dow INTEGER NOT NULL, hm TEXT NOT NULL, minutes INTEGER NOT NULL DEFAULT 45, capacity INTEGER NOT NULL DEFAULT 1, level TEXT, title TEXT, created TEXT NOT NULL);
CREATE TABLE book_progress (
  lic_key TEXT NOT NULL, band INTEGER NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL,
  PRIMARY KEY (lic_key, band)
);
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT, slot_id INTEGER NOT NULL, created TEXT NOT NULL,
  name TEXT, phone TEXT, note TEXT, status TEXT DEFAULT 'booked'
, user_id INTEGER, attended INTEGER DEFAULT 0);
CREATE TABLE certificates (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, level TEXT NOT NULL, name TEXT NOT NULL, score INTEGER, issued TEXT NOT NULL, type TEXT DEFAULT 'exam', detail TEXT, first_name TEXT, last_name TEXT, birth_date TEXT, birth_place TEXT);
CREATE TABLE course_cycles (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, level TEXT NOT NULL, since TEXT NOT NULL, by TEXT, lic_key TEXT, data TEXT NOT NULL);
CREATE TABLE course_override (user_id INTEGER NOT NULL, level TEXT NOT NULL, upto INTEGER NOT NULL, by TEXT, at TEXT NOT NULL, note TEXT, PRIMARY KEY (user_id, level));
CREATE TABLE course_progress (user_id INTEGER NOT NULL, level TEXT NOT NULL, k TEXT NOT NULL, item TEXT NOT NULL, best INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, passed TEXT, last TEXT, PRIMARY KEY (user_id, level, k, item));
CREATE TABLE course_tries (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, level TEXT NOT NULL, k TEXT NOT NULL, item TEXT NOT NULL, created TEXT NOT NULL, score INTEGER NOT NULL);
CREATE TABLE downloads (user_id INTEGER NOT NULL, file_id INTEGER NOT NULL, n INTEGER DEFAULT 0, last TEXT, PRIMARY KEY (user_id, file_id));
CREATE TABLE email_tokens (
  hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, kind TEXT NOT NULL, email TEXT, created TEXT NOT NULL, expires TEXT NOT NULL, used TEXT
);
CREATE TABLE enrollments (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, package TEXT,
  levels TEXT NOT NULL, current_level TEXT, start TEXT NOT NULL, end TEXT, sessions_total INTEGER DEFAULT 12, status TEXT DEFAULT 'active'
);
CREATE TABLE exam_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, level TEXT NOT NULL, started TEXT NOT NULL, deadline TEXT NOT NULL, submitted TEXT, exam_id INTEGER);
CREATE TABLE exams (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, level TEXT NOT NULL, created TEXT NOT NULL, score INTEGER, detail TEXT, passed INTEGER DEFAULT 0);
CREATE TABLE family_accounts (user_id INTEGER PRIMARY KEY, kind TEXT NOT NULL, login TEXT UNIQUE, age INTEGER, made_by INTEGER, created TEXT NOT NULL);
CREATE TABLE family_codes (hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL UNIQUE, exp INTEGER NOT NULL);
CREATE TABLE family_links (parent_id INTEGER NOT NULL, child_id INTEGER NOT NULL, created TEXT NOT NULL, PRIMARY KEY (parent_id, child_id));
CREATE TABLE family_orders (order_id TEXT PRIMARY KEY, parent_id INTEGER NOT NULL);
CREATE TABLE files (id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, level TEXT NOT NULL, title TEXT NOT NULL, r2_key TEXT NOT NULL, size INTEGER);
CREATE TABLE hits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL);
CREATE TABLE l60_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, idem TEXT NOT NULL, ep TEXT, beat TEXT, act TEXT, delta TEXT, at TEXT NOT NULL);
CREATE TABLE l60_state (user_id INTEGER PRIMARY KEY, ver INTEGER NOT NULL DEFAULT 0, state TEXT NOT NULL, updated TEXT NOT NULL);
CREATE TABLE leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, name TEXT, phone TEXT, email TEXT,
  goal TEXT, level TEXT, scores TEXT, detail TEXT, writing TEXT, speaking_key TEXT,
  package TEXT, status TEXT DEFAULT 'new', note TEXT DEFAULT ''
, ai TEXT, trial_until TEXT, lang TEXT, user_id INTEGER, review TEXT DEFAULT 'pending', final TEXT, cert_id TEXT, reviewed_at TEXT, country TEXT, city TEXT);
CREATE TABLE learn_progress (user_id INTEGER PRIMARY KEY, data TEXT NOT NULL, summary TEXT, updated INTEGER NOT NULL);
CREATE TABLE life_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, idem TEXT NOT NULL, ep TEXT, beat TEXT, act TEXT, delta TEXT, at TEXT NOT NULL);
CREATE TABLE life_state (user_id INTEGER PRIMARY KEY, ver INTEGER NOT NULL DEFAULT 0, state TEXT NOT NULL, updated TEXT NOT NULL);
CREATE TABLE live_rooms (slot_id INTEGER PRIMARY KEY, started TEXT, reminded TEXT, note TEXT, rec_url TEXT);
CREATE TABLE live_visits (slot_id INTEGER NOT NULL, user_id INTEGER NOT NULL, joined TEXT NOT NULL, PRIMARY KEY (slot_id, user_id));
CREATE TABLE magazine_bank (id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT NOT NULL, lv TEXT NOT NULL, cat TEXT, data TEXT NOT NULL, by TEXT NOT NULL DEFAULT 'editor', status TEXT NOT NULL DEFAULT 'ready', used TEXT, created TEXT NOT NULL, UNIQUE (key, lv));
CREATE TABLE magazine_days (day TEXT PRIMARY KEY, key TEXT NOT NULL, created TEXT NOT NULL);
CREATE TABLE magazine_topics (key TEXT PRIMARY KEY, title TEXT NOT NULL, ar TEXT, cat TEXT, img TEXT, facts TEXT, src TEXT, status TEXT NOT NULL DEFAULT 'writing', tries INTEGER NOT NULL DEFAULT 0, reason TEXT, created TEXT NOT NULL, updated TEXT);
CREATE TABLE mail_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, to_addr TEXT, kind TEXT, provider TEXT, status TEXT, error TEXT, body TEXT
);
CREATE TABLE messages (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, sender TEXT NOT NULL, body TEXT NOT NULL, seen INTEGER DEFAULT 0, re INTEGER, go TEXT, q TEXT, audio_key TEXT, topic TEXT, solved TEXT, voice_gone INTEGER);
CREATE TABLE notices (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, k TEXT NOT NULL, ref TEXT, d TEXT, go TEXT, seen TEXT);
CREATE TABLE packages (
  id TEXT PRIMARY KEY, sort INTEGER DEFAULT 0, name TEXT NOT NULL, tagline TEXT DEFAULT '',
  price_old INTEGER DEFAULT 0, price_new INTEGER DEFAULT 0, duration TEXT DEFAULT '',
  features TEXT DEFAULT '[]', highlight INTEGER DEFAULT 0, active INTEGER DEFAULT 1
);
CREATE TABLE packages2 (id TEXT PRIMARY KEY, sort INTEGER DEFAULT 0, data TEXT NOT NULL, active INTEGER DEFAULT 1);
CREATE TABLE pdf_grants (user_id INTEGER NOT NULL, band INTEGER NOT NULL, order_id TEXT, created TEXT NOT NULL, downloads INTEGER DEFAULT 0, last_dl TEXT, PRIMARY KEY (user_id, band));
CREATE TABLE placement_runs (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, sid TEXT NOT NULL UNIQUE, level TEXT, label TEXT, scores TEXT, goal TEXT, lang TEXT, country TEXT, mobile INTEGER NOT NULL DEFAULT 0, minutes INTEGER, user_id INTEGER, lead_id INTEGER);
CREATE TABLE points (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, pts INTEGER NOT NULL, reason TEXT);
CREATE TABLE questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, name TEXT, phone TEXT, topic TEXT,
  message TEXT, status TEXT DEFAULT 'new', answer TEXT DEFAULT ''
);
CREATE TABLE reading_articles (id INTEGER PRIMARY KEY AUTOINCREMENT, lv TEXT NOT NULL, cat TEXT, title TEXT NOT NULL, summary TEXT, paras TEXT NOT NULL, words TEXT, quiz TEXT, src TEXT, img TEXT, alt TEXT, minutes INTEGER, status TEXT NOT NULL DEFAULT 'draft', published_at TEXT, created TEXT NOT NULL, updated TEXT, by TEXT, checks TEXT, topic TEXT, pack TEXT);
CREATE TABLE reading_briefs (id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, topic TEXT NOT NULL, cat TEXT, lv TEXT, facts TEXT NOT NULL, src TEXT, status TEXT NOT NULL DEFAULT 'new', reason TEXT, article_id INTEGER);
CREATE TABLE reading_progress (user_id INTEGER NOT NULL, article_id INTEGER NOT NULL, opened TEXT, done TEXT, best INTEGER, tries INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, article_id));
CREATE TABLE reading_runs (day TEXT PRIMARY KEY, started TEXT NOT NULL, finished TEXT, state TEXT);
CREATE TABLE reports (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT NOT NULL, ref TEXT, note TEXT, created TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open');
CREATE TABLE service_state (k TEXT PRIMARY KEY, v TEXT, at TEXT);
CREATE TABLE session_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, by_id INTEGER, by_name TEXT, vol TEXT, n INTEGER, slot_id INTEGER, note TEXT);
CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE shop_orders (id TEXT PRIMARY KEY, created TEXT NOT NULL, user_id INTEGER NOT NULL, name TEXT, phone TEXT, email TEXT, items TEXT NOT NULL, bands TEXT NOT NULL, total INTEGER NOT NULL, currency TEXT, method TEXT, status TEXT NOT NULL DEFAULT 'awaiting_payment', receipt_key TEXT, payer_ref TEXT, paid_at TEXT, note TEXT, admin_note TEXT, decided_at TEXT, decided_by TEXT);
CREATE TABLE slots (
  id INTEGER PRIMARY KEY AUTOINCREMENT, starts_at TEXT NOT NULL, minutes INTEGER DEFAULT 20,
  kind TEXT DEFAULT 'consult', capacity INTEGER DEFAULT 1, booked INTEGER DEFAULT 0
, level TEXT, title TEXT, link TEXT, week INTEGER, host INTEGER, rule_id INTEGER, only_user INTEGER, own INTEGER);
CREATE TABLE step_ok (user_id INTEGER NOT NULL, v TEXT NOT NULL, q TEXT NOT NULL, n INTEGER, by_id INTEGER, by_name TEXT, at TEXT NOT NULL, PRIMARY KEY (user_id, v, q));
CREATE TABLE student_tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, by_id INTEGER, by_name TEXT, title TEXT NOT NULL, note TEXT, go TEXT, due TEXT, done TEXT, answer TEXT, ok TEXT);
CREATE TABLE student_work (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, at TEXT NOT NULL, k TEXT NOT NULL, lv TEXT, item TEXT, score INTEGER, data TEXT NOT NULL);
CREATE TABLE submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, assignment_id INTEGER NOT NULL, created TEXT NOT NULL,
  text TEXT, audio_key TEXT, ai TEXT, late INTEGER DEFAULT 0, grade INTEGER, feedback TEXT, status TEXT DEFAULT 'submitted', reviewed TEXT
, request_id TEXT, request_hash TEXT, award INTEGER NOT NULL DEFAULT 0);
CREATE TABLE user_vocab (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, lemma TEXT NOT NULL, info TEXT, sentence TEXT, article_id INTEGER, created TEXT NOT NULL, box INTEGER NOT NULL DEFAULT 0, due TEXT, UNIQUE (user_id, lemma));
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'student',
  name TEXT NOT NULL, phone TEXT, email TEXT, pass TEXT, google_sub TEXT, lang TEXT DEFAULT 'ar',
  status TEXT DEFAULT 'pending', trainer_id INTEGER, lic_key TEXT, note TEXT DEFAULT '', last_seen TEXT
, first_name TEXT, last_name TEXT, birth_date TEXT, birth_place TEXT, country TEXT, city TEXT, email_verified INTEGER DEFAULT 0, pw_changed TEXT, is_test INTEGER DEFAULT 0, signed_out TEXT);
CREATE TABLE work_notes (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, created TEXT NOT NULL, by_id INTEGER, by_role TEXT, src TEXT NOT NULL, src_id TEXT NOT NULL, part TEXT NOT NULL, a REAL, b REAL, quote TEXT, fix TEXT, body TEXT, audio_key TEXT, title TEXT, seen TEXT, done TEXT);
CREATE TABLE xp_events (user_id INTEGER NOT NULL, ev TEXT NOT NULL, pts INTEGER NOT NULL, created TEXT NOT NULL, PRIMARY KEY (user_id, ev));

CREATE INDEX activity_user ON activity(user_id, at);
CREATE INDEX arcade_best_week ON arcade_best(game, week);
CREATE UNIQUE INDEX arcade_runs_idem ON arcade_runs(user_id, idem);
CREATE INDEX arcade_runs_user ON arcade_runs(user_id, game, chapter);
CREATE INDEX asg_level ON assignments(level, sort, id);
CREATE UNIQUE INDEX asg_plan ON assignments(level, ref) WHERE src = 'plan';
CREATE INDEX avail_off_host ON avail_off(host, to_day);
CREATE INDEX avail_rules_host ON avail_rules(host, dow);
CREATE INDEX bookings_slot ON bookings(slot_id);
CREATE INDEX bookings_user ON bookings(user_id);
CREATE INDEX cert_user ON certificates(user_id);
CREATE INDEX course_cycles_user ON course_cycles(user_id, level, since);
CREATE INDEX course_tries_user ON course_tries(user_id, level, k, item, created);
CREATE INDEX email_tokens_user ON email_tokens(user_id, kind);
CREATE INDEX enr_user ON enrollments(user_id);
CREATE INDEX exam_attempts_open ON exam_attempts(user_id, level, submitted);
CREATE INDEX exams_user ON exams(user_id);
CREATE INDEX family_links_child ON family_links(child_id);
CREATE UNIQUE INDEX l60_log_idem ON l60_log(user_id, idem);
CREATE INDEX leads_created ON leads(created);
CREATE INDEX leads_phone ON leads(phone);
CREATE INDEX leads_user ON leads(user_id);
CREATE UNIQUE INDEX life_log_idem ON life_log(user_id, idem);
CREATE INDEX mail_log_created ON mail_log(created);
CREATE INDEX messages_voice ON messages(created) WHERE audio_key IS NOT NULL;
CREATE INDEX msg_unseen ON messages(user_id) WHERE sender = 'student' AND seen = 0;
CREATE INDEX msg_user ON messages(user_id);
CREATE INDEX notices_user ON notices(user_id, id);
CREATE INDEX placement_runs_at ON placement_runs(at);
CREATE INDEX pts_created ON points(created);
CREATE INDEX pts_user ON points(user_id);
CREATE INDEX reading_briefs_new ON reading_briefs (status, id);
CREATE INDEX reading_live ON reading_articles (status, published_at);
CREATE INDEX reading_progress_opened ON reading_progress (opened);
CREATE INDEX reading_topic ON reading_articles (topic);
CREATE INDEX reports_open ON reports (status, id);
CREATE INDEX session_log_user ON session_log(user_id, id);
CREATE INDEX shop_orders_status ON shop_orders(status);
CREATE INDEX shop_orders_user ON shop_orders(user_id);
CREATE INDEX slots_host ON slots(host, starts_at);
CREATE INDEX slots_start ON slots(starts_at);
CREATE INDEX student_tasks_user ON student_tasks(user_id, id);
CREATE INDEX student_work_user ON student_work(user_id, at);
CREATE INDEX sub_audio_key ON submissions(audio_key);
CREATE INDEX sub_status ON submissions(status);
CREATE INDEX sub_time ON submissions(user_id, created);
CREATE INDEX sub_user ON submissions(user_id);
CREATE UNIQUE INDEX submission_request ON submissions(user_id, request_id) WHERE request_id IS NOT NULL;
CREATE INDEX tries_time ON course_tries(user_id, created);
CREATE INDEX user_vocab_due ON user_vocab (user_id, due);
CREATE UNIQUE INDEX users_email ON users(email) WHERE email IS NOT NULL AND email <> '';
CREATE INDEX users_email_lookup ON users(email);
CREATE INDEX users_google_sub ON users(google_sub);
CREATE UNIQUE INDEX users_phone ON users(phone) WHERE phone IS NOT NULL AND phone <> '';
CREATE INDEX users_phone_lookup ON users(phone);
CREATE INDEX users_role ON users(role, status);
CREATE INDEX users_trainer ON users(trainer_id);
CREATE INDEX work_notes_user ON work_notes(user_id, src, src_id);
