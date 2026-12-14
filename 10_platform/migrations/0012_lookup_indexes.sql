-- Lookup indexes for login, registration, Google sign-in, the mail cap and audio files (QA-DB-01).
-- Why: users_email / users_phone are PARTIAL unique indexes (WHERE email <> ''), and SQLite only uses a partial index when
-- it can prove the query's WHERE implies the index's WHERE. `email = ?1` does not prove `email <> ''`, so every login,
-- registration and Google sign-in read the whole users table (EXPLAIN QUERY PLAN: SCAN users). D1 bills rows read, and
-- with 10,000 students each login would read 10,000 rows.
-- Additive only: no table, column or row changes; the unique partial indexes stay and keep enforcing uniqueness.
-- Rollback: DROP INDEX for each name below (nothing else depends on them).
CREATE INDEX IF NOT EXISTS users_email_lookup ON users(email);
CREATE INDEX IF NOT EXISTS users_phone_lookup ON users(phone);
CREATE INDEX IF NOT EXISTS users_google_sub ON users(google_sub);
CREATE INDEX IF NOT EXISTS mail_log_created ON mail_log(created);
CREATE INDEX IF NOT EXISTS sub_audio_key ON submissions(audio_key);
CREATE INDEX IF NOT EXISTS bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS bookings_slot ON bookings(slot_id);
