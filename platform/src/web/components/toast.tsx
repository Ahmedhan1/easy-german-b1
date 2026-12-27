import { useCallback, useEffect, useState } from "react";
import type { Notice } from "./message";

const SHOWN_MS = 5000;

/** A short message over the page: `[toast, show]`, with `toast` to be placed anywhere in the page. */
export function useToast() {
  const [notice, setNotice] = useState<Notice | null>(null);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), SHOWN_MS);
    return () => clearTimeout(timer);
  }, [notice]);
  const show = useCallback((tone: Notice["tone"], text: string) => setNotice({ tone, text }), []);
  const toast = (
    <div role="status">
      {notice && (
        <p
          className={`fixed bottom-20 left-1/2 z-99 m-0 w-max max-w-[min(520px,92vw)] -translate-x-1/2 rounded-[14px] border bg-white px-4 py-3 shadow-menu ${notice.tone === "error" ? "border-[#f5c2c9]" : "border-[#9ed9b8]"}`}
        >
          {notice.tone === "error" && "✗ "}
          {notice.text}
        </p>
      )}
    </div>
  );
  return [toast, show] as const;
}
