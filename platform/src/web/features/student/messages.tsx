import { Bot, Check, CornerDownLeft, Mic, Square, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AppHost, PlaceQuestion } from "../../app/host";
import { AppButton, AppCard, appButton, appInput, ViewTitle } from "../../app/ui";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { post, uploadRecording } from "../../lib/api";
import { weekdayAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { useRecorder } from "../../lib/use-recorder";
import { whatsappLink } from "../../lib/whatsapp";
import { MESSAGES_TEXTS } from "./texts";

const TOPICS = ["q", "hw", "book", "sess", "tech"] as const;
type Topic = (typeof TOPICS)[number];
/** The team solves these; the assistant has nothing to say about them. */
const FOR_THE_TEAM: (Topic | "")[] = ["tech", "sess"];
const MAX_SECONDS = 150;

interface Message {
  id: number;
  created: string;
  sender: "student" | "trainer" | "ai" | "admin";
  body: string;
  /** The place the message is about, and its name. */
  go: string | null;
  q: string | null;
  /** The message this one answers. */
  re: number | null;
  topic: Topic | null;
  solved: unknown;
  voice: number;
  voice_gone: unknown;
}

export const loadMessages = async (host: AppHost) =>
  (await host.load<{ messages: Message[] }>("/api/me/messages")).messages;

const QUOTE =
  "my-0.5 mb-2 block w-full rounded-[10px] border-0 border-s-2 border-solid border-gold bg-[rgb(242_183_5/.14)] px-3 py-2 text-start text-inherit [font:inherit]";

interface BubbleProps {
  message: Message;
  /** The text this message answers. */
  answers: string | undefined;
  from: string;
  onOpen: (place: string) => void;
}

function Bubble({ message, answers, from, onOpen }: BubbleProps) {
  const { language } = useLanguage();
  const texts = useTexts(MESSAGES_TEXTS);
  const mine = message.sender === "student";
  const assistant = message.sender === "ai";
  const heading = mine ? message.topic && texts.topics[message.topic] : from;
  const place = message.go;
  return (
    <li
      data-m={message.id}
      className={`m ${mine ? "me self-start bg-navy text-white" : "them self-end bg-white shadow-[0_1px_2px_rgb(16_24_40/.05)]"} ${
        assistant ? "ai border border-dashed border-navy" : ""
      } max-w-[80%] rounded-[14px] px-3.5 py-2.5 wrap-anywhere whitespace-pre-wrap`}
    >
      {heading && (
        <b className="flex items-center gap-1 text-[13.6px] opacity-75">
          {assistant && <Bot aria-hidden className="size-4" />}
          {heading}
          {mine && Boolean(message.solved) && (
            <>
              {" · "}
              <Check aria-hidden className="size-4" /> {texts.solved}
            </>
          )}
        </b>
      )}
      {(message.q || place) && (
        <button
          type="button"
          data-pl={place ?? ""}
          disabled={!place}
          className={`mq ${QUOTE} cursor-pointer disabled:cursor-default`}
          onClick={() => place && onOpen(place)}
        >
          <small className="block opacity-80">↪ {texts.about}</small>
          <bdi className="block font-bold">{message.q || texts.openPlace}</bdi>
          {place && <span className="text-[14px] underline underline-offset-3">{texts.openPlace}</span>}
        </button>
      )}
      {answers !== undefined && (
        <span className="mb-1 block border-0 border-s-3 border-solid border-gold ps-2 text-[13px] opacity-75">
          {answers.slice(0, 140) || texts.voice}
        </span>
      )}
      {message.voice ? (
        // biome-ignore lint/a11y/useMediaCaption: a voice message of the student or the trainer
        <audio
          controls
          preload="none"
          src={`/api/me/msg-audio?id=${message.id}`}
          aria-label={texts.voice}
          className="my-1 block h-10 w-60 max-w-full"
        />
      ) : (
        Boolean(message.voice_gone) && <i className="opacity-75">{texts.voiceGone}</i>
      )}
      {message.body}
      {assistant && <small className="block text-[12px] opacity-70">{texts.assistantNote}</small>}
      <small className="block text-[12px] opacity-70">{weekdayAndTime(message.created, language)}</small>
    </li>
  );
}

function VoiceMessage({ onSend }: { onSend: (recording: Blob) => Promise<void> }) {
  const texts = useTexts(MESSAGES_TEXTS);
  const recorder = useRecorder(MAX_SECONDS);
  const [busy, setBusy] = useState(false);
  const recording = recorder.state === "recording";
  const { recording: ready, seconds } = recorder;
  return (
    <div id="mv" className="mt-2 flex flex-wrap items-center gap-2">
      <AppButton id="mvR" variant="soft" onClick={() => void (recording ? recorder.stop() : recorder.start())}>
        {recording ? <Square aria-hidden className="size-4 fill-current" /> : <Mic aria-hidden className="size-4" />}
        {recording ? texts.stop : ready ? texts.recordAgain : texts.record}
      </AppButton>
      <span id="mvT" role="status" className="text-[13.6px] text-muted">
        {recording && `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`}
        {recorder.state === "refused" && texts.noMicrophone}
      </span>
      {ready && !recording && (
        <>
          {/* biome-ignore lint/a11y/useMediaCaption: the student's own recording */}
          <audio id="mvA" controls src={recorder.address} className="h-10 max-w-full" />
          <AppButton
            id="mvS"
            variant="gold"
            disabled={busy}
            onClick={() => {
              setBusy(true);
              void onSend(ready).finally(() => setBusy(false));
            }}
          >
            {texts.sendRecording}
          </AppButton>
          <AppButton id="mvX" variant="soft" onClick={recorder.discard}>
            {texts.deleteRecording}
          </AppButton>
        </>
      )}
    </div>
  );
}

/** Who answers: the trainer of this student, or the team until there is one. */
function WhoAnswers({ name, trainer }: { name: string; trainer: boolean }) {
  const texts = useTexts(MESSAGES_TEXTS);
  return (
    <AppCard id="chatWho" className="mb-2.5 flex items-center gap-3 px-3.5! py-3!">
      <span
        aria-hidden
        className="grid size-11 flex-none place-items-center rounded-full bg-navy text-[18px] font-bold text-white"
      >
        {name.trim().charAt(0).toUpperCase() || "d"}
      </span>
      <span>
        {trainer && <span className="block text-[13.6px] text-muted">{texts.yourTrainer}</span>}
        <b>{name}</b>
        {!trainer && <span className="block text-[13.6px] text-muted">{texts.noTrainer}</span>}
      </span>
    </AppCard>
  );
}

function Shortcuts({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(MESSAGES_TEXTS);
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {(host.nextSession || host.hasSessions) && (
        <AppButton variant={host.nextSession ? "navy" : "soft"} data-go="sess">
          <Video aria-hidden className="size-4" />
          {host.nextSession ? `${texts.nextSession}: ${weekdayAndTime(host.nextSession, language)}` : texts.bookSession}
        </AppButton>
      )}
      <AppButton variant="soft" data-go="alerts">
        {texts.corrections}
      </AppButton>
    </div>
  );
}

/** What the message box starts with: a question about a place in the course, or the text of a link (?ask=…). */
function firstText(question: PlaceQuestion | null): string {
  const asked = new URLSearchParams(location.search).get("ask");
  if (!asked) return question?.t ?? "";
  history.replaceState(null, "", `${location.pathname}#msgs`);
  return asked.slice(0, 300);
}

const topicOf = (question: PlaceQuestion | null): Topic | "" =>
  question?.go ? (question.go.startsWith("#hw") ? "hw" : "book") : "";

export function MessagesPage({
  host,
  loaded,
  asked,
}: {
  host: AppHost;
  loaded: Message[];
  asked: PlaceQuestion | null;
}) {
  const { language } = useLanguage();
  const texts = useTexts(MESSAGES_TEXTS);
  const [messages, setMessages] = useState(loaded);
  const [question, setQuestion] = useState(asked);
  const [topic, setTopic] = useState(() => topicOf(asked));
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ text: string; error?: boolean }>();
  const chat = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    host.messagesSeen();
    const start = firstText(asked);
    if (start) setText(start);
    if (start || asked) input.current?.focus();
  }, [host, asked]);
  useEffect(() => {
    if (messages.length) chat.current?.scrollTo(0, chat.current.scrollHeight);
  }, [messages]);

  const trainer = host.trainer?.name;
  const names: Record<Message["sender"], string> = {
    student: "",
    trainer: trainer || texts.team,
    admin: texts.team,
    ai: texts.assistant,
  };

  async function send(message: { body: string; audio_key?: string }) {
    const about = question && { q: question.q, go: question.go };
    const sent = await post<{ id: number }>(
      "/api/me/messages",
      { ...message, ...(topic && { topic }), ...about },
      language,
    );
    if (!sent.ok) return setStatus({ text: sent.error ?? "", error: true });
    setText("");
    setQuestion(null);
    setTopic("");
    setMessages(await loadMessages(host));
    if (!message.body || FOR_THE_TEAM.includes(topic) || !host.assistant) return setStatus({ text: texts.arrived });
    setStatus({ text: texts.thinking });
    const answer = await post<{ reply?: unknown }>("/api/me/messages/ai", { id: sent.id }, language);
    if (answer.reply) setMessages(await loadMessages(host));
    setStatus(answer.reply ? undefined : { text: texts.arrived });
  }

  return (
    <>
      <ViewTitle
        action={
          host.trainer?.phone && (
            <a
              className={appButton("whatsapp")}
              target="_blank"
              rel="noopener"
              href={whatsappLink(host.trainer.phone, "")}
            >
              <WhatsAppMark className="size-5" /> {texts.whatsapp}
            </a>
          )
        }
      >
        {texts.title}
      </ViewTitle>
      <WhoAnswers name={trainer || texts.team} trainer={Boolean(trainer)} />
      {host.hasDayPlan && <Shortcuts host={host} />}
      <ul
        ref={chat}
        id="chat"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area must be reachable with the keyboard
        tabIndex={0}
        aria-label={texts.title}
        className="m-0 flex h-[420px] list-none flex-col gap-2 overflow-auto p-0"
      >
        {messages.length === 0 && <li className="px-2.5 py-10 text-center text-muted">{texts.none}</li>}
        {messages.map((message) => (
          <Bubble
            key={message.id}
            message={message}
            answers={messages.find(({ id }) => id === message.re)?.body}
            from={names[message.sender]}
            onOpen={host.openPlace}
          />
        ))}
      </ul>
      {question && (
        <div id="askQ" className={`mq mt-3! bg-[#fff7db]! ${QUOTE}`}>
          <small className="block opacity-80">↪ {texts.about}</small>
          <bdi className="mb-1.5 block font-bold">{question.q}</bdi>
          <AppButton id="askX" variant="soft" onClick={() => setQuestion(null)}>
            {texts.remove}
          </AppButton>
        </div>
      )}
      <fieldset className="m-0 mt-3 border-0 p-0">
        <legend className="p-0 text-[13.6px] text-muted">{texts.topicLabel}</legend>
        <div className="my-1.5 flex flex-wrap gap-1.5">
          {TOPICS.map((name) => (
            <AppButton
              key={name}
              data-tp={name}
              variant={topic === name ? "navy" : "soft"}
              aria-pressed={topic === name}
              onClick={() => setTopic(topic === name ? "" : name)}
            >
              {texts.topics[name]}
            </AppButton>
          ))}
        </div>
      </fieldset>
      <form
        id="mf"
        className="mt-1.5 flex items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const body = text.trim();
          if (!body) return input.current?.focus();
          setBusy(true);
          void send({ body }).finally(() => setBusy(false));
        }}
      >
        <textarea
          ref={input}
          id="mi"
          rows={2}
          maxLength={6000}
          placeholder={question ? texts.askAboutPlace : texts.placeholder}
          aria-label={texts.placeholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className={appInput}
        />
        <button type="submit" disabled={busy} className={appButton("navy")}>
          {texts.send} <CornerDownLeft aria-hidden className="size-4" />
        </button>
      </form>
      {"MediaRecorder" in window && (
        <VoiceMessage
          key={messages.length}
          onSend={async (recording) => {
            const { key, error } = await uploadRecording(recording, "msg");
            if (key) await send({ body: text.trim(), audio_key: key });
            else setStatus({ text: error ?? texts.noMicrophone, error: true });
          }}
        />
      )}
      <div id="mM" role="status" className={`mt-2.5 font-semibold ${status?.error ? "text-danger" : ""}`}>
        {status?.text}
      </div>
    </>
  );
}
