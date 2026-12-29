/**
 * Where the recordings lie: in our own Worker, or (VITE_VOICE_HOST while building) at an address of the bucket itself. There a
 * recording is no request to the Worker, of which the free plan allows 100,000 a day.
 */
const VOICE_HOST = import.meta.env.VITE_VOICE_HOST ?? "";
export const recordingAddresses = (name: string): string[] =>
  [...new Set([VOICE_HOST, ""])].map((host) => `${host}/voice/${name}.mp3`);

/** Plays from the first address that answers; fails like `play` when none does. */
export async function playFirst(audio: HTMLAudioElement, [address = "", ...others]: string[]): Promise<void> {
  audio.src = address;
  try {
    await audio.play();
  } catch (error) {
    // stopped, or not allowed to be heard: another address would not help
    if (!others.length || !audio.error || audio.src !== new URL(address, location.href).href) throw error;
    await playFirst(audio, others);
  }
}
