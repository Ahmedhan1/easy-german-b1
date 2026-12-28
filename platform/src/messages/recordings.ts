/** A voice message belongs to whoever uploaded it: "u<id>" for a student, "<role>:<id>" for the team. */
export async function isRecordedBy(uploads: R2Bucket, key: string, who: string): Promise<boolean> {
  return /^msgs\/[\w.-]+$/.test(key) && (await uploads.head(key))?.customMetadata?.who === who;
}
