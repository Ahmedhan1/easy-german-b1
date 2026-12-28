/** Stands in the head of a page written in one language: whoever chose another one is sent on before anything is seen. */
import { chosenLanguage, STORAGE_KEY } from "../lib/first-language";
import { writeText } from "../lib/storage";
import { pageLanguage, twinOf } from "./pages";

const chosen = chosenLanguage();
const page = pageLanguage();
if (chosen) {
  writeText(() => localStorage, STORAGE_KEY, chosen);
  const twin = chosen === page ? null : twinOf(page, chosen);
  if (twin && twin !== location.pathname) location.replace(twin + location.search + location.hash);
}
