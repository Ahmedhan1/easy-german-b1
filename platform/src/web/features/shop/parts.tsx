import type { ReactNode } from "react";
import { buttonClass } from "../../components/button";
import { Card } from "../../components/card";
import { useTexts } from "../../lib/language";
import { ORDER_TEXTS } from "./texts-orders";

export const NumberBadge = ({ children }: { children: ReactNode }) => (
  <span className="inline-grid size-7 flex-none place-items-center rounded-full bg-deep text-[14px] font-extrabold text-white">
    {children}
  </span>
);

export const Section = ({ title, badge, children }: { title: ReactNode; badge?: ReactNode; children: ReactNode }) => (
  <Card className="sc">
    <h2 className="mt-0 mb-3 flex items-center gap-2.5 text-[19px] font-bold">
      {badge}
      {title}
    </h2>
    {children}
  </Card>
);

/** One message with one way on, in place of the page's content. */
export const EmptyCard = ({
  icon,
  title,
  href,
  action,
}: Record<"title" | "href" | "action", string> & { icon?: ReactNode }) => (
  <Card className="emptyc px-[18px] py-10 text-center">
    {icon && <div className="mb-2 grid place-items-center opacity-50">{icon}</div>}
    <h2 className="mt-0 mb-3 text-[19px] font-bold">{title}</h2>
    <a href={href} className={buttonClass({ variant: "gold", className: "btn" })}>
      {action}
    </a>
  </Card>
);

export const PageLoading = () => (
  <Card aria-busy className="p-10 text-center">
    …
  </Card>
);

export const TwoColumns = ({ children, aside }: { children: ReactNode; aside: ReactNode }) => (
  <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-[18px] max-[901px]:grid-cols-1">
    <div className="grid min-w-0 gap-3.5">{children}</div>
    <aside className="sum sticky top-21 grid gap-2.5 rounded-[20px] border border-line bg-white p-[26px] shadow-card max-[901px]:static">
      {aside}
    </aside>
  </div>
);

const ROW = {
  normal: "text-[15px]",
  saving: "sv text-[15px] font-bold text-[#0a7a45]",
  total: "tt border-t border-line pt-2.5 text-[21px] font-extrabold",
};
export const SummaryRow = ({
  label,
  tone = "normal",
  children,
}: {
  label: ReactNode;
  tone?: keyof typeof ROW;
  children: ReactNode;
}) => (
  <div className={`flex items-center justify-between gap-2.5 ${ROW[tone]}`}>
    <span>{label}</span>
    <span>{children}</span>
  </div>
);

export const ItemRow = ({ image, title, kind, price }: Record<"image" | "title" | "kind" | "price", ReactNode>) => (
  <div className="flex items-center gap-3 border-b border-[#eef1f7] py-2.5 last-of-type:border-b-0">
    {image}
    <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
      <b>{title}</b>
      {kind}
    </div>
    <div className="flex flex-col items-end gap-0.5 whitespace-nowrap">{price}</div>
  </div>
);
export const ITEM_COVER = "h-[66px] w-12 flex-none rounded-md shadow-[0_2px_8px_rgb(0_0_0/.12)]";

/** Cart – details – payment – tracking. */
export function Stepper({ current }: { current: number }) {
  const { checkout, steps } = useTexts(ORDER_TEXTS);
  return (
    <ol aria-label={checkout} className="stp mt-0 mb-[18px] flex list-none p-0">
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li
            key={step}
            aria-current={active ? "step" : undefined}
            className={`flex flex-1 items-center gap-2 pe-2.5 text-[14px] font-semibold not-last:after:h-0.5 not-last:after:flex-1 not-last:after:rounded-sm max-[901px]:gap-1 ${active ? "max-[901px]:text-[13px]" : "max-[901px]:text-[0px]"} ${done ? "text-[#0a7a45] after:bg-[#9ed9b8]" : `after:bg-line ${active ? "text-deep" : "text-[#5d6678]"}`}`}
          >
            <span
              className={`grid size-7 flex-none place-items-center rounded-full text-[13px] font-extrabold ${done ? "bg-[#e9f8f0]" : active ? "bg-deep text-white shadow-[0_0_0_4px_rgb(245_183_0/.35)]" : "bg-[#eef1f7]"}`}
            >
              {done ? "✓" : index + 1}
            </span>
            {step}
          </li>
        );
      })}
    </ol>
  );
}
