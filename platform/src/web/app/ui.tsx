import type { ComponentProps, ReactNode } from "react";

/** The look of the student app, which is calmer and denser than the public site. The class "card" is for the browser tests. */
export const AppCard = ({ className = "", ...props }: ComponentProps<"section">) => (
  <section
    {...props}
    className={`card rounded-[14px] border border-transparent bg-white p-5 shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[900px]:p-4 ${className}`}
  />
);

export const CardTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-0 mb-[8.5px] flex items-center gap-1.5 text-[17px] font-bold">{children}</h3>
);

/** The heading of a view; the app takes the name of the page from it. */
export const ViewTitle = ({ children }: { children: ReactNode }) => (
  <div className="topline">
    <h2>{children}</h2>
  </div>
);

const VARIANTS = {
  navy: "border-0 bg-navy text-white hover:bg-navy-hover",
  gold: "border-0 bg-gold text-deep hover:bg-gold-hover",
  soft: "border border-solid border-[#c6cfdd] bg-white text-navy hover:bg-soft",
  whatsapp: "border-0 bg-[#15803d] text-white",
};
export type AppButtonVariant = keyof typeof VARIANTS;

export const appButton = (variant: AppButtonVariant) =>
  `inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 py-[9px] text-[14px] leading-[1.2] font-semibold no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb] disabled:pointer-events-none disabled:opacity-50 max-[900px]:min-h-11 max-[400px]:whitespace-normal ${VARIANTS[variant]}`;

export const AppButton = ({
  variant,
  ...props
}: { variant: AppButtonVariant } & Omit<ComponentProps<"button">, "className">) => (
  <button type="button" {...props} className={appButton(variant)} />
);

export const appInput =
  "w-full rounded-xl border border-solid border-line bg-white px-3.5 py-3 text-[16px] text-ink focus:border-navy focus:shadow-field focus:outline-none";
