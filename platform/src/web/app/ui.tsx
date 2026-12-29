import type { ComponentProps, ReactNode } from "react";

const TONES = {
  plain: "border border-transparent bg-white",
  info: "border border-[#c9d3f0] bg-[#f4f6fd]",
  hint: "border border-[#f2d98a] bg-[#fffbea]",
  soft: "border border-transparent bg-gold-soft",
  warning: "border-2 border-danger bg-[#fff5f5]",
};

/** The look of the student app, which is calmer and denser than the public site. The class "card" is for the browser tests. */
export const AppCard = ({
  className = "",
  tone = "plain",
  ...props
}: { tone?: keyof typeof TONES } & ComponentProps<"section">) => (
  <section
    {...props}
    className={`card rounded-[14px] border-solid p-5 shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[901px]:p-4 ${TONES[tone]} ${className}`}
  />
);

export const CardTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-0 mb-[8.5px] flex items-center gap-1.5 text-[17px] font-bold">{children}</h3>
);

/** The heading of a view; the app takes the name of the page from it. */
export const ViewTitle = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <div className="topline">
    <h2>{children}</h2>
    {action}
  </div>
);

const VARIANTS = {
  navy: "border-0 bg-navy text-white hover:bg-navy-hover",
  gold: "border-0 bg-gold text-deep hover:bg-gold-hover",
  soft: "border border-solid border-[#c6cfdd] bg-white text-navy hover:bg-soft",
  /** The quiet button outside the page area: in windows that lie above it. */
  filled: "border border-transparent bg-[#eef1f7] text-ink hover:bg-soft",
  danger: "border border-solid border-[#c6cfdd] bg-white text-danger hover:bg-soft",
  whatsapp: "border-0 bg-[#15803d] text-white",
};
export type AppButtonVariant = keyof typeof VARIANTS;

/** A lesson the plan has not opened yet: today.js gives its button this class and the day it opens. */
const LOCKED =
  "[&.plock]:border-transparent [&.plock]:bg-transparent [&.plock]:px-0 [&.plock]:font-medium [&.plock]:text-muted";

export const appButton = (variant: AppButtonVariant) =>
  `inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 py-[9px] text-[14px] leading-[1.2] font-semibold no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb] disabled:pointer-events-none disabled:opacity-50 max-[901px]:min-h-11 max-[401px]:whitespace-normal ${VARIANTS[variant]} ${LOCKED}`;

export const AppButton = ({
  variant,
  ...props
}: { variant: AppButtonVariant } & Omit<ComponentProps<"button">, "className">) => (
  <button type="button" {...props} className={appButton(variant)} />
);

export const appInput =
  "w-full rounded-xl border border-solid border-line bg-white px-3.5 py-3 text-[16px] leading-[1.7] text-ink focus:border-navy focus:shadow-field focus:outline-none";

export const AppField = ({ id, label, ...input }: { id: string; label: ReactNode } & ComponentProps<"input">) => (
  <div>
    <label htmlFor={id} className="mt-3.5 mb-1.5 block text-[14.5px] font-semibold">
      {label}
    </label>
    <input id={id} {...input} className={appInput} />
  </div>
);
