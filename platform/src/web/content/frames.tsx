import { renderToString } from "react-dom/server";
import { LANGUAGES } from "../../shared/languages";
import { decideLanguage } from "../lib/first-language";
import { PageBottom, PageTop } from "./frame";

/** The HTML of the header and the footer in each language, for scripts/prerender.ts. */
export const frames = Object.fromEntries(
  LANGUAGES.map((page) => {
    decideLanguage(page);
    return [page, { top: renderToString(<PageTop page={page} />), bottom: renderToString(<PageBottom page={page} />) }];
  }),
);
