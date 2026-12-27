import type { AppHost } from "../../app/host";
import { AppCard, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { RANKING_TEXTS } from "./texts";

interface Ranking {
  top: { name: string; pts: number; me: boolean }[];
  /** The own place, further down than the list. */
  me?: { rank: number; name: string; pts: number };
}

export const loadRanking = (host: AppHost) => host.load<Ranking>("/api/me/leaderboard");

export function RankingPage({ ranking }: { ranking: Ranking }) {
  const { language } = useLanguage();
  const texts = useTexts(RANKING_TEXTS);
  const places = ranking.top.map((place, index) => ({ ...place, rank: index + 1 }));
  if (ranking.me) places.push({ ...ranking.me, me: true });
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <AppCard>
        {places.length === 0 && <p className="mt-0 text-muted">{texts.none}</p>}
        <ol className="lb m-0 list-none p-0">
          {places.map((place) => (
            <li
              key={place.rank}
              className={`flex justify-between rounded-[10px] px-3 py-2.5 ${place.me ? "bg-gold-soft font-bold" : ""}`}
            >
              <b>
                {place.rank}. {place.name}
              </b>
              <span>{place.pts.toLocaleString(language === "de" ? "de" : "en")}</span>
            </li>
          ))}
        </ol>
        <p className="text-[14px] text-muted">{texts.rules}</p>
      </AppCard>
    </>
  );
}
