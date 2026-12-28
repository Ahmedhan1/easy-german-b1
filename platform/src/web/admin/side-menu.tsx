import { type ReactNode, useState } from "react";
import { type MenuItem, menuOf, type Staff, type ViewName } from "./menu";

/** Below this width the menu is a bar on top that opens. */
const ENTRY =
  "flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] border-0 px-3 py-2.5 text-start text-[15px] leading-normal font-medium no-underline hover:bg-white/8 hover:text-white max-[860px]:min-h-12 max-[860px]:text-[14.5px]";
const QUIET = "bg-transparent text-[#aeb8d0] max-[860px]:bg-white/5";
const CHOSEN = "on bg-white/8 text-white";

interface SideMenuProps {
  staff: Staff;
  chosen: ViewName | undefined;
  counts: Record<string, number | undefined>;
  onOpen: (view: ViewName) => void;
  /** Opens the platform as a student who has everything. */
  onPreview: () => void;
}

export function SideMenu({ staff, chosen, counts, onOpen, onPreview }: SideMenuProps) {
  const [isOpen, setOpen] = useState(false);
  const { items, folded } = menuOf(staff);
  const name = [...items, ...folded].find(({ view }) => view === chosen)?.label ?? "القائمة";
  const whenOpen = isOpen ? "" : "max-[860px]:hidden";

  const entry = ({ view, label, count }: MenuItem): ReactNode => (
    <button
      key={view}
      type="button"
      data-v={view}
      aria-current={view === chosen ? "page" : undefined}
      onClick={() => {
        setOpen(false);
        scrollTo(0, 0);
        onOpen(view);
      }}
      className={`${ENTRY} ${view === chosen ? CHOSEN : QUIET}`}
    >
      {label}
      {count && (
        <span id={count} className="cnt ms-auto rounded-full bg-danger px-2 text-[12px] text-white empty:hidden">
          {counts[count] || null}
        </span>
      )}
    </button>
  );

  return (
    <nav
      aria-label="لوحة التحكم"
      className={`side fixed inset-y-0 start-0 w-60 overflow-auto bg-deep px-3 py-4.5 text-white print:hidden max-[860px]:sticky max-[860px]:inset-auto max-[860px]:top-0 max-[860px]:z-50 max-[860px]:w-auto max-[860px]:px-2.5 max-[860px]:py-2 ${isOpen ? "open max-[860px]:max-h-[calc(100vh-10px)]" : "max-[860px]:overflow-visible"}`}
    >
      <button
        type="button"
        id="mMenu"
        aria-expanded={isOpen}
        aria-label={`القائمة: ${name}`}
        onClick={() => setOpen(!isOpen)}
        className="hidden w-full cursor-pointer items-center justify-between rounded-[10px] border-0 bg-white/10 px-3.5 py-3 text-[16px] font-bold text-white max-[860px]:flex"
      >
        ☰ <span>{name}</span>
      </button>
      <img
        src="/assets/logo-dark.svg"
        alt="dabei Deutsch"
        width="172"
        height="38"
        className="mx-1.5 mb-4.5 max-[860px]:hidden"
      />
      <div className={`grid gap-0.5 max-[860px]:mt-1.5 max-[860px]:grid-cols-2 max-[860px]:gap-1.5 ${whenOpen}`}>
        {items.map(entry)}
        {folded.length > 0 && (
          <details className="sdMore max-[860px]:col-span-full">
            <summary className="min-h-11 cursor-pointer px-3 py-2.5 text-[15px] font-semibold text-[#aeb8d0]">
              ⚙️ أدوات تانية
            </summary>
            <div className="grid gap-0.5 max-[860px]:grid-cols-2 max-[860px]:gap-1.5">{folded.map(entry)}</div>
          </details>
        )}
        <button
          type="button"
          id="pvGo"
          onClick={() => {
            setOpen(false);
            onPreview();
          }}
          className={`${ENTRY} ${QUIET}`}
        >
          👀 عرض المنصة كطالب
        </button>
        <a
          href="/"
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
          className={`sideLink ${ENTRY} ${QUIET}`}
        >
          ↗ فتح الموقع
        </a>
      </div>
    </nav>
  );
}
