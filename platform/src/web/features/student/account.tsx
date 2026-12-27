import { Compass, LogOut, UserCheck } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { LANGUAGE_NAMES, LANGUAGES, type Language } from "../../../shared/languages";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, AppField, appButton, appInput, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { FollowerCard, ParentLinkCard } from "./parents";
import { ACCOUNT_TEXTS } from "./texts";

const Part = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-[18px] mb-1.5 text-[17px] font-bold">{children}</h3>
);
const Note = ({ children }: { children: ReactNode }) => (
  <p className="mt-1 mb-0 text-[13.6px] text-muted">{children}</p>
);

function SettingsForm({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(ACCOUNT_TEXTS);
  const { user } = host;
  const [email, setEmail] = useState({ address: user.email ?? "", confirmed: Boolean(user.email_verified) });
  const [message, setMessage] = useState<{ text: string; error?: boolean }>();
  const form = useRef<HTMLFormElement>(null);
  // the student may have left the page before the answer arrives
  const field = (name: string) => form.current?.elements.namedItem(name) as HTMLInputElement | undefined;

  const save = onSubmit(async ({ password, current, email: address = "", ...rest }) => {
    // the server asks for the current password only for a new e-mail address or password
    const sensitive = {
      ...(password && { password }),
      ...(address !== email.address && { email: address }),
    };
    const result = await post(
      "/api/me/profile",
      { ...rest, ...sensitive, ...(Object.keys(sensitive).length > 0 && { current }) },
      language,
    );
    setMessage({ text: result.ok ? texts.saved : (result.error ?? ""), error: !result.ok });
    if (result.code === "current") field("current")?.focus();
    if (!result.ok) return;
    for (const input of [field("password"), field("current")]) if (input) input.value = "";
    if (address !== email.address) setEmail({ address, confirmed: false });
    if (rest.lang !== language) host.setLanguage(rest.lang as Language);
  });

  return (
    <form ref={form} id="pf" method="post" onSubmit={save}>
      <Part>{texts.signIn}</Part>
      <AppField
        id="pfE"
        type="email"
        name="email"
        defaultValue={user.email ?? ""}
        autoComplete="email"
        dir="ltr"
        label={
          <>
            {texts.email}{" "}
            {email.address && (
              <span className="text-[13.6px] text-muted">
                ({email.confirmed ? texts.confirmed : texts.unconfirmed})
              </span>
            )}
          </>
        }
      />
      <AppField
        id="pfP"
        name="phone"
        label={texts.phone}
        defaultValue={user.phone ?? ""}
        autoComplete="tel"
        dir="ltr"
      />
      <Note>{texts.emailNote}</Note>
      <Part>{texts.security}</Part>
      <AppField
        id="pfN"
        type="password"
        name="password"
        label={texts.newPassword}
        minLength={8}
        autoComplete="new-password"
      />
      <AppField id="pfC" type="password" name="current" label={texts.currentPassword} autoComplete="current-password" />
      <Note>{texts.currentNote}</Note>
      <Part>{texts.preferences}</Part>
      <label className="mt-3.5 mb-1.5 block text-[14.5px] font-semibold" htmlFor="pfL">
        {texts.language}
      </label>
      <select id="pfL" name="lang" defaultValue={language} className={appInput}>
        {LANGUAGES.map((option) => (
          <option key={option} value={option}>
            {LANGUAGE_NAMES[option]}
          </option>
        ))}
      </select>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" className={`btn ${appButton("navy")}`}>
          {texts.save}
        </button>
        <span id="pm" role="status" className={`font-semibold ${message?.error ? "text-danger" : "text-success"}`}>
          {message?.text}
        </span>
      </div>
    </form>
  );
}

export function AccountPage({ host }: { host: AppHost }) {
  const texts = useTexts(ACCOUNT_TEXTS);
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <AppCard className="max-w-[560px]">
        <p className="mt-0">
          <b>{host.user.name}</b>
        </p>
        <SettingsForm host={host} />
        <div className="mt-[18px] flex flex-wrap gap-2 border-0 border-t border-solid border-line pt-[18px]">
          <a className={appButton("soft")} href="#profile" data-go="profile">
            <UserCheck aria-hidden className="size-5" /> {texts.profile}
          </a>
          <AppButton id="tourAgain" variant="soft" onClick={host.showTour}>
            <Compass aria-hidden className="size-5" /> {texts.tour}
          </AppButton>
          <AppButton id="acctOut" variant="danger" onClick={() => host.signOut(false)}>
            <LogOut aria-hidden className="size-5" /> {texts.signOut}
          </AppButton>
          <AppButton id="acctOutAll" variant="danger" onClick={() => host.signOut(true)}>
            <LogOut aria-hidden className="size-5" /> {texts.signOutEverywhere}
          </AppButton>
        </div>
      </AppCard>
      {host.subscribed && <ParentLinkCard />}
      {!host.preview && <FollowerCard />}
    </>
  );
}
