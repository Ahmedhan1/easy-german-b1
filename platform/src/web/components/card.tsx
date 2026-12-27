import type { ComponentProps } from "react";

export const Card = ({ className = "", ...props }: ComponentProps<"section">) => (
  <section {...props} className={`rounded-[20px] border border-line bg-white p-[26px] shadow-card ${className}`} />
);
