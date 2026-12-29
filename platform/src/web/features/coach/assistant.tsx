import { ArrowRight, Bot, Mail, X } from "lucide-react";
import { Fragment, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { read, write } from "../../lib/storage";
import { type Action, answerHere, type Guide, readQuestion, type Sections, splitAnswer } from "./answers";
import { Answer, Asked, Chip, Chips, Typing } from "./parts";
import { type LoadPast, PastChat } from "./past-chat";
import { COACH_TEXTS, QUESTIONS } from "./texts";

interface Message {
  role: "user" | "assistant";
  content: string;
  /** The buttons of an answer the page gave itself. */
  a?: Action[];
  /** The assistant did not answer; not kept and not sent along. */
  isError?: boolean;
  /** The question under this answer can go to the trainer, too. */
  question?: string;
}

const HISTORY = "dd_coach";
const KEPT = 20;
const SENT = 12;
const session = () => sessionStorage;

export interface AssistantProps {
  sections: Sections;
  guide: () => Promise<Guide>;
  onOpen: (go: Action[0]) => void;
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
  /** Somebody of the team looks at the account: the questions of the student, nothing to write. */
  loadPast?: LoadPast;
}

/** The headings on the screen, so that "this lesson" means something to the assistant. */
function whatIsOpen(): string {
  const headings = [...document.querySelectorAll<HTMLElement>("#view :is(h1, h2, h3)")];
  const shown = headings.filter(({ offsetParent }) => offsetParent).slice(0, 2);
  const texts = shown.flatMap(({ textContent }) => textContent.replace(/\s+/g, " ").trim() || []);
  return texts.join(" · ").slice(0, 160);
}

/** A question can go on to the trainer: one tap sends it as a message of the student. */
function ToTrainer({ question }: { question: string }) {
  const { language } = useLanguage();
  const texts = useTexts(COACH_TEXTS);
  const [state, setState] = useState<"open" | "busy" | "sent">("open");
  const send = async () => {
    setState("busy");
    const { ok } = await post("/api/me/messages", { body: question, topic: "q" }, language);
    setState(ok ? "sent" : "open");
  };
  return (
    <Chips>
      <button
        type="button"
        data-totr={question}
        disabled={state !== "open"}
        onClick={() => void send()}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] border-solid border-[#c6cfdd] px-3 py-[7px] text-start text-[13.5px]/[1.35] font-medium text-[#26355a] hover:bg-[#eef1f7] disabled:cursor-default"
      >
        {state !== "sent" && <Mail aria-hidden className="size-3.5" />}
        {state === "sent" ? texts.withTrainer : texts.toTrainer}
      </button>
    </Chips>
  );
}

function Chat({ sections, guide, onOpen }: Pick<AssistantProps, "sections" | "guide" | "onOpen">) {
  const { language } = useLanguage();
  const texts = useTexts(COACH_TEXTS);
  const [messages, setMessages] = useState<Message[]>(() => read(session, HISTORY) ?? []);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [messages, busy]);
  useLayoutEffect(() => {
    const field = input.current;
    if (!field) return;
    field.style.height = "auto";
    field.style.height = `${Math.min(120, field.scrollHeight)}px`;
  }, [asked]);
  useEffect(() => input.current?.focus(), []);

  const ask = async (known: Message[]): Promise<Message> => {
    const question = known.at(-1)?.content ?? "";
    const own = readQuestion(question, sections, texts);
    const answered = own && (await answerHere(own, sections, texts, guide).catch(() => null));
    if (answered) {
      const [content, a] = answered;
      void post("/api/me/coach", { q: question, a: content }, language);
      return { role: "assistant", content, a };
    }
    const now = await guide().catch(() => null);
    const ctx = {
      sec: Object.keys(sections),
      lv: now?.level ?? "",
      next: now?.next ? `${now.next.step} – ${now.next.title}` : "",
      weak: now?.advice.map(({ t }) => t).join("; ") ?? "",
      here: whatIsOpen(),
    };
    const sent = known.filter(({ isError }) => !isError).slice(-SENT);
    const body = { messages: sent.map(({ role, content }) => ({ role, content })), ctx };
    const answer = await post<{ reply: string }>("/api/ai/chat", body, language);
    if (answer.ok) return { role: "assistant", content: answer.reply, question };
    return { role: "assistant", content: answer.error || texts.problem, isError: true, question };
  };
  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const known: Message[] = [...messages, { role: "user", content }];
    setMessages(known);
    setBusy(true);
    const answer = await ask(known);
    const next = [...known, answer];
    setMessages(next);
    setBusy(false);
    // a question without an answer is not carried on
    const kept = next.filter((message, index) => !message.isError && !next[index + 1]?.isError);
    write(
      session,
      HISTORY,
      kept.slice(-KEPT).map(({ role, content, a }) => ({ role, content, ...(a && { a }) })),
    );
  };
  const submit = () => {
    if (busy || !asked.trim()) return;
    setAsked("");
    void send(asked);
  };

  return (
    <>
      <Messages box={box}>
        <Answer>{texts.hello}</Answer>
        {!messages.length && (
          <Chips id="coachChips">
            {texts.examples.map((example) => (
              <Chip key={example} onClick={() => void send(example)}>
                {example}
              </Chip>
            ))}
          </Chips>
        )}
        {messages.map(({ role, content, a, isError, question }, index) => {
          const key = `${index}`;
          if (role === "user") return <Asked key={key}>{content}</Asked>;
          const [text, actions] = isError ? [content, []] : splitAnswer(content, sections);
          return (
            <Fragment key={key}>
              <Answer isError={isError} actions={a ?? actions} onAction={onOpen}>
                {text}
              </Answer>
              {question && <ToTrainer question={question} />}
            </Fragment>
          );
        })}
        {busy && <Typing />}
      </Messages>
      <Chips id="coachQ" isBar>
        {QUESTIONS.map((name) => (
          <Chip key={name} onClick={() => void send(texts.questions[name])}>
            {texts.questions[name]}
          </Chip>
        ))}
      </Chips>
      <form
        id="coachF"
        className="flex flex-none items-end gap-2 bg-white px-3 pb-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <textarea
          ref={input}
          id="coachIn"
          rows={1}
          dir="auto"
          maxLength={1200}
          placeholder={texts.place}
          aria-label={texts.placeLabel}
          value={asked}
          onChange={(event) => setAsked(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
            event.preventDefault();
            submit();
          }}
          className="max-h-[120px] min-h-11 flex-1 resize-none rounded-[14px] border-[1.5px] border-solid border-[#e2e5ee] bg-[#f5f6fb] px-[13px] py-2.5 text-[16px]/[1.5] text-ink outline-none [unicode-bidi:plaintext] placeholder:text-[#6b7385] focus:border-[#5d6b8c] focus:bg-white focus:shadow-[0_0_0_3px_rgb(47_111_235/.18)]"
        />
        <button
          type="submit"
          aria-label={texts.send}
          disabled={busy}
          className="grid size-11 flex-none cursor-pointer place-items-center rounded-[14px] border-0 bg-navy text-white hover:bg-[#26355a] disabled:cursor-default disabled:bg-[#aeb8d0]"
        >
          <ArrowRight aria-hidden className="size-5 rtl:-scale-x-100" />
        </button>
      </form>
      <div className="foot flex-none bg-white px-3 pb-2.5 text-center text-[11.5px] text-[#6b7385]">{texts.foot}</div>
    </>
  );
}

const Messages = ({ box, children }: { box?: React.Ref<HTMLDivElement>; children: ReactNode }) => (
  <div
    ref={box}
    id="coachMsgs"
    aria-live="polite"
    className="msgs flex flex-1 flex-col gap-3 overflow-y-auto scroll-smooth bg-[#f5f6fb] px-3.5 py-[18px]"
  >
    {children}
  </div>
);

/** The button in the menu, and the conversation it opens above the page. */
export function Assistant({ isOpen, onToggle, loadPast, ...chat }: AssistantProps) {
  const texts = useTexts(COACH_TEXTS);
  // opened once, it stays: the conversation and a half-written question are still there
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen && !wasOpen) setWasOpen(true);
  const closing = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    (document.querySelector<HTMLElement>("#coachIn") ?? closing.current)?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onToggle(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onToggle]);
  const name = loadPast ? "محادثات الطالب مع المساعد" : texts.name;
  return (
    <>
      <button
        type="button"
        id="coachBtn"
        aria-label={name}
        aria-expanded={isOpen}
        hidden={isOpen}
        onClick={() => onToggle(true)}
        className="coach-btn mt-2.5 flex-none cursor-pointer items-center justify-start gap-2.5 rounded-full border-0 bg-navy py-1.5 ps-1.5 pe-3.5 text-[15px]/[1.2] font-semibold text-white max-[900px]:order-1 max-[900px]:m-0 max-[900px]:min-h-11 max-[900px]:py-1 max-[900px]:ps-1 max-[900px]:pe-1 [&:not([hidden])]:flex"
      >
        <span className="av relative grid size-9 flex-none place-items-center rounded-full bg-white text-navy after:absolute after:inset-e-0 after:bottom-0 after:size-2.5 after:rounded-full after:border-2 after:border-solid after:border-navy after:bg-[#22c55e] after:content-['']">
          <Bot aria-hidden className="size-5" />
        </span>
        <span className="lbl max-[900px]:hidden">{name}</span>
      </button>
      {wasOpen &&
        createPortal(
          <div
            id="coach"
            role="dialog"
            aria-label={texts.title}
            hidden={!isOpen}
            className={`coach fixed inset-e-5 bottom-5 z-[1003] h-[min(620px,calc(100vh-40px))] w-[min(410px,calc(100vw-32px))] flex-col overflow-hidden rounded-[22px] bg-white text-start text-[15px]/[1.6] text-ink scheme-light shadow-[0_30px_80px_rgb(11_18_34/.35),0_0_0_1px_rgb(11_18_34/.06)] max-[520px]:inset-0 max-[520px]:h-dvh max-[520px]:w-full max-[520px]:rounded-none print:hidden [&:not([hidden])]:flex ${isOpen ? "open" : ""}`}
          >
            <header className="flex flex-none items-center gap-3 bg-navy py-3.5 ps-4 pe-3.5 text-white">
              <span className="grid size-[42px] flex-none place-items-center rounded-full border-[1.5px] border-solid border-white/35 bg-white/16">
                <Bot aria-hidden className="size-[22px]" />
              </span>
              <div className="min-w-0 flex-1">
                <b className="block text-[16px]/[1.3] font-bold text-white">{loadPast ? name : texts.title}</b>
                <small className="flex items-center gap-1.5 text-[12.5px] text-white/85">
                  {!loadPast && (
                    <i className="size-2 rounded-full bg-[#4ade80] shadow-[0_0_0_3px_rgb(74_222_128/.25)]" />
                  )}
                  {loadPast ? "للقراءة فقط" : texts.about}
                </small>
              </div>
              <button
                ref={closing}
                type="button"
                id="coachX"
                aria-label={texts.close}
                onClick={() => onToggle(false)}
                className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border-0 bg-white/14 text-white hover:bg-white/26"
              >
                <X aria-hidden className="size-5" />
              </button>
            </header>
            {loadPast ? (
              <Messages>
                <PastChat load={loadPast} />
              </Messages>
            ) : (
              <Chat
                {...chat}
                onOpen={(go) => {
                  onToggle(false);
                  chat.onOpen(go);
                }}
              />
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
