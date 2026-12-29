import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { LANGUAGES } from "../../shared/languages";
import { Offer } from "../components/offer-bar";
import { decideLanguage } from "../lib/first-language";
import { LanguageProvider } from "../lib/language";
import { PageBottom, PageTop } from "./frame";

/** The HTML of the header and the footer in each language, for scripts/prerender.ts. */
export const frames = Object.fromEntries(
  LANGUAGES.map((page) => {
    decideLanguage(page);
    const offer = (
      <LanguageProvider only={page}>
        <Offer text="" until={1} />
      </LanguageProvider>
    );
    return [
      page,
      {
        top: renderToString(<PageTop page={page} />),
        bottom: renderToString(<PageBottom page={page} />),
        offer: renderToStaticMarkup(offer),
      },
    ];
  }),
);
