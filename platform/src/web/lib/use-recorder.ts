import { useEffect, useRef, useState } from "react";

const FORMAT = "audio/webm;codecs=opus";

export interface Recorder {
  state: "idle" | "recording" | "refused";
  seconds: number;
  recording: Blob | null;
  /** For an <audio> element. */
  address: string | undefined;
  start: () => Promise<void>;
  /** Ends a running recording; the last recording, if there is one. */
  stop: () => Promise<Blob | null>;
  discard: () => void;
}

/** Records from the microphone, for at most `limit` seconds. */
export function useRecorder(limit: number): Recorder {
  const [state, setState] = useState<Recorder["state"]>("idle");
  const [seconds, setSeconds] = useState(0);
  const [recording, setRecording] = useState<Blob | null>(null);
  const [address, setAddress] = useState<string>();
  const active = useRef<{ recorder: MediaRecorder; done: Promise<Blob> } | null>(null);
  const gone = useRef(false);

  const stop = async () => {
    if (!active.current) return recording;
    const { recorder, done } = active.current;
    if (recorder.state === "recording") recorder.stop();
    return done;
  };

  useEffect(() => {
    if (state !== "recording") return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [state]);
  useEffect(() => {
    if (state === "recording" && seconds >= limit) active.current?.recorder.stop();
  }, [state, seconds, limit]);
  // leaving the page turns the microphone off
  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      if (active.current?.recorder.state === "recording") active.current.recorder.stop();
    };
  }, []);
  useEffect(() => () => void (address && URL.revokeObjectURL(address)), [address]);

  const start = async () => {
    try {
      const microphone = await navigator.mediaDevices.getUserMedia({ audio: true });
      const release = () => {
        for (const track of microphone.getTracks()) track.stop();
      };
      if (gone.current) return release();
      const recorder = new MediaRecorder(
        microphone,
        MediaRecorder.isTypeSupported(FORMAT) ? { mimeType: FORMAT, audioBitsPerSecond: 32000 } : {},
      );
      const chunks: Blob[] = [];
      recorder.ondataavailable = (event) => chunks.push(event.data);
      const done = new Promise<Blob>((resolve) => {
        recorder.onstop = () => {
          release();
          active.current = null;
          const blob = new Blob(chunks, { type: (recorder.mimeType || "audio/webm").split(";")[0] });
          setRecording(blob);
          setAddress(URL.createObjectURL(blob));
          setState("idle");
          resolve(blob);
        };
      });
      active.current = { recorder, done };
      recorder.start();
      setSeconds(0);
      setState("recording");
    } catch {
      setState("refused");
    }
  };

  const discard = () => {
    setRecording(null);
    setAddress(undefined);
  };

  return { state, seconds, recording, address, start, stop, discard };
}
