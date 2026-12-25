-- indexes for many students: found by the trial with 1000 students and 300 trainers (additive; also created on first admin action)
CREATE INDEX IF NOT EXISTS cert_user ON certificates(user_id);
CREATE INDEX IF NOT EXISTS users_role ON users(role, status);
CREATE INDEX IF NOT EXISTS msg_unseen ON messages(user_id) WHERE sender = 'student' AND seen = 0;
CREATE INDEX IF NOT EXISTS tries_time ON course_tries(user_id, created);
CREATE INDEX IF NOT EXISTS sub_time ON submissions(user_id, created);
