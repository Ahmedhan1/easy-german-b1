import { useEffect, useRef } from "react";

/** A card that still belongs to the existing app (books, lessons, daily plan): it draws into this place once. */
export function AppDrawn({
  id,
  draw,
  height,
}: {
  id?: string;
  draw: (place: HTMLElement) => void;
  /** Keeps the space of a card that loads. */
  height?: string;
}) {
  const place = useRef<HTMLDivElement>(null);
  const drawn = useRef(false);
  useEffect(() => {
    if (!place.current || drawn.current) return;
    drawn.current = true;
    draw(place.current);
  }, [draw]);
  return (
    <div ref={place} id={id} className="my-3.5">
      {height && <span className={`skel block ${height}`} />}
    </div>
  );
}
