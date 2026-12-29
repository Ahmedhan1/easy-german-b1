import { playFirst, recordingAddresses } from "../lib/recording-player";

/** Plays the recorded examples of an article (`.say`, the recording is /voice/<data-v>.mp3); a second tap stops. */
export function listenToExamples() {
  let audio: HTMLAudioElement | undefined;
  let playing: HTMLElement | undefined;
  function stop() {
    audio?.pause();
    playing?.classList.remove("on");
    playing = undefined;
  }
  document.addEventListener("click", ({ target }) => {
    const button = (target as Element).closest<HTMLElement>(".say[data-v]");
    if (!button) return;
    const isSame = button === playing;
    stop();
    if (isSame) return;
    const sound = new Audio();
    // the end of an earlier recording must not stop this one
    const onEnd = () => audio === sound && stop();
    audio = sound;
    playing = button;
    button.classList.add("on");
    sound.onended = onEnd;
    playFirst(sound, recordingAddresses(button.dataset.v ?? "")).catch(onEnd);
  });
}
