import { Copy, Mail, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AppButton, AppCard, appButton, appInput, CardTitle } from "../../app/ui";
import { get, post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { useCopy } from "../../lib/use-copy";
import { keepFromApp } from "../subscribe/keep-from-app";
import { FOLLOWER_TEXTS, PARENT_LINK_TEXTS } from "./texts";

/** A code for the account of a parent, and the parents who follow this student now. */
export function FollowerCard() {
  const { language } = useLanguage();
  const texts = useTexts(FOLLOWER_TEXTS);
  const [parents, setParents] = useState<{ id: number; name: string }[]>([]);
  const [code, setCode] = useState<{ ok: boolean; text: string }>();
  const path = "/api/me/family";
  const load = useCallback(async () => {
    const family = await get<{ parents?: { id: number; name: string }[] }>(`/api/me/family?lang=${language}`);
    setParents(family?.parents ?? []);
  }, [language]);
  useEffect(() => void load(), [load]);

  return (
    <AppCard id="famA" className="mt-3.5 max-w-[560px]">
      <CardTitle>{texts.title}</CardTitle>
      <p className="text-muted">{texts.intro}</p>
      {parents.length > 0 && (
        <p className="flex flex-wrap items-center gap-2">
          {texts.following}
          {parents.map((parent) => (
            <span key={parent.id} className="inline-flex items-center gap-2">
              <b>{parent.name}</b>
              <AppButton
                variant="soft"
                data-fl={parent.id}
                onClick={() => void post(path, { act: "leave", parent: parent.id }, language).then(load)}
              >
                {texts.stop}
              </AppButton>
            </span>
          ))}
        </p>
      )}
      <p role="status" className="mt-0 mb-2.5">
        {code?.ok ? (
          <b dir="ltr" data-code className="text-[26px] tracking-[3px]">
            {code.text}
          </b>
        ) : (
          code?.text
        )}
      </p>
      <AppButton
        variant="navy"
        data-fc=""
        onClick={async () => {
          const result = await post<{ code: string }>(path, { act: "code" }, language);
          setCode({ ok: result.ok, text: result.ok ? result.code : (result.error ?? "✗") });
        }}
      >
        {texts.create}
      </AppButton>
      <p className="mt-3.5 mb-0">
        <a href="/parent/">{texts.isParent}</a>
      </p>
    </AppCard>
  );
}

interface WeeklyState {
  /** Mail can be sent. */
  can: boolean;
  mail: string;
  on: boolean;
}

/** The weekly summary by e-mail; it starts when the parent has confirmed the address. */
function WeeklyReport() {
  const { language } = useLanguage();
  const texts = useTexts(PARENT_LINK_TEXTS);
  const [state, setState] = useState<WeeklyState>();
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState<string>();
  const path = "/api/me/parent";
  const load = async () => {
    const result = await post<WeeklyState>(path, { state: 1 }, language);
    if (result.ok) setState(result);
  };
  const order = async (mail: string) => {
    const result = await post(path, { mail }, language);
    setMessage(result.ok ? mail && texts.confirmationSent : (result.error ?? texts.noMail));
    await load();
  };
  return (
    <details data-pwk className="mt-3" onToggle={(event) => event.currentTarget.open && void load()}>
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-bold">
        <Mail aria-hidden className="size-5" /> {texts.weekly}
      </summary>
      <p className="text-muted">{texts.weeklyIntro}</p>
      <div data-pws role="status">
        {message && <p>{message}</p>}
        {state && !state.can && <p>{texts.noMail}</p>}
        {state?.can && state.mail && (
          <p className="flex flex-wrap items-center gap-2">
            {state.on ? `✓ ${texts.weeklyOn}` : texts.weeklyWaiting} <b dir="ltr">{state.mail}</b>
            <AppButton variant="soft" data-pwo="" onClick={() => void order("")}>
              {texts.weeklyOff}
            </AppButton>
          </p>
        )}
      </div>
      {state?.can !== false && (
        <div data-pwf className="flex flex-wrap gap-2">
          <input
            type="email"
            autoComplete="email"
            maxLength={160}
            dir="ltr"
            aria-label={texts.email}
            placeholder={texts.email}
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            className={`${appInput} w-auto! flex-[1_1_220px]`}
          />
          <AppButton variant="navy" data-pwb="" onClick={() => void order(address)}>
            {texts.sendConfirmation}
          </AppButton>
        </div>
      )}
    </details>
  );
}

/** A secret address that opens the progress report without an account. */
export function ParentLinkCard() {
  const { language } = useLanguage();
  const texts = useTexts(PARENT_LINK_TEXTS);
  const [link, setLink] = useState<string>();
  const [message, setMessage] = useState<string>();
  const { copy, done } = useCopy();
  const path = "/api/me/parent";

  async function create() {
    const result = await post<{ token: string }>(path, {}, language);
    if (result.ok) setLink(`${location.origin}/parent/#${result.token}`);
    else setMessage(result.error ?? "✗");
  }
  async function revoke() {
    const result = await post(path, { off: 1 }, language);
    if (!result.ok) return;
    setLink(undefined);
    setMessage(texts.revoked);
  }

  return (
    <AppCard data-parent className="mt-3.5" onClick={keepFromApp}>
      <CardTitle>
        <Users aria-hidden className="size-5" /> {texts.title}
      </CardTitle>
      <p className="text-muted">{texts.intro}</p>
      <div data-pout className="flex flex-wrap gap-2">
        {link ? (
          <>
            <input readOnly value={link} aria-label={texts.title} dir="ltr" className={appInput} />
            <AppButton variant="navy" data-pcopy="" onClick={() => void copy(link, texts.copy)}>
              <Copy aria-hidden className="size-4" /> {done ? texts.copied : texts.copy}
            </AppButton>
            <a
              className={appButton("soft")}
              target="_blank"
              rel="noopener"
              href={`https://wa.me/?text=${encodeURIComponent(`${texts.title}: ${link}`)}`}
            >
              {texts.whatsapp}
            </a>
            <AppButton variant="soft" data-poff="" onClick={() => void revoke()}>
              {texts.revoke}
            </AppButton>
          </>
        ) : (
          <>
            {message && (
              <p role="status" className="m-0 w-full">
                {message}
              </p>
            )}
            {message !== texts.revoked && (
              <AppButton variant="navy" data-pmake="" onClick={() => void create()}>
                {texts.create}
              </AppButton>
            )}
          </>
        )}
      </div>
      <WeeklyReport />
    </AppCard>
  );
}
