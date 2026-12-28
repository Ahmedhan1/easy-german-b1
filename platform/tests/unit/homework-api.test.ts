import { describe, it } from "vitest";
import { ago, LEVELS, prepareCourse, randomNumbers, STUDY_TABLES, subscribe, workIn } from "./study";
import { ask, change, compareWorkers, EVERYBODY, type Json, PAYING, PREVIEW } from "./two-workers";

/** The homework of a level looks the same as with the existing Worker: marks, locks, reviews, history. */
compareWorkers({ tables: [...STUDY_TABLES, "work_notes"], prepare: prepareCourse });

const list = (user = PAYING) => ask("/api/me/assignments", { user });

describe("the homework list", () => {
  it("is the same for every account", async () => {
    for (const user of EVERYBODY) await list(user);
    await ask("/api/me/assignments");
  });

  it("is the same at every level, with work or without", async () => {
    const random = randomNumbers(21);
    for (const level of LEVELS) {
      for (const share of [0, 0.4, 1]) {
        for (const table of ["submissions", "course_progress", "course_tries"]) await change(`DELETE FROM ${table}`);
        await subscribe("komplett", LEVELS, level, 33, 12);
        await workIn(level, share, random);
        await list();
        await change(
          "INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (?, ?, 'gram', 'x', ?, 90)",
          ...[PAYING, level, ago(17)],
        );
        await list();
      }
    }
    await subscribe("kids", ["A1"], "A1", 5);
    await list();
    await subscribe("a1", ["A1"], "", 5);
    await list();
  });

  it("cleans older reviews of the assistant and shows notes and history", async () => {
    await subscribe("a1", ["A1"], "A1", 20);
    const text =
      "Liebe Anna, ich komme weil ich habe Zeit. Ich bin gegangen nach Hause. Der Frau ist nett. Wenn du kommst essen wir.";
    const fix = (original: string, corrected: string, explanation = "Regel") => ({ original, corrected, explanation });
    const corrections = [
      fix("komme weil", "komme, weil"),
      fix("Der Frau", "Die Frau"),
      fix("Der Frau ist", "Die Frau ist"),
      fix("gegangen nach Hause", "nach Hause gegangen"),
      fix("nett", "freundlich"),
      fix("Anna", "[Name]"),
      fix("Zeit", "zeit"),
      fix("habe Zeit", "Zeit habe", "klingt besser"),
      fix("nie geschrieben", "x"),
      null,
      5,
    ];
    const reviews: unknown[] = [
      { writing: { score: 60, corrections, summary: "alt", tips: ["x"], improved_text: "y", strengths: 1 } },
      { writing: { v: 2, score: 60, corrections, summary: "neu", tips: ["x"] } },
      { writing: { score: 60, corrections: corrections.slice(1, 2) } },
      { writing: { score: 60, corrections: corrections.slice(1, 4) } },
      { writing: { score: 60, corrections: "x" }, speaking: { transcript: text, corrections, fluency: 80 } },
      { speaking: { corrections } },
      { writing: "kaputt", speaking: null },
      [1],
      "text",
      null,
    ];
    const many = Array.from({ length: 12 }, (_, index) => `Wort${index}a`);
    const longText = many.join(" ");
    const longReview = { writing: { corrections: many.map((word) => fix(word, word.replace("a", "e"))) } };
    const { body } = await ask("/api/me/course?lv=A1", { user: PREVIEW });
    const weeks = body.weeks as { items: { asg?: number }[] }[];
    const task = weeks.flatMap(({ items }) => items).find(({ asg }) => asg)?.asg as number;
    const hand = (values: Json) => {
      const row = { user_id: PAYING, assignment_id: task, status: "submitted", created: ago(3), ...values };
      const names = Object.keys(row);
      return change(
        `INSERT INTO submissions (${names.join()}) VALUES (${names.map(() => "?").join()})`,
        ...Object.values(row),
      );
    };
    for (const lang of ["ar", "de", "en", null]) {
      await change("UPDATE users SET lang = ? WHERE id = ?", lang, PAYING);
      for (const review of reviews) {
        await hand({ text, ai: review === null ? null : JSON.stringify(review), audio_key: "hw/x.webm", late: 1 });
        await list();
      }
      await hand({
        text: longText,
        ai: JSON.stringify(longReview),
        request_id: `r-${lang}`,
        request_hash: "h",
        award: 5,
      });
      await list();
    }
    const note = "INSERT INTO work_notes (user_id, created, src, src_id, part) VALUES (?, ?, 'sub', ?, 'text')";
    for (const id of [1, 1, 2, 3]) await change(note, PAYING, ago(1), String(id));
    for (const status of ["redo", "reviewed", "done"]) {
      await hand({ text: "x".repeat(900), status, grade: 85, feedback: "gut" });
      await list();
    }
    const cycle = "INSERT INTO course_cycles (user_id, level, since, data) VALUES (?, 'A1', ?, ?)";
    await change(cycle, PAYING, ago(4), '{"hw":3,"cp":[1,2]}');
    await list();
    await change(cycle, PAYING, ago(1), "{}");
    await list();
  });

  it("shows the work in books, and none after the subscription", async () => {
    await subscribe("a1", ["A1"], "A1", 20);
    const refs = [
      ["book", 1, "k3"],
      ["book", 101, "14-15", "c01"],
      ["shadow", "x"],
    ];
    for (const [index, ref] of refs.entries()) {
      const id = 9200 + index;
      await change(
        "INSERT OR IGNORE INTO assignments (id, level, title, task, ref, src, active) VALUES (?, 'A1', 'Buch', 'x', ?, ?, 0)",
        ...[id, JSON.stringify(ref), ref[0]],
      );
      for (const text of ["Übung 2: a\nVideo 1: 3/4", "■ Übung 2: a", null]) {
        await change(
          "INSERT INTO submissions (user_id, assignment_id, created, text) VALUES (?, ?, ?, ?)",
          ...[PAYING, id, ago(2), text],
        );
        await list();
      }
    }
    await change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(30), PAYING);
    await list();
    await ask("/api/me?pre=1", { user: PAYING });
    await change("UPDATE users SET status = 'pending' WHERE id = ?", PAYING);
    await list();
    await change("UPDATE users SET status = 'active' WHERE id = ?", PAYING);
  });
});
