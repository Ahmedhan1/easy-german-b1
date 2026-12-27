/** The automatic marking of a text or a recording. */
export interface FeedbackBasics {
  cefr?: string;
  summary?: string;
  grammar?: number | null;
  vocabulary?: number | null;
  corrections?: { original: string; corrected: string; explanation: string }[];
  /** What the task asks for, and whether the text has it. */
  points?: { t: string; ok: boolean; q?: string }[];
}
export interface WritingFeedbackData extends FeedbackBasics {
  score?: number | null;
  /** The text is a copy of the example: there is no mark. */
  copied?: boolean;
  task_fulfilment?: number | null;
  coherence?: number | null;
  strengths?: string[];
  improve?: string[];
  improved_text?: string;
}
export interface SpeakingFeedbackData extends FeedbackBasics {
  fluency?: number | null;
  task?: number | null;
  transcript?: string;
  tips?: string[];
}
