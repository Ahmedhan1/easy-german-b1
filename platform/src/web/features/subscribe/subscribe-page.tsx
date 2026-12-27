import { useState } from "react";
import type { AppHost } from "../../app/host";
import { AppCard, ViewTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { PackageCards } from "./package-cards";
import { PdfBooks } from "./pdf-books";
import { SUBSCRIBE_TEXTS } from "./texts";

export function SubscribePage({ host }: { host: AppHost }) {
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const [choice] = useState(() => {
    const query = new URLSearchParams(location.search);
    return { plan: query.get("plan"), level: query.get("level"), child: query.get("child") };
  });
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <AppCard>
        <PackageCards host={host} choice={choice} />
      </AppCard>
      <AppCard className="mt-3.5">
        <PdfBooks host={host} />
      </AppCard>
    </>
  );
}
