/**
 * The microphone. One recorder runs at a time, for at most two and a half minutes. When the student opens another view the
 * recording ends, stays with its recorder, and the view that is gone is not told any more. With a key the finished
 * recording is also kept on this device, at most three days and until it is handed in or the student signs out: a closed
 * browser or a lost connection does not lose it.
 */
const LONGEST = 150;
const KEPT_FOR = 3 * 24 * 60 * 60 * 1000;
const SMALLEST = 1000;
const FORMAT = "audio/webm;codecs=opus";

export type Report = (state: "rec" | "done", seconds: number, address?: string) => void;
interface Kept {
  at: number;
  sec: number;
  blob: Blob;
}

/** The recordings kept on this device. */
function onDevice<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open("dd_rec", 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore("r");
    opening.onerror = () => reject(opening.error);
    opening.onblocked = () => reject(new Error("blocked"));
    opening.onsuccess = () => {
      const database = opening.result;
      const transaction = database.transaction("r", mode);
      const request = work(transaction.objectStore("r"));
      transaction.oncomplete = () => {
        database.close();
        resolve(request.result);
      };
      transaction.onerror = transaction.onabort = () => {
        database.close();
        reject(transaction.error);
      };
    };
  });
}
export const storedKeys = () => onDevice("readonly", (store) => store.getAllKeys()) as Promise<string[]>;
export const forgetRecordings = () => onDevice("readwrite", (store) => store.clear());

export const canRecord = () => Boolean(window.MediaRecorder && navigator.mediaDevices);

let current: Recorder | undefined;
let view = 0;
/** The speech recognition that is running. */
let recognition: { abort: () => void } | undefined;
export const setRecognition = (running: typeof recognition) => {
  recognition = running;
};

/** Another view opens: the microphone goes off. The recorder that had to end, if there was one. */
export function leaveRecorder(): Recorder | undefined {
  view++;
  recognition?.abort();
  recognition = undefined;
  const left = current;
  left?.leave();
  current = undefined;
  return left;
}

export class Recorder {
  blob: Blob | null = null;
  address?: string;
  /** The student is told that the recording is kept when a change of the view has to end it. */
  keep = false;
  /** Settled when the recording is stored on the device: true if that worked. */
  saved?: Promise<boolean>;
  private running: MediaRecorder | undefined;
  private isLeft = false;

  constructor(
    private readonly report: Report,
    private readonly key?: string,
  ) {}

  stop() {
    if (this.running?.state === "recording") this.running.stop();
  }
  leave() {
    this.isLeft = true;
    this.stop();
  }
  /** Begins or ends a recording; fails without the permission to use the microphone. */
  async toggle(): Promise<void> {
    if (this.running?.state === "recording") return this.running.stop();
    if (current !== this) current?.stop();
    const opened = view;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const release = () => {
      for (const track of stream.getTracks()) track.stop();
    };
    // left while the browser was asking for the microphone
    if (opened !== view) return release();
    const recorder = new MediaRecorder(
      stream,
      MediaRecorder.isTypeSupported(FORMAT) ? { mimeType: FORMAT, audioBitsPerSecond: 32_000 } : {},
    );
    const tell: Report = (...news) => {
      if (!this.isLeft) this.report(...news);
    };
    const chunks: Blob[] = [];
    let seconds = 0;
    const clock = setInterval(() => {
      seconds++;
      tell("rec", seconds);
      if (seconds >= LONGEST) this.stop();
    }, 1000);
    recorder.ondataavailable = ({ data }) => chunks.push(data);
    recorder.onstop = () => {
      clearInterval(clock);
      if (current === this) current = undefined;
      release();
      const blob = new Blob(chunks, { type: (recorder.mimeType || "audio/webm").replace(/;.*/, "") });
      this.blob = blob;
      this.address = URL.createObjectURL(blob);
      const { key } = this;
      if (key) {
        const kept: Kept = { at: Date.now(), sec: seconds, blob };
        this.saved = onDevice("readwrite", (store) => store.put(kept, key)).then(
          () => true,
          () => false,
        );
      }
      tell("done", seconds, this.address);
    };
    this.isLeft = false;
    this.running = recorder;
    current = this;
    recorder.start();
    tell("rec", 0);
  }
  /** The key of the uploaded recording; null when there is nothing worth sending. */
  async upload(): Promise<string | null> {
    if (!this.blob || this.blob.size < SMALLEST) return null;
    const response = await fetch("/api/upload?kind=hw", {
      method: "POST",
      headers: { "Content-Type": this.blob.type || "audio/webm" },
      body: this.blob,
    });
    const answer = (await response.json().catch(() => ({}))) as { key?: string; error?: string };
    if (!answer.key) throw new Error(answer.error ?? "upload failed");
    return answer.key;
  }
  /** Brings back what was recorded before the page was closed. */
  async restore(): Promise<boolean> {
    const { key } = this;
    if (!key || this.blob) return false;
    const kept = await onDevice("readonly", (store) => store.get(key) as IDBRequest<Kept | undefined>).catch(
      () => undefined,
    );
    if (!kept?.blob || this.blob || Date.now() - kept.at > KEPT_FOR) return false;
    this.blob = kept.blob;
    this.address = URL.createObjectURL(kept.blob);
    return true;
  }
  async forget(): Promise<void> {
    const { key } = this;
    if (key) await onDevice("readwrite", (store) => store.delete(key)).catch(() => undefined);
  }
}
