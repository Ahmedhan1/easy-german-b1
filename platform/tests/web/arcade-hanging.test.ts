import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ask, askOnce, NoConnection } from "../../src/web/arcade/server";
import { Voice } from "../../src/web/arcade/voice";

/** A recording that starts and then stands still, as after a lost connection: no "ended", no "error". */
class StandingAudio {
  currentTime = 0;
  onended?: () => void;
  onerror?: () => void;
  play = () => Promise.resolve();
  pause() {}
}

describe("a game does not wait for ever", () => {
  let audio: StandingAudio;
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("document", { hidden: false });
    vi.stubGlobal(
      "Audio",
      class extends StandingAudio {
        constructor() {
          super();
          audio = this;
        }
      },
    );
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("goes on when a recording stands still", async () => {
    const heard = vi.fn();
    void new Voice().play("line.mp3").then(heard);
    await vi.advanceTimersByTimeAsync(5000);
    expect(heard).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(2500);
    expect(heard).toHaveBeenCalledOnce();
  });

  it("does not cut a long line that is being heard", async () => {
    const heard = vi.fn();
    void new Voice().play("line.mp3").then(heard);
    for (let second = 0; second < 30; second++) {
      audio.currentTime++;
      await vi.advanceTimersByTimeAsync(1000);
    }
    expect(heard).not.toHaveBeenCalled();
    audio.onended?.();
    await vi.advanceTimersByTimeAsync(0);
    expect(heard).toHaveBeenCalledOnce();
  });

  it("takes a request without an answer as a lost connection", async () => {
    vi.useRealTimers();
    const patience = vi.spyOn(AbortSignal, "timeout").mockImplementation(() => {
      const end = new AbortController();
      setTimeout(() => end.abort(), 20);
      return end.signal;
    });
    const lost = (signal: AbortSignal) =>
      new Promise<never>((_, reject) => signal.addEventListener("abort", () => reject(new Error("aborted"))));
    vi.stubGlobal("fetch", (_: string, init: RequestInit) => lost(init.signal as AbortSignal));
    await expect(ask("/api/me/arcade/answer", { step: 1 })).rejects.toBeInstanceOf(NoConnection);
    // the head of the answer arrived, its text did not
    vi.stubGlobal("fetch", (_: string, init: RequestInit) =>
      Promise.resolve({ status: 200, json: () => lost(init.signal as AbortSignal) }),
    );
    await expect(ask("/api/me/arcade/answer", { step: 1 })).rejects.toBeInstanceOf(NoConnection);
    expect(await askOnce("/api/me/arcade/answer", { step: 1 })).toEqual({ ok: false, status: 0 });
    patience.mockRestore();
  });
});
