import { expect, it } from "vitest";
import { both, change, compareWorkers, current, NEWCOMER, PAYING } from "./two-workers";

/** The recordings of students and trainers, with the real local bucket. */
compareWorkers({
  tables: ["messages", "work_notes", "submissions"],
  inMemory: false,
  prepare: async (side) => {
    await side.uploads.put("msgs/trainer.webm", "0123456789", { httpMetadata: { contentType: "audio/ogg" } });
    await side.uploads.put("notes/trainer", "abcdefghij");
    await side.uploads.put("hw/mine.webm", "ABCDEFGHIJ");
  },
});

it("are heard by the student they belong to only", async () => {
  const at = new Date().toISOString();
  const message =
    "INSERT INTO messages (id, user_id, created, sender, body, audio_key) VALUES (?, ?, ?, 'trainer', '', ?)";
  await change(message, 1, PAYING, at, "msgs/trainer.webm");
  await change(message, 2, PAYING, at, "msgs/deleted.webm");
  await change(message, 3, PAYING, at, null);
  await change(
    "INSERT INTO work_notes (id, user_id, created, src, src_id, part, audio_key) VALUES (1, ?, ?, 'sub', '1', 'w', 'notes/trainer')",
    PAYING,
    at,
  );
  await change(
    "INSERT INTO submissions (id, user_id, assignment_id, created, audio_key) VALUES (1, ?, 1, ?, 'hw/mine.webm')",
    PAYING,
    at,
  );
  const addresses = [
    "msg-audio?id=1",
    "msg-audio?id=2",
    "msg-audio?id=3",
    "note-audio?id=1",
    "note-audio?src=sub&sid=1",
  ];
  const statuses = async (user: number) => {
    const answers = [];
    for (const address of addresses) answers.push((await both(`/api/me/${address}`, { user })).status);
    return answers;
  };
  expect(await statuses(PAYING)).toEqual([200, 404, 404, 200, 200]);
  expect(await statuses(NEWCOMER)).toEqual([404, 404, 404, 404, 404]);
  const type = async (address: string) =>
    (await current().send(`/api/me/${address}`, { user: PAYING })).headers.get("Content-Type");
  expect(await Promise.all(["msg-audio?id=1", "note-audio?id=1"].map(type))).toEqual(["audio/ogg", "audio/webm"]);
  // a player that jumps to a place gets only this part
  const part = await current().send("/api/me/msg-audio?id=1", { user: PAYING, headers: { Range: "bytes=2-4" } });
  expect([part.status, await part.text()]).toEqual([206, "234"]);
});
