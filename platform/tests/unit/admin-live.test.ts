import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { cairoMoments } from "../../src/web/features/admin/cairo";
import { DriveUpload } from "../../src/web/features/admin/live/drive-upload";
import {
  hasRoom,
  isOpen,
  type LiveSession,
  type LiveSessions,
  sortSessions,
  weekly,
} from "../../src/web/features/admin/live/live";

const NOW = Date.parse("2027-01-10T18:00:00Z");
const at = (minutes: number) => new Date(NOW + minutes * 60_000).toISOString();
const session = (own: Partial<LiveSession>): LiveSession => ({
  ...{ id: 1, starts_at: at(0), minutes: 45, title: null, week: null, level: null, host: null, host_name: null },
  ...{ link: null, capacity: 6, booked: 0, note: null, rec_url: null },
  ...own,
});
const data = (own: Partial<LiveSessions>): LiveSessions => ({
  ...{ me: 0, room: "", hosts: [], slots: [], bookings: [] },
  ...own,
});

describe("live lessons", () => {
  test("a lesson counts as past half an hour after its end; the last one comes first", () => {
    const sessions = [-300, -200, -74, 10].map((minutes, id) => session({ id, starts_at: at(minutes) }));
    const { coming, past } = sortSessions(sessions, NOW);
    expect(coming.map(({ id }) => id)).toEqual([2, 3]);
    expect(past.map(({ id }) => id)).toEqual([1, 0]);
  });

  test("the room opens an hour before", () => {
    expect(isOpen(session({ starts_at: at(59) }), NOW)).toBe(true);
    expect(isOpen(session({ starts_at: at(61) }), NOW)).toBe(false);
  });

  test("where a lesson takes place", () => {
    const hosts = [
      { id: 7, name: "A", room: true },
      { id: 8, name: "B", room: false },
    ];
    expect(hasRoom(session({ host: 7 }), data({ hosts }))).toBe(true);
    expect(hasRoom(session({ host: 8 }), data({ hosts }))).toBe(false);
    expect(hasRoom(session({ host: 8, link: "https://zoom.us/j/1" }), data({ hosts }))).toBe(true);
    // the room of the administrator is only for lessons without a trainer
    expect(hasRoom(session({}), data({ room: "https://meet.google.com/a" }))).toBe(true);
    expect(hasRoom(session({ host: 8 }), data({ hosts, room: "https://meet.google.com/a" }))).toBe(false);
  });

  test("the same time every week, also when the clocks are changed in between", () => {
    const { moments } = weekly("2027-04-23", "19:00, 21:00", 2);
    expect(moments.map((moment) => moment.toISOString())).toEqual([
      "2027-04-23T17:00:00.000Z",
      "2027-04-23T19:00:00.000Z",
      "2027-04-30T16:00:00.000Z",
      "2027-04-30T18:00:00.000Z",
    ]);
    expect(weekly("2027-04-23", "19:00", 99).moments).toHaveLength(20);
    expect(weekly("", "19:00", 1).moments).toEqual([]);
    expect(weekly("2027-04-23", "19:00، 25h", 1).wrong).toBe("25h");
    expect(cairoMoments("2027-01-10", "").moments).toEqual([]);
  });
});

/** Google's side of an upload: it stores what arrives, and answers as it was told to. */
class Google {
  stored = 0;
  file: string | undefined;
  /** What happens to the next parts: nothing is received, the answer is lost, or only some bytes are taken. */
  readonly faults: ("lost" | "unanswered" | number | { status: number })[] = [];
  readonly ranges: string[] = [];

  readonly fetch = async (_address: string, { headers: sent }: RequestInit): Promise<Response> => {
    const range = (sent as Record<string, string>)["Content-Range"] ?? "";
    this.ranges.push(range);
    const [, from, to, total] = /bytes (?:(\d+)-(\d+)|\*)\/(\d+|\*)/.exec(range) ?? [];
    if (from !== undefined) {
      const fault = this.faults.shift();
      if (fault === "lost") throw new TypeError("network");
      if (typeof fault === "object") return Response.json({}, fault);
      if (Number(from) !== this.stored) throw new Error(`a gap: ${range} after ${this.stored} bytes`);
      this.stored = typeof fault === "number" ? this.stored + fault : Number(to) + 1;
      if (fault === "unanswered") throw new TypeError("network");
    }
    if (total !== "*" && Number(total) === this.stored) return Response.json({ id: "F1" });
    const headers: Record<string, string> = this.stored ? { range: `bytes=0-${this.stored - 1}` } : {};
    return new Response(null, { status: 308, headers });
  };
}

describe("a file on its way into Google Drive", () => {
  let google: Google;
  beforeEach(() => {
    // no waiting between two tries
    vi.stubGlobal("setTimeout", (done: () => void) => queueMicrotask(done));
    google = new Google();
    vi.stubGlobal("fetch", google.fetch);
  });
  afterEach(() => void vi.unstubAllGlobals());
  const part = (size: number) => new Blob([new Uint8Array(size)]);

  test("part by part; the size is told with the last one", async () => {
    const upload = new DriveUpload("https://upload.example/1");
    expect(await upload.send(part(100))).toBeUndefined();
    expect(await upload.send(part(100))).toBeUndefined();
    expect(await upload.send(part(30), 230)).toEqual({ id: "F1" });
    expect(google.ranges).toEqual(["bytes 0-99/*", "bytes 100-199/*", "bytes 200-229/230"]);
  });

  test("a part that was lost is sent again; one that did arrive is not", async () => {
    const upload = new DriveUpload("https://upload.example/1");
    google.faults.push("lost", "lost", "unanswered");
    await upload.send(part(100));
    expect(upload.sent).toBe(100);
    expect(google.stored).toBe(100);
    expect(await upload.send(part(50), 150)).toEqual({ id: "F1" });
  });

  test("when Google took only some of the bytes, the rest follows", async () => {
    const upload = new DriveUpload("https://upload.example/1");
    google.faults.push(40, { status: 503 });
    expect(await upload.send(part(100), 100)).toEqual({ id: "F1" });
    expect(google.ranges).toEqual(["bytes 0-99/100", "bytes 40-99/100", "bytes */100", "bytes 40-99/100"]);
  });

  test("a refusal ends it, and nothing counts as sent", async () => {
    const upload = new DriveUpload("https://upload.example/1");
    google.faults.push({ status: 403 });
    await expect(upload.send(part(100))).rejects.toThrow("403");
    expect(upload.sent).toBe(0);
  });
});
