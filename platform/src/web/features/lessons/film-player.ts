import { type RefObject, useEffect, useRef, useState } from "react";
import { PLAYER, partBefore } from "./film-address";

const send = (frame: HTMLIFrameElement | null, message: object) =>
  frame?.contentWindow?.postMessage(JSON.stringify(message), PLAYER);

export const command = (frame: HTMLIFrameElement | null, func: string, args: unknown[] = []) =>
  send(frame, { event: "command", func, args });

export const listen = (frame: HTMLIFrameElement | null) =>
  send(frame, { event: "listening", id: 1, channel: "widget" });

export interface FilmQuestions {
  /** How many questions are answered; the number of the one that is open. */
  at: number;
  open: boolean;
  /** Stops now and asks. */
  ask: () => void;
  /** Back to the part the question is about. */
  hearAgain: () => void;
  goOn: () => void;
}

/**
 * Lets a film of YouTube's player stop at these seconds, until its question is answered. The player tells the time it
 * has reached, and takes commands, through messages.
 */
export function useFilmQuestions(
  frame: RefObject<HTMLIFrameElement | null>,
  stops: number[],
  /** The film has begun to play. */
  onPlay: () => void,
): FilmQuestions {
  const [shown, setShown] = useState({ at: 0, open: false });
  // the messages arrive several times a second, also between two drawings
  const now = useRef({ at: 0, open: false, quietUntil: 0, playing: false });
  const change = (next: Partial<typeof now.current>) => {
    Object.assign(now.current, next);
    setShown({ at: now.current.at, open: now.current.open });
  };
  const ask = () => {
    if (now.current.open || now.current.at >= stops.length) return;
    change({ open: true, quietUntil: Date.now() + 1500 });
    command(frame.current, "pauseVideo");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
  };
  const receive = useRef((_: MessageEvent) => {});
  useEffect(() => {
    receive.current = (event) => {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== PLAYER) return;
      let info: { playerState?: number; currentTime?: number };
      try {
        info = JSON.parse(event.data).info ?? {};
      } catch {
        return;
      }
      const { at, open, quietUntil } = now.current;
      const quiet = Date.now() <= quietUntil;
      const { playing } = now.current;
      now.current.playing = info.playerState === undefined ? playing : info.playerState === 1;
      if (info.playerState === 1) {
        if (!playing) onPlay();
        // the question first, then the film
        if (open && !quiet) {
          now.current.quietUntil = Date.now() + 1500;
          command(frame.current, "pauseVideo");
        }
      }
      const reached = info.playerState === 0 || (info.currentTime ?? -1) >= (stops[at] ?? Number.POSITIVE_INFINITY);
      if (!open && !quiet && reached) ask();
    };
  });
  useEffect(() => {
    const onMessage = (event: MessageEvent) => receive.current(event);
    addEventListener("message", onMessage);
    const asking = setInterval(() => listen(frame.current), 1000);
    return () => {
      removeEventListener("message", onMessage);
      clearInterval(asking);
    };
  }, [frame]);
  return {
    ...shown,
    ask,
    hearAgain: () => {
      command(frame.current, "seekTo", [partBefore(stops, now.current.at), true]);
      command(frame.current, "playVideo");
      change({ open: false, quietUntil: Date.now() + 2500 });
    },
    goOn: () => {
      change({ open: false, at: now.current.at + 1, quietUntil: 0 });
      command(frame.current, "playVideo");
    },
  };
}
