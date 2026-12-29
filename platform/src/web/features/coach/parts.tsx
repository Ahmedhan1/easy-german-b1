import { Bot } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { type Action, plainLines } from "./answers";

const MARKED = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*(?!\*)|`[^`\n]+`)/;
/** Bold, italic and code of an answer; everything else is plain text. */
const Text = ({ children }: { children: string }) =>
  plainLines(children)
    .split(MARKED)
    .map((part, index) => {
      const key = `${index}`;
      if (part.startsWith("**") && part.length > 4)
        return (
          <b key={key} className="font-bold">
            {part.slice(2, -2)}
          </b>
        );
      if (part.startsWith("*") && part.length > 2) return <i key={key}>{part.slice(1, -1)}</i>;
      if (part.startsWith("`") && part.length > 2)
        return (
          <code key={key} className="rounded-md bg-[#eef1f7] px-[5px] py-px font-latin text-[.93em] text-[#26355a]">
            {part.slice(1, -1)}
          </code>
        );
      return <Fragment key={key}>{part}</Fragment>;
    });

const BUBBLE =
  "m max-w-[82%] rounded-[18px] px-3.5 py-[11px] text-start text-[15px]/[1.65] wrap-anywhere whitespace-pre-wrap [unicode-bidi:plaintext]";

const Head = () => (
  <span className="mini grid size-7 flex-none place-items-center rounded-full bg-[#e8ecf4] text-navy">
    <Bot aria-hidden className="size-4" />
  </span>
);

export const Asked = ({ children }: { children: string }) => (
  <div className="row u flex max-w-full flex-row-reverse items-end gap-2">
    <div className={`${BUBBLE} u rounded-ee-md bg-navy text-white`} dir="auto">
      <Text>{children}</Text>
    </div>
  </div>
);

export function Answer({
  children,
  isError,
  actions = [],
  onAction,
}: {
  children: string;
  isError?: boolean;
  actions?: Action[];
  onAction?: (go: Action[0]) => void;
}) {
  const look = isError
    ? "err border-[#fbd0d7] bg-[#fff4f5] text-[#9f1239]"
    : "border-[#e4e7f0] bg-white text-[#1b2236]";
  return (
    <div className="row a flex max-w-full items-end gap-2">
      <Head />
      <div
        className={`${BUBBLE} a rounded-es-md border border-solid shadow-[0_1px_2px_rgb(16_24_40/.05)] ${look}`}
        dir="auto"
      >
        <Text>{children}</Text>
        {actions.length > 0 && (
          <div className="acts mt-2.5 flex flex-wrap gap-2 whitespace-normal">
            {actions.map(([go, name], index) => (
              <button
                key={JSON.stringify(go)}
                type="button"
                data-act={JSON.stringify(go)}
                dir="auto"
                onClick={() => onAction?.(go)}
                className={`min-h-10 cursor-pointer rounded-xl border-[1.5px] border-solid px-3.5 py-2 text-start text-[14px]/[1.35] font-semibold hover:brightness-96 ${index ? "border-[#c6cfdd] bg-white text-[#26355a]" : "p border-navy bg-navy text-white"}`}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export const Typing = () => (
  <div className="row a flex items-end gap-2" id="typing">
    <Head />
    <div className="m a typing inline-flex gap-1 rounded-[18px] rounded-es-md border border-solid border-[#e4e7f0] bg-white px-4 py-3.5">
      {["", "[animation-delay:.15s]", "[animation-delay:.3s]"].map((delay) => (
        <i key={delay} className={`size-[7px] animate-bounce rounded-full bg-[#8a96b0] ${delay}`} />
      ))}
    </div>
  </div>
);

export const Chips = ({ id, isBar, children }: { id?: string; isBar?: boolean; children: ReactNode }) => (
  <div
    id={id}
    className={`chips flex gap-2 ${isBar ? "quick flex-none overflow-x-auto border-0 border-t border-solid border-[#e6e9f0] bg-white px-3 py-2.5 [scrollbar-width:none] *:min-h-10 *:flex-none *:whitespace-nowrap *:bg-[#eef1f7]" : "flex-wrap ps-9 *:bg-white"}`}
  >
    {children}
  </div>
);

export const Chip = ({ children, ...props }: { children: ReactNode; disabled?: boolean; onClick: () => void }) => (
  <button
    type="button"
    dir="auto"
    className="cursor-pointer rounded-full border-[1.5px] border-solid border-[#c6cfdd] px-3 py-[7px] text-start text-[13.5px]/[1.35] font-medium text-[#26355a] [unicode-bidi:plaintext] hover:border-[#9aa6bd] hover:bg-[#eef1f7]"
    {...props}
  >
    {children}
  </button>
);
