/** The R2 calls of the scripts here: a few at a time, tried again when the network or Cloudflare has a bad moment. */
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID ?? "4679bb21f13d7a85e83c68ea96972c34";
const AUTH = { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN ?? ""}` };
/** Cloudflare allows 1,200 API calls in five minutes for the whole account; this leaves a third of them for deploys. */
const CALL_INTERVAL_MS = 375;

const objects = (bucket: string) =>
  `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/r2/buckets/${bucket}/objects`;

interface ListPage {
  success: boolean;
  result: { key: string; etag: string; size: number }[];
  result_info?: { cursor?: string; is_truncated?: boolean };
}

let nextCall = 0;
async function waitForTurn() {
  const start = Math.max(Date.now(), nextCall);
  nextCall = start + CALL_INTERVAL_MS;
  await Bun.sleep(start - Date.now());
}

async function call(url: string, init: RequestInit = {}): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    await waitForTurn();
    const response = await fetch(url, { ...init, headers: { ...AUTH, ...init.headers } }).catch(
      () => new Response(null, { status: 599 }),
    );
    if (response.ok) return response;
    if (attempt === 8 || (response.status < 500 && response.status !== 429)) {
      throw new Error(`HTTP ${response.status} for ${url}: ${(await response.text()).slice(0, 200)}`);
    }
    const wait = Number(response.headers.get("retry-after")) || Math.min(60, 2 ** attempt);
    await Bun.sleep(wait * 1000);
  }
}

/** Key and MD5 of every object whose key begins with `prefix`. */
export async function listObjects(bucket: string, prefix = ""): Promise<Map<string, string>> {
  const files = new Map<string, string>();
  let cursor = "";
  do {
    const query = new URLSearchParams({ per_page: "1000", ...(prefix && { prefix }), ...(cursor && { cursor }) });
    const page = (await (await call(`${objects(bucket)}?${query}`)).json()) as ListPage;
    for (const object of page.result) files.set(object.key, object.etag);
    cursor = page.result_info?.is_truncated ? (page.result_info.cursor ?? "") : "";
  } while (cursor);
  return files;
}

export async function putObject(bucket: string, key: string, body: BodyInit, type: string): Promise<void> {
  await call(`${objects(bucket)}/${encodeURI(key)}`, { method: "PUT", headers: { "Content-Type": type }, body });
}
