const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Asks Cloudflare Turnstile whether a person sent the form; `token` is what it gave the browser. */
export async function isPerson(env: { TURNSTILE_SECRET?: string }, visitor: string, token: string) {
  if (!env.TURNSTILE_SECRET) return true;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  form.append("remoteip", visitor);
  try {
    const response = await fetch(VERIFY_URL, { method: "POST", body: form });
    return Boolean(((await response.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}
