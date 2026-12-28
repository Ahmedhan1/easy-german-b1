import { createContext, type ReactNode, use, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Overlay } from "./overlay";

interface Toast {
  id: number;
  text: string;
  isProblem: boolean;
}
interface Question {
  text: string;
  yes: string;
  no: string;
  answer: (yes: boolean) => void;
}
export interface Messages {
  notify: (text: string, isProblem?: boolean) => void;
  ask: (text: string, yes: string, no: string) => Promise<boolean>;
}

const SHOWN_MS = 2600;
const PLACED_MS = 200;
const GAP = 8;
const CONTROLS = "button, a[href], [role=button], input, select, textarea";
const MessagesContext = createContext<Messages | null>(null);

export function useMessages(): Messages {
  const messages = use(MessagesContext);
  if (!messages) throw new Error("useMessages needs a MessagesProvider");
  return messages;
}

/** Short notes and questions of the games. */
export function MessagesProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [question, setQuestion] = useState<Question>();
  const lastId = useRef(0);
  const messages = useMemo<Messages>(
    () => ({
      notify(text, isProblem = false) {
        const id = ++lastId.current;
        setToasts((shown) => [...shown, { id, text, isProblem }]);
        setTimeout(() => setToasts((shown) => shown.filter((toast) => toast.id !== id)), SHOWN_MS);
      },
      ask: (text, yes, no) =>
        new Promise((resolve) => {
          const answer = (given: boolean) => {
            setQuestion(undefined);
            resolve(given);
          };
          setQuestion({ text, yes, no, answer });
        }),
    }),
    [],
  );
  return (
    <MessagesContext value={messages}>
      {children}
      {question && <Confirm question={question} />}
      {createPortal(
        toasts.map((toast) => <ToastNote key={toast.id} toast={toast} />),
        document.body,
      )}
    </MessagesContext>
  );
}

function Confirm({ question: { text, yes, no, answer } }: { question: Question }) {
  return (
    <Overlay label={text} onClose={() => answer(false)}>
      <div className="solve max-w-[440px]">
        <p className="mb-3.5 mt-0 text-[18px]">{text}</p>
        <div className="ovbar">
          <button type="button" className="abtn ghost" data-v="0" onClick={() => answer(false)}>
            {no}
          </button>
          <button type="button" className="abtn" data-v="1" data-first onClick={() => answer(true)}>
            {yes}
          </button>
        </div>
      </div>
    </Overlay>
  );
}

/** The first strip from the top of the screen without a button, link or field under it. */
function freePlace(note: HTMLElement): number {
  const area = note.getBoundingClientRect();
  const controls = [...document.querySelectorAll(CONTROLS)]
    .filter((control) => control.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
    .map((control) => control.getBoundingClientRect())
    .filter(
      ({ width, height, top, bottom, left, right }) =>
        width && height && bottom > 0 && top < innerHeight && left < area.right && right > area.left,
    );
  const places = [10, ...controls.map(({ bottom }) => Math.ceil(bottom + GAP)).sort((a, b) => a - b)];
  const isFree = (y: number) =>
    y + area.height <= innerHeight - 4 && !controls.some(({ top, bottom }) => y < bottom && top < y + area.height);
  return places.find(isFree) ?? 10;
}

/** A passing note never sits over a control the player needs, also when the screen changes under it. */
function ToastNote({ toast: { text, isProblem } }: { toast: Toast }) {
  const note = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const place = () => {
      if (note.current) note.current.style.top = `${freePlace(note.current)}px`;
    };
    place();
    const timer = setInterval(place, PLACED_MS);
    return () => clearInterval(timer);
  }, []);
  return (
    <div ref={note} role="status" className={`toast${isProblem ? " err" : ""}`}>
      {text}
    </div>
  );
}
