-- The reports to parents that are due: without it every look read all of them.
CREATE INDEX IF NOT EXISTS parent_mail_due ON parent_mail(sent) WHERE ok = 1;
