import { Users } from "lucide-react";
import { LANGUAGE_NAMES, LANGUAGES, type Language } from "../../../shared/languages";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, appInput, ViewTitle } from "../../app/ui";
import { ACCOUNT_TEXTS } from "../../frame/frame-texts";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { ACCOUNT_TEXTS as STUDENT_TEXTS } from "../student/texts";

/** On the start page of a parent: the way to the page about the children. */
export function FamilyCard({ host }: { host: AppHost }) {
  const texts = useTexts(ACCOUNT_TEXTS).parent;
  return (
    <AppCard id="famC" className="mb-3.5 flex flex-wrap items-center justify-between gap-3 border-2 border-gold">
      <div>
        <b className="inline-flex items-center gap-1.5">
          <Users aria-hidden className="size-5" /> {texts.title}
        </b>
        <p className="mt-0.5 mb-0 text-muted">{host.family.map(({ name }) => name).join(" · ") || texts.about}</p>
      </div>
      <a className={`btn gold ${appButton("gold")}`} href="/parent/">
        {texts.open}
      </a>
    </AppCard>
  );
}

/** A child never sees prices: the parents subscribe. */
export function AskParents() {
  const texts = useTexts(ACCOUNT_TEXTS).child;
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <AppCard className="px-5 py-8.5 text-center">
        <p aria-hidden className="m-0 text-[52px]">
          🔒
        </p>
        <p className="text-[18px]">{texts.about}</p>
        <AppButton variant="gold" data-go="home">
          {texts.back}
        </AppButton>
      </AppCard>
    </>
  );
}

/** The account of a child: its name, the language and the way out. The rest belongs to the parents. */
export function ChildAccount({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(ACCOUNT_TEXTS).child;
  const account = useTexts(STUDENT_TEXTS);
  return (
    <>
      <ViewTitle>{account.title}</ViewTitle>
      <AppCard className="max-w-[560px]">
        <p className="mt-0">
          <b>{host.user.name}</b>
        </p>
        <form id="pf" method="post" onSubmit={onSubmit(async ({ lang }) => host.setLanguage(lang as Language))}>
          <p>
            {texts.login}: <b dir="ltr">{host.login}</b>
          </p>
          <p className="text-[14px] text-muted">{texts.password}</p>
          <label className="mt-3.5 mb-1.5 block text-[14.5px] font-semibold" htmlFor="pfL">
            {account.language}
          </label>
          <select id="pfL" name="lang" defaultValue={language} className={appInput}>
            {LANGUAGES.map((option) => (
              <option key={option} value={option}>
                {LANGUAGE_NAMES[option]}
              </option>
            ))}
          </select>
          <button type="submit" className={`btn mt-3 ${appButton("navy")}`}>
            {account.save}
          </button>
        </form>
        <div className="mt-[18px] flex flex-wrap gap-2 border-0 border-t border-solid border-line pt-[18px]">
          <AppButton id="acctOut" variant="danger" onClick={() => host.signOut(false)}>
            {account.signOut}
          </AppButton>
        </div>
      </AppCard>
    </>
  );
}
