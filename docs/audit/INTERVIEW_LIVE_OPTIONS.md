# Interview simulator: what it is today, and the options for a live interviewer

Status: investigation only. Nothing here is wired, bought or deployed. Every option that costs money or needs a new
server waits for the owner's approval (standing rule: no paid services, no new servers, no purchases).

## 1. What the simulator does today (checked in the code, `10_platform/public/app/interview.js`)

| Part | Today | Honest label |
|---|---|---|
| Interviewer | Our own drawn or photo interviewer (a person who does not exist), with recorded German voices. The mouth follows the loudness of the recording. | "Virtual interviewer", not a live person |
| Questions | Fixed per track (e.g. call centre, care, study), written by us. The interviewer does not react to what the student said. | Scripted questions |
| Camera | Optional, shown only to the student as a mirror (posture, dress). It is never recorded or uploaded. | Self-view |
| Microphone | Each answer is recorded (audio only), uploaded, and gets written feedback after the answer. | Recorded answers with feedback |
| Turn-taking | The student presses "done", or the time runs out. | Not a real-time conversation |

The intro text already says the interviewer is a virtual character. Per the owner's instruction, we do **not** call
it "immersive" or "realistic" until a live, two-way conversation works and has been tested with real camera and
microphone, with permission both granted and denied.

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
