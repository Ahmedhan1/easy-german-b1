/** The part of the Web Speech API that is used here; TypeScript does not know it, and Chrome has it under an older name. */
export interface Recognition {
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

export const recognition = () => window.SpeechRecognition ?? window.webkitSpeechRecognition;
export const canListen = () => Boolean(recognition());

/** One German sentence; undefined when nothing was understood or the microphone is not allowed. */
export function listenOnce(): Promise<string | undefined> {
  return new Promise((resolve) => {
    const Recognition = recognition();
    if (!Recognition) return resolve(undefined);
    const current = new Recognition();
    let said: string | undefined;
    Object.assign(current, { lang: "de-DE", interimResults: false });
    current.onresult = ({ results }) => {
      said = results[0]?.[0]?.transcript;
    };
    current.onerror = () => undefined;
    current.onend = () => resolve(said);
    try {
      current.start();
    } catch {
      resolve(undefined);
    }
  });
}
