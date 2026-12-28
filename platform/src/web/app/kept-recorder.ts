import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The recorder of the student app (speak.js). The views that have moved use the same one as the others: only one microphone
 * is on at a time, the app ends a recording when the student opens another page, and a recording that has not been handed in
 * is kept on the device under its key.
 */
interface LegacyRecorder {
  blob: Blob | null;
  url?: string;
  /** The app then tells the student that the recording is kept when it has to end it. */
  keep?: boolean;
  /** Settled when the recording is stored on the device: true if that worked. */
  saved?: Promise<boolean>;
  toggle: () => Promise<void>;
  stop: () => void;
  upload: () => Promise<string | null>;
  restore: () => Promise<boolean>;
  forget: () => Promise<void>;
}
type Report = (state: "rec" | "done", seconds: number, address?: string) => void;

declare global {
  interface Window {
    DRec?: ((report: Report, key?: string) => LegacyRecorder) & {
      store: (task: "keys") => Promise<string[]>;
      /** The speech recognition that is running. */
      sr?: { abort: () => void };
    };
  }
}

export interface Recording {
  state: "none" | "recording" | "done" | "restored" | "refused";
  seconds: number;
  address?: string;
}
const NONE: Recording = { state: "none", seconds: 0 };

interface Entry {
  recorder: LegacyRecorder;
  report: Report;
  /** What was uploaded already, so that a second attempt to hand in does not upload it again. */
  uploaded?: { blob: Blob; key: string };
}
/** They live as long as the page: a recording is still there when the student comes back to it. */
const entries = new Map<string, Entry>();

const storedKeys = () => window.DRec?.store("keys").catch((): string[] => []) ?? Promise.resolve([]);

export const canRecord = () => Boolean(window.DRec && window.MediaRecorder && navigator.mediaDevices);

function entryOf(key: string): Entry | undefined {
  const known = entries.get(key);
  if (known || !window.DRec) return known;
  const entry: Entry = {
    recorder: window.DRec((...report) => entry.report(...report), key),
    report: () => undefined,
  };
  entries.set(key, entry);
  return entry;
}

const restored = ({ recorder }: Entry): Recording => ({
  state: "restored",
  seconds: 0,
  ...(recorder.url && { address: recorder.url }),
});

export function useKeptRecorder(key: string, onDone?: (seconds: number) => void) {
  const [recording, setRecording] = useState<Recording>(() => {
    const entry = entries.get(key);
    return entry?.recorder.blob ? restored(entry) : NONE;
  });

  // the newest closure of the view takes the reports
  useEffect(() => {
    const entry = entryOf(key);
    if (!entry) return;
    entry.report = (state, seconds, address) => {
      setRecording({ state: state === "rec" ? "recording" : "done", seconds, ...(address && { address }) });
      if (state === "done") onDone?.(seconds);
    };
  });
  useEffect(() => {
    let left = false;
    void (async () => {
      const entry = entryOf(key);
      if (!entry || entry.recorder.blob || !(await storedKeys()).includes(key)) return;
      if ((await entry.recorder.restore()) && !left) setRecording(restored(entry));
    })();
    return () => {
      left = true;
    };
  }, [key]);

  const toggle = async () => {
    const entry = entryOf(key);
    if (!entry) return;
    entry.recorder.keep = true;
    await entry.recorder.toggle().catch(() => setRecording({ state: "refused", seconds: 0 }));
  };
  /** The key of the uploaded recording; null when there is none. */
  const upload = useCallback(async () => {
    const entry = entries.get(key);
    const blob = entry?.recorder.blob;
    if (!entry || !blob) return null;
    if (entry.uploaded?.blob !== blob) {
      const uploadedKey = await entry.recorder.upload();
      if (!uploadedKey) throw new Error("upload incomplete");
      entry.uploaded = { blob, key: uploadedKey };
    }
    return entry.uploaded.key;
  }, [key]);
  const forget = () => {
    void entries.get(key)?.recorder.forget();
    entries.delete(key);
    setRecording(NONE);
  };
  const storedOnDevice = () => entries.get(key)?.recorder.saved ?? Promise.resolve(false);
  const stop = async () => {
    entries.get(key)?.recorder.stop();
    // the browser hands over the last part of the sound a moment later
    await new Promise((resolve) => setTimeout(resolve, 400));
  };
  return { recording, toggle, upload, forget, stop, storedOnDevice };
}

/** A recorder for one page: what it records is not kept on the device. */
export function usePageRecorder(onDone: (recording: Blob, seconds: number) => void) {
  const [recording, setRecording] = useState<Recording>(NONE);
  const recorder = useRef<LegacyRecorder>(undefined);
  const latest = useRef(onDone);
  useEffect(() => {
    latest.current = onDone;
  });
  const toggle = async () => {
    recorder.current ??= window.DRec?.((state, seconds, address) => {
      setRecording(({ address: last }) => ({
        state: state === "rec" ? "recording" : "done",
        seconds,
        ...((address ?? last) && { address: address ?? last }),
      }));
      const blob = recorder.current?.blob;
      if (state === "done" && blob) latest.current(blob, seconds);
    });
    await recorder.current?.toggle().catch(() => setRecording({ state: "refused", seconds: 0 }));
  };
  return { recording, toggle };
}
