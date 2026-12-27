import type { ReactNode } from "react";

/** One line of a list: what it is on one side, what to do with it on the other. */
export const Row = ({ title, details, children }: { title: ReactNode; details: ReactNode; children?: ReactNode }) => (
  <li className="slot mb-2 flex flex-wrap items-center justify-between gap-2.5 rounded-[14px] border border-solid border-line bg-white px-3.5 py-3">
    <div>
      <div className="flex flex-wrap items-center gap-1.5">{title}</div>
      <small className="text-[13.6px] text-muted">{details}</small>
    </div>
    {children}
  </li>
);

export const Rows = ({ children }: { children: ReactNode }) => <ul className="m-0 list-none p-0">{children}</ul>;

export const Pill = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md bg-[#eceff5] px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy">{children}</span>
);

/** A German text that keeps its direction in the Arabic interface. */
export const German = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <bdi lang="de" dir="ltr" className={`de font-latin ${className}`}>
    {children}
  </bdi>
);
