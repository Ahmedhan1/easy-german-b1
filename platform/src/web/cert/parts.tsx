import type { ReactNode } from "react";
import { encode } from "uqr";
import type { Signature } from "./results";

const SITE = "https://dabeideutsch.com";
export const verifyAddress = (id: string) => `${SITE}/verify/?id=${encodeURIComponent(id)}`;

export function QrCode({ text, className }: { text: string; className: string }) {
  const { data, size } = encode(text, { ecc: "M", border: 0 });
  const path = data.flatMap((row, y) => row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return (
    <svg id="qr" role="img" aria-label={text} viewBox={`0 0 ${size} ${size}`} className={className}>
      <path d={path} shapeRendering="crispEdges" />
    </svg>
  );
}

/** A name in Arabic letters needs its own font and direction. */
export const Name = ({ children }: { children: string }) =>
  /[\u0600-\u06FF]/.test(children) ? (
    <span dir="rtl" lang="ar" className="isolate font-arabic font-semibold not-italic">
      {children}
    </span>
  ) : (
    children
  );

/** The uploaded signature; until there is one a typed one, never an empty line. */
export const SignatureMark = ({ signature, className }: { signature: Signature; className: string }) =>
  signature.img ? (
    <img src={signature.img} alt="" className={className} />
  ) : (
    <Handwriting>{signature.name || "dabei Deutsch"}</Handwriting>
  );
export const Handwriting = ({ children, size = "text-[22pt]" }: { children: ReactNode; size?: string }) => (
  <span className={`mb-[1mm] block font-signature leading-[1.1] text-navy ${size}`}>{children}</span>
);

const EDGE = Array.from({ length: 64 }, (_, index) => {
  const angle = (index / 64) * Math.PI * 2;
  const radius = index % 2 ? 46 : 50;
  return `${50 + radius * Math.cos(angle)},${50 + radius * Math.sin(angle)}`;
}).join(" ");
export const Rosette = ({ level, className }: { level: string; className: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden className={`block ${className}`}>
    <defs>
      <radialGradient id="rg" cx="35%" cy="30%">
        <stop offset="0" stopColor="#FFE9A0" />
        <stop offset=".55" stopColor="#F2B705" />
        <stop offset="1" stopColor="#B98A00" />
      </radialGradient>
      <path id="cpth" d="M50,50 m-33,0 a33,33 0 1,1 66,0 a33,33 0 1,1 -66,0" />
    </defs>
    <polygon points={EDGE} fill="url(#rg)" />
    <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="1.2" />
    <circle cx="50" cy="50" r="27" fill="#fff" opacity=".93" />
    <circle cx="50" cy="50" r="27" fill="none" stroke="#C99400" strokeWidth=".8" />
    <text fontFamily="Inter" fontSize="5.6" fontWeight="800" letterSpacing="1.6" fill="#6B4E00">
      <textPath href="#cpth">DABEI DEUTSCH · ZERTIFIZIERT · ★ ·</textPath>
    </text>
    <text x="50" y="56" textAnchor="middle" fontFamily="Inter" fontSize="18" fontWeight="900" fill="#0B1222">
      {level}
    </text>
  </svg>
);

/** The tiny line above and below the text, and the logo behind it: they make a copy harder. */
export function Protection({ id }: { id: string }) {
  const line =
    "absolute inset-x-[12mm] overflow-hidden text-center text-[4.2pt] font-semibold tracking-[.12em] whitespace-nowrap text-[#c9b26a]";
  const text = `DABEI DEUTSCH · ICH BIN DABEI · ${id} · `.repeat(14);
  return (
    <div aria-hidden>
      <svg
        aria-hidden
        viewBox="0 0 512 512"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[120mm] -translate-x-1/2 -translate-y-[42%] -rotate-12 opacity-[.045]"
      >
        <g transform="translate(96,110) scale(2.86)">
          <path
            d="M28 0h56a28 28 0 0 1 28 28v44a28 28 0 0 1-28 28H44l-24 18v-18h0A28 28 0 0 1 0 72V28A28 28 0 0 1 28 0z"
            fill="#1E2A44"
          />
          <path
            d="M30 50l17 17 35-36"
            fill="none"
            stroke="#fff"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div className={`top-[8.5mm] ${line}`}>{text}</div>
      <div className={`bottom-[8.5mm] ${line}`}>{text}</div>
    </div>
  );
}
