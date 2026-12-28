/** Every part but the last has to be a multiple of 256 KB. */
export const PART = 2 * 1024 * 1024;
/** Lost connections in a row, about twenty minutes in all. */
const MOST_LOST = 40;

/** Why Google said no. */
export async function refusal(response: Response): Promise<Error> {
  const answer = (await response.json().catch(() => ({}))) as { error?: { errors?: { reason?: string }[] } };
  const reason = answer.error?.errors?.[0]?.reason;
  if (reason === "accessNotConfigured")
    return new Error("خدمة Google Drive API لسه مش مفعّلة في حساب جوجل بتاع الموقع. الأدمن يفعّلها مرة واحدة.");
  if (reason === "storageQuotaExceeded") return new Error("مساحة Google Drive بتاعتك مليانة. فضّي مكان وجرّب تاني.");
  return new Error(`جوجل درايف رفض الرفع (${response.status}).`);
}

export interface DriveFile {
  id: string;
  webViewLink?: string;
}
export const driveLink = ({ id, webViewLink }: DriveFile) =>
  webViewLink || `https://drive.google.com/file/d/${id}/view`;

const pause = (seconds: number) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));
const isDone = ({ status }: Response) => status === 200 || status === 201;
const isWaiting = ({ status }: Response) => status === 308;
/** How many bytes Google has, as far as it says so. */
const received = (response: Response): number | undefined => {
  const last = response.headers.get("range")?.split("-")[1];
  return last === undefined ? undefined : Number(last) + 1;
};

/** One file that is sent part by part, one after another. A lost connection is picked up where Google stopped. */
export class DriveUpload {
  constructor(private readonly address: string) {}
  /** The bytes that have arrived. */
  sent = 0;

  private put(range: string, total: number | undefined, body?: Blob): Promise<Response | undefined> {
    return fetch(this.address, {
      method: "PUT",
      headers: { "Content-Range": `bytes ${range}/${total ?? "*"}` },
      ...(body && { body }),
    }).catch(() => undefined);
  }

  /** `total` is the size of the whole file, given with its last part. The answer is the finished file. */
  async send(part: Blob, total?: number): Promise<DriveFile | undefined> {
    const start = this.sent;
    const end = start + part.size;
    let lost = 0;
    while (true) {
      const rest = part.slice(this.sent - start);
      const response = await this.put(rest.size ? `${this.sent}-${end - 1}` : "*", total, rest);
      if (response && isDone(response)) {
        this.sent = end;
        return (await response.json()) as DriveFile;
      }
      if (response && isWaiting(response)) {
        this.sent = Math.min(end, received(response) ?? end);
        if (this.sent === end) return;
        lost = 0;
        continue;
      }
      if (response && response.status < 500 && ![408, 429].includes(response.status)) throw await refusal(response);
      if (++lost > MOST_LOST) throw new Error("الإنترنت فصل فترة طويلة.");
      await pause(Math.min(30, 2 ** lost));
      const state = await this.put("*", total);
      if (state && isDone(state)) {
        this.sent = end;
        return (await state.json()) as DriveFile;
      }
      if (state && isWaiting(state)) this.sent = Math.min(end, Math.max(this.sent, received(state) ?? 0));
    }
  }
}
