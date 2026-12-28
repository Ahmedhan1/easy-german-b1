import { type ReactNode, useEffect, useEffectEvent, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { LANES, type Obstacle, obstacles, type Trip } from "./route";
import { Ship } from "./sternpost";
import { STAR_TEXTS } from "./texts";

/** Milliseconds between two obstacles at the first port; every further port is faster. */
const PACE_MS = 1850;
const FASTER_MS = 110;
const MAX_FRAME_MS = 80;
const END = 3.12;
/** Where the ship is, and how far apart obstacles are, in percent of the width. */
const SHIP_AT = 18;
const DISTANCE = 76;
const middleOf = (lane: number) => `${(lane * 100) / LANES + 100 / LANES / 2}%`;

/** The flight to the next message: stars are collected, lightning costs points. */
export function Flight({
  trip,
  port,
  status,
  onHit,
  onArrive,
  children,
}: {
  trip: Trip;
  port: number;
  status: ReactNode;
  onHit: (isStar: boolean) => void;
  onArrive: () => void;
  children: ReactNode;
}) {
  const texts = useTexts(STAR_TEXTS);
  const [ahead, setAhead] = useState<Obstacle[]>(() => obstacles(trip.random));
  const [lane, setLane] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const elapsed = useRef(0);
  const elements = useRef(new Map<Obstacle, HTMLElement>());
  const pilot = useRef<HTMLDivElement>(null);

  const step = useEffectEvent((passed: number) => {
    elapsed.current += passed;
    const now = elapsed.current / (PACE_MS - port * FASTER_MS);
    for (const [obstacle, element] of elements.current)
      element.style.left = `${SHIP_AT + (obstacle.at - now) * DISTANCE}%`;
    const reached = ahead.filter(({ at }) => now >= at);
    if (reached.length) {
      setAhead(ahead.filter(({ at }) => now < at));
      const hit = reached.find((obstacle) => obstacle.lane === lane);
      if (hit) {
        onHit(hit.isStar);
        const flash = hit.isStar ? "brightness(2)" : "sepia(1) saturate(6)";
        pilot.current?.animate([{ filter: flash }, { filter: "none" }], 400);
      }
    }
    if (now > END) onArrive();
    return now <= END;
  });
  useEffect(() => {
    if (isPaused) return;
    let last: number | undefined;
    let frame = requestAnimationFrame(function fly(now) {
      const goesOn = step(last === undefined ? 0 : Math.min(now - last, MAX_FRAME_MS));
      last = now;
      if (goesOn) frame = requestAnimationFrame(fly);
    });
    return () => cancelAnimationFrame(frame);
  }, [isPaused]);

  const move = (to: number) => isPaused || setLane(Math.max(0, Math.min(LANES - 1, to)));
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === "ArrowUp") move(lane - 1);
    else if (event.key === "ArrowDown") move(lane + 1);
    else if (event.key === "Escape") setIsPaused(!isPaused);
    else return;
    event.preventDefault();
  });
  useEffect(() => {
    const onHidden = () => document.hidden && setIsPaused(true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);
  return (
    <>
      {status}
      <div className={`sky${isPaused ? " paused" : ""}`} dir="ltr">
        {texts.lanes.map((label, i) => (
          <button
            key={label}
            type="button"
            className="lane"
            data-act={`lane${i}`}
            aria-label={label}
            aria-pressed={i === lane}
            onClick={() => move(i)}
          />
        ))}
        <div id="pilot" ref={pilot} style={{ top: middleOf(lane) }}>
          <Ship />
        </div>
        {ahead.map((obstacle) => (
          <i
            key={`${obstacle.at} ${obstacle.lane}`}
            ref={(element) => {
              if (element) elements.current.set(obstacle, element);
              return () => void elements.current.delete(obstacle);
            }}
            className={obstacle.isStar ? "star" : "bolt"}
            style={{ top: middleOf(obstacle.lane) }}
          >
            {obstacle.isStar ? "★" : "ϟ"}
          </i>
        ))}
      </div>
      <section className="panel">
        {children}
        <div className="controls" dir="ltr">
          <button type="button" data-act="up" onClick={() => move(lane - 1)}>
            ↑ {texts.lanes[0]}
          </button>
          <button type="button" data-act="down" onClick={() => move(lane + 1)}>
            ↓ {texts.lanes[2]}
          </button>
          <button
            type="button"
            className="pause"
            data-act="pause"
            aria-label={isPaused ? texts.resume : texts.pause}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? "▶" : "Ⅱ"}
          </button>
          <button type="button" data-act="skip" onClick={onArrive}>
            {texts.toSentence}
          </button>
        </div>
        <small>{texts.steering}</small>
      </section>
    </>
  );
}
