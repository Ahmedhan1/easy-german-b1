import { useTexts } from "../../lib/language";
import { PRACTICE_TEXTS } from "./texts-practice";

/** Where a photo from Wikimedia Commons comes from. */
export interface PhotoCredit {
  page: string;
  author: string;
  licence: string;
  licence_url: string;
}

const COMMONS = /^de\/(.+)\.webp$/;
let credits: Promise<Record<string, PhotoCredit>> | undefined;

/** The source of a picture of a lesson; undefined when it is not from Commons. */
export async function loadCredit(picture = ""): Promise<PhotoCredit | undefined> {
  const name = COMMONS.exec(picture)?.[1];
  if (!name) return undefined;
  credits ??= fetch("/learn/img/de/credits.json")
    .then((response) => response.json() as Promise<Record<string, PhotoCredit>>)
    .catch(() => ({}));
  return (await credits)[name];
}

const CREDIT_LINK = "text-muted";

export const Credit = ({ credit }: { credit: PhotoCredit }) => (
  <p className="-mt-2 mb-2.5 text-[12px] text-muted">
    {useTexts(PRACTICE_TEXTS).read.photoBy}:{" "}
    <a href={credit.page} target="_blank" rel="noopener" className={CREDIT_LINK}>
      {credit.author}
    </a>
    ,{" "}
    <a href={credit.licence_url} target="_blank" rel="noopener" className={CREDIT_LINK}>
      {credit.licence}
    </a>{" "}
    · Wikimedia Commons
  </p>
);
