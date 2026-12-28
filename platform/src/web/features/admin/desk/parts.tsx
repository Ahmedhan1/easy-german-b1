import { Fragment, type ReactNode } from "react";
import { German } from "../../student/parts";
import { SMALL } from "../kit";
import type { Tone } from "./student";

const TONES: Record<Tone, string> = {
  good: "bg-[#e3f6ea] text-[#0b5f36]",
  attention: "bg-[#fff1c4] text-[#6a4300]",
  bad: "bg-[#ffe4e8] text-[#a3172e]",
  plain: "bg-[#eef1f6] text-[#33405c]",
};
export const Tag = ({ tone = "plain", children }: { tone?: Tone; children: ReactNode }) => (
  <span className={`dkP my-0.5 inline-block rounded-full px-[11px] py-0.5 text-[13.5px] font-bold ${TONES[tone]}`}>
    {children}
  </span>
);
/** Good from 80 percent, fair from 60. */
export const toneOfScore = (percent: number): Tone => (percent >= 80 ? "good" : percent >= 60 ? "attention" : "bad");

export const Block = ({
  title,
  marked,
  children,
  ...section
}: {
  title?: ReactNode;
  /** What needs the trainer first. */
  marked?: boolean;
  children?: ReactNode;
  id?: string;
  hidden?: boolean;
  "data-c"?: string;
}) => (
  <section
    {...section}
    className={`dkB mb-3.5 rounded-[18px] border border-solid border-line bg-white p-4 print:break-inside-avoid ${marked ? "border-s-[5px] border-s-gold" : ""}`}
  >
    {title && <h3 className="mt-0 mb-1.5 text-[17px] font-bold">{title}</h3>}
    {children}
  </section>
);

/** One line of a list: a sign, what it is, and what can be done with it. */
export const Line = ({
  sign,
  isDone,
  children,
  actions,
  className = "",
  ...line
}: {
  sign?: ReactNode;
  isDone?: boolean;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
  "data-tk"?: number;
  "data-key"?: string;
}) => (
  <div
    {...line}
    className={`dkR flex flex-wrap items-center gap-2.5 border-0 border-t border-solid border-line py-2.5 first-of-type:border-t-0 ${isDone ? "k" : ""} ${className}`}
  >
    {sign !== undefined && (
      <span
        className={`n grid size-8 flex-none place-items-center rounded-full font-extrabold ${isDone ? "bg-[#1b7353] text-white" : "bg-[#eef1f6]"}`}
      >
        {sign}
      </span>
    )}
    <div className="min-w-0 flex-[1_1_220px] leading-[1.6] wrap-anywhere">{children}</div>
    {actions}
  </div>
);

export const Muted = ({ children }: { children: ReactNode }) => (
  <small className={`${SMALL} text-muted`}>{children}</small>
);
export const Nothing = ({ children }: { children: ReactNode }) => <p className="m-0 text-muted">{children}</p>;

/** A number that leads to what is behind it. */
export const NumberTile = ({
  value,
  isBelow,
  children,
  onClick,
  ...button
}: {
  value: ReactNode;
  /** The number stands under its name. */
  isBelow?: boolean;
  children: ReactNode;
  onClick: () => void;
  "data-go"?: string;
  "data-f"?: string;
  "data-tab"?: string;
}) => (
  <button
    type="button"
    {...button}
    onClick={onClick}
    className="min-h-11 cursor-pointer rounded-[14px] border border-solid border-line bg-[#f6f8fc] px-3 py-2.5 text-start text-[14px] leading-[1.6] text-ink"
  >
    {isBelow && children}
    <b className="block text-[19px]">{value}</b>
    {!isBelow && children}
  </button>
);
export const NumberTiles = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2">{children}</div>
);

const GERMAN = /([A-Za-zÄÖÜäöüß](?:[A-Za-zÄÖÜäöüßéèàç0-9 .,;:!?·/()%'’„“–&-]*[A-Za-zÄÖÜäöüßéèàç0-9.!?)%])?)/;
/** Arabic text with German in it: every German piece keeps its own direction, so its question mark stays at the end. */
export const Mixed = ({ children }: { children: string | null | undefined }) =>
  (children ?? "").split(GERMAN).map((piece, place) =>
    place % 2 ? (
      <bdi key={place} dir="ltr">
        {piece}
      </bdi>
    ) : (
      <Fragment key={place}>{piece}</Fragment>
    ),
  );

/** What was written and what is right. */
export const WrongRight = ({ wrong, right }: { wrong: string; right?: string | null }) => (
  <>
    <German className="r text-[#b42318] line-through">{wrong}</German>
    {right && (
      <>
        {" "}
        ← <German className="g font-bold text-[#0a7a3d]">{right}</German>
      </>
    )}
  </>
);
