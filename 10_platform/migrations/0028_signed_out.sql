-- «Sign out everywhere» (SEC-08). The worker adds this column on first use, but the typed schema of the new platform reads it at
-- every sign-in: on a new database the first sign-in answered 500. Production has had the column since SEC-08 was released, so
-- this file is only for new databases (tools/bootstrap_local.py leaves out columns that exist).
-- Rollback: ALTER TABLE users DROP COLUMN signed_out;
ALTER TABLE users ADD COLUMN signed_out TEXT;
