import { describe, expect, it, vi } from "vitest";
import { nextPiece } from "../../src/web/lab/interview/call";
import { toWav } from "../../src/web/lab/interview/ears";

vi.mock("../../src/web/lib/speech", () => ({ germanVoices: () => [] }));

/** What Frau Schulz says one after the other while her answer is still being written. */
function spoken(text: string): string[] {
  const pieces: string[] = [];
  let rest = text;
  for (let cut = nextPiece(rest, true); cut; cut = nextPiece(rest, false)) {
    pieces.push(cut[0]);
    rest = cut[1];
  }
  return [...pieces, rest];
}

describe("the lab of the spoken interview", () => {
  it("speaks a sentence as soon as the next one begins", () => {
    expect(spoken("Guten Tag. Wie geht es Ihnen? Gut")).toEqual(["Guten Tag.", "Wie geht es Ihnen?", "Gut"]);
  });
  it("waits while a sentence may still go on", () => {
    expect(nextPiece("Das kostet 3.", true)).toBeNull();
    expect(nextPiece("Das kostet 3.50 Euro", true)).toBeNull();
    expect(nextPiece("Guten Tag. ", true)).toEqual(["Guten Tag.", ""]);
  });
  it("begins early at a comma, and later only cuts long clauses there", () => {
    const text = "Schön, dass Sie heute gekommen sind, wir";
    expect(nextPiece(text, true)).toBeNull();
    expect(nextPiece("Vielen Dank für die Antwort, das", true)).toEqual(["Vielen Dank für die Antwort,", "das"]);
    expect(nextPiece("Vielen Dank für die Antwort, das", false)).toBeNull();
  });
  it("uploads 16 kHz, whatever the microphone delivers", async () => {
    const second = Float32Array.from({ length: 48_000 }, () => 0.5);
    const file = new DataView(await toWav(second, 48_000).arrayBuffer());
    expect(file.byteLength).toBe(44 + 16_000 * 2);
    expect(file.getUint32(24, true)).toBe(16_000);
    expect(file.getUint32(40, true)).toBe(32_000);
    expect(file.getInt16(44 + 200, true)).toBe(16_383);
  });
});
