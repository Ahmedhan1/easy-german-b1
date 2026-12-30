import { type RefObject, useEffect, useRef, useState } from "react";
import { PLAYER, partBefore } from "./film-address";

/**
 * On an iPhone the film goes to a screen of its own, from which a page cannot bring it back to its question. So there is
 * no button for it where the page has no full screen.
 */
export const fullScreenOption = () => (document.fullscreenEnabled ? "" : "&fs=0");

const send = (frame: HTMLIFrameElement | null, message: object) =>
  frame?.contentWindow?.postMessage(JSON.stringify(message), PLAYER);

export const command = (frame: HTMLIFrameElement | null, func: string, args: unknown[] = []) =>
  send(frame, { event: "command", func, args });

export function listen(frame: HTMLIFrameElement | null) {
  send(frame, { event: "listening", id: 1, channel: "widget" });
  // only then does the player say that a film was removed or may not be shown here
  command(frame, "addEventListener", ["onError"]);
}

export interface FilmQuestions {
  /** The number of the question that is open or comes next; the number of questions when all are answered. */
  at: number;
  answered: number;
  open: boolean;
  /** The player cannot show the film: it was removed, or it may not be embedded any more. */
  isMissing: boolean;
  /** Asks the next question: about a scene, once it has been seen. */
  ask: () => void;
  /** Back to the part the question is about; missing when it is about no part. */
  hearAgain?: () => void;
  goOn: () => void;
}

/** The player tells its time at least every second, so a longer way was a jump of the viewer. */
const JUMP = 15;

/**
 * Lets a film of YouTube's player stop at these seconds, until its question is answered. The player tells the time it
 * has reached, and takes commands, through messages. A question is asked only when its scene has been played; scenes
 * that were jumped over are asked about at the end. With `afterFilm` the questions are about no scene: they come one
 * after the other when the film is over.
 */
export function useFilmQuestions(
  frame: RefObject<HTMLIFrameElement | null>,
  stops: number[],
  /** The film has begun to play. */
  onPlay: () => void,
  afterFilm = false,
): FilmQuestions {
  const [isMissing, setMissing] = useState(false);
  const [shown, setShown] = useState<{ answered: number[]; open?: number | undefined }>({ answered: [] });
  // the messages arrive several times a second, also between two drawings
  const now = useRef({
    answered: [] as number[],
    /** The questions whose scene has been played: two scenes can end between two messages. */
    seen: [] as number[],
    open: undefined as number | undefined,
    /** Undefined until the player has said something. */
    time: undefined as number | undefined,
    playing: false,
    ended: false,
    pausedAt: 0,
  });
  const show = () => setShown({ answered: now.current.answered, open: now.current.open });
  const left = (answered: number[]) => stops.flatMap((_, number) => (answered.includes(number) ? [] : [number]));
  const pause = () => {
    now.current.pausedAt = Date.now();
    command(frame.current, "pauseVideo");
  };
  const openQuestion = (number: number) => {
    now.current.open = number;
    show();
    pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
  };
  const playPart = (number: number) => {
    command(frame.current, "seekTo", [partBefore(stops, number), true]);
    command(frame.current, "playVideo");
  };
  const receive = useRef((_: MessageEvent) => {});
  useEffect(() => {
    receive.current = (event) => {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== PLAYER) return;
      let info: { playerState?: number; currentTime?: number };
      try {
        const message = JSON.parse(event.data);
        if (message.event === "onError") return setMissing(true);
        info = message.info ?? {};
      } catch {
        return;
      }
      const { playing, open, answered, time: before = 0 } = now.current;
      const first = now.current.time === undefined;
      if (info.playerState !== undefined) {
        now.current.playing = info.playerState === 1;
        if (info.playerState === 0) now.current.ended = true;
        if (info.playerState === 1) {
          now.current.ended = false;
          setMissing(false);
        }
      }
      if (now.current.playing && !playing) onPlay();
      const time = info.currentTime ?? before;
      now.current.time = time;
      // the first message may come late: the film ran before it, from its beginning
      const played = time > before && (first || time - before <= JUMP);
      const isSeen = (stop: number, number: number) =>
        stop <= time && (now.current.seen.includes(number) || (played && before < stop));
      now.current.seen = stops.flatMap((stop, number) => (isSeen(stop, number) ? [number] : []));
      if (open !== undefined) {
        // the question first, then the film; an order takes a moment to arrive
        if (info.playerState === 1 && Date.now() > now.current.pausedAt + 1500) pause();
        return;
      }
      const next = left(answered).find((number) => now.current.ended || now.current.seen.includes(number));
      if (next !== undefined) openQuestion(next);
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
  const at = shown.open ?? left(shown.answered)[0] ?? stops.length;
  return {
    at,
    answered: shown.answered.length,
    open: shown.open !== undefined,
    isMissing,
    ask: () => {
      const { open, answered, time, ended } = now.current;
      const [next] = left(answered);
      if (open !== undefined || next === undefined) return;
      const stop = stops[next] ?? 0;
      // a player that says nothing is blocked: then the question is better than nothing
      if (afterFilm || ended || time === undefined || time >= stop) return openQuestion(next);
      if (time >= partBefore(stops, next)) command(frame.current, "playVideo");
      else playPart(next);
    },
    ...(!afterFilm && {
      hearAgain: () => {
        const { open } = now.current;
        if (open === undefined) return;
        now.current.open = undefined;
        now.current.ended = false;
        // until the player is back there it still tells the old time
        now.current.seen = [];
        show();
        playPart(open);
      },
    }),
    goOn: () => {
      const { open, answered, ended } = now.current;
      if (open === undefined) return;
      now.current.answered = [...answered, open];
      now.current.open = undefined;
      const [next] = left(now.current.answered);
      if (next !== undefined && (ended || afterFilm)) return openQuestion(next);
      show();
      // a film that is over would begin again
      if (!ended) command(frame.current, "playVideo");
    },
  };
}
