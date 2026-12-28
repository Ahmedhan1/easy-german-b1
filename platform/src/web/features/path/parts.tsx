import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { AppCard } from "../../app/ui";

export const Bar = ({ percent, label }: { percent: number; label: string }) => (
  <progress
    value={percent}
    max={100}
    aria-label={label}
    className="block h-2.5 w-full appearance-none overflow-hidden rounded-[10px] border-0 bg-[#e9ecf4] [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-gold"
  />
);

const SUMMARY =
  "flex cursor-pointer list-none items-start focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb] [&::-webkit-details-marker]:hidden after:hidden";

/** A part of the page that opens and closes; the arrow shows which. */
export const Fold = ({
  summary,
  children,
  arrow = true,
  gap = "gap-3",
  ...props
}: { summary: ReactNode; arrow?: boolean; gap?: string } & ComponentProps<"details">) => (
  <details {...props}>
    <summary className={`${SUMMARY} ${gap}`}>
      {summary}
      {arrow && (
        <ChevronDown
          aria-hidden
          className="ms-auto size-5 flex-none text-muted transition-transform [[open]>summary>&]:rotate-180"
        />
      )}
    </summary>
    {children}
  </details>
);
export const FOLD_CARD =
  "card mb-2.5 rounded-[14px] border border-solid border-transparent bg-white px-4 py-3.5 shadow-[0_1px_2px_rgb(16_24_40/.05)]";

const BADGES = {
  done: "bg-[#e3f2ea] text-[#146340]",
  current: "bg-navy text-white",
  plain: "bg-[#eceff5] text-navy",
};
/** The round number of a week or a skill. */
export const Badge = ({ tone, children }: { tone: keyof typeof BADGES; children: ReactNode }) => (
  <span className={`n grid size-[34px] flex-none place-items-center rounded-full font-extrabold ${BADGES[tone]}`}>
    {children}
  </span>
);

export const Section = ({ className = "", ...props }: ComponentProps<typeof AppCard>) => (
  <AppCard {...props} className={`mb-3.5 ${className}`} />
);
