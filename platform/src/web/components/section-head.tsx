interface SectionHeadProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** On a dark ground. */
  dark?: boolean;
}

/** The centred heading of a section of the public pages. */
export const SectionHead = ({ eyebrow, title, lead, dark }: SectionHeadProps) => (
  <div className="mb-10 text-center">
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="mb-[0.5em] text-[clamp(28px,3.4vw,42px)]/[1.25] font-bold tracking-[-0.01em] text-balance">
      {title}
    </h2>
    {lead && <p className={`mx-auto max-w-[720px] text-[18.5px] ${dark ? "text-[#b9c3da]" : "text-muted"}`}>{lead}</p>}
  </div>
);

export const Eyebrow = ({ children }: { children: string }) => (
  <p className="mb-2.5 text-[13.5px] font-bold text-[#8a5e00] uppercase ltr:tracking-[0.06em]">{children}</p>
);
