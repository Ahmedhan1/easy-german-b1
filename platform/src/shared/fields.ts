import * as z from "zod";
import { cleanText } from "./http";
import { toInteger } from "./values";

/** A field that is checked where it is used. */
export const anything = z.unknown().optional();

/** A text field: trimmed, cut at `maxLength`, empty when missing. */
export const text = (maxLength: number) => anything.transform((value) => cleanText(value, maxLength));

/** A whole number; `fallback` when it is missing or no number. */
export const integer = (fallback = 0) => anything.transform((value) => toInteger(value, fallback));

export const flag = anything.transform((value) => Boolean(value));

/** The key a page sends with an action, so that a repeated request changes nothing the second time. */
export const actionKey = text(64).transform((value) => value.replace(/[^\w-]/g, ""));
export const isActionKey = (key: string) => key.length >= 8;
