# Interview simulator: what it is today, and the options for a live interviewer

Status: investigation only. Nothing here is wired, bought or deployed. Every option that costs money or needs a new
server waits for the owner's approval (standing rule: no paid services, no new servers, no purchases).

## 1. What the simulator does today (checked in the code, `10_platform/public/app/interview.js` + `ivlive.js`)

Recovery phase 3 turned the fixed question list into a conversation, with free browser features only (no new
service, no new server, no extra AI calls):

| Part | Today | Honest label |
|---|---|---|
| Interviewer | Our own photo interviewer (a person who does not exist), recorded German voices (Piper, offline). The mouth follows the loudness of the recording. | "Virtual interviewer", not a live person |
| Turn-taking | The microphone level is measured in the browser (Web Audio). The student's turn ends **by itself** after a pause of about 1.7 s (2.6 s after a very short answer such as «Ja.»); the «done» button still works. A live level meter shows that the microphone hears the student. | Real-time turn-taking |
| Reactions | After each answer the interviewer decides by rules (`DDIvLive.next`), not by script position: nothing heard → «Ich höre Sie leider nicht…» (once), «Wie bitte? / wiederholen» (spoken or button) → repeats the question, the second time slower; short answer → «etwas genauer erklären»; «Warum…?» answered without a reason → «Und warum genau?»; strengths/experience question without an example → «ein konkretes Beispiel»; a full answer on experience → «die größte Herausforderung». At most one follow-up per question and about three per interview; never on questions marked `nofu` (spelling, questions to the company). | Adaptive follow-up questions (rule-based) |
| Adaptation | After two answers the running quality (amount, linking words, key points) decides: a student who struggles is not given the questions marked `hard` and hears the questions a little slower. The report says how many were left out and why. | Adaptive difficulty |
| Live words | **Opt-in, off by default.** Where the browser has speech recognition, the student can tick «show my words while I speak» in the briefing; the note says that Chrome sends the voice to Google and Safari to Apple for this. Without it, everything above works on the microphone level alone and the words come after the answer from the existing transcription. | Live subtitles (student's choice) |
| Microphone | One recording per question (audio only, never the camera). The recorder **pauses** while the interviewer asks a follow-up, so the answer and the reply to the follow-up are one file → still **one** upload and **one** AI feedback call per question. | Recorded answers with feedback |
| Camera | Optional, shown only to the student as a mirror. Never recorded or uploaded. | Self-view |
| Report | Header (interview, interviewer, date, duration, questions, follow-ups), overall result, a competency list (AI: content, German, manner; measured by us: time to answer, speaking time, words per minute, linking words, answers with a reason, key points, hesitation words), strengths and points to work on, the **full transcript** in order, one card per question (recording, transcript, scores, corrections, improved answer, model answer), «Print / save as PDF» (print view shows only the report). | Written assessment |

Tests: `tests/interview_live.js` plays real German speech (fixtures made with a free Piper voice, `tests/fixtures/iv/`)
into a stand-in microphone; the level measurement, turn ends, recorder and uploads are the real ones. The live-words
path uses a **labelled stand-in** for the browser's speech recognition (headless Chromium has none that works).
`tests/interview_perm.js` covers camera/microphone granted, camera refused, both refused.

Not yet proven: behaviour on a real Android phone (microphone shared between speech recognition and the recorder,
echo of the interviewer's voice on the phone speaker, noise in a real room). That needs a real device (see the
recovery report).

**Data flow, unchanged unless the student opts in:** the answer recording goes to our server and to the AI provider
already configured in the admin (transcription + feedback), as before. Live words (opt-in) additionally send the voice
to the browser maker's speech service while the student speaks. The owner decides whether that option stays offered
and whether the privacy page should name it.

## 2. LiveKit

- **What it is:** an open-source WebRTC media server (SFU) plus "Agents", a framework that joins a call as a bot:
  speech-to-text → language model → text-to-speech, in real time, with interruption handling. Licence Apache 2.0
  (to re-check in the official LICENSE file before any use).
- **How it would fit:** the student's browser joins a LiveKit room (mic + optional camera); an agent process
  speaks as the interviewer, listens, asks follow-up questions and ends with feedback. Our existing questions
  and tracks become the agent's script and guardrails.
- **What it needs (all need approval):**
  1. A LiveKit server: either LiveKit Cloud (a paid account above its free allowance; check the current price list) or a
     self-hosted server. Self-hosting means a **new server**, which the standing rules do not allow without approval.
     It cannot run inside Cloudflare Pages/Workers.
  2. An agent worker process (a long-running Python or Node service: again a server).
  3. Speech-to-text, a language model and text-to-speech for German: paid APIs, or self-hosted models on a GPU
     server.
  4. Optional: a talking video avatar via a vendor plugin (Tavus, D-ID, Beyond Presence, bitHuman, Anam, …): paid,
     per minute.
- **Data protection:** live audio and video of students would go to the media server and to the speech/model vendors.
  This needs a data processing agreement, an update to the privacy page, and consent in the app before the call.

## 3. "DeepInterview"

No open-source project with this name was found. The closest match is "DeepInterviewer", a commercial custom GPT
(not a library we can integrate). Similar open-source projects exist (voice mock-interview apps), but they are built on
paid voice APIs (e.g. Vapi, Gemini) as well. **Needs from the owner:** the exact link of the project meant.

## 4. Recommendation

| Step | Cost | What the student gets | Status |
|---|---|---|---|
| A. Camera/microphone hardening (now) | none | Clear messages when permission is denied or no device exists; tests with permission granted and denied (fake devices in Chromium) | next, phase 3 |
| B. Smarter turn-taking (now) | none | The answer ends by itself after a pause (voice activity detection in the browser), with a visible countdown | planned |
| C. Pilot of a live interviewer | needs approval: LiveKit Cloud (or a server) + speech/model APIs | A real two-way German conversation with follow-up questions | blocked: approval and budget |
| D. Video avatar | needs approval: avatar vendor per minute | A moving, talking face | blocked: approval and budget |

For step C, the decision the owner has to make: the monthly budget, the vendor(s), and whether student audio may leave the
platform (privacy page + consent). Until then the simulator stays labelled as a practice interview with a virtual
interviewer and recorded answers.

Sources (checked 2026-12-14): github.com/livekit/agents, docs.livekit.io, theresanaiforthat.com (DeepInterviewer).
