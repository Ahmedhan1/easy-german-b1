-- Custom SQL migration file, put your code below! ---- Gives every existing account its Better Auth identity. Reads `users`, never changes it; safe to run again.
INSERT INTO auth_user (id, name, email, email_verified, role, created_at, updated_at)
SELECT CAST(id AS TEXT), name,
       CASE WHEN COALESCE(email, '') = '' THEN 'user-' || id || '@accounts.invalid' ELSE lower(email) END,
       COALESCE(email_verified, 0), role,
       CAST(strftime('%s', created) AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000
FROM users WHERE true
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO auth_account (id, account_id, provider_id, user_id, password, source_password, created_at, updated_at)
SELECT 'credential-' || id, CAST(id AS TEXT), 'credential', CAST(id AS TEXT), pass, pass,
       CAST(strftime('%s', created) AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000
FROM users WHERE pass IS NOT NULL
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO auth_account (id, account_id, provider_id, user_id, created_at, updated_at)
SELECT 'google-' || id, google_sub, 'google', CAST(id AS TEXT),
       CAST(strftime('%s', created) AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000
FROM users WHERE google_sub IS NOT NULL
ON CONFLICT DO NOTHING;
