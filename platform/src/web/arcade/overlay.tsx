import { type ReactNode, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";

const CONTROLS = "button:not(:disabled), [tabindex='0'], input, select";

/** A window over the game. Escape and a tap next to it close it, and the focus goes back to where it was. */
export function Overlay({
  label,
  className = "",
  onClose,
  children,
}: {
  label: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const element = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useLayoutEffect(() => {
    const before = document.activeElement;
    const controls = [...(element.current?.querySelectorAll<HTMLElement>(CONTROLS) ?? [])];
    const first = controls.find((control) => "first" in control.dataset);
    // a long window is read from its top, wherever its button is
    (first ?? controls.find((control) => control.checkVisibility()))?.focus({ preventScroll: true });
    return () => {
      if (before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    const box = element.current;
    const onClick = (event: MouseEvent) => event.target === box && close.current();
    // before the game behind it, which leaves the story with the same key
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      close.current();
    };
    box?.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey, true);
    return () => {
      box?.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey, true);
    };
  }, []);
  return createPortal(
    <div ref={element} className={`ov ${className}`} role="dialog" aria-modal="true" aria-label={label}>
      {children}
    </div>,
    document.body,
  );
}

/** The whole screen for a game: the page behind it can neither be scrolled nor reached. */
export function FullScreen({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const page = document.getElementById("root");
    document.body.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    return () => {
      document.body.style.overflow = "";
      page?.removeAttribute("inert");
    };
  }, []);
  return createPortal(children, document.body);
}
