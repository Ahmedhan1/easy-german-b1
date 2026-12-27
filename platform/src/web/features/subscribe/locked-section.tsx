import { Lock as LockIcon } from "lucide-react";
import type { AppHost, Lock } from "../../app/host";
import { AppButton, AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { useTexts } from "../../lib/language";
import { whatsappLink } from "../../lib/whatsapp";
import { PackageCards } from "./package-cards";
import { SUBSCRIBE_TEXTS } from "./texts";

/** What a section is that the student cannot open yet, and how it opens; never its content. */
export function LockedSection({ host, lock }: { host: AppHost; lock: Lock }) {
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const { title, hint } = {
    account: { title: texts.locked, hint: texts.lockedHint },
    trial: { title: texts.locked, hint: texts.lockedHint },
    plan: { title: texts.notInPlan, hint: texts.notInPlanHint },
    level: { title: texts.level.title(lock.level), hint: texts.level.hint(lock.level) },
  }[lock.reason];
  const hook =
    lock.reason === "level"
      ? { "data-lvlock": lock.section }
      : lock.reason !== "account" && { "data-seclock": lock.section };

  return (
    <>
      <ViewTitle>{lock.name}</ViewTitle>
      <AppCard {...hook} className="lockc flex items-start gap-4">
        <LockIcon aria-hidden className="size-[34px] flex-none text-[#b98a00]" />
        <div>
          <CardTitle>{title}</CardTitle>
          {lock.about && <p className="mt-0 mb-4">{lock.about}</p>}
          <p className="mt-0 mb-4 text-muted">{hint}</p>
          {lock.reason === "level" ? (
            <AppButton variant="gold" data-go="home">
              {texts.back}
            </AppButton>
          ) : (
            <div className="flex flex-wrap gap-2">
              <a
                href={whatsappLink(host.salesNumber, host.salesMessage)}
                target="_blank"
                rel="noopener"
                className={`btn wa ${appButton("whatsapp")}`}
              >
                <WhatsAppMark className="size-5" />
                {lock.reason === "plan" ? texts.upgrade : texts.subscribe}
              </a>
              {lock.mayTry && (
                <AppButton variant="soft" data-trialstart>
                  {texts.tryFree}
                </AppButton>
              )}
            </div>
          )}
        </div>
      </AppCard>
      {lock.reason !== "level" && (
        <AppCard className="mt-3.5">
          <PackageCards host={host} />
        </AppCard>
      )}
    </>
  );
}
