/**
 * Marks for screen readers that no page has to think of: a German text says that it is German, so that it is read with a
 * German voice and not translated; and buttons with the same words are told apart by the title of their card. Only
 * attributes are set, on elements React leaves alone.
 */
const ARABIC = /[\u0600-\u06FF]/;
const GERMAN_WORDS =
  /(?:^|[\s(„»«])(?:der|das|und|ist|nicht|ein|eine|einen|Sie|wir|ich|mit|auf|für|dem|sein|haben|zum|zur|von|im|am|(?:die|den) (?=[A-ZÄÖÜ]))(?=[\s.,!?)“«»]|$)/g;
const NO_TEXT = /^(SCRIPT|STYLE|TEXTAREA|SELECT|OPTION|INPUT|svg)$/;

/** English shares "am", "die" and "mit": it takes two of the words, or a letter only German has. */
export function isGerman(text: string, isEnglishPage: boolean): boolean {
  if (text.length <= 6 || ARABIC.test(text)) return false;
  if (/^(der|die|das) [A-ZÄÖÜ][a-zäöüß]/.test(text)) return true;
  const least = isEnglishPage && !/[äöüß]/.test(text) ? 1 : 0;
  return (text.match(GERMAN_WORDS) ?? []).length > least;
}

const seen = new WeakMap<Element, string>();
function markGerman(view: Element, isEnglishPage: boolean) {
  for (const element of view.querySelectorAll<HTMLElement>(".de:not([lang])"))
    if (!ARABIC.test(element.textContent)) element.lang = "de";
  const texts = document.createTreeWalker(view, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const { data, parentElement: parent } = texts.currentNode as Text;
    if (data.length < 7 || !parent || seen.get(parent) === data || NO_TEXT.test(parent.nodeName)) continue;
    seen.set(parent, data);
    if (!parent.closest("[lang=de]") && isGerman(data.trim(), isEnglishPage) && !ARABIC.test(parent.textContent))
      parent.lang = "de";
  }
}

const BUTTONS = [".card button", ".card a.btn"]
  .map((button) => `${button}:not([aria-describedby]):not([aria-label])`)
  .join();
let number = 0;
function tellApart(view: Element) {
  const byText = new Map<string, Element[]>();
  for (const button of view.querySelectorAll(BUTTONS)) {
    const text = button.textContent.trim();
    byText.set(text, [...(byText.get(text) ?? []), button]);
  }
  for (const buttons of byText.values()) {
    if (buttons.length < 2) continue;
    for (const button of buttons) {
      const title = button.closest(".card")?.querySelector("h2, h3, h4, b");
      if (!title || button.contains(title)) continue;
      title.id ||= `ttl${++number}`;
      button.setAttribute("aria-describedby", title.id);
    }
  }
}

const PAUSE = 130;
export function markTexts(view: Element, language: string): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const changes = new MutationObserver(() => {
    timer ??= setTimeout(() => {
      timer = undefined;
      if (language !== "de") markGerman(view, language === "en");
      tellApart(view);
    }, PAUSE);
  });
  changes.observe(view, { childList: true, subtree: true });
  return () => {
    changes.disconnect();
    clearTimeout(timer);
  };
}
