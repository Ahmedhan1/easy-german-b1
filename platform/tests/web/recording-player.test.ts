import { beforeEach, expect, it, vi } from "vitest";

const load = async (host: string) => {
  vi.resetModules();
  vi.stubEnv("VITE_VOICE_HOST", host);
  return import("../../src/web/lib/recording-player");
};
/** Plays what `working` accepts, like a browser that cannot reach the other addresses. */
function player(working: (address: string) => boolean, onTry?: () => void) {
  const tried: string[] = [];
  const audio = {
    error: null as object | null,
    src: "",
    play: async () => {
      tried.push(audio.src);
      const isWorking = working(audio.src);
      audio.src = new URL(audio.src, "https://dabei.test/app/").href;
      audio.error = isWorking ? null : {};
      onTry?.();
      if (!isWorking) throw new Error("no sound");
    },
  };
  return { audio: audio as unknown as HTMLAudioElement, tried };
}
beforeEach(() => void vi.stubGlobal("location", { href: "https://dabei.test/app/" }));

it("asks our own server when the recordings have no address of their own", async () => {
  const { recordingAddresses } = await load("");
  expect(recordingAddresses("f1")).toEqual(["/voice/f1.mp3"]);
});

it("asks the address of the recordings first, and our server when it does not answer", async () => {
  const { playFirst, recordingAddresses } = await load("https://voice.dabei.test");
  const addresses = recordingAddresses("f1");
  const good = player(() => true);
  await playFirst(good.audio, addresses);
  expect(good.tried).toEqual(["https://voice.dabei.test/voice/f1.mp3"]);
  const blocked = player((address) => address.startsWith("/"));
  await playFirst(blocked.audio, addresses);
  expect(blocked.tried).toEqual(["https://voice.dabei.test/voice/f1.mp3", "/voice/f1.mp3"]);
  const silent = player(() => false);
  await expect(playFirst(silent.audio, addresses)).rejects.toThrow("no sound");
});

it("tries nothing else once something new is played, or when sound is not allowed", async () => {
  const { playFirst, recordingAddresses } = await load("https://voice.dabei.test");
  const replaced = player(
    () => false,
    () => {
      replaced.audio.src = "https://dabei.test/voice/other.mp3";
    },
  );
  await expect(playFirst(replaced.audio, recordingAddresses("f1"))).rejects.toThrow();
  expect(replaced.tried).toHaveLength(1);
});
