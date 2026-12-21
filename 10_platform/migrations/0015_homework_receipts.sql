-- Apply to an isolated fixture for verification. Production requires owner approval.
ALTER TABLE submissions ADD COLUMN request_id TEXT;
ALTER TABLE submissions ADD COLUMN request_hash TEXT;
ALTER TABLE submissions ADD COLUMN award INTEGER NOT NULL DEFAULT 0;
CREATE UNIQUE INDEX IF NOT EXISTS submission_request ON submissions(user_id, request_id) WHERE request_id IS NOT NULL;
