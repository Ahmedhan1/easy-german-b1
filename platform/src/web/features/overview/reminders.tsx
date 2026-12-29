import { Hourglass, Mail, Play, Target } from "lucide-react";
import { useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, CardTitle } from "../../app/ui";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { post } from "../../lib/api";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { readText, writeText } from "../../lib/storage";
import { whatsappLink } from "../../lib/whatsapp";
import { German } from "../student/parts";
import { StartTrial } from "../subscribe/start-trial";
import { mayHaveOfficialResult, trialState } from "./overview";
import { OVERVIEW_TEXTS } from "./texts";

const DAY = 86_400_000;
const TEXT = "mt-0 mb-3 text-muted";
const ROW = "flex flex-wrap gap-2";

/** The subscription has ended but stays open for a few more days. */
export function GraceNotice({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { grace: texts } = useTexts(OVERVIEW_TEXTS);
  const { grace, until } = host.access;
  if (!grace || !until) return null;
  return (
    <AppCard id="graceC" role="alert" tone="warning" className="mb-3.5">
      <CardTitle>
        <Hourglass aria-hidden className="size-5" /> {texts.title(longDate(until, language))}
      </CardTitle>
      <p className={TEXT}>{texts.text(longDate(grace, language))}</p>
      <a href="#shop" className={appButton("gold")}>
        {texts.renew}
      </a>
    </AppCard>
  );
}

export function ConfirmEmail({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { email: texts } = useTexts(OVERVIEW_TEXTS);
  const [state, setState] = useState<{ busy: boolean; message?: string }>({ busy: false });
  const { email, email_verified } = host.user;
  if (!host.sendsMail || !email || email_verified) return null;
  const send = async () => {
    setState({ busy: true });
    const { ok, error } = await post("/api/me/verify-email", {}, language);
    setState({ busy: ok, message: ok ? texts.sent : (error ?? "…") });
  };
  return (
    <AppCard tone="info" className="mb-3.5">
      <CardTitle>
        <Mail aria-hidden className="size-5" /> {texts.title}
      </CardTitle>
      <p className={TEXT}>
        {texts.before}
        <German className="font-bold wrap-anywhere">{email}</German>
        {texts.after}
      </p>
      <div className={`${ROW} items-center`}>
        <AppButton
          id="veR"
          variant="soft"
          disabled={state.busy}
          onClick={(event) => {
            event.stopPropagation(); // the app has its own listener for the card it draws for children
            void send();
          }}
        >
          {texts.again}
        </AppButton>
        <span id="veM" role="status" className="text-[14px] text-muted">
          {state.message}
        </span>
      </div>
    </AppCard>
  );
}

/** What is printed on a certificate is optional when signing up; it is asked for here, with the reason. */
export function CertificateDetails({ host }: { host: AppHost }) {
  const { details: texts } = useTexts(OVERVIEW_TEXTS);
  if (!host.enrollment || host.preview || host.user.complete) return null;
  return (
    <AppCard tone="hint" className="mb-3.5">
      <CardTitle>{texts.title}</CardTitle>
      <p className={TEXT}>{texts.text}</p>
      <AppButton variant="soft" data-go="profile">
        {texts.add}
      </AppButton>
    </AppCard>
  );
}

const SKIPPED_TEST = "dd_test_skip";

export function PlacementReminder({ host }: { host: AppHost }) {
  const { placement: texts } = useTexts(OVERVIEW_TEXTS);
  const [skipped, setSkipped] = useState(
    () => Number(readText(() => localStorage, SKIPPED_TEST)) > Date.now() - 3 * DAY,
  );
  const { placement } = host;
  // someone who already learns at a level is not asked where to start
  if (host.preview || placement?.review === "released" || (!placement && (host.subscribed || skipped))) return null;
  if (placement)
    return (
      <AppCard className="mb-3.5">
        <p className="m-0 flex gap-2">
          <Hourglass aria-hidden className="mt-1 size-5 flex-none" /> {texts.waiting}
        </p>
      </AppCard>
    );
  const skip = () => {
    writeText(() => localStorage, SKIPPED_TEST, String(Date.now()));
    setSkipped(true);
  };
  return (
    <AppCard className="mb-3.5">
      <p className="mt-0 mb-2.5 flex gap-2 font-bold">
        <Target aria-hidden className="mt-1 size-5 flex-none" /> {texts.none}
      </p>
      <div className={ROW}>
        <a className={appButton("gold")} href="/test/">
          {texts.start}
        </a>
        <AppButton id="plSkip" variant="soft" onClick={skip}>
          {texts.later}
        </AppButton>
      </div>
    </AppCard>
  );
}

export function TrialCard({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { trial: texts, expired } = useTexts(OVERVIEW_TEXTS);
  const { access } = host;
  if (access.expired)
    return (
      <AppCard id="expC" className="mb-3.5">
        <CardTitle>
          <Hourglass aria-hidden className="size-5" /> {expired.title}
        </CardTitle>
        <p className={TEXT}>{expired.text(longDate(access.expired, language), (access.was ?? []).join(" + "))}</p>
        <a href="#shop" className={appButton("gold")}>
          {expired.renew}
        </a>
      </AppCard>
    );
  const state = trialState(access, host.lastTrial, Date.now());
  if (state.kind === "ended")
    return (
      <AppCard className="mb-3.5">
        <CardTitle>{texts.ended}</CardTitle>
        <p className={TEXT}>{texts.endedText}</p>
        <a href="#shop" className={appButton("gold")}>
          {texts.packages}
        </a>
      </AppCard>
    );
  if (state.kind === "offer")
    return (
      <AppCard id="trialC" className="mb-3.5">
        <CardTitle>{texts.offer}</CardTitle>
        <p className={TEXT}>{texts.offerText(host.trialLength)}</p>
        <StartTrial variant="gold">
          <Play aria-hidden className="size-4" /> {texts.begin}
        </StartTrial>
      </AppCard>
    );
  return (
    <AppCard id="trialC" className="mb-3.5">
      <CardTitle>
        <Hourglass aria-hidden className="size-5" /> {texts.running}
      </CardTitle>
      <p className={TEXT}>
        {texts.left}: <b>{state.days ? texts.days(state.days) : <bdi dir="ltr">{state.hours} h</bdi>}</b>
      </p>
      <div className={ROW}>
        <a className={appButton("gold")} href="#learn">
          <Play aria-hidden className="size-4" /> {texts.goOn}
        </a>
        <a className={appButton("navy")} href={`/api/me/books?to=${encodeURIComponent("/band1/")}`}>
          {texts.book}
        </a>
        <a href="#shop" className={appButton("soft")}>
          {texts.packages}
        </a>
      </div>
    </AppCard>
  );
}

/** Someone who has an account but no subscription. */
export function NoSubscription({ host }: { host: AppHost }) {
  const { account: texts } = useTexts(OVERVIEW_TEXTS);
  return (
    <AppCard>
      <CardTitle>{texts.title}</CardTitle>
      <p className={TEXT}>{texts.text}</p>
      <div className={ROW}>
        <a
          className={appButton("whatsapp")}
          target="_blank"
          rel="noopener"
          href={whatsappLink(host.salesNumber, host.salesMessage)}
        >
          <WhatsAppMark className="size-4" /> {texts.buy}
        </a>
        <a className={appButton("navy")} href="/#packages">
          {texts.packages}
        </a>
        <a className={appButton("soft")} href="/test/">
          {texts.test}
        </a>
      </div>
    </AppCard>
  );
}

/** Asks for the result of the official exam; "later" asks again after a month, an answer ends it. */
export function OfficialExam({ host }: { host: AppHost }) {
  const { official: texts } = useTexts(OVERVIEW_TEXTS);
  const [certificate, setCertificate] = useState(() => {
    if (host.preview) return;
    const found = host.certificates.find(
      ({ type, issued }) => type !== "placement" && issued && mayHaveOfficialResult(issued, Date.now()),
    );
    return found && Number(readText(() => localStorage, `dd_off_${found.id}`)) > Date.now() ? undefined : found;
  });
  if (!certificate) return null;
  const quietFor = (days: number) =>
    writeText(() => localStorage, `dd_off_${certificate.id}`, String(Date.now() + days * DAY));
  return (
    <AppCard id="offAsk" className="mt-3.5">
      <CardTitle>{texts.title(certificate.level)}</CardTitle>
      <p className={TEXT}>{texts.text}</p>
      <div className={ROW}>
        <AppButton variant="navy" data-go="certs" onClick={() => quietFor(3650)}>
          {texts.tell}
        </AppButton>
        <button
          type="button"
          className={`soft ${appButton("soft")}`}
          onClick={() => {
            quietFor(30);
            setCertificate(undefined);
          }}
        >
          {texts.later}
        </button>
      </div>
    </AppCard>
  );
}
