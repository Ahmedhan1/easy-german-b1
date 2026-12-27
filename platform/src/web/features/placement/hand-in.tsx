import { ArrowRight, Lock, Play, UserCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClass } from "../../components/button";
import { Field } from "../../components/field";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { post, signOut } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { type FinishedTest, getMe, type Me, reportRun, sendTest } from "./kept-result";
import { PlacementCard } from "./parts";
import { PLACEMENT_TEXTS } from "./texts";

/** The result, blurred until a trainer has reviewed it. */
function Preview({ level, start }: { level: string; start: string }) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const big = "font-latin text-[64px]/[1.1] font-black";
  return (
    <div className="relative mt-4 mb-5 overflow-hidden rounded-2xl border border-line">
      <div aria-hidden className="blurred pointer-events-none bg-white p-3 blur-[7px] select-none">
        <div className="mt-2.5 mb-[18px] grid grid-cols-2 gap-4 rounded-[14px] bg-[#f3f5fa] p-[18px] text-center">
          <div>
            <small className="text-muted">{texts.levelNow}</small>
            <div className={`${big} text-navy`}>{level}</div>
          </div>
          <div>
            <small className="text-muted">{texts.startWith}</small>
            <div className={`${big} text-danger`}>{start}</div>
          </div>
        </div>
        <div className="mt-2.5 flex flex-col items-center gap-1.5 rounded-[10px] border-2 border-gold p-3.5 text-center font-latin">
          <img src="/assets/logo.svg" alt="" className="h-[30px]" />
          <b>Einstufungstest · {level}</b>
          <span>Hören ██,██ / 25 · Lesen ██,██ / 25</span>
          <span>Schreiben ██,██ / 25 · Sprechen ██,██ / 25</span>
          <b>Gesamt ██ / 100</b>
        </div>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-white/35 font-bold text-navy">
        <Lock aria-hidden className="size-[30px]" /> {texts.preview}
      </div>
    </div>
  );
}

interface RegisterProps {
  busy: boolean;
  onRegister: (fields: Record<string, string>, botCheck: TurnstileHandle | null) => Promise<void>;
}

/** Name and birth date are printed on the certificate, so this form asks for more than the one of the account page. */
function RegisterForCertificate({ busy, onRegister }: RegisterProps) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const check = useRef<TurnstileHandle>(null);
  return (
    <>
      <p className="mb-2">{texts.whyRegister}</p>
      <form id="rf" method="post" onSubmit={onSubmit((fields) => onRegister(fields, check.current))}>
        <div className="grid grid-cols-2 gap-x-3 max-[560px]:grid-cols-1">
          <Field
            id="pFirst"
            label={texts.firstName}
            name="first_name"
            required
            maxLength={50}
            autoComplete="given-name"
          />
          <Field
            id="pLast"
            label={texts.lastName}
            name="last_name"
            required
            maxLength={50}
            autoComplete="family-name"
          />
          <Field
            id="pPhone"
            label={texts.phone}
            name="phone"
            required
            inputMode="tel"
            maxLength={30}
            placeholder="01xxxxxxxxx"
            autoComplete="tel"
            latin
          />
          <Field
            id="pMail"
            label={texts.email}
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            latin
          />
          <Field
            id="pCountry"
            label={texts.country}
            name="country"
            required
            maxLength={60}
            defaultValue={texts.homeCountry}
            autoComplete="country-name"
          />
          <Field id="pCity" label={texts.city} name="city" required maxLength={60} autoComplete="address-level2" />
          <Field
            id="pBirth"
            label={texts.birthDate}
            name="birth_date"
            type="date"
            required
            max={new Date().toISOString().slice(0, 10)}
          />
          <Field id="pPlace" label={texts.birthPlace} name="birth_place" maxLength={60} />
        </div>
        <Field
          id="pPassword"
          label={texts.password}
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
        />
        <Turnstile id="ts" handle={check} />
        <Button type="submit" variant="gold" className="mt-3 w-full" disabled={busy}>
          {texts.send}
        </Button>
        <p className="mt-4 text-[14px] text-muted">
          <a href="/account/?next=/test/" className="underline">
            {texts.haveAccount}
          </a>
        </p>
      </form>
    </>
  );
}

function Sent({ trial }: { trial: boolean }) {
  const texts = useTexts(PLACEMENT_TEXTS);
  return (
    <PlacementCard className="text-center">
      <h1 className="mb-3 text-[clamp(28px,3.4vw,42px)]/tight font-bold tracking-[-0.01em] text-balance">
        {texts.sent}
      </h1>
      <p className="mb-4 text-muted">{texts.sentHint}</p>
      {trial && (
        <div className="trialok mt-1.5 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-gold bg-linear-to-r from-gold-soft to-[#fffbea] px-[18px] py-3.5">
          <b>{texts.trialReady}</b>
          <a href="/trial/" className={buttonClass({ variant: "gold" })}>
            <Play aria-hidden className="size-5" /> {texts.openTrial}
          </a>
        </div>
      )}
      <a href="/app/#placement" className={buttonClass({ variant: "navy" })}>
        <UserCheck aria-hidden className="size-5" /> {texts.myAccount}
      </a>
    </PlacementCard>
  );
}

/** After the test: the blurred result, then the account it belongs to, then it goes to the trainers. */
export function HandIn({ test, recording }: { test: FinishedTest; recording: Blob | null }) {
  const { language } = useLanguage();
  const texts = useTexts(PLACEMENT_TEXTS);
  const [me, setMe] = useState<Me | null>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<{ trial: boolean }>();
  /** The account was made, but the result did not arrive: the next press only sends the result. */
  const registered = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    void getMe().then(setMe);
  }, []);
  // once for each test, in the language it ended in
  const reported = useRef<string>(undefined);
  useEffect(() => {
    if (reported.current === test.sid) return;
    reported.current = test.sid;
    reportRun(test, language);
  }, [test, language]);

  async function attempt(action: () => Promise<string | null>) {
    setBusy(true);
    setError(undefined);
    setError((await action()) ?? undefined);
    setBusy(false);
  }
  async function send(): Promise<string | null> {
    const result = await sendTest(test, recording, language);
    if (!result.ok) return result.code === "network" ? texts.notSent : (result.error ?? texts.notSent);
    setSent({ trial: result.trial === "active" });
    return null;
  }

  if (sent) return <Sent trial={sent.trial} />;
  const name = me?.user?.first_name || me?.user?.name || "";
  return (
    <PlacementCard>
      <div className="text-center">
        <h1 className="mb-3 text-[clamp(28px,3.4vw,42px)]/tight font-bold tracking-[-0.01em] text-balance">
          {texts.done}
        </h1>
        <p className="text-muted">{texts.lead}</p>
      </div>
      <Preview level={test.res.overall} start={test.res.start} />
      {me?.ok && (
        <>
          <p className="mb-4 text-center">{texts.hello(name)}</p>
          <Button id="sendL" variant="gold" className="w-full" disabled={busy} onClick={() => void attempt(send)}>
            {texts.sendSignedIn} <ArrowRight aria-hidden className="size-5 rtl:-scale-x-100" />
          </Button>
          <Button
            id="otherS"
            variant="soft"
            className="mt-2 w-full whitespace-normal"
            onClick={() => void signOut().then(() => setMe(null))}
          >
            {texts.notMe(name)}
          </Button>
        </>
      )}
      {me !== undefined && !me?.ok && (
        <RegisterForCertificate
          busy={busy}
          onRegister={(fields, botCheck) =>
            attempt(async () => {
              if (!registered.current) {
                const account = { ...fields, ts: botCheck?.token() };
                const result = await post("/api/auth/register", account, language);
                if (!result.ok) {
                  botCheck?.reset();
                  return result.error ?? texts.notSent;
                }
                registered.current = true;
              }
              return send();
            })
          }
        />
      )}
      <div id="lm" role="status" className={`mt-2.5 font-semibold ${error ? "err text-danger" : ""}`}>
        {error ?? (busy && texts.sending)}
      </div>
    </PlacementCard>
  );
}
