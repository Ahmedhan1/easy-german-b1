import { anything } from "../shared/fields";

/** The key of an uploaded recording, empty for anything else. */
export const recordingKey = anything.transform((value) =>
  typeof value === "string" && /^hw\/[\w.-]+$/.test(value) ? value : "",
);

/** A recording belongs to the student who uploaded it. */
export const isRecordingOf = (recording: R2Object | null, userId: number): boolean =>
  recording?.customMetadata?.user === String(userId);
