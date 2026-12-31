/**
 * Where the recordings lie: in our own Worker, or (VITE_VOICE_HOST while building, scripts/voice-host.ts) at an address that
 * serves them as plain files. There a recording is no request to the Worker, of which the free plan allows 100,000 a day.
 */
const VOICE_HOST = import.meta.env.VITE_VOICE_HOST ?? "";
/**
 * How often in a row only our Worker had the recording. One that is new is missing at the other address; several mean that
 * this network does not reach it, and until the page is opened again it is not asked any more.
 */
let misses = 0;
const MOST_MISSES = 3;
export const recordingAddresses = (name: string): string[] =>
  [...new Set([misses < MOST_MISSES ? VOICE_HOST : "", ""])].map((host) => `${host}/voice/${name}.mp3`);

/** Plays from the first address that answers; fails like `play` when none does. */
export async function playFirst(audio: HTMLAudioElement, [address = "", ...others]: string[]): Promise<void> {
  audio.src = address;
  try {
    await audio.play();
    if (others.length) misses = 0;
  } catch (error) {
    // stopped, or not allowed to be heard: another address would not help
    if (!others.length || !audio.error || audio.src !== new URL(address, location.href).href) throw error;
    await playFirst(audio, others);
    misses++;
  }
}
