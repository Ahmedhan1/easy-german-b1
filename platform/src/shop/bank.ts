import type { Order } from "./types";

/** The IBAN check digits: the number, moved around and read with E=14 G=16, leaves 1 when divided by 97. */
function hasValidCheckDigits(iban: string): boolean {
  let rest = 0;
  for (const digit of `${iban.slice(4)}1416${iban.slice(2, 4)}`) rest = (10 * rest + Number(digit)) % 97;
  return rest === 1;
}

/** The account for transfers from abroad, from a secret. A damaged one is never shown: the buyer is asked to write instead. */
export function transferAccount(secret: string | undefined): Order["bank"] {
  try {
    const { bank, beneficiary, account, swift, ...rest } = JSON.parse(secret ?? "{}") as Record<string, string>;
    const iban = (rest.iban ?? "").replace(/\s/g, "").toUpperCase();
    if (!bank?.trim() || !beneficiary?.trim() || !account || !swift) return null;
    if (!/^EG\d{27}$/.test(iban) || !/^\d{13}$/.test(account) || !iban.endsWith(account)) return null;
    if (!/^[A-Z]{4}EG[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(swift) || !hasValidCheckDigits(iban)) return null;
    return { bank, beneficiary, iban, account, swift };
  } catch {
    return null;
  }
}
