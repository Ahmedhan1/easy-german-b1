import { type PointerEvent, type RefObject, useRef, useState } from "react";

const MIN_DISTANCE = 70;

/**
 * A card that can be pulled to one of the buttons in a row below it: to the left or right for the outer ones, down for
 * the one under the card. Letting go near no button puts it back.
 */
export function useSwipe(row: RefObject<HTMLElement | null>, onPick: ((index: number) => void) | undefined) {
  const start = useRef<{ x: number; y: number }>(undefined);
  const [aim, setAim] = useState<number>();
  const [isHeld, setHeld] = useState(false);

  function target(event: PointerEvent<HTMLElement>): number | undefined {
    if (!start.current) return undefined;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    const buttons = [...(row.current?.children ?? [])]
      .map((button, index) => ({ index, area: button.getBoundingClientRect() }))
      .sort((a, b) => a.area.left - b.area.left);
    const [first] = buttons;
    if (!first || buttons.some(({ area }) => Math.abs(area.top - first.area.top) >= 8)) return undefined;
    if (Math.abs(dx) >= MIN_DISTANCE) return (dx < 0 ? first : buttons.at(-1))?.index;
    if (dy <= MIN_DISTANCE) return undefined;
    const card = event.currentTarget.getBoundingClientRect();
    const centre = card.left + card.width / 2;
    const away = ({ area }: { area: DOMRect }) => Math.abs(area.left + area.width / 2 - centre);
    return buttons.reduce((best, button) => (away(button) < away(best) ? button : best)).index;
  }
  const letGo = (event: PointerEvent<HTMLElement>) => {
    const index = event.type === "pointerup" ? target(event) : undefined;
    start.current = undefined;
    setHeld(false);
    setAim(undefined);
    event.currentTarget.style.transform = "";
    if (index !== undefined) onPick?.(index);
  };
  const card = onPick && {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if ((event.target as Element).closest("button")) return;
      start.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
      setHeld(true);
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      event.currentTarget.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)`;
      setAim(target(event));
    },
    onPointerUp: letGo,
    onPointerCancel: letGo,
  };
  return { card, className: `act-card touch-none${isHeld ? " held" : ""}`, aim };
}
