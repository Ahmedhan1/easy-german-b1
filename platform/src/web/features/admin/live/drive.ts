import { loadScript } from "../../../lib/external-script";
import { type DriveFile, DriveUpload, refusal } from "./drive-upload";

/**
 * Files in the trainer's own Google Drive. They go there straight from this browser, only files made here can be seen
 * (scope drive.file), and our server never gets them.
 */
const SCOPE = "https://www.googleapis.com/auth/drive.file";
const FILES = "https://www.googleapis.com/drive/v3/files/";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,webViewLink";

interface TokenAnswer {
  access_token?: string;
  expires_in?: number | string;
}
interface TokenClients {
  hasGrantedAllScopes: (answer: TokenAnswer, scope: string) => boolean;
  initTokenClient: (options: {
    client_id: string;
    scope: string;
    callback: (answer: TokenAnswer) => void;
    error_callback: () => void;
  }) => { requestAccessToken: (options: { prompt: string }) => void };
}
const tokenClients = () => (window as { google?: { accounts?: { oauth2?: TokenClients } } }).google?.accounts?.oauth2;

let token = "";
let validUntil = 0;

/** The permission of the trainer; Google asks for it in a window of its own when there is none. */
export async function driveToken(): Promise<string> {
  if (token && validUntil > Date.now() + 60_000) return token;
  const { google: clientId } = (await (await fetch("/api/config")).json()) as { google?: string };
  if (!clientId) throw new Error("ربط جوجل مش متفعّل على الموقع. استخدم «احفظ على الجهاز».");
  if (!tokenClients()) await loadScript("https://accounts.google.com/gsi/client");
  const clients = tokenClients();
  if (!clients) throw new Error("مقدرناش نفتح صفحة جوجل. جرّب تاني.");
  return new Promise((resolve, reject) => {
    const client = clients.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: (answer) => {
        if (!answer.access_token || !clients.hasGrantedAllScopes(answer, SCOPE))
          return reject(new Error("لازم توافق على حفظ الملف في Google Drive بتاعك."));
        token = answer.access_token;
        validUntil = Date.now() + (Number(answer.expires_in) || 3000) * 1000;
        resolve(token);
      },
      error_callback: () => reject(new Error("نافذة جوجل اتقفلت قبل الموافقة.")),
    });
    client.requestAccessToken({ prompt: "" });
  });
}

/** Announces a file; its parts can then be sent. */
export async function beginUpload(name: string, type: string): Promise<DriveUpload> {
  const response = await fetch(UPLOAD, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await driveToken()}`,
      "Content-Type": "application/json",
      "X-Upload-Content-Type": type,
    },
    body: JSON.stringify({ name, mimeType: type, description: "dabei Deutsch" }),
  });
  const address = response.headers.get("location");
  if (!response.ok || !address) throw await refusal(response);
  return new DriveUpload(address);
}

/** Everybody who has the link may watch; only students who booked the lesson are shown it. */
export async function shareFile({ id }: DriveFile): Promise<void> {
  const response = await fetch(`${FILES}${id}/permissions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await driveToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ role: "reader", type: "anyone" }),
  });
  if (!response.ok) throw new Error("اتحفظ في Drive، بس لازم تفتح الملف وتختار «أي شخص لديه الرابط».");
}
