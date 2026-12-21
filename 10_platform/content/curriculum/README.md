# Authoring a level manifest

Keep unpublished content in an approved private workspace. This directory documents the schema and is outside the Pages assets root. The validation tool works on author-provided JSON without requesting an AI service or changing learner access.

A manifest specifies one CEFR level and an array of activities. Each activity needs a stable ID, numbered version, level, week, skill, measurable objective, estimated minutes, required flag, prerequisite IDs, grading mode, pass threshold, provenance and remediation. Skills include grammar, pronunciation, vocabulary, reading, listening, speaking, writing and assessment. Grading is automatic, by a trainer or an acknowledgement. For a scored activity use a threshold from 80 through 100. For acknowledgements use null. The author supplies source, rights status and reviewer in a provenance object. Draft rights are allowed while authoring. Setting ready_for_release requires approved rights on every activity.

Run `python3 tools/validate_curriculum.py /path/to/private-manifest.json` from 10_platform. The validator rejects cycle, duplicate, cross-level and optional prerequisite problems. Academic reviewers still validate language, answer evidence, rubrics, accessible alternatives and rights. Existing IDs, enrollments and book grants remain authoritative until an approved mapping and release.
