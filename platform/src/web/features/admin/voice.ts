import type { ApiResult } from "../../lib/api";

/** Stores what somebody of the team said, for a comment or a message. */
export async function uploadVoice(recording: Blob, kind: "note" | "msg"): Promise<ApiResult & { key?: string }> {
  try {
    const response = await fetch(`/api/admin/note-audio${kind === "msg" ? "?kind=msg" : ""}`, {
      method: "POST",
      headers: { "Content-Type": recording.type || "audio/webm" },
      body: recording,
    });
    return (await response.json()) as ApiResult;
  } catch {
    return { ok: false };
  }
}
