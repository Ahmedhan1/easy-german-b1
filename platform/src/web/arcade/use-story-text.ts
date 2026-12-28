import { useLanguage } from "../lib/language";
import { helpLanguage, meaningIn, ownText, type Translated } from "./story";

type Text = Partial<Translated> | undefined;

export function useStoryText() {
  const { language } = useLanguage();
  return {
    language,
    helpLanguage: helpLanguage(language),
    /** The meaning of a German text. */
    meaning: (text: Text) => meaningIn(language, text),
    /** A text in the language of the page. */
    own: (text: Text) => ownText(language, text),
  };
}
