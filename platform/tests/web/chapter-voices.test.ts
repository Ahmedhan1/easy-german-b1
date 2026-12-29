import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ChapterVoices, recordingsIn } from "../../src/web/arcade/chapter-voices";

const NAMES = Array.from({ length: 30 }, (_, index) => `v_${index}.mp3`);
let requests: string[] = [];
let revoked = 0;
const settle = () => new Promise((resolve) => setTimeout(resolve, 5));

beforeEach(() => {
  requests = [];
  revoked = 0;
  const pieces: Blob[] = [];
  vi.stubGlobal("fetch", async (address: string) => {
    requests.push(address);
    const names = (address.split("?f=")[1] ?? "").split(",");
    return new Response(names.join(""), { headers: { "X-Sizes": names.map(({ length }) => length).join() } });
  });
  vi.spyOn(URL, "createObjectURL").mockImplementation((piece) => `blob:${pieces.push(piece as Blob) - 1}`);
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => void revoked++);
  contentOf = (address) => (pieces[Number(address.slice(5))] as Blob).text();
});
let contentOf: (address: string) => Promise<string>;
afterEach(() => vi.unstubAllGlobals());

it("finds the recordings of a story in their order", () => {
  const story = { beats: [{ lines: [{ audio: "a.mp3", de: "Hör zu.mp3 !" }] }, { opts: [{ audio: "b-1.mp3" }] }] };
  expect(recordingsIn(story)).toEqual(["a.mp3", "b-1.mp3"]);
});

it("plays thirty lines with three requests, each line with its own sound", async () => {
  const voices = new ChapterVoices("/c/", NAMES);
  await settle();
  for (const name of NAMES) {
    const address = voices.address(name);
    expect(await contentOf(address)).toBe(name);
    await settle();
  }
  expect(requests).toHaveLength(3);
  voices.close();
  expect(revoked).toBe(30);
});

it("jumps with the player, and plays a line that is not here yet from its own address", async () => {
  const voices = new ChapterVoices("/c/", NAMES);
  expect(voices.address("v_0.mp3")).toBe("/c/v_0.mp3");
  expect(voices.address("v_20.mp3")).toBe("/c/v_20.mp3");
  expect(voices.address("other.mp3")).toBe("/c/other.mp3");
  await settle();
  expect(requests[1]).toMatch(/f=v_21.mp3,.*v_29.mp3$/);
  expect(voices.address("v_21.mp3")).toMatch(/^blob:/);
});

it("goes on with single files when the packs are refused", async () => {
  vi.stubGlobal("fetch", async () => new Response("", { status: 503 }));
  const voices = new ChapterVoices("/c/", NAMES);
  await settle();
  expect(voices.address("v_3.mp3")).toBe("/c/v_3.mp3");
});
