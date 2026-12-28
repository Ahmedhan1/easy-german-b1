import { constantTimeEqual, pbkdf2 } from "./crypto";

/**
 * Two formats are understood:
 *   existing accounts   <salt>:<hash>                          PBKDF2-SHA-256, 20,000 rounds
 *   upgraded accounts   pbkdf2-sha256$<rounds>$<salt>$<hash>
 * An existing password is upgraded at its next successful sign-in; nobody has to choose a new one.
 */
const PREFIX = "pbkdf2-sha256";
export const LEGACY_ITERATIONS = 20_000;

export async function hashPassword(password: string, iterations: number): Promise<string> {
  const salt = crypto.randomUUID();
  return [PREFIX, iterations, salt, await pbkdf2(password, salt, iterations)].join("$");
}

/**
 * The format of `users.pass`, which the existing Worker still has to read after a rollback. The stronger hash is made from
 * it at the next sign-in.
 */
export async function hashForAccount(password: string): Promise<string> {
  const salt = crypto.randomUUID();
  return `${salt}:${await pbkdf2(password, salt, LEGACY_ITERATIONS)}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const upgraded = stored.startsWith(`${PREFIX}$`);
  const [salt, hash, iterations] = upgraded
    ? [stored.split("$")[2], stored.split("$")[3], Number(stored.split("$")[1])]
    : [stored.split(":")[0], stored.split(":")[1], LEGACY_ITERATIONS];
  if (!salt || !hash || !iterations) return false;
  return constantTimeEqual(await pbkdf2(password, salt, iterations), hash);
}

export const needsUpgrade = (stored: string, iterations: number): boolean =>
  !stored.startsWith(`${PREFIX}$${iterations}$`);
