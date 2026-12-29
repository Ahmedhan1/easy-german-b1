import type { ComponentProps } from "react";

const VARIANTS = {
  navy: "bg-navy text-white hover:bg-navy-hover",
  gold: "bg-gold text-deep shadow-gold hover:bg-gold-hover",
  soft: "bg-[#eef1f7] text-ink",
  whatsapp: "bg-[#15803d] text-white",
  outline: "border-[1.5px]! border-current bg-transparent",
};
const SIZES = {
  normal: "rounded-xl px-[22px] py-[13px] text-base",
  small: "rounded-[10px] px-3.5 py-2 text-sm max-[901px]:py-1.5",
};
const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-0 font-semibold leading-tight no-underline transition hover:-translate-y-px focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb] disabled:pointer-events-none disabled:opacity-50 max-[901px]:min-h-11 max-[401px]:whitespace-normal";

export type ButtonStyle = { variant: keyof typeof VARIANTS; size?: keyof typeof SIZES; className?: string };

export const buttonClass = ({ variant, size = "normal", className = "" }: ButtonStyle) =>
  `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

export const Button = ({
  variant,
  size,
  className,
  ...props
}: ButtonStyle & Omit<ComponentProps<"button">, "className">) => (
  <button type="button" {...props} className={buttonClass({ variant, size, className })} />
);
