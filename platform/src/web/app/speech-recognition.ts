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

/**
 * Writes down German speech while it goes on, also over pauses. Undefined when the browser cannot do it.
 * `onWords` gets what is certain and what may still change.
 */
export function writeSpeech(onWords: (certain: string, last: string) => void) {
  const Recognition = recognition();
  if (!Recognition) return;
  const current = new Recognition();
  let said = "";
  let going = true;
  let failed = false;
  let end = () => {};
  const ended = new Promise<void>((resolve) => {
    end = resolve;
  });
  Object.assign(current, { lang: "de-DE", continuous: true, interimResults: true, maxAlternatives: 1 });
  current.onresult = ({ resultIndex = 0, results }) => {
    let last = "";
    for (const result of Array.from(results).slice(resultIndex)) {
      const words = result[0]?.transcript ?? "";
      if (result.isFinal) said = `${said} ${words.trim()}`.trim();
      else last += words;
    }
    onWords(said, last.trim());
  };
  current.onerror = () => {
    failed = true;
  };
  current.onend = () => {
    // Chrome ends after a pause: it listens until it is stopped
    if (going && !failed)
      try {
        return current.start();
      } catch {
        // it does not want to go on
      }
    end();
  };
  try {
    current.start();
  } catch {
    return;
  }
  return {
    worked: () => !failed,
    /** What was said; the browser needs a moment for the last words. */
    stop: async () => {
      going = false;
      current.stop();
      await Promise.race([ended, new Promise((resolve) => setTimeout(resolve, 1200))]);
      return said;
    },
  };
}
