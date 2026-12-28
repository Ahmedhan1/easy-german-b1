import { Target, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClass } from "../../components/button";
import { useTexts } from "../../lib/language";
import { readText, writeText } from "../../lib/storage";
import { HOME_TEXTS } from "./texts";

const local = () => localStorage;
const SEEN = "dd_wl";
const SKIPPED = "dd_test_skip";
/** Whoever has begun to read, listen or type is not interrupted. */
const isBusy = () =>
  scrollY > 80 ||
  document.querySelector("[data-started], header [aria-expanded=true], input:focus, textarea:focus") !== null;
const isSignedIn = () =>
  fetch("/api/me", { credentials: "same-origin" }).then(
    ({ ok }) => ok,
    () => false,
  );

/** On the first visit: the placement test now, or later. Shown once in a browser and never to a student. */
export function Welcome() {
  const { welcome: texts } = useTexts(HOME_TEXTS);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (["dd_test_done", SKIPPED, SEEN].some((key) => readText(local, key))) return;
    const timer = setTimeout(async () => {
      const isStudent = await isSignedIn();
      if (isStudent) writeText(local, SEEN, "1");
      if (isStudent || isBusy()) return;
      writeText(local, SEEN, "1");
      setOpen(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  if (!open) return null;
  const close = () => dialog.current?.close();
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: a click beside the box; the keyboard has Escape
    <dialog
      ref={dialog}
      id="wl"
      aria-labelledby="wlTitle"
      onClose={() => setOpen(false)}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-w-[min(440px,calc(100%-32px))] rounded-[20px] border border-line bg-white p-0 text-ink shadow-card backdrop:bg-deep/60"
    >
      <div className="relative p-[26px] text-center">
        <button
          type="button"
          aria-label="close"
          onClick={close}
          className="x absolute end-1 top-1 grid size-11 cursor-pointer place-items-center text-muted"
        >
          <X aria-hidden className="size-5" />
        </button>
        <div className="mx-auto mb-3 grid size-[50px] place-items-center rounded-[14px] bg-gold-soft text-[#8a5e00]">
          <Target aria-hidden className="size-[26px]" />
        </div>
        <h3 id="wlTitle" className="mb-[0.5em] text-[19px]/[1.25] font-bold">
          {texts.title}
        </h3>
        <p className="mb-[1em] text-muted">{texts.text}</p>
        <a href="/test/" className={buttonClass({ variant: "gold", className: "w-full" })}>
          {texts.test}
        </a>
        <Button
          id="wlS"
          variant="soft"
          className="mt-2 w-full"
          onClick={() => {
            writeText(local, SKIPPED, String(Date.now()));
            close();
          }}
        >
          {texts.skip}
        </Button>
      </div>
    </dialog>
  );
}
