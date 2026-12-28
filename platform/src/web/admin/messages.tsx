import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppButton, AppCard, appInput } from "../app/ui";
import { onSubmit } from "../lib/form";

interface Toast {
  id: number;
  text: string;
  good: boolean;
}
interface Question {
  id: number;
  text: string;
  /** Asks for a text of this kind instead of yes or no. */
  input?: "text" | "password" | undefined;
  answer: (answer: string | null) => void;
}

export interface Messages {
  notify: (text: string, good?: boolean) => void;
  ask: (question: string) => Promise<boolean>;
  askText: (question: string, type?: "text" | "password") => Promise<string | null>;
}

const SHOWN_MS = { good: 4500, bad: 9000 };
const BAD = /✗|غلط|مينفعش|فشل|خطأ/;

/** Short notes and questions inside the page, which never block it like alert() and confirm(): `[messages, element]`. */
export function useMessages(): [Messages, ReactNode] {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [question, setQuestion] = useState<Question>();
  const lastId = useRef(0);

  const messages = useMemo<Messages>(() => {
    const put = (text: string, input?: Question["input"]) =>
      new Promise<string | null>((resolve) => {
        const answer = (given: string | null) => {
          setQuestion(undefined);
          resolve(given);
        };
        setQuestion({ id: ++lastId.current, text, input, answer });
      });
    return {
      notify(text, good = !BAD.test(text)) {
        const id = ++lastId.current;
        setToasts((shown) => [...shown, { id, text, good }]);
        setTimeout(
          () => setToasts((shown) => shown.filter((toast) => toast.id !== id)),
          good ? SHOWN_MS.good : SHOWN_MS.bad,
        );
      },
      ask: async (text) => (await put(text)) !== null,
      askText: (text, type = "text") => put(text, type),
    };
  }, []);

  const element = (
    <>
      <div
        id="dlgToast"
        role="status"
        className="fixed bottom-[22px] left-1/2 z-1000 grid w-[min(520px,calc(100vw-32px))] -translate-x-1/2 gap-2"
      >
        {toasts.map(({ id, text, good }) => (
          <div
            key={id}
            className={`card rounded-[14px] border border-solid px-4 py-3 whitespace-pre-wrap shadow-[0_12px_30px_rgb(0_0_0/.18)] ${good ? "border-[#9ed9b8] bg-[#f1fbf5]" : "border-[#f5c2c9] bg-[#fff5f6]"}`}
          >
            {text}
          </div>
        ))}
      </div>
      {question && <Dialog key={question.id} question={question} />}
    </>
  );
  return [messages, element];
}

function Dialog({ question: { text, input, answer } }: { question: Question }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const first = useRef<HTMLInputElement & HTMLButtonElement>(null);
  const cancel = useCallback(() => answer(null), [answer]);
  useEffect(() => {
    dialog.current?.showModal();
    first.current?.focus();
  }, []);
  return (
    <dialog
      ref={dialog}
      id="dlg"
      aria-labelledby="dlgM"
      onCancel={(event) => {
        event.preventDefault();
        cancel();
      }}
      className="m-auto w-full max-w-[min(520px,calc(100vw-32px))] border-0 bg-transparent p-0 text-ink backdrop:bg-deep/55"
    >
      <AppCard>
        <form onSubmit={onSubmit(async ({ given = "" }) => answer(given))} className="grid gap-3">
          <div id="dlgM" className="leading-[1.7] whitespace-pre-wrap">
            {text}
          </div>
          {input && (
            <input ref={first} id="dlgI" name="given" type={input} aria-labelledby="dlgM" className={appInput} />
          )}
          <div className="flex justify-end gap-2">
            <AppButton variant="soft" id="dlgN" onClick={cancel}>
              إلغاء
            </AppButton>
            <AppButton variant="gold" id="dlgY" type="submit" ref={input ? null : first}>
              تمام
            </AppButton>
          </div>
        </form>
      </AppCard>
    </dialog>
  );
}
