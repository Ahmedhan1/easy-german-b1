import { ArrowRight, BookOpen, Headset, Mic, NotebookText, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClass } from "../../components/button";
import { Field, inputClass } from "../../components/field";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { post, signOut } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { type FinishedTest, forgetTest, getMe, keptTest } from "./kept-result";
import { EYEBROW, PlacementCard, Warning } from "./parts";
import { PLACEMENT_TEXTS } from "./texts";

const ICONS = [BookOpen, NotebookText, Headset, Mic];
const NOTICE = "mb-3 rounded-[10px] border border-[#f5d77a] bg-[#fffbea] p-3 font-semibold text-[#3a2a00]";
const LABEL = "mt-3.5 mb-1.5 block text-[14.5px] font-semibold";
/** What the callback list of the team shows; the team reads Arabic. */
const CALLBACK_TOPIC = "تحديد المستوى";

function Callback() {
  const { language } = useLanguage();
  const texts = useTexts(PLACEMENT_TEXTS).callback;
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"new" | "busy" | "sent">("new");
  const [error, setError] = useState<string>();
  const check = useRef<TurnstileHandle>(null);
  const send = onSubmit(async ({ name, phone }) => {
    setState("busy");
    const request = { name, phone, topic: CALLBACK_TOPIC, message: texts.consent, ts: check.current?.token() };
    const result = await post("/api/question", request, language);
    setState(result.ok ? "sent" : "new");
    setError(result.error);
    if (!result.ok) check.current?.reset();
  });
  return (
    <details id="follow" className="mb-4" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="cursor-pointer rounded-xl bg-[#edf6f5] p-3">{texts.title}</summary>
      {state === "sent" ? (
        <p id="callback" role="status" className="mt-3 font-semibold text-success">
          {texts.sent}
        </p>
      ) : (
        <form id="callback" method="post" onSubmit={send}>
          <Field id="cbName" label={texts.name} name="name" required minLength={2} maxLength={80} autoComplete="name" />
          <Field
            id="cbPhone"
            label={texts.phone}
            name="phone"
            type="tel"
            required
            maxLength={24}
            autoComplete="tel"
            latin
          />
          <label className="my-3 flex items-start gap-2">
            <input type="checkbox" required className="mt-2 accent-navy" /> {texts.consent}
          </label>
          {open && <Turnstile id="cbTs" handle={check} />}
          <Button type="submit" variant="soft" disabled={state === "busy"}>
            {texts.send}
          </Button>
          <p role="status" className="mt-2 font-semibold text-danger">
            {error}
          </p>
        </form>
      )}
    </details>
  );
}

/** A finished test that never reached the server: send it now instead of taking the test again. */
function KeptTest({ onSend, onDrop }: { onSend: () => void; onDrop: () => void }) {
  const texts = useTexts(PLACEMENT_TEXTS);
  return (
    <div id="outS" className={NOTICE}>
      <b>{texts.kept}</b>
      <p>{texts.keptHint}</p>
      <Button id="outGo" variant="gold" className="mt-2 w-full" onClick={onSend}>
        {texts.sendKept}
      </Button>
      <Button id="outX" variant="soft" size="small" className="mt-2 whitespace-normal" onClick={onDrop}>
        {texts.dropKept}
      </Button>
    </div>
  );
}

/** The trainers still review the last result of this account. */
function PendingReview() {
  const texts = useTexts(PLACEMENT_TEXTS);
  return (
    <div id="plPend" className={NOTICE}>
      ⏳ {texts.pending}{" "}
      <a href="/app/#placement" className="underline">
        {texts.myAccount}
      </a>
      <br />
      <Button
        id="nextS"
        variant="soft"
        size="small"
        className="mt-2 whitespace-normal"
        onClick={() => void signOut().then(() => location.reload())}
      >
        {texts.nextStudent}
      </Button>
    </div>
  );
}

interface IntroProps {
  onStart: (goal: { index: number; text: string }, estimate: number) => void;
  onKept: (test: FinishedTest) => void;
}

export function Intro({ onStart, onKept }: IntroProps) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const goal = useRef<HTMLSelectElement>(null);
  const [goalMissing, setGoalMissing] = useState(false);
  const [kept, setKept] = useState<FinishedTest | null>(null);
  const [pending, setPending] = useState(false);
  useEffect(() => {
    setKept(keptTest());
    void getMe().then((me) => setPending(me?.placement?.review === "pending"));
  }, []);

  return (
    <PlacementCard>
      <h1 className="mb-3 text-[clamp(28px,3.4vw,42px)]/tight font-bold tracking-[-0.01em] text-balance">
        <span className={EYEBROW}>{texts.eyebrow}</span>
        {texts.title}
      </h1>
      <p className="mb-4 text-muted">{texts.intro}</p>
      <ul className="my-4 grid grid-cols-4 gap-5 max-[901px]:grid-cols-2 max-[561px]:grid-cols-1">
        {ICONS.map((Icon, index) => (
          <li
            key={texts.parts[index]}
            className="flex flex-col items-center rounded-[14px] bg-[#f3f5fa] p-3.5 text-center"
          >
            <Icon aria-hidden className="mb-1.5 size-7 text-navy" />
            <b>{index === 3 ? `${texts.parts[3]} + ${texts.parts[4]}` : texts.parts[index]}</b>
            <small className="text-[85%] text-muted">{texts.durations[index]}</small>
          </li>
        ))}
      </ul>
      <form
        id="placement"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const text = String(form.get("goal"));
          if (text) return onStart({ index: texts.goals.indexOf(text), text }, Number(form.get("estimate")));
          setGoalMissing(true);
          goal.current?.focus();
        }}
      >
        <label htmlFor="goal" className={LABEL}>
          {texts.goal}
        </label>
        <select
          ref={goal}
          id="goal"
          name="goal"
          aria-invalid={goalMissing}
          onChange={() => setGoalMissing(false)}
          className={`${inputClass} aria-invalid:border-danger`}
        >
          <option value="">{texts.pick}</option>
          {texts.goals.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {goalMissing && <Warning id="gwarn">{texts.goalMissing}</Warning>}
        <label htmlFor="self" className={LABEL}>
          {texts.estimate}
        </label>
        <select id="self" name="estimate" defaultValue={1} className={inputClass}>
          {texts.estimates.map((option, index) => (
            <option key={option} value={index}>
              {option}
            </option>
          ))}
        </select>
        <p className="my-4 flex gap-2 text-[14px] text-muted">
          <Zap aria-hidden className="size-5 flex-none" /> {texts.tip}
        </p>
      </form>
      <Callback />
      {pending && <PendingReview />}
      {kept && (
        <KeptTest
          onSend={() => onKept(kept)}
          onDrop={() => {
            forgetTest();
            setKept(null);
          }}
        />
      )}
      <Button id="go" variant="gold" className="w-full" type="submit" form="placement" disabled={pending}>
        {texts.start} <ArrowRight aria-hidden className="size-5 rtl:-scale-x-100" />
      </Button>
      <a
        id="skipT"
        href="/"
        className={buttonClass({ variant: "soft", className: "mt-2 w-full" })}
        onClick={() => {
          try {
            localStorage.setItem("dd_test_skip", String(Date.now()));
          } catch {
            // blocked storage: the site asks again
          }
        }}
      >
        {texts.later}
      </a>
    </PlacementCard>
  );
}
