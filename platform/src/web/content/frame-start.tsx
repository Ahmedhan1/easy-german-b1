import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { Language } from "../../shared/languages";
import { PageBottom, PageTop } from "./frame";

const draw = (place: HTMLElement, frame: ReactNode) => flushSync(() => createRoot(place).render(frame));

export const startTop = (place: HTMLElement, page: Language) => draw(place, <PageTop page={page} />);
export const startBottom = (place: HTMLElement, page: Language) => draw(place, <PageBottom page={page} />);
