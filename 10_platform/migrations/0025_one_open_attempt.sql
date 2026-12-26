-- One running level exam for each student and level (retest R-02: eight clicks at the same moment opened eight attempts).
-- Copies from before this rule are closed, never deleted (exam_id 0 = closed copy); the newest stays open. The Worker does the same on
-- first use (attemptTable). Rollback: DROP INDEX exam_attempts_one.
UPDATE exam_attempts SET submitted = started, exam_id = 0 WHERE submitted IS NULL AND EXISTS (SELECT 1 FROM exam_attempts n WHERE n.user_id = exam_attempts.user_id AND n.level = exam_attempts.level AND n.submitted IS NULL AND n.id > exam_attempts.id);
CREATE UNIQUE INDEX IF NOT EXISTS exam_attempts_one ON exam_attempts(user_id, level) WHERE submitted IS NULL;
