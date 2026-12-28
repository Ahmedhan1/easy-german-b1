import { Mic, Square } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { shortMoment } from "../../../../shared/cairo";
import { AppButton, appInput } from "../../../app/ui";
import { onSubmit } from "../../../lib/form";
import { useRecorder } from "../../../lib/use-recorder";
import { SMALL } from "../kit";
import { uploadVoice } from "../voice";
import { Tag } from "./parts";
import type { Draft, TabProps } from "./student-page";

interface Message {
  id: number;
  created: string;
  sender: "student" | "trainer" | "admin" | "ai";
  body: string;
  /** The place it is about, and its name. */
  go: string | null;
  q: string | null;
  topic: string | null;
  solved: unknown;
  /** The message it answers. */
  re: number | null;
  audio_key: string | null;
  /** The recording was deleted after its time. */
  voice_gone?: unknown;
}

const TOPICS: Record<string, string> = {
  q: "سؤال",
  hw: "واجب",
  book: "كتاب أو درس",
  sess: "موعد حصة",
  tech: "مشكلة في المنصة",
};
const MAX_SECONDS = 180;
const VOICE = "🎙️ رسالة صوتية";
const QUOTE =
  "dkQ mb-1.5 block w-full rounded-[9px] border-0 border-s-4 border-solid border-gold bg-gold/16 px-[11px] py-[7px] text-start text-inherit";

const isQuestion = ({ sender, topic, go }: Message) => sender === "student" && Boolean(topic || go);
const LOOKS: Partial<Record<Message["sender"], string>> = {
  student: "s self-end border border-solid border-line bg-[#f3f6fc] text-ink",
  ai: "ai self-end border border-dashed border-[#c9a227] bg-[#fffbeb] text-ink",
};
const OWN = "self-start border-0 bg-[#1e2a44] text-white";

function Bubble({
  message,
  answered,
  page,
  onAnswer,
  onSolve,
}: {
  message: Message;
  answered: Message | undefined;
  page: TabProps;
  onAnswer: () => void;
  onSolve: () => void;
}) {
  const { id, created, sender, body, go, q, topic, solved, audio_key, voice_gone } = message;
  const name = topic && TOPICS[topic];
  return (
    <div
      className={`m max-w-[84%] rounded-[14px] px-[13px] py-[9px] wrap-anywhere whitespace-pre-wrap ${LOOKS[sender] ?? OWN}`}
    >
      {sender === "ai" && <b className={`${SMALL} block`}>🤖 رد المساعد الذكي (مش إنت)</b>}
      {name && (
        <div>
          <Tag tone={solved ? "good" : "attention"}>
            {name}
            {Boolean(solved) && " · اتحلت ✓"}
          </Tag>
        </div>
      )}
      {(q || go) && (
        <button
          type="button"
          data-pl={go ?? ""}
          onClick={() => go && page.see(go)}
          className={`${QUOTE} cursor-pointer text-[16px]`}
        >
          <small className={SMALL}>↪ بخصوص</small>
          <b className="block">
            <bdi>{q || "مكان في المنصة"}</bdi>
          </b>
          {go && <u className="text-[14px]">افتح المكان</u>}
        </button>
      )}
      {answered && (
        <div className="border-0 border-s-3 border-solid border-gold ps-2 text-[13px]">
          {answered.body.slice(0, 140) || VOICE}
        </div>
      )}
      {audio_key ? (
        // biome-ignore lint/a11y/useMediaCaption: a voice message, spoken for this conversation
        <audio
          controls
          preload="none"
          src={`/api/admin/msg-audio?id=${id}`}
          aria-label="رسالة صوتية"
          className="my-1 block h-10 w-65 max-w-full"
        />
      ) : (
        Boolean(voice_gone) && <i>{VOICE} (الصوت اتمسح بعد مدة الحفظ) </i>
      )}
      {body}
      <div className="mt-1 flex flex-wrap items-center gap-1.5">
        <small className={sender === "student" || sender === "ai" ? "text-muted" : "text-[#cdd5e6]"}>
          {shortMoment(created)}
        </small>
        {sender === "student" && (
          <AppButton variant="soft" data-re={id} onClick={onAnswer}>
            ↩ رد عليها
          </AppButton>
        )}
        {isQuestion(message) && (
          <AppButton variant="soft" data-sv={id} data-off={solved ? 1 : ""} onClick={onSolve}>
            {solved ? "افتحها تاني" : "اتحلت ✓"}
          </AppButton>
        )}
      </div>
    </div>
  );
}

/** Like a chat, with the place a message is about; a tap opens it as the student sees it. */
export function MessagesTab({ draft, onDraftUsed, ...page }: TabProps & { draft: Draft; onDraftUsed: () => void }) {
  const { host, student } = page;
  const user = student.user.id;
  const [messages, setMessages] = useState<Message[] | null>();
  const [about, setAbout] = useState(draft.about);
  const [answer, setAnswer] = useState<Message>();
  const [text, setText] = useState(draft.draft ?? "");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const recorder = useRecorder(MAX_SECONDS);
  const recording = recorder.state === "recording";
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const hasDraft = useRef(Boolean(draft.about || draft.draft));

  async function read() {
    const all = await host.load<Message[]>(`messages?user=${user}`).catch(() => null);
    setMessages(Array.isArray(all) ? all : null);
  }
  useEffect(() => {
    void read();
    onDraftUsed();
  }, []);
  const count = messages?.length;
  useLayoutEffect(() => {
    // the newest message is at the end
    if (count && list.current) list.current.scrollTop = list.current.scrollHeight;
    if (count === undefined || !hasDraft.current) return;
    hasDraft.current = false;
    field.current?.focus();
    field.current?.setSelectionRange(field.current.value.length, field.current.value.length);
  }, [count]);

  async function send(voice?: string) {
    const body = { user, body: text.trim(), re: answer?.id ?? null, ...(voice && { audio_key: voice }), ...about };
    const result = await host.send("messages", body);
    if (!result.ok) return host.notify(`✗ ${result.error ?? "ما اتبعتش. جرّب تاني."}`, false);
    setText("");
    setAbout(undefined);
    setAnswer(undefined);
    recorder.discard();
    await read();
  }
  const once = (action: () => Promise<unknown>) => {
    setBusy(true);
    void action().finally(() => setBusy(false));
  };
  async function sendVoice() {
    if (!recorder.recording) return;
    const { key, error } = await uploadVoice(recorder.recording, "msg");
    if (key) await send(key);
    else host.notify(`✗ ${error ?? "التسجيل ما اترفعش. جرّب تاني."}`, false);
  }
  async function solve({ id, solved }: Message) {
    const result = await host.send("messages", { solve: id, off: solved ? 1 : 0 });
    if (result.ok) await read();
    else host.notify(`✗ ${result.error ?? "ما اتحفظش. جرّب تاني."}`, false);
  }
  function answerTo(message: Message) {
    setAnswer(message);
    setAbout(message.go ? { q: message.q ?? "", go: message.go } : undefined);
    field.current?.focus();
  }
  if (messages === undefined) return <p className="text-muted">بيحمّل الرسايل…</p>;
  if (messages === null) return <p className="msg err">✗ الرسايل محمّلتش. جرّب تاني.</p>;
  const isOpen = (message: Message) => isQuestion(message) && !message.solved;
  const open = messages.filter(isOpen).length;
  const shown = onlyOpen ? messages.filter(isOpen) : messages;
  return (
    <section className="dkB mb-3.5 rounded-[18px] border border-solid border-line bg-white p-4">
      {open > 0 && (
        <p className="mt-0 mb-2">
          <AppButton
            variant={onlyOpen ? "navy" : "soft"}
            data-oq
            aria-pressed={onlyOpen}
            onClick={() => setOnlyOpen(!onlyOpen)}
          >
            ❓ الأسئلة والمشاكل المفتوحة بس ({open})
          </AppButton>
        </p>
      )}
      <div ref={list} id="dkM" className="dkM flex max-h-[56vh] flex-col gap-2 overflow-auto p-1">
        {shown.map((message) => (
          <Bubble
            key={message.id}
            message={message}
            answered={messages.find(({ id }) => id === message.re)}
            page={page}
            onAnswer={() => answerTo(message)}
            onSolve={() => void solve(message)}
          />
        ))}
        {!messages.length && <p className="text-muted">لسه مفيش رسايل بينكم.</p>}
      </div>
      <div id="dkRe">
        {answer ? (
          <div className={`${QUOTE} mt-2.5`}>
            <small className={SMALL}>↩ بترد على</small>
            <b className="block">
              <bdi>{answer.body.slice(0, 120) || VOICE}</bdi>
            </b>
          </div>
        ) : (
          about && (
            <div className={`${QUOTE} mt-2.5`}>
              <small className={SMALL}>↪ هتتبعت مع الرسالة</small>
              <b className="block">
                <bdi>{about.q}</bdi>
              </b>
              <AppButton variant="soft" data-nq onClick={() => setAbout(undefined)}>
                شيلها
              </AppButton>
            </div>
          )
        )}
      </div>
      <form
        id="dkMf"
        onSubmit={onSubmit(async () => {
          if (text.trim()) once(() => send());
        })}
        className="mt-2.5 flex items-end gap-2"
      >
        <textarea
          ref={field}
          id="dkI"
          rows={draft.draft && text ? 6 : 2}
          maxLength={3000}
          aria-label="رسالتك"
          placeholder="اكتب رسالتك…"
          value={text}
          onChange={({ target }) => setText(target.value)}
          className={appInput}
        />
        <AppButton variant="navy" type="submit" disabled={busy}>
          ابعت
        </AppButton>
      </form>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <AppButton
          variant="soft"
          data-v="rec"
          disabled={busy}
          onClick={() => void (recording ? recorder.stop() : recorder.start())}
        >
          {recording ? <Square aria-hidden className="size-4 fill-current" /> : <Mic aria-hidden className="size-4" />}
          {recording ? "وقّف" : recorder.recording ? "سجّل تاني" : "رسالة صوتية"}
        </AppButton>
        <span data-v="st" role="status" className={`${SMALL} text-muted`}>
          {recording && `بيسجّل… ${recorder.seconds}`}
          {recorder.state === "refused" && "✗ المتصفح مانع الميكروفون. اسمح بيه من علامة القفل جنب العنوان."}
        </span>
        {recorder.recording && !recording && (
          <>
            {/* biome-ignore lint/a11y/useMediaCaption: what the trainer has just said */}
            <audio controls data-v="pb" src={recorder.address} className="h-10 max-w-full" />
            <AppButton variant="gold" data-v="ok" disabled={busy} onClick={() => once(sendVoice)}>
              ابعت التسجيل
            </AppButton>
          </>
        )}
      </div>
    </section>
  );
}
