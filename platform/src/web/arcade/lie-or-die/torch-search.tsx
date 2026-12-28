import { type PointerEvent, useEffect, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { burst } from "../effects";
import { shuffled } from "../story";

const TEXTS = {
  ar: {
    seek: "ابحث عن الأدلة: حرّك الضوء، واضغط على ما تجده",
    found: (n: number, all: number) => `${n} من ${all}`,
    all: "أظهر كل الأدلة",
    go: "افحص الأدلة",
  },
  en: {
    seek: "Search for evidence: move the light and tap what you find",
    found: (n: number, all: number) => `${n} of ${all}`,
    all: "Show all evidence",
    go: "Examine the evidence",
  },
  de: {
    seek: "Such die Beweise: Bewege das Licht und tippe an, was du findest",
    found: (n: number, all: number) => `${n} von ${all}`,
    all: "Alle Beweise zeigen",
    go: "Beweise prüfen",
  },
};
const LIGHT_RADIUS = 190;

export interface Hidden {
  id: string;
  label: string;
  picture: string;
}

/** The scene is dark and a light follows the finger until everything is found; with the keyboard, Tab moves the light. */
export function TorchSearch({ items, onFind, onDone }: { items: Hidden[]; onFind: () => void; onDone: () => void }) {
  const texts = useTexts(TEXTS);
  const box = useRef<HTMLDivElement>(null);
  const goOn = useRef<HTMLButtonElement>(null);
  const [found, setFound] = useState<string[]>([]);
  const isComplete = found.length === items.length;
  // spread over the width, so that no piece covers another one
  const [places] = useState(() =>
    shuffled(items.map((_, i) => i)).map((column) => ({
      left: `${(column + 0.5) * (100 / items.length) + (Math.random() - 0.5) * (40 / items.length)}%`,
      top: `${30 + Math.random() * 38}%`,
      "--rot": `${Math.round(Math.random() * 24 - 12)}deg`,
    })),
  );
  useEffect(() => {
    const area = box.current?.getBoundingClientRect();
    if (area) lightAt(area.left + area.width / 2, area.top + area.height * 0.2);
  }, []);
  useEffect(() => {
    if (isComplete) goOn.current?.focus({ preventScroll: true });
  }, [isComplete]);

  // with every movement of the finger: written to the elements directly
  function lightAt(clientX: number, clientY: number) {
    const area = box.current?.getBoundingClientRect();
    if (!area) return;
    box.current?.style.setProperty("--x", `${clientX - area.left}px`);
    box.current?.style.setProperty("--y", `${clientY - area.top}px`);
    for (const item of box.current?.querySelectorAll<HTMLElement>(".act-i") ?? []) {
      const { left, top, width, height } = item.getBoundingClientRect();
      const distance = Math.hypot(left + width / 2 - clientX, top + height / 2 - clientY);
      item.style.setProperty("--l", Math.max(0.05, 1 - distance / LIGHT_RADIUS).toFixed(2));
    }
  }
  const follow = (event: PointerEvent) => lightAt(event.clientX, event.clientY);
  const take = (ids: string[]) => {
    setFound((before) => [...before, ...ids.filter((id) => !before.includes(id))]);
    onFind();
  };
  return (
    // biome-ignore lint/a11y/useSemanticElements: the search fills the scene; it is not part of a form
    <div
      ref={box}
      className={`act-s${isComplete ? " lit" : ""}`}
      role="group"
      aria-label={texts.seek}
      onPointerMove={follow}
      onPointerDown={follow}
    >
      <div className="act-dark" aria-hidden="true" />
      {items.map(({ id, label, picture }, i) => (
        <button
          key={id}
          type="button"
          className={`act-i${found.includes(id) ? " got" : ""}`}
          style={places[i]}
          aria-label={label}
          disabled={found.includes(id)}
          onFocus={(event) => {
            const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
            lightAt(left + width / 2, top + height / 2);
          }}
          onClick={() => take([id])}
        >
          <span style={{ backgroundImage: `url('${picture}')` }} />
        </button>
      ))}
      <div className="act-top">
        <b>🔦 {texts.seek}</b>
        <span className="act-c" role="status">
          {texts.found(found.length, items.length)}
        </span>
      </div>
      <div className="act-tray">
        {items
          .filter(({ id }) => found.includes(id))
          .map(({ id, label, picture }) => (
            <Piece key={id} label={label} picture={picture} />
          ))}
      </div>
      {isComplete ? (
        <button ref={goOn} type="button" className="abtn act-go" data-sgo onClick={onDone}>
          🔎 {texts.go} ▸
        </button>
      ) : (
        <button
          type="button"
          className="abtn ghost sm act-all"
          data-all
          onClick={() => take(items.map(({ id }) => id))}
        >
          {texts.all}
        </button>
      )}
    </div>
  );
}

function Piece({ label, picture }: { label: string; picture: string }) {
  const element = useRef<HTMLSpanElement>(null);
  useEffect(() => burst(element.current, 8, "gold"), []);
  return <span ref={element} title={label} style={{ backgroundImage: `url('${picture}')` }} />;
}
