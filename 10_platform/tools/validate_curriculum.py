#!/usr/bin/env python3
"""Validate a private curriculum authoring manifest. This tool never publishes assets."""
import argparse
import json
from pathlib import Path

LEVELS = ("A1", "A2", "B1", "B2", "C1")
SKILLS = {"grammar", "vocabulary", "reading", "listening", "speaking", "writing", "pronunciation", "assessment"}
GRADERS = {"auto", "trainer", "acknowledgement"}
FIELDS = ("id", "version", "level", "week", "skill", "objective", "minutes", "required",
          "prerequisites", "grading", "pass_threshold", "provenance", "remediation")


def validate(document):
    if not isinstance(document, dict) or document.get("level") not in LEVELS:
        return ["manifest level must be A1, A2, B1, B2 or C1"]
    records = document.get("activities")
    if not isinstance(records, list) or not records:
        return ["activities must be a nonempty list"]
    errors, by_id, graph = [], {}, {}
    for index, row in enumerate(records, 1):
        if not isinstance(row, dict):
            errors.append(f"activity {index} must be an object")
            continue
        missing = set(FIELDS) - row.keys()
        if missing:
            errors.append(f"activity {index} missing {', '.join(sorted(missing))}")
            continue
        key = row["id"]
        if not isinstance(key, str) or not key.strip() or key in by_id:
            errors.append(f"activity {index} needs a unique ID")
            continue
        by_id[key] = row
        if row["level"] != document["level"]:
            errors.append(f"{key}: level differs from the manifest")
        for field in ("version", "week", "minutes"):
            if type(row[field]) is not int or row[field] < 1:
                errors.append(f"{key}: {field} must be a positive integer")
        if not isinstance(row["skill"],str) or row["skill"] not in SKILLS or not isinstance(row["grading"],str) or row["grading"] not in GRADERS:
            errors.append(f"{key}: unknown skill or grading type")
        if not isinstance(row["required"], bool):
            errors.append(f"{key}: required must be true or false")
        threshold = row["pass_threshold"]
        if row["grading"] == "acknowledgement":
            if threshold is not None:
                errors.append(f"{key}: acknowledgement must have a null threshold")
        elif type(threshold) is not int or not 80 <= threshold <= 100:
            errors.append(f"{key}: graded threshold must be 80 to 100")
        for field in ("objective", "remediation"):
            if not isinstance(row[field], str) or not row[field].strip():
                errors.append(f"{key}: {field} is required")
        rights = row["provenance"]
        if not isinstance(rights, dict) or not all(
            isinstance(rights.get(k), str) and rights[k].strip()
            for k in ("source", "rights_status", "reviewer")
        ):
            errors.append(f"{key}: source, rights status and reviewer are required")
        elif document.get("ready_for_release") and rights["rights_status"] != "approved":
            errors.append(f"{key}: release requires approved rights")
        deps = row["prerequisites"]
        if not isinstance(deps, list) or any(not isinstance(d, str) for d in deps):
            errors.append(f"{key}: prerequisites must contain IDs")
        else:
            graph[key] = deps

    for key, deps in graph.items():
        for dep in deps:
            if dep not in by_id:
                errors.append(f"{key}: unknown prerequisite {dep}")
            elif by_id[key]["required"] is True and by_id[dep]["required"] is False:
                errors.append(f"{key}: required activity depends on optional activity {dep}")

    pending = set(graph)
    while pending:
        roots = {key for key in pending if pending.isdisjoint(graph[key])}
        if not roots:
            errors.append("prerequisite graph contains a cycle")
            break
        pending -= roots
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path)
    args = parser.parse_args()
    try:
        errors = validate(json.loads(args.manifest.read_text(encoding="utf-8")))
    except (OSError, ValueError, TypeError) as error:
        errors = [str(error)]
    for error in errors:
        print(error)
    if not errors:
        print("Curriculum manifest valid")
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
