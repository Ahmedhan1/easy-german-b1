import { useEffect, useState } from "react";
import { LANGUAGES, type Language } from "../../../shared/languages";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appButton } from "../../app/ui";
import { whatsappLink } from "../../lib/whatsapp";
import { SMALL } from "./kit";

interface SignInLink {
  url: string;
  phone: string | null;
  name: string;
  lang: Language;
}
/** The message the student gets, in the language of the account. */
const MESSAGES: Record<Language, (name: string, url: string) => string> = {
  ar: (name, url) =>
    `أهلًا ${name} 👋\nهذا رابط الدخول إلى حسابك في dabei Deutsch. يعمل مرة واحدة خلال 24 ساعة، وهو لك أنت فقط، فلا ترسله لأحد:\n${url}`,
  en: (name, url) =>
    `Hello ${name} 👋\nThis link opens your dabei Deutsch account. It works once within 24 hours and is only for you, so please do not forward it:\n${url}`,
  de: (name, url) =>
    `Hallo ${name} 👋\nDieser Link öffnet dein Konto bei dabei Deutsch. Er gilt einmal, 24 Stunden lang, und nur für dich. Bitte leite ihn nicht weiter:\n${url}`,
};

/** For a student who cannot get in: a link for one use, sent by WhatsApp to the number of the account. */
export function SignInLinkButton({ host, id }: { host: AdminHost; id: number }) {
  const [link, setLink] = useState<SignInLink>();
  const [isBusy, setBusy] = useState(false);
  const make = async () => {
    setBusy(true);
    const result = await host.send<SignInLink>("sign-in-links", { user: id });
    setBusy(false);
    if (result.ok) setLink(result);
    else host.notify(`✗ ${result.error ?? "الرابط متعملش. جرّب تاني."}`, false);
  };
  if (!link) {
    return (
      <AppButton variant="soft" data-link={id} disabled={isBusy} onClick={() => void make()}>
        🔑 رابط دخول
      </AppButton>
    );
  }
  const language = LANGUAGES.find((one) => one === link.lang) ?? "ar";
  const message = MESSAGES[language](link.name, link.url);
  return (
    <span data-made={id} className="inline-flex flex-wrap items-center gap-2">
      {link.phone && (
        <a target="_blank" rel="noopener" href={whatsappLink(link.phone, message)} className={appButton("whatsapp")}>
          ابعته واتساب على <bdi dir="ltr">{link.phone}</bdi>
        </a>
      )}
      <AppButton
        variant="soft"
        onClick={async () => {
          await navigator.clipboard.writeText(message);
          host.notify("✓ اتنسخ. ابعته للطالب نفسه بس: الرابط بيفتح حسابه.", true);
        }}
      >
        📋 انسخ الرسالة
      </AppButton>
    </span>
  );
}

interface Ask {
  id: number;
  name: string;
  phone: string | null;
  asked: string;
}
/** Who forgot the password and has no mail: the longest wait first. Nothing is shown when nobody waits. */
export function SignInAsks({ host }: { host: AdminHost }) {
  const [asks, setAsks] = useState<Ask[]>([]);
  useEffect(() => {
    let isLeft = false;
    host
      .load<{ asks?: Ask[] }>("sign-in-links")
      .then((answer) => !isLeft && setAsks(answer.asks ?? []))
      .catch(() => undefined);
    return () => {
      isLeft = true;
    };
  }, [host]);
  if (!asks.length) return null;
  const settle = (id: number) => setAsks((all) => all.filter((one) => one.id !== id));
  return (
    <AppCard className="mb-3.5 border-2 border-solid border-gold">
      <div id="asks">
        <h3 className="m-0 text-[17px]">🔑 مش عارفين يدخلوا حسابهم ({asks.length})</h3>
        <p className={`mt-1 text-muted ${SMALL}`}>
          نسيوا كلمة المرور. اعمل رابط دخول وابعته على رقم الحساب بس. لو حد بيكلمك من رقم تاني، اتأكد الأول إنه هو.
        </p>
        <ul className="m-0 grid max-h-80 list-none gap-2.5 overflow-auto p-0">
          {asks.map(({ id, name, phone }) => (
            <li key={id} className="flex flex-wrap items-center gap-2">
              <b className="wrap-anywhere">{name}</b>
              {phone ? <bdi dir="ltr">{phone}</bdi> : <span className={SMALL}>من غير رقم</span>}
              <span className="flex-1" />
              <SignInLinkButton host={host} id={id} />
              <AppButton
                variant="soft"
                aria-label={`خلاص: ${name}`}
                onClick={async () => {
                  if ((await host.send("sign-in-links", { user: id, done: 1 })).ok) settle(id);
                }}
              >
                ✓ خلاص
              </AppButton>
            </li>
          ))}
        </ul>
      </div>
    </AppCard>
  );
}
