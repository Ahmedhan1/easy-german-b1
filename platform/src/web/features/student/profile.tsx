import { ArrowLeft, UserCheck } from "lucide-react";
import { useState } from "react";
import type { AppHost } from "../../app/host";
import { AppCard, AppField, appButton } from "../../app/ui";
import { post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { PROFILE_TEXTS } from "./texts";

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

/** What is printed on the certificate. On the `first` visit only what the account needs: the name and the phone. */
export function ProfilePage({ host, first }: { host: AppHost; first: boolean }) {
  const { language } = useLanguage();
  const texts = useTexts(PROFILE_TEXTS);
  const { user } = host;
  const [names, setNames] = useState({ first_name: user.first_name ?? "", last_name: user.last_name ?? "" });
  const [error, setError] = useState<string>();
  const arabic = isArabic(names.first_name + names.last_name);

  const save = onSubmit(async (fields) => {
    const result = await post("/api/me/profile", { ...fields, profile: 1 }, language);
    if (!result.ok) return setError(result.error || "✗");
    // the whole app shows the name: it starts again, on its first page
    history.replaceState(null, "", `/app/${location.search}#home`);
    location.reload();
  });

  return (
    <>
      {!first && (
        <p>
          <a href="#home" data-go="home" className="inline-flex items-center gap-1.5">
            <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" /> {texts.home}
          </a>
        </p>
      )}
      <AppCard className="mx-auto max-w-[640px]">
        <h2 className="mt-0 flex items-center gap-2">
          <UserCheck aria-hidden className="size-6" /> {texts.title}
        </h2>
        <p className="text-muted">{first ? texts.firstIntro : texts.intro}</p>
        <form id="cpf" method="post" onSubmit={save}>
          <div className="grid grid-cols-2 gap-x-3 max-[700px]:grid-cols-1">
            <AppField
              id="cpFirst"
              name="first_name"
              label={texts.firstName}
              required
              maxLength={50}
              autoComplete="given-name"
              value={names.first_name}
              onChange={(event) => setNames({ ...names, first_name: event.target.value })}
            />
            <AppField
              id="cpLast"
              name="last_name"
              label={texts.lastName}
              required
              maxLength={50}
              autoComplete="family-name"
              value={names.last_name}
              onChange={(event) => setNames({ ...names, last_name: event.target.value })}
            />
            <p
              id="cpLat"
              className={`col-span-full mt-1 mb-0 text-[13.6px] ${arabic ? "text-[#b45309]" : "text-muted"}`}
            >
              {arabic ? texts.arabicWarning : texts.latinHint}
            </p>
            <div className="col-span-full">
              <AppField
                id="cpPhone"
                name="phone"
                label={texts.phone}
                required
                inputMode="tel"
                maxLength={30}
                autoComplete="tel"
                dir="ltr"
                placeholder="01xxxxxxxxx"
                defaultValue={user.phone ?? ""}
                aria-describedby="cpPh"
              />
              <p id="cpPh" className="mt-1 mb-0 text-[13.6px] text-muted">
                {texts.phoneNote}
              </p>
            </div>
            {!first && (
              <>
                <div className="col-span-full">
                  <h3 className="mt-4 mb-0.5 text-[17px] font-bold">{texts.certificate}</h3>
                  <p className="mt-0 text-[13.6px] text-muted">{texts.certificateNote}</p>
                </div>
                <AppField
                  id="cpCountry"
                  name="country"
                  label={texts.country}
                  maxLength={60}
                  autoComplete="country-name"
                  defaultValue={user.country ?? ""}
                />
                <AppField
                  id="cpCity"
                  name="city"
                  label={texts.city}
                  maxLength={60}
                  autoComplete="address-level2"
                  defaultValue={user.city ?? ""}
                />
                <AppField
                  id="cpBirth"
                  type="date"
                  name="birth_date"
                  label={texts.birthDate}
                  max={new Date().toISOString().slice(0, 10)}
                  defaultValue={user.birth_date ?? ""}
                />
                <AppField
                  id="cpPlace"
                  name="birth_place"
                  label={texts.birthPlace}
                  maxLength={60}
                  defaultValue={user.birth_place ?? ""}
                />
              </>
            )}
          </div>
          <div className="mt-3.5 flex flex-wrap items-center gap-3">
            <button type="submit" className={appButton("gold")}>
              {texts.save}
            </button>
            <span id="cpm" role="status" className="font-semibold text-danger">
              {error}
            </span>
          </div>
        </form>
      </AppCard>
    </>
  );
}
