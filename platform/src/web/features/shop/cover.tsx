import { useState } from "react";

const PALETTES = [
  ["#113c46", "#61d6b1"],
  ["#243661", "#9dbbff"],
  ["#522648", "#ffae94"],
  ["#283a30", "#e4dc86"],
] as const;

/** A drawn cover that keeps the number of the book legible when its picture does not load. */
function drawnCover(band: number): string {
  const [ink, accent] = PALETTES[(band - 1) % PALETTES.length] ?? PALETTES[0];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210" height="297">
<rect width="210" height="297" fill="${ink}"/><path fill="${accent}" d="M0 285V170l72-45 91 48 47-17v141H0Z"/>
<path fill="${ink}" d="M0 275v-64l40-27 40 27v23l34-22 22 15v-40h5l4-39 4 39h5v40l23-15 33 20v43Z"/>
<path stroke="#ffdb83" stroke-width="6" stroke-dasharray="7 8" d="M14 227h53m-53 15h53m28 5h28m42-6h38"/>
<g fill="#fff" font-family="sans-serif" font-weight="bold"><text x="18" y="37" font-size="21">dabei Deutsch</text>
<text x="18" y="72" font-size="14" letter-spacing="3">BAND</text><text x="14" y="136" font-size="72">${String(band).padStart(2, "0")}</text></g>
<rect width="7" height="297" opacity=".18"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function Cover({ band, alt = "", className }: { band: number; alt?: string; className: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <img
      // before the address: Safari and Firefox start loading as soon as they know that
      loading="lazy"
      src={missing ? drawnCover(band) : `/shop/img/c${band}.webp`}
      data-fallback={missing ? "local" : undefined}
      onError={() => setMissing(true)}
      alt={alt}
      className={`object-cover ${className}`}
    />
  );
}
