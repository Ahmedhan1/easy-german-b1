import { read } from "../../lib/storage";
import { checkedRealm, type Realm } from "./realm";

/** The realm is kept on this device only. */
const KEY = "dd.krone.save.1";

export const loadRealm = () => checkedRealm(read(() => localStorage, KEY));
export function saveRealm(realm: Realm): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(realm));
    return true;
  } catch {
    return false;
  }
}
