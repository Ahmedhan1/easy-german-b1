import { useEffect, useRef, useState } from "react";

/** The part of the Web Speech API that is used here; TypeScript does not know it, and Chrome has it under an older name. */
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: (event: {
    resultIndex?: number;
    results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }>;
  }) => void;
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

/** Writes down spoken German. "sentence" ends by itself, "speech" goes on until it is stopped. */
export function useSpeechRecognition(length: "sentence" | "speech", onEnd: (said: string | undefined) => void) {
  const [listening, setListening] = useState(false);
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
    Object.assign(current, { lang: "de-DE", continuous: length === "speech", interimResults: false });
    current.onresult = ({ resultIndex = 0, results }) => {
      for (const result of Array.from(results).slice(resultIndex))
        if (result.isFinal !== false) said = `${said ?? ""} ${result[0]?.transcript ?? ""}`.trim();
    };
    current.onend = () => {
      if (running.current !== current) return;
      running.current = undefined;
      setListening(false);
      onEnd(said);
    };
    running.current = current;
    // the app ends it when the student opens another page
    if (window.DRec) window.DRec.sr = current;
    try {
      current.start();
      setListening(true);
    } catch {
      running.current = undefined;
    }
  };
  return { listening, start, stop: () => running.current?.stop() };
}
