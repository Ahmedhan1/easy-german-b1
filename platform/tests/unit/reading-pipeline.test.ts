import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addBank, BANK, readingModel, TOPIC_KEYS, useNetwork } from "./reading-local";
import {
  ask,
  both,
  change,
  compareData,
  compareWorkers,
  current,
  type Json,
  old,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The texts of the day and what the team does with them are the same as with the existing Worker. */
const TABLES = ["reading_articles", "reading_briefs", "reading_runs", "reading_progress", "magazine_bank"];
compareWorkers({
  tables: [...TABLES, "magazine_days", "magazine_topics", "reports", "user_vocab", "audit"],
  beforeEachTest: async () => {
    await change("DELETE FROM settings");
    await change("DELETE FROM sqlite_sequence");
  },
});
const logs: [string[], string[]] = [[], []];
beforeEach(() => {
  for (const [index, side] of [old(), current()].entries()) {
    logs[index as 0 | 1].length = 0;
    side.bindings = { AI_MOCK: "1" };
  }
  useNetwork();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
const useModel = () => {
  old().bindings = readingModel(logs[0]);
  current().bindings = readingModel(logs[1]);
};
const settled = () => onBoth((side) => side.settled());
const reading = (rules: Json) => saveSetting("reading", { who: "enrolled", ...rules });
const admin = (body: Json) => both("/api/admin/reading", { staff: "admin", body });
const rowsOf = (query: string) => current().sql(query).all<Json>();

const SOURCE = { name: "Wikinews", url: "https://de.wikinews.org/wiki/Fahrrad", lic: "CC BY 2.5" };
const FACTS = [
  "In Ulm gibt es seit Montag neue Fahrräder. Die Stadt hat dreihundert Räder gekauft. Man kann ein Rad mit dem Handy leihen.",
  "Eine Stunde kostet einen Euro. Viele Menschen fahren jetzt zur Arbeit. Die Busse sind am Morgen weniger voll.",
  "Kinder dürfen ab zwölf Jahren fahren. Am Wochenende gibt es einen Kurs. Dort lernen alle die Regeln im Verkehr.",
  "Die Polizei hilft bei dem Kurs. Im Sommer kommen noch mehr Räder. Die Bürger finden die Idee sehr gut. Der Bürgermeister fährt auch jeden Tag.",
].join(" ");
const brief = (fields: Json = {}) => ({
  ...{ action: "brief", lv: "A1", topic: "Räder in Ulm", cat: "Umwelt", facts: FACTS, src: SOURCE },
  ...fields,
});

describe("the first visit of a day", () => {
  it("publishes a topic of the magazine with all its words", async () => {
    await onBoth((side) => addBank(side));
    const { body } = await both("/api/me/reading", { user: PAYING });
    expect(body.items).toHaveLength(5);
    await both("/api/me/reading", { user: PREVIEW });
    // every text of the bank, the way the team publishes it
    for (const key of [...TOPIC_KEYS, TOPIC_KEYS[2], "gibt-es-nicht"]) await admin({ action: "mag", op: "today", key });
    expect((await rowsOf("SELECT * FROM reading_articles")).results).toHaveLength(BANK.length);
    for (const { id } of (await rowsOf("SELECT id FROM reading_articles")).results) {
      await ask(`/api/me/reading/a?id=${id}`, { user: PREVIEW });
    }
  });

  it("takes the topic that was away longest, and never an incomplete one", async () => {
    const used = Object.fromEntries(TOPIC_KEYS.map((key, index) => [key, `2026-12-${20 - index}T06:00:00.000Z`]));
    await onBoth((side) => addBank(side, used));
    const oldest = TOPIC_KEYS.at(-1);
    await change("UPDATE magazine_bank SET status = 'hold' WHERE key = ? AND lv = 'B2'", oldest);
    await both("/api/me/reading", { user: PAYING });
    expect((await rowsOf("SELECT key FROM magazine_days")).results).toEqual([{ key: TOPIC_KEYS.at(-2) }]);
  });

  it("shows a practice text on a day without an article", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    for (let day = 0; day < 64; day += 3) {
      vi.setSystemTime(new Date(Date.UTC(2027, 0, 1 + day, 9)));
      const { body } = await both("/api/me/reading", { user: PREVIEW });
      expect(body.items).toHaveLength(1);
      await both("/api/me/reading", { user: PREVIEW });
    }
    await reading({ practice: false });
    expect((await both("/api/me/reading", { user: PREVIEW })).body.items).toEqual([]);
  });

  it("writes the articles of the day after its answer, once", async () => {
    await reading({ daily: true, auto: true, mag: false, target: 2, collect: false });
    for (const topic of ["Räder in Ulm", "Ein neuer Park", "Noch ein Thema"]) await admin(brief({ topic }));
    await both("/api/me/reading", { user: PAYING });
    await settled();
    await compareData();
    expect((await rowsOf("SELECT status FROM reading_articles WHERE id > 0")).results).toHaveLength(2);
    expect((await both("/api/me/reading", { user: PAYING })).body.items).toHaveLength(2);
    await settled();
    await compareData();
    // a run that was cut off is taken up again
    await change("UPDATE reading_runs SET finished = NULL, started = '2026-01-01T00:00:00.000Z'");
    await both("/api/me/reading", { user: PAYING });
    await settled();
    await compareData();
  });
});

describe("the pipeline", () => {
  it("takes only briefs with facts and a licence that fits their source", async () => {
    const sources = [
      { url: "https://de.wikinews.org/" },
      { url: "http://de.wikinews.org/wiki/X" },
      { url: "https://de.wikinews.org:8443/wiki/X" },
      { url: "https://x@de.wikinews.org/wiki/X" },
      { url: "https://en.wikipedia.org/wiki/X" },
      { url: "https://de.wikipedia.org/wiki/X" },
      { url: "https://de.wikipedia.org/wiki/X", lic: "CC BY-SA 4.0" },
      { lic_url: "https://creativecommons.org/licenses/by/2.5/deed.de" },
      { lic_url: "https://creativecommons.org/licenses/by-sa/4.0/" },
      { lic_url: "https://example.org/licenses/by/2.5/" },
      { name: "" },
    ];
    for (const fields of sources) await admin(brief({ src: { ...SOURCE, ...fields } }));
    for (const fields of [{ src: null }, { lv: "C2" }, { topic: "x" }, { facts: "kurz" }, { cat: "?" }, { facts: 5 }]) {
      await admin(brief(fields));
    }
    const [{ id } = {}] = (await rowsOf("SELECT id FROM reading_briefs LIMIT 1")).results;
    await admin({ action: "skip", id });
    await ask("/api/admin/reading?briefs=1", { staff: "admin" });
  });

  it("publishes only what passes every check", async () => {
    await reading({ auto: true, target: 5, collect: false });
    const briefs = [
      {},
      { topic: "Räder in Ulm und Bonn", facts: `[mock-copy] ${FACTS}` },
      { topic: "Ganz anderes Thema", facts: `[mock-unsure] ${FACTS}` },
      { topic: "Zu lang für das Niveau", facts: `${FACTS} ${FACTS} ${FACTS}`, cat: "Sport" },
      { topic: "Zu schwer", lv: "C1", cat: "Sport" },
      { topic: "Räder in Ulm", cat: "Kultur" },
    ];
    for (const fields of briefs) await admin(brief(fields));
    const { body } = await admin({ action: "run" });
    expect(body).toMatchObject({ made: 5, published: 1 });
    await admin({ action: "run" });
    expect((await admin({ action: "run" })).body).toMatchObject({ made: 0, short: 5 });
    await change("INSERT INTO reading_briefs (created, topic, lv, facts, src) VALUES ('x', 'Alt', 'A1', 'x', '{}')");
    expect((await admin({ action: "run" })).body.failed).toHaveLength(1);
    await ask("/api/admin/reading?briefs=1", { staff: "admin" });
  });

  it("collects the pages of the day when briefs are missing", async () => {
    await reading({ target: 9 });
    const { body } = await admin({ action: "run" });
    expect(body.made).toBeGreaterThan(3);
    const { results } = await rowsOf("SELECT topic, src FROM reading_briefs");
    expect(JSON.stringify(results)).toContain("Foto Person");
    expect((await admin({ action: "run" })).body.made).toBe(0);
    // nothing answers: no articles, but no failure
    vi.stubGlobal("fetch", async () => new Response("busy", { status: 503 }));
    expect((await admin({ action: "run" })).body.made).toBe(0);
  });

  it("asks a language model the same questions and judges its answers the same way", async () => {
    useModel();
    await reading({ auto: true, target: 3, collect: false });
    for (let round = 0; round < 12; round++) {
      const lv = ["A1", "A2", "B1", "B2", "C1"][round % 5];
      for (const topic of ["Markt", "Stadtleben", "Einkaufen"]) {
        await admin(brief({ lv, topic: `${topic} ${round}`, facts: `${FACTS} Runde ${round}.` }));
      }
      await admin({ action: "run" });
    }
    expect(logs[1].length).toBeGreaterThan(60);
    expect(logs[1]).toEqual(logs[0]);
  });
});

describe("the bank of the magazine", () => {
  const step = () => admin({ action: "mag", op: "step" });

  it("is filled topic by topic", async () => {
    for (let count = 0; count < 9; count++) await step();
    await ask("/api/admin/reading?mag=1", { staff: "admin" });
    const [{ key } = {}] = (await rowsOf("SELECT key FROM magazine_topics")).results;
    await ask(`/api/admin/reading?magtext=${key}`, { staff: "admin" });
    await admin({ action: "mag", op: "drop", key });
    for (const op of ["hold", "ready", "toString", ""]) await admin({ action: "mag", op, key });
  });

  it("is full with five topics, and may be switched off", async () => {
    await onBoth((side) => addBank(side));
    expect((await step()).body.stock).toBe(TOPIC_KEYS.length);
    await reading({ mag_ai: false });
    expect((await step()).body.off).toBe(true);
  });

  it("waits when most of the tokens of the day are used up", async () => {
    await change(
      "INSERT INTO hits (k, n, exp) VALUES (?, 5000000, 9999999999)",
      `m:tok:${new Date().toISOString().slice(0, 10)}`,
    );
    expect((await step()).body.wait).toBeTruthy();
    await change("DELETE FROM hits");
    await saveSetting("ai", { enabled: false });
    expect((await step()).body.wait).toBeTruthy();
  });

  it("takes topics of the team from Wikipedia", async () => {
    useModel();
    for (const fields of [
      { title: "Weihnachtsmarkt", ar: "سوق", cat: "Kultur" },
      { title: "Leere Seite", ar: "فارغة" },
      { title: "Bierbrauerei", ar: "x" },
      { title: "Ja", ar: "x" },
      { title: "Müll & Straße", ar: " " },
      { title: "Müll & Straße", ar: "شارع" },
    ]) {
      await admin({ action: "mag", op: "topic", ...fields });
    }
    for (let count = 0; count < 70; count++) await step();
    const texts = (await rowsOf("SELECT lv FROM magazine_bank")).results;
    expect(texts.length).toBeGreaterThan(3);
    expect(logs[1]).toEqual(logs[0]);
  });
});

describe("the editor of the admin area", () => {
  const TEXT = "Heute nimmt Lina am Kurs teil. Sie fängt früh an.\r\n\r\nDer Kurs kostet nichts! Xyzabc-Wort steht da.";
  const QUIZ = [
    { q: "Was?", o: ["a", "", "b"], a: 1, x: "Weil" },
    { q: "", o: ["a", "b"], a: 0 },
    { q: "Eins", o: ["a"], a: 0 },
    { q: "Falsch", o: ["a", "b"], a: 7 },
    { q: "Kein Feld", o: "ab" },
  ];
  const article = (fields: Json = {}) => ({
    ...{ action: "save", lv: "A2", title: "Ein Kurs", text: TEXT, cat: "Bildung", summary: "Kurz", quiz: QUIZ },
    ...{ src: { name: "Wir", url: "ftp://x", lic: "CC", lic_url: "https://x.example" }, img: "/a.webp", alt: "Bild" },
    ...fields,
  });

  it("saves, publishes and archives an article", async () => {
    for (const fields of [{ lv: "X" }, { title: "ab" }, { text: "  " }]) await admin(article(fields));
    const { id } = (await admin(article())).body;
    await admin(article({ quiz: "x", src: 5, img: "javascript:x", cat: "?" }));
    for (const action of ["publish", "archive", "republish", "publish", "nichts", "constructor"])
      await admin({ action, id });
    await admin({ action: "publish", id: 999 });
    await admin(article({ id, title: "Neuer Titel" }));
    await change(
      "UPDATE reading_articles SET pack = ? WHERE id = ?",
      JSON.stringify({ audio: ["a.mp3"], ar: "x" }),
      id,
    );
    await admin(article({ id, title: "Dritter Titel" }));
    await admin(article({ id, text: "Ein anderer Text." }));
    for (const query of ["", "?status=active", "?status=expired", "?status=draft", "?status=archived", "?status=x"]) {
      await ask(`/api/admin/reading${query}`, { staff: "admin" });
    }
    await ask(`/api/admin/reading?id=${id}`, { staff: "admin" });
    await ask("/api/admin/reading?id=999", { staff: "admin" });
  });

  it("asks a language model for the words the lexicon does not know", async () => {
    useModel();
    for (let round = 0; round < 25; round++) {
      await admin(
        article({ text: `${TEXT}\n\nRunde${"abcdefghijklmnopqrstuvwxyz"[round]} Qwertz läuft schnellstens.` }),
      );
    }
    expect(logs[1].length).toBeGreaterThan(20);
    expect(logs[1]).toEqual(logs[0]);
  });

  it("closes the reports of students", async () => {
    const { id } = (await admin(article())).body;
    await admin({ action: "publish", id });
    await reading({ mag: false });
    await both("/api/me/reading/report", { user: PAYING, body: { a: id, pi: 0, ti: 1, note: "falsch" } });
    await ask("/api/admin/reading?reports=1", { staff: "admin" });
    await admin({ action: "report", id: 1 });
    await ask("/api/admin/reading?reports=1", { staff: "admin" });
  });

  it("is for administrators only", async () => {
    for (const staff of [undefined, String(TRAINER)]) {
      expect((await ask("/api/admin/reading", { staff })).status).toBe(staff ? 403 : 401);
      expect((await ask("/api/admin/reading", { staff, body: { action: "run" } })).status).toBe(staff ? 403 : 401);
    }
  });
});

describe("the question at the end of a magazine text", () => {
  it("is corrected, some times a day", async () => {
    await onBoth((side) => addBank(side));
    await both("/api/me/reading", { user: PAYING });
    const talk = (body: Json) => both("/api/me/reading/talk", { user: PAYING, body: { id: 1, ...body } });
    await talk({ text: "Ja." });
    await talk({ id: 99, text: "Ich kaufe oft Brot und Milch." });
    for (let count = 0; count < 14; count++) {
      await talk({ text: "Ich kaufe oft Brot und Milch im Supermarkt.", lang: ["ar", "de", "x"][count % 3] });
    }
    await change("DELETE FROM hits");
    await saveSetting("ai", { enabled: false });
    await talk({ text: "Ich kaufe oft Brot und Milch im Supermarkt." });
    await change("UPDATE reading_articles SET pack = NULL");
    await talk({ text: "Ich kaufe oft Brot und Milch im Supermarkt." });
  });
});
