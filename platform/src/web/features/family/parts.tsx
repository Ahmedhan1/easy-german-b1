import type { ComponentProps, ReactNode } from "react";

const BOX = "mb-3.5 rounded-[18px] border border-[#e1e7f0] bg-white p-4";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold";

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-0 mb-2.5 flex items-center gap-2 text-[19px] font-bold">{children}</h2>
);
export const Box = ({ title, tone = "", children }: { title?: ReactNode; tone?: string; children?: ReactNode }) => (
  <section className={`${BOX} break-inside-avoid ${tone}`}>
    {title && <Heading>{title}</Heading>}
    {children}
  </section>
);
export const FoldedBox = ({
  title,
  children,
  ...props
}: { title: ReactNode } & Omit<ComponentProps<"details">, "title">) => (
  <details {...props} className={`${BOX} print:hidden`}>
    <summary className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg font-bold ${FOCUS}`}>
      {title}
    </summary>
    {children}
  </details>
);

export const Hero = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <header className="mb-4 rounded-[22px] bg-linear-135 from-navy to-[#1c4a7a] p-[22px] text-[#e1e9f5]">
    <h1 className="mt-0 mb-1 flex items-center gap-2 text-[clamp(22px,5vw,30px)] font-bold text-white">{title}</h1>
    {children}
  </header>
);

export const Rows = ({ children }: { children: ReactNode }) => (
  <ul className="m-0 list-none p-0 [&>li]:border-t [&>li]:border-[#eef2f7] [&>li:first-child]:border-0">{children}</ul>
);
export const Row = ({ label, children, latin }: { label: ReactNode; children?: ReactNode; latin?: boolean }) => (
  <li className="flex justify-between gap-2.5 py-[9px]">
    <span>{label}</span>
    <b dir={latin ? "ltr" : undefined}>{children}</b>
  </li>
);
export const Hint = ({ children }: { children: ReactNode }) => (
  <p className="mt-3 mb-0 text-[14px] text-[#4b5568]">{children}</p>
);
/** German words keep their direction inside Arabic text. */
export const German = ({ children }: { children: ReactNode }) => (
  <bdi lang="de" dir="ltr">
    {children}
  </bdi>
);

const TONES = { navy: "bg-navy text-white", gold: "bg-gold text-navy", soft: "bg-[#e9eef6] text-navy" };
export const actionClass = (tone: keyof typeof TONES) =>
  `inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-[18px] py-2 font-bold no-underline disabled:opacity-55 ${TONES[tone]} ${FOCUS}`;
export const Action = ({ tone, ...props }: { tone: keyof typeof TONES } & ComponentProps<"button">) => (
  <button type="button" {...props} className={actionClass(tone)} />
);
