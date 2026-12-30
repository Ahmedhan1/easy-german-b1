/** In a gap at the start of a sentence every word has a capital letter, so it says nothing there. */
const AT_START = /(?:^|[.?!–:] )___/;
const LETTERS: Record<string, string> = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };

const tidy = (text: string) =>
  text
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.,!?]+$/, "");
/** For keyboards without German letters: «faehrt» and «heisst» count, «fahrt» does not. */
const plain = (text: string) => text.toLowerCase().replace(/[äöüß]/g, (letter) => LETTERS[letter] ?? letter);

/** Whether a written form is one of the accepted ones. A noun or «Ihre» needs its capital letter; a capital too many is let pass. */
export function isWrittenRight(sentence: string, accepted: string[], answer: string): boolean {
  const written = tidy(answer);
  const free = AT_START.test(sentence);
  return accepted.some(
    (form) => plain(form) === plain(written) && (free || !/^\p{Lu}/u.test(form) || /^\p{Lu}/u.test(written)),
  );
}
