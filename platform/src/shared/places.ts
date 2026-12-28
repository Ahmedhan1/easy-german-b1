import { cleanText } from "./http";

const APP_PLACE = /^#[a-z]{2,12}(\/[\w.:%~-]{1,60}){0,3}$/i;
const BOOK_PLACE =
  /^\/(band\d{1,3}\/(#k\d{1,3}(\/[a-z]{4,8}(\/[a-z]{1,2}\d{1,2})?)?|#u=[A-Z0-9-]{3,20}(&p=\d{1,3})?)?|buch\/[a-z0-9-]{3,12})$/;

/** The page a message was written on, if it is one of ours. */
export function placeOf(value: unknown): string | null {
  const place = cleanText(value, 200);
  return APP_PLACE.test(place) || BOOK_PLACE.test(place) ? place : null;
}
