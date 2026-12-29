import { type ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * A window above the page. The first button in it takes the focus, Escape and a tap beside it close it, and the focus
 * returns to where it was.
 */
export function WindowAbove({
  id,
  labelledBy,
  onClose,
  className = "max-w-[440px]",
  children,
}: {
  id: string;
  labelledBy: string;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const before = document.activeElement;
    box.current?.querySelector("button")?.focus();
    return () => {
      if (before instanceof HTMLElement && before.isConnected) before.focus();
    };
  }, []);
  return createPortal(
    <div
      ref={box}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      className="fixed inset-0 z-[2100] grid place-items-center bg-[rgb(11_18_34/.55)] p-4"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <div className={`card max-h-[90vh] w-full overflow-auto rounded-[14px] bg-white p-5 ${className}`}>
        {children}
      </div>
    </div>,
    document.body,
  );
}
