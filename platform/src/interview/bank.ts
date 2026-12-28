import { contentFile } from "../shared/content";

interface InterviewQuestion {
  id: string;
  de: string;
  why: { en: string };
  outline?: string[];
}
interface InterviewTrack {
  id: string;
  /** The level the interview is made for. */
  lv: string;
  de: string;
  iv?: { voice: string };
  q: InterviewQuestion[];
}
interface InterviewBank {
  tracks: InterviewTrack[];
  /** Short questions in between, for each voice. */
  live?: { follow?: Record<string, Record<string, unknown> | undefined> };
}

/** Our own interviews: a question never comes from the request. */
export const interviewBank = (assets: Fetcher) => contentFile<InterviewBank>(assets, "/learn/lv/paid/interview.json");
