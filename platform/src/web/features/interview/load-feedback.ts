import { post } from "../../lib/api";
import type { Language } from "../../lib/language";
import type { Feedback, FeedbackResult } from "./interview";

/** The assessment of an uploaded answer. The student agreed to it in the briefing, and the server asks for that. */
export async function requestFeedback(
  answer: { key: string; track: string; question: string; followUp: string | undefined },
  language: Language,
): Promise<FeedbackResult> {
  const { ok, ai } = await post<{ ai?: Feedback }>(
    "/api/me/interview",
    {
      audio_key: answer.key,
      track: answer.track,
      q: answer.question,
      follow: answer.followUp,
      consent: "interview-audio-v1",
    },
    language,
  );
  return ok && ai ? ai : "failed";
}
