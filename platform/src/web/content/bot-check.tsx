import { createRef, type RefObject } from "react";
import { createRoot } from "react-dom/client";
import type { Language } from "../../shared/languages";
import { Turnstile, type TurnstileHandle } from "../components/turnstile";
import { Frame } from "./frame";

/** Draws the anti-bot check into a form of an article; the check takes over the id of its place. */
export function showBotCheck(place: HTMLElement, id: string, page: Language): RefObject<TurnstileHandle | null> {
  const check = createRef<TurnstileHandle>();
  place.removeAttribute("id");
  place.className = "frame contents";
  createRoot(place).render(
    <Frame page={page} isWithoutPrices={false}>
      <Turnstile id={id} handle={check} />
    </Frame>,
  );
  return check;
}
