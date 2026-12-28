import { beforeEach, expect, it, vi } from "vitest";
import {
  addRecording,
  ask as askBoth,
  both,
  type Call,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  ENDED,
  type Json,
  NEWCOMER,
  old,
  onBoth,
  PAYING,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The admin area: students, their work, and the trainers. */
compareWorkers({
  tables: [
    ...["submissions", "exams", "messages", "notices", "work_notes", "points", "certificates", "leads", "settings"],
    ...["audit", "placement_runs", "files", "course_tries"],
  ],
  beforeEachTest: () =>
    onBoth(async (side) => {
      side.bindings = { AI_MOCK: "1" };
      await side.sql("UPDATE users SET trainer_id = NULL, first_name = NULL").run();
      await side.sql("DELETE FROM assignments").run();
      vi.spyOn(Math, "random").mockReturnValue(0.99);
    }),
});

const ADMIN = { staff: "admin" };
const OTHER_TRAINER = 60;
const AS_TRAINER = { staff: String(TRAINER) };
const ask = (name: string, call: Call = ADMIN) => askBoth(`/api/admin/${name}`, call);
const post = (name: string, body: unknown, call: Call = ADMIN) => both(`/api/admin/${name}`, { ...call, body });
const at = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();

/** PAYING belongs to another trainer, NEWCOMER to this one, the others to nobody. */
beforeEach(async () => {
  await change(
    "INSERT OR REPLACE INTO users (id, created, role, name, email, status) VALUES (?, ?, 'trainer', 'Other', 'other@example.com', 'active')",
    OTHER_TRAINER,
    at(0),
  );
  await change("UPDATE users SET trainer_id = ? WHERE id = ?", OTHER_TRAINER, PAYING);
  await change("UPDATE users SET trainer_id = ? WHERE id = ?", TRAINER, NEWCOMER);
});

const task =
  "INSERT INTO assignments (id, level, title, task, due_days, week, required, src, ref) VALUES (?,?,?,?,?,?,?,?,?)";
const addTasks = async () => {
  await change(task, 1, "A1", "Ich", "Schreib", 7, 1, 1, null, null);
  await change(task, 2, "A1", "Lesen", "Lies", -5, 1, 1, null, null);
  await change(task, 3, "A1", "Übung", "Buch", 7, 1, 0, "book", '["book",1,"k1"]');
  await change(task, 4, "A1", "Shadow", "Sprich", 7, 1, 0, "shadow", null);
};
const work =
  "INSERT INTO submissions (id, user_id, assignment_id, created, status, text, audio_key, ai, grade) VALUES (?,?,?,?,?,?,?,?,?)";
const REVIEW = JSON.stringify({ writing: { score: 70, corrections: [{ original: "ich bin", corrected: "Ich bin" }] } });
const addWork = async () => {
  await addTasks();
  await change(work, 1, PAYING, 1, at(-50), "submitted", "alt", null, null, null);
  await change(work, 2, PAYING, 1, at(-40), "submitted", "ich bin Mona", "hw/a.webm", REVIEW, null);
  await change(work, 3, NEWCOMER, 3, at(-30), "submitted", "Übung 1: a\nVideo 1: 3/4", null, null, null);
  await change(work, 4, CHILD, 4, at(-20), "submitted", "", "hw/b.webm", null, null);
  await change(work, 5, CHILD, 4, at(-10), "submitted", "", "hw/c.webm", null, null);
  await change(work, 6, ENDED, 1, at(-9), "reviewed", "fertig", null, null, 95);
};
const EVERY_TRAINER = [ADMIN, AS_TRAINER];
const allow = (...permissions: string[]) => saveSetting("trainer_perms", { [TRAINER]: permissions });

it("tells who is signed in", async () => {
  for (const call of EVERY_TRAINER) await ask("whoami", call);
  await allow("shop", "nothing", "all_students");
  expect((await ask("whoami", AS_TRAINER)).body.perms).toEqual(["shop", "all_students"]);
});

it("shows the homework that waits, and who is late", async () => {
  await addWork();
  await change("UPDATE users SET status = 'paused' WHERE id = ?", CHILD);
  for (const call of EVERY_TRAINER) await ask("queue", call);
  await change("UPDATE users SET status = 'active' WHERE id = ?", CHILD);
  // the server before this one kept the late homework until the next request that changes something
  const forget = () => post("queue", {});
  await forget();
  const { body } = await ask("queue");
  expect(body).toMatchObject({ total: 4 });
  expect((body.overdue as Json[]).length).toBeGreaterThan(0);
  await allow("all_students");
  await forget();
  await ask("queue", AS_TRAINER);
  await change("UPDATE users SET status = 'blocked' WHERE id = ?", OTHER_TRAINER);
  await allow();
  await forget();
  // the trainer has left: his students belong to everybody
  expect((await ask("queue", AS_TRAINER)).body).toMatchObject({ total: 4 });
});

it("marks a homework once", async () => {
  await addWork();
  const mark = (body: Json, call?: Call) => post("queue", body, call);
  expect((await mark({ id: 2, grade: 95, feedback: "Super" }, AS_TRAINER)).status).toBe(403);
  expect((await mark({ id: 99, grade: 95 })).status).toBe(403);
  await post("notes", { user: PAYING, src: "sub", id: "2", part: "t", a: 0, b: 3, fix: "Ich" });
  for (const grade of ["95", null, -1, 101]) await mark({ id: 2, grade });
  await mark({ id: 2, grade: 95.4, feedback: "Super" });
  expect((await mark({ id: 2, grade: 95, feedback: "Super" })).body).toMatchObject({ same: true });
  await mark({ id: 2, grade: 97, feedback: "Noch besser" });
  await mark({ id: 2, grade: 60, feedback: "Noch besser" });
  await mark({ id: 6, grade: 96, feedback: "" });
  await mark({ id: 3, redo: 1, feedback: "x" }, AS_TRAINER);
  await mark({ id: 3, redo: 1, feedback: "Bitte noch einmal", grade: 120 }, AS_TRAINER);
  await mark({ id: 3, redo: 1, feedback: "Bitte noch einmal" }, AS_TRAINER);
  await mark({ id: 3, grade: 90, feedback: "Gut" }, AS_TRAINER);
});

it("corrects the work of a student", async () => {
  await addWork();
  await onBoth(async (side) => {
    for (const [name, staff] of [
      ["a", "admin:0"],
      ["b", `trainer:${TRAINER}`],
    ] as const) {
      await side.uploads.put(`notes/${name}.webm`, new Uint8Array(900), { customMetadata: { staff } });
    }
  });
  const note = { user: PAYING, src: "sub", id: "2", part: "t", a: 0, b: 3, fix: "Ich", body: "groß" };
  expect((await post("notes", note, AS_TRAINER)).status).toBe(403);
  await post("notes", note);
  await post("notes", { ...note, a: 4, b: 7 });
  await post("notes", { ...note, part: "w", audio_key: "notes/a.webm", fix: "" });
  await post("notes", { ...note, part: "a", a: 1.26 });
  for (const wrong of [
    ...[{ part: "x" }, { a: 5, b: 5 }, { b: 999 }, { part: "q" }, { id: "77" }, { src: "constructor" }],
    ...[{ fix: "", body: "" }, { audio_key: "notes/b.webm" }, { src: "sub", id: "3" }],
  ]) {
    expect((await post("notes", { ...note, ...wrong })).status, JSON.stringify(wrong)).toBeGreaterThan(399);
  }
  await post("notes", { ...note, user: NEWCOMER, id: "3", part: "a" }, AS_TRAINER);
  for (const call of EVERY_TRAINER) {
    await ask(`notes?user=${PAYING}&src=sub&id=2`, call);
    await ask(`notes?user=${NEWCOMER}&src=sub&id=3`, call);
    await ask("queue", call);
    for (const { id } of [...((await current().data()).work_notes ?? []), { id: 9999 }]) {
      await ask(`note-audio?id=${id}`, call);
    }
  }
  const [first, , spoken] = (await current().data()).work_notes ?? [];
  expect((await post("notes", { del: first?.id }, AS_TRAINER)).status).toBe(403);
  await post("notes", { del: spoken?.id });
  expect(await current().uploads.head("notes/a.webm")).toBeNull();
});

it("stores the voice of the team", async () => {
  const upload = async (query: string, size: number, type = "audio/webm") => {
    const call = { ...AS_TRAINER, body: new Uint8Array(size), headers: { "Content-Type": type } };
    const [expected, answer] = await onBoth(async (side) => {
      const response = await side.send(`/api/admin/note-audio${query}`, call);
      const { key, ...rest } = (await response.json()) as { key?: string };
      const file = key ? await side.uploads.head(key) : null;
      return { status: response.status, rest, folder: key?.split("/")[0], who: file?.customMetadata };
    });
    expect(answer).toEqual(expected);
    return answer.status;
  };
  expect(await upload("", 1000)).toBe(200);
  expect(await upload("?kind=msg", 1000, "audio/x-m4a")).toBe(200);
  expect(await upload("", 100)).toBe(413);
  expect(await upload("", 1000, "video/webm")).toBe(415);
});

it("writes with the students", async () => {
  const message = "INSERT INTO messages (id, user_id, created, sender, body, go, audio_key) VALUES (?,?,?,?,?,?,?)";
  await change(message, 1, PAYING, at(-3), "student", "Frage", "/band1/#k2", "msgs/s.webm");
  await change(message, 2, PAYING, at(-2), "trainer", "Antwort", null, null);
  await change(message, 3, NEWCOMER, at(-1), "student", "Hallo", null, null);
  await onBoth((side) => side.uploads.put("msgs/s.webm", new Uint8Array(900), {}));
  await onBoth((side) =>
    side.uploads.put("msgs/t.webm", new Uint8Array(900), { customMetadata: { who: `trainer:${TRAINER}` } }),
  );
  for (const call of EVERY_TRAINER) {
    await ask("messages", call);
    for (const user of [PAYING, NEWCOMER, 999]) await ask(`messages?user=${user}`, call);
    await ask("msg-audio?id=1", call);
    await ask("msg-audio?id=3", call);
    await post("messages", { user: PAYING, body: "Gern", re: 1 }, call);
    await post("messages", { user: PAYING, body: "Falsch", re: 3, go: "#gram/A1", q: "Dativ" }, call);
    await post("messages", { user: NEWCOMER, audio_key: "msgs/t.webm" }, call);
    await post("messages", { user: NEWCOMER, body: " " }, call);
    await post("messages", { solve: 1 }, call);
    await post("messages", { solve: 3 }, call);
  }
  await post("messages", { solve: 3, off: true });
  await post("messages", { solve: 2 });
  await ask("messages");
});

const exam = "INSERT INTO exams (id, user_id, level, created, score, passed, detail) VALUES (?,?,?,?,?,?,?)";
it("marks the open parts of an exam", async () => {
  const open = JSON.stringify({ detail: { Lesen: 80, Hören: 90, Grammatik: 70 }, writing: "Text" });
  for (const id of [1, 2, 3]) await change(exam, id, PAYING, "A1", at(-id), 0, 2, open);
  await change(exam, 4, NEWCOMER, "A1", at(-9), 80, 1, "{}");
  await change(exam, 5, NEWCOMER, "A1", at(-9), 0, 2, open);
  for (const call of EVERY_TRAINER) await ask("exams", call);
  expect((await post("exams", { id: 1, Schreiben: 80, Sprechen: 80 }, AS_TRAINER)).status).toBe(403);
  expect((await post("exams", { id: 1, Schreiben: 80 })).status).toBe(400);
  expect((await post("exams", { id: 1, Schreiben: 80, Sprechen: 101 })).status).toBe(400);
  await change(`UPDATE enrollments SET levels = '["A1","A2"]' WHERE user_id = ?`, PAYING);
  expect((await post("exams", { id: 1, Schreiben: 80, Sprechen: "80", note: "Bravo" })).body.passed).toBe(true);
  expect((await post("exams", { id: 1, Schreiben: 80, Sprechen: 80 })).status).toBe(409);
  expect((await post("exams", { id: 2, Schreiben: 30, Sprechen: 90 })).body.passed).toBe(false);
  await post("exams", { id: 5, Schreiben: 90, Sprechen: 90 }, AS_TRAINER);
  const levels = await onBoth((side) => side.sql("SELECT current_level FROM enrollments ORDER BY id").all());
  expect(levels[1].results).toEqual(levels[0].results);
  await change(`UPDATE enrollments SET levels = '["A1"]', current_level = 'A1' WHERE user_id = ?`, PAYING);
  await ask("exams");
});

it("plays recordings only to the trainer of the student", async () => {
  await addWork();
  for (const key of ["hw/a.webm", "hw/b.webm", "hw/exam.webm", "tests/v.webm"]) await addRecording(key);
  await change(exam, 1, NEWCOMER, "A1", at(-1), 0, 2, '{"audio_key":"hw/exam.webm"}');
  await change("INSERT INTO leads (created, speaking_key) VALUES (?, 'tests/v.webm')", at(0));
  const keys = [
    "hw/a.webm",
    "hw/b.webm",
    "hw/exam.webm",
    "tests/v.webm",
    "tests/x.webm",
    "hw/none.webm",
    "files/x.pdf",
  ];
  const hear = async (call: Call) => {
    const statuses = [];
    for (const key of keys) statuses.push((await ask(`file?key=${key}`, call)).status);
    return statuses;
  };
  expect(await hear(ADMIN)).toEqual([200, 200, 200, 200, 404, 404, 400]);
  expect(await hear(AS_TRAINER)).toEqual([403, 200, 200, 200, 403, 403, 400]);
  await allow();
  expect(await hear(AS_TRAINER)).toEqual([403, 200, 200, 403, 403, 403, 400]);
  await allow("all_students");
  expect(await hear(AS_TRAINER)).toEqual([200, 200, 200, 403, 403, 403, 400]);
  await ask("hwfile?key=hw/a.webm");
});

it("opens the library of the team", async () => {
  await onBoth(async ({ uploads }) => {
    const type = { httpMetadata: { contentType: "application/pdf" } };
    for (const key of ["staff/Plan A1.pdf", "staff/a/خطة.docx", "plans/a1-60-0.ar.pdf", "pdf/band1.pdf"]) {
      await uploads.put(key, "x", type);
    }
    await uploads.put("staff/book/web.json", '{"sessions":[1]}');
  });
  for (const call of EVERY_TRAINER) {
    await ask("library", call);
    await ask("trainer-book", call);
    for (const path of ["Plan A1.pdf", "a/خطة.docx", "../pdf/band1.pdf", "book/web.json", "none.pdf"]) {
      await ask(`staff-file?f=${encodeURIComponent(path)}`, call);
    }
    for (const query of ["v=a1-60-0", "v=a1-60-0&l=xx", "v=../x", ""]) await ask(`plan-pdf?${query}`, call);
    for (const band of [1, 2, 99]) await ask(`book-pdf?band=${band}`, call);
  }
});

const lead = "INSERT INTO leads (id, created, name, level, scores, user_id, review) VALUES (?,?,?,?,?,?,?)";
it("reviews placement tests", async () => {
  const scores = '{"label":"A2+","total":60}';
  await change(lead, 1, at(-5), "A", "A2", scores, PAYING, "pending");
  await change(lead, 2, at(-4), "B", "B1", scores, null, "pending");
  await change(lead, 3, at(-3), "C", "A1", null, PAYING, "trial");
  await change(lead, 4, at(-3), "D", "A1", null, NEWCOMER, "pending");
  const run = "INSERT INTO placement_runs (at, sid, level, scores, lead_id, minutes) VALUES (?,?,?,?,?,?)";
  await change(run, at(-1), "s1", "A2", scores, 1, 12);
  await change(run, at(-2000), "s2", "A1", null, null, 5);
  for (const call of EVERY_TRAINER) {
    await ask("placements", call);
    for (const days of ["?days=0", "?days=1", "?days=900"]) await ask(`placement-runs${days}`, call);
  }
  const points = { Hören: 20, Lesen: 20.126, Schreiben: 18, Sprechen: 30 };
  const release = { id: 1, action: "release", level: "A2", points, start: "A2.2", note: "Gut" };
  const review = async (body: Json, code?: string) => {
    const { body: answer } = await post("placements", { ...release, ...body }, AS_TRAINER);
    expect(answer.code, JSON.stringify(body)).toBe(code);
  };
  await review({}, "nosig");
  await saveSetting("signature", { img: "data:x" });
  await review({ level: "B2" }, "raise2");
  await review({ level: "B1" }, "raise");
  await review({ points: { ...points, Lesen: 0 } }, "missing");
  await review({ points: { Hören: 14, Lesen: 14, Schreiben: 14, Sprechen: 14 } }, "low");
  await review({ points: { ...points, Lesen: 14 } }, "skill");
  await review({ level: "B1", note: "Spricht sehr frei und fast ohne Fehler" });
  await review({ start: "" });
  await review({ report_only: true });
  await review({ id: 2 });
  await review({ id: 4, level: "A1" });
  await review({ id: 4, level: "B2" });
  await post("placements", { id: 2, action: "status", status: "done", note: "ok" });
  expect((await post("placements", { id: 99, action: "status" })).status).toBe(404);
  expect((await post("placements", { id: 1, action: "x" })).status).toBe(400);
  await ask("placements");
  await allow();
  expect((await ask("placements", AS_TRAINER)).status).toBe(403);
  expect((await ask("placement-runs", AS_TRAINER)).status).toBe(403);
});

/** The rows of both sides without what is random: the hash of a password. */
const compareTrainers = async () => {
  const query = `SELECT role, name, phone, email, status, trainer_id, pass IS NOT NULL pass, pw_changed IS NOT NULL changed
    FROM users ORDER BY id`;
  const [expected, rows] = await onBoth(async (side) => (await side.sql(query).all()).results);
  expect(rows).toEqual(expected);
  const plans = "SELECT user_id, status FROM enrollments ORDER BY id";
  const [before, after] = await onBoth(async (side) => (await side.sql(plans).all()).results);
  expect(after).toEqual(before);
};
it("manages the trainers", async () => {
  const save = async (body: Json) => {
    const answer = await post("trainers", body);
    await compareTrainers();
    return answer.status;
  };
  await ask("trainers");
  expect((await ask("trainers", AS_TRAINER)).status).toBe(403);
  await save({ perms: TRAINER, list: ["shop", "shop", "root", 5] });
  await save({ perms: OTHER_TRAINER, list: [] });
  expect(await save({ perms: PAYING, list: ["shop"] })).toBe(404);
  await ask("trainers");
  const person = { name: "Nora", email: " Nora@Example.com ", phone: "٠١٠ 1234 5678", password: "long enough 1" };
  expect(await save({ ...person, password: "short" })).toBe(400);
  expect(await save(person)).toBe(200);
  expect(await save(person)).toBe(409);
  expect(await save({ ...person, email: "account1@example.com", phone: "" })).toBe(409);
  expect(await save({ ...person, edit: TRAINER })).toBe(409);
  expect(await save({ ...person, edit: PAYING })).toBe(404);
  expect(await save({ edit: TRAINER, name: "Trainer", email: "account6@example.com", password: "x" })).toBe(400);
  expect(await save({ edit: TRAINER, name: "Trainer", email: "account6@example.com" })).toBe(200);
  expect(
    await save({ edit: TRAINER, name: "Trainer", email: "account6@example.com", password: "a new password" }),
  ).toBe(200);
  expect(await save({ delete: OTHER_TRAINER })).toBe(200);
  expect(await save({ ...person, email: "other@example.com" })).toBe(409);
  expect(await save({ activate: OTHER_TRAINER })).toBe(200);
  await ask("audit");
  expect((await ask("audit", AS_TRAINER)).status).toBe(403);
});

it("makes a student a trainer and closes the books", async () => {
  await change(
    "INSERT INTO users (id, created, name, email, status, lic_key) VALUES (70, ?, 'Tim', 't@example.com', 'active', 'K-1')",
    at(0),
  );
  await change(
    `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, "end", status) VALUES (70, ?, 'a1', '["A1"]', 'A1', ?, ?, 'active')`,
    ...[at(0), at(0), at(99)],
  );
  await onBoth(({ licences }) =>
    licences.put("lic:K-1", JSON.stringify({ key: "K-1", note: "dabei:user:70", active: true })),
  );
  const person = { promote: 70, name: "Tim T", email: "t@example.com", password: "long enough 1" };
  expect((await post("trainers", { ...person, promote: 99 })).status).toBe(400);
  expect((await post("trainers", person)).status).toBe(200);
  await compareTrainers();
  for (const side of [old(), current()]) {
    expect(JSON.parse((await side.licences.get("lic:K-1")) ?? "{}")).toMatchObject({ active: false });
  }
  await change("DELETE FROM users WHERE id >= 60");
  await change("DELETE FROM enrollments WHERE user_id = 70");
});

it("keeps the keys of the language models to those who added them", async () => {
  const groq = (letter: string) => `gsk_${letter.repeat(30)}`;
  const ids = async (side: typeof current extends () => infer S ? S : never) => {
    const row = await side.sql("SELECT value FROM settings WHERE key = 'ai_keys'").first<{ value: string }>();
    return JSON.parse(row?.value ?? "{}") as Record<string, { id: string; key: string }[]>;
  };
  const withoutIds = async (answer: Response) =>
    JSON.parse((await answer.text()).replace(/"id":"\w{8}"/g, '"id":"x"').replace(/\d{4}-[\d-]+T[\d:.]+Z/g, "t"));
  const send = async (call: Call, name?: string) => {
    const [expected, result] = await onBoth(async (side) => {
      const id =
        name &&
        Object.values(await ids(side))
          .flat()
          .find(({ key }) => key === name)?.id;
      const body = call.body === undefined ? {} : { body: { ...(call.body as Json), ...(name && { id }) } };
      const answer = await side.send("/api/admin/ai-keys", { ...call, ...body });
      return { status: answer.status, body: await withoutIds(answer) };
    });
    expect(result, JSON.stringify(call)).toEqual(expected);
    return result;
  };
  await send(ADMIN);
  await send({
    ...ADMIN,
    body: { keys: `"${groq("a")}", ${groq("b")}\nsk-or-${"c".repeat(20)} gsk_short what`, label: "Büro" },
  });
  await send({ ...AS_TRAINER, body: { keys: groq("d") } });
  await send({ ...AS_TRAINER, body: { keys: groq("a") } });
  await send({ ...AS_TRAINER, body: { keys: "" } });
  await send({ ...AS_TRAINER, body: { key: `AIza${"e".repeat(30)}`, provider: "gemini" } });
  for (const call of EVERY_TRAINER) await send(call);
  const patch = { method: "PATCH", body: { provider: "groq", on: false } };
  expect((await send({ ...AS_TRAINER, ...patch }, groq("a"))).status).toBe(404);
  expect((await send({ ...AS_TRAINER, ...patch }, groq("d"))).status).toBe(200);
  expect((await send({ ...ADMIN, method: "DELETE", body: { provider: "groq" } }, groq("b"))).status).toBe(200);
  expect((await send({ ...ADMIN, method: "DELETE", body: { provider: "x" } }, groq("b"))).status).toBe(400);
  for (const call of EVERY_TRAINER) await send(call);
});

it("edits the homework of a level", async () => {
  await addTasks();
  // an empty level got some starter tasks, which the weekly plan has replaced
  for (const [id, level] of [
    [20, "A2"],
    [21, "B2"],
  ] as const)
    await change(task, id, level, "Eigene", "Schreib", 7, null, 1, null, null);
  for (const level of ["", "?level=A1", "?level=B2", "?level=X"]) await ask(`assignments${level}`);
  const homework = { level: "A2", title: "Mein Tag", task: "Schreib über deinen Tag" };
  expect((await post("assignments", homework, AS_TRAINER)).status).toBe(403);
  await post("assignments", { ...homework, title: "x" });
  await post("assignments", { ...homework, week: 99, skill: "sprechen", model: " Ich stehe auf. " });
  await post("assignments", { ...homework, level: "?", due_days: "3", required: false, skill: "none" });
  await post("assignments", { ...homework, id: 1, active: true });
  await post("assignments", { ...homework, id: 1, week: 0, due_days: "", required: 0, model: "", sort: 4 });
  await post("assignments", { ...homework, id: 1, active: true });
  for (const level of ["A1", "A2"]) await ask(`assignments?level=${level}`);
});

it("keeps the files of the levels", async () => {
  const upload = async (query: string, type = "application/pdf") => {
    const call = { ...ADMIN, method: "POST", body: new Uint8Array(500), headers: { "Content-Type": type } };
    const answers = await onBoth((side) => side.send(`/api/admin/files${query}`, call));
    const [expected, answer] = await Promise.all(answers.map(async (one) => [one.status, await one.json()]));
    expect(answer).toEqual(expected);
  };
  await upload("?level=A1&title=Verben");
  await upload("?level=A1");
  await upload("?level=Z9&title=Verben");
  await upload("?level=A1&title=Verben", "text/plain");
  const list = () => onBoth(async (side) => (await side.send("/api/admin/files", ADMIN)).json() as Promise<Json[]>);
  const withoutKey = (rows: Json[]) => rows.map(({ r2_key, created, ...row }) => row);
  const [expected, rows] = await list();
  expect(withoutKey(rows)).toEqual(withoutKey(expected));
  await onBoth((side) => side.send("/api/admin/files?id=1", { ...ADMIN, method: "DELETE" }));
  expect(await list()).toEqual([[], []]);
  expect((await current().uploads.list({ prefix: "files/" })).objects).toEqual([]);
  await ask("files", AS_TRAINER);
  await compareData();
});
