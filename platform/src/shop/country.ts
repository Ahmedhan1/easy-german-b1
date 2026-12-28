/** The country a request comes from, which decides about currency and prices. */
export function countryOf(request: Request, env: { AI_MOCK?: string }): string {
  const local = env.AI_MOCK === "1" && ["localhost", "127.0.0.1"].includes(new URL(request.url).hostname);
  if (local) return (request.headers.get("X-Test-Market") ?? "EG").toUpperCase();
  return String(request.cf?.country ?? "").toUpperCase();
}
