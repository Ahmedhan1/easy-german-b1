import { describe, expect, it } from "vitest";
import { trialCookie } from "../../src/access/trial";
import { SECRET } from "./local-worker";
import { LEVELS, prepareCourse, randomNumbers, STUDY_TABLES, saveLearning, subscribe, workIn } from "./study";
import {
  ask,
  BLOCKED,
  type Call,
  CHILD,
  change,
  compareWorkers,
  ENDED,
  NEWCOMER,
  neutral,
  ON_TRIAL,
  onBoth,
  PAYING,
  PREVIEW,
  TRAINER,
} from "./two-workers";

/** The learning content: who gets which file, and what is left out of the lessons that are not passed yet. */
compareWorkers({ tables: STUDY_TABLES, prepare: prepareCourse });

const COURSE_FILES = ["grammar", "reading", "listening", "fun", "speaking", "writing", "exams"];
const HEADERS = ["Content-Type", "Cache-Control", "Vary", "Location"];

/** Status, headers and body on both sides. The code of the version belongs to the same secret, so it is the same too. */
async function open(path: string, call: Call = {}) {
  const [old, now] = await onBoth(async (side) => {
    const answer = await side.send(path, call);
    const text = await answer.text();
    return {
      status: answer.status,
      // a wrong address shows the same page, whatever says that nobody keeps it
      headers: (answer.status === 404 ? [] : HEADERS).map((name) =>
        answer.headers.get(name)?.toLowerCase().replace("; charset=utf-8", ""),
      ),
      body: text.startsWith("{") || text.startsWith("[") ? JSON.parse(text) : text,
    };
  });
  expect(neutral(now), `${path} for ${call.user ?? call.staff}`).toEqual(neutral(old));
  return now as NonNullable<typeof now>;
}
const ACCOUNTS: Call[] = [
  {},
  { staff: "admin" },
  { staff: String(TRAINER) },
  ...[PAYING, PREVIEW, NEWCOMER, CHILD, ENDED, BLOCKED, ON_TRIAL].map((user) => ({ user })),
];

describe("who may read", () => {
  it("opens single files by package, level and free days", async () => {
    const files = ["A1/grammar.json", "A2/videos.json", "common/reading.json", "trial/videos.json", "teaser/kids.json"];
    files.push("paid/kids.json", "paid/hire.json", "paid/interview.json", "paid/beruf.json", "C1/book.json");
    files.push("A1/nothing.json", "D1/grammar.json");
    for (const call of ACCOUNTS) for (const file of files) await open(`/learn/lv/${file}`, call);
  });

  it("gives the whole files to the team only", async () => {
    for (const call of ACCOUNTS)
      for (const path of ["/learn/grammar.json", "/learn/index.json", "/app/videos.json", "/learn/lv/x"])
        await open(path, call);
    for (const path of ["/learn/voice.json", "/learn/daily/a1-30-1.ar.json"]) await open(path);
  });

  it("shows a page instead of an error for a book opened from a link", async () => {
    const headers = { "Sec-Fetch-Mode": "navigate" };
    for (const user of [undefined, ENDED, NEWCOMER])
      expect((await open("/learn/lv/C1/book-c1-1.pdf", { user, headers })).status).toBe(302);
    await open("/learn/lv/C1/book-c1-1.pdf", { user: ENDED });
  });

  it("puts several files into one answer", async () => {
    const asks = ["grammar.json?b=common,A1", "videos.json?b=common,trial,A1,A2", "fun,reading.json?b=A1,common"];
    asks.push(
      "kids.json?b=paid,teaser",
      "grammar.json?b=X",
      "grammar.json",
      "nothing.json?b=A1",
      "speaking.json?b=A1,A1",
    );
    for (const call of ACCOUNTS) for (const pack of asks) await open(`/learn/pack/${pack}`, call);
  });

  it("lets a visitor in for the free days", async () => {
    for (const hours of [5, -5]) {
      const cookie = (await trialCookie(SECRET, Date.now() + hours * 3_600_000, 3)).split(";")[0] ?? "";
      const call = { headers: { Cookie: cookie } };
      for (const path of ["lv/trial/videos.json", "lv/A1/grammar.json", "pack/grammar.json?b=common,trial,A1"])
        await open(`/learn/${path}`, call);
    }
  });

  it("follows the rules of the team for packages", async () => {
    await change(
      "INSERT OR REPLACE INTO settings (key, value) VALUES ('plan_access', ?)",
      JSON.stringify({
        sections: { gram: { trial: false, pkgs: ["b1"] }, hire: { trial: true, pkgs: "*" } },
      }),
    );
    for (const call of ACCOUNTS)
      for (const path of ["lv/A1/grammar.json", "lv/paid/hire.json", "pack/grammar,reading.json?b=common,A1"])
        await open(`/learn/${path}`, call);
    await change("DELETE FROM settings WHERE key = 'plan_access'");
  });
});

describe("the lessons of a student", () => {
  it("come locked, without answers or whole, as far as the course has got", async () => {
    const random = randomNumbers(11);
    for (const level of LEVELS)
      for (const share of [0, 0.3, 1]) {
        await change("DELETE FROM course_progress");
        await change("DELETE FROM submissions");
        await subscribe("komplett", LEVELS, level, 30, 24);
        await saveLearning(PAYING, await workIn(level, share, random));
        const files = COURSE_FILES.map((file) => `/learn/lv/${level}/${file}.json`);
        for (const path of files) await open(path, { user: PAYING });
        await open(`/learn/pack/${COURSE_FILES.join(",")}.json?b=common,${level}`, { user: PAYING });
      }
  });

  it("are all open in a practice package", async () => {
    await subscribe("exam", ["B1"], "B1", 3);
    const { body } = await open("/learn/lv/B1/reading.json", { user: PAYING });
    expect(JSON.stringify(body)).not.toContain('"lock"');
  });

  it("can be handed in with the version of the file", async () => {
    await subscribe("a1", ["A1"], "A1", 3);
    const { body } = await open("/learn/lv/A1/grammar.json", { user: PAYING });
    const lesson = body.topics.find((topic: { kx?: number }) => topic.kx);
    const answers = lesson.q.map((question: [string, string[]] | { o?: string[] }) =>
      Array.isArray(question) ? question[1][0] : (question.o?.[0] ?? 0),
    );
    const hand = { lv: "A1", k: "gram", id: lesson.id, version: lesson.quiz_version, ans: answers };
    expect((await ask("/api/me/course/check", { user: PAYING, body: hand })).status).toBe(200);
  });
});
