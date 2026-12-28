import { useEffect, useRef, useState } from "react";

/** The part of the Web Speech API that is used here; TypeScript does not know it, and Chrome has it under an older name. */
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: (event: {
    resultIndex?: number;
    results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }>;
  }) => void;
  onerror: () => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  }
}

const recognition = () => window.SpeechRecognition ?? window.webkitSpeechRecognition;
export const canListen = () => Boolean(recognition());

/**
 * Writes down spoken German. "sentence" ends by itself, "speech" goes on until it is stopped. `guesses` is everything the
 * browser may have heard in a sentence, the most likely first.
 */
export function useSpeechRecognition(
  length: "sentence" | "speech",
  onEnd: (said: string | undefined, guesses: string[]) => void,
) {
  const [listening, setListening] = useState(false);
  /** No microphone, no permission, or no connection to the recognition. */
  const [failed, setFailed] = useState(false);
  const running = useRef<Recognition>(undefined);
  useEffect(
    () => () => {
      const last = running.current;
      running.current = undefined;
      last?.abort();
    },
    [],
  );
  const start = () => {
    const Recognition = recognition();
    if (!Recognition || running.current) return;
    const current = new Recognition();
    let said: string | undefined;
    let guesses: string[] = [];
    Object.assign(current, {
      lang: "de-DE",
      continuous: length === "speech",
      interimResults: false,
      maxAlternatives: 3,
    });
    current.onresult = ({ resultIndex = 0, results }) => {
      for (const result of Array.from(results).slice(resultIndex))
        if (result.isFinal !== false) {
          guesses = Array.from(result, ({ transcript }) => transcript);
          said = `${said ?? ""} ${result[0]?.transcript ?? ""}`.trim();
        }
    };
    current.onerror = () => setFailed(true);
    current.onend = () => {
      if (running.current !== current) return;
      running.current = undefined;
      setListening(false);
      onEnd(said, guesses);
    };
    running.current = current;
    // the app ends it when the student opens another page
    if (window.DRec) window.DRec.sr = current;
    try {
      current.start();
      setListening(true);
    } catch {
      running.current = undefined;
      setFailed(true);
      onEnd(undefined, []);
    }
  };
  return { listening, failed, start, stop: () => running.current?.stop() };
}
