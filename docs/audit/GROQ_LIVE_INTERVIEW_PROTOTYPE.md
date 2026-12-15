# Live interview with Groq – audit, measurements and barge-in prototype

Status (2026-12-15, updated): **prototype, local only, staff-only page** `/lab/interview/`. Nothing deployed, no paid
service added, no new provider. Since the owner's approval a **dedicated Groq key** is stored as a network secret of the
cloud test environment (never in files, logs or the browser); section 9 has the measurements with the real API.

## 1. Audit of the existing Groq integration (from the code)

| Item | Where | What it does |
|---|---|---|
| Keys | `_worker.js` `aiKeys()` | secrets `GROQ_API_KEY` (comma-separated, plus `GROQ_API_KEY_2…_9`) and keys added in the admin panel (D1 `settings.ai_keys`). Never sent to the browser. |
| Key rotation | `tryKeys()` / `REST` | 429 → the key rests 60 s, 401/403 → 1 h; next key is tried. |
| Models (settings default) | `DEFAULT_SETTINGS.ai` | `groq_model` = `openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3.8-27b`; `whisper_model` = `whisper-large-v3-turbo`; provider order groq → openrouter → gemini. Production values in D1 were **not read** (production data). |
| Chat | `llm()` | non-streaming, temperature 0.3, max_tokens 1800, JSON mode for assessments. |
| Speech-to-text | `stt()` | file upload to `/openai/v1/audio/transcriptions`, `language=de`. |
| Limits | `aiBudget`, `limited(iv:)`, token meter | 3000 AI calls/day overall, 60 interview answers/day per student, token meter vs. 200k per model per day. |
| Model check | admin «check key» | calls `GET /openai/v1/models`. |

Which models our keys can actually use cannot be read without a key. The new staff endpoint
`GET /api/me/ivchat/models` returns exactly that list (model ids only, never the key) once it runs with a key.

From Groq's documentation (read 2026-12-15): production chat models `llama-3.1-8b-instant`, `llama-3.3-70b-versatile`,
`openai/gpt-oss-120b`, `openai/gpt-oss-20b`; STT `whisper-large-v3`, `whisper-large-v3-turbo`; TTS only as preview:
`canopylabs/orpheus-v1-english`, `canopylabs/orpheus-arabic-saudi`. `qwen/qwen3.8-27b` is a **preview** model
(«may be discontinued at short notice»), it is in our default list. Sources: [models](https://console.groq.com/docs/models),
[reasoning](https://console.groq.com/docs/reasoning), [text chat](https://console.groq.com/docs/text-chat),
[rate limits](https://console.groq.com/docs/rate-limits), [speech-to-text](https://console.groq.com/docs/speech-to-text),
[text-to-speech](https://console.groq.com/docs/text-to-speech).

Observation: Groq applies rate limits per organisation, not per key. `tokCap()` multiplies the daily token cap by the
number of keys; if all keys belong to one Groq organisation that cap is too high. Not changed (owner decision).

## 2. Groq as the interviewer's brain (built)

New in `_worker.js` (staff/preview accounts only; students get 403):
- `POST /api/me/ivchat/turn` – **streaming** (`stream: true`), relayed to the browser as server-sent events piece by
  piece. Model list `cfg.live_model` (default `openai/gpt-oss-20b, openai/gpt-oss-120b`, `reasoning_effort: low`,
  `include_reasoning: false`), existing key rotation.
- Persona «Frau Schulz» with **CEFR rules A1–B2** (sentence length, tenses, follow-up depth), the track's question guide
  from our bank (server side, never from the request), job facts per track, answers to the student's own questions,
  adaptive follow-ups that use what the student said, «[unterbrochen]» handling, stays in role, ends with `[ENDE]`.
- **Memory**: the browser sends the conversation (last 24 turns, 800 characters each); an interrupted turn carries only
  what the student actually heard, marked as cut.
- `POST /api/me/ivchat/report` – structured evaluation (CEFR, score, content/fluency/grammar/vocabulary/interaction/
  politeness, strengths, improvements, corrections, the student's own questions, next step), in Arabic/English/German.
- `POST /api/me/ivchat/stt` – the student's utterance (16 kHz WAV, ≤ 3 MB) → Whisper, nothing stored, with a Whisper
  `prompt` (student's first name, the track's key words, «äh»); see 3.
- Mock mode (`AI_MOCK`, local tests only) streams a scripted interviewer that still uses the conversation.

## 3. Speech recognition – Whisper large-v3-turbo, measured locally

Groq serves `whisper-large-v3-turbo`; the **same model weights** were run locally (faster-whisper, int8, CPU) on 70
synthetic clips (3 Piper voices; clean, babble noise at 10 dB SNR, phone band 300–3400 Hz). This measures the model,
**not Groq's latency and not Egyptian accents** (no real recordings of our students were used).

| Set | Word error rate |
|---|---|
| clean, well-formed answers | **3.5 %** |
| all clean clips incl. learner errors, hesitations, cut-off sentences | 9.1 % |
| babble noise 10 dB | 12.8 % |
| phone band | 11.0 % |

(Number words such as «zweitausendneunzehn» come back as «2019» – not counted as errors in the figures above.)

Behaviour that matters for assessment:
- **Learner errors are mostly kept**: «weil ich will in Berlin studieren» 5/5, «mit einem Kunde» 5/5, «der Problem» 4/5,
  «ich bin … gearbeitet» 5/5 – but «in meine alte Firma» was **corrected** to «in meiner alten Firma» in 5/5.
  Grammar feedback from the transcript will therefore miss some case errors.
- **Hesitations are dropped** without a prompt («äh», «ähm» disappear; «Äh» once became «Der»). Pauses of 1.4 s inside
  an answer were handled (one transcript).
- **Cut-off sentence** («Meine größte Stärke ist, dass ich») kept in 2/5, invented an ending («das Licht») in 3/5.
- **Arabic names** misheard: «Ahmed» → «Tommy», «Amit»; «Callcenter» → «Kalfinter».
- **With a Whisper prompt** (name + job words + «Äh, ähm»): mean WER on the hard subset 15.3 % → **12.0 %**; «äh/ähm»
  are written, «Callcenter» correct, «der Problem» kept; one clip gained a stray «Herr.». The lab now sends this prompt.

Real time: Groq's STT is **file/URL based**, no streaming endpoint is documented. The prototype therefore transcribes
whole utterances cut by voice-activity detection (VAD); that is not equal to streaming recognition – the student's
words appear only after they stop. Groq bills at least 10 s per request (from the STT docs).

## 4. German voice (TTS) – Groq cannot do it today

Groq's TTS models are English and Saudi Arabic only (preview), 200 characters per request – **no German**. Groq stays
the LLM; the voice is evaluated among free/self-hostable options:

| Option | German | Quality | Latency (measured here) | Licence | Compute / cost |
|---|---|---|---|---|---|
| **Piper `de_DE-kerstin-medium` in the browser** (built) | yes | clear, a bit synthetic; Whisper understood the 3 test lines word for word | now full precision: 0.16–0.17 s compute per s of audio (6.2 s sentence in 1.0 s; 8-bit copy: 0.36–0.53, 2.4 s), up to 4 threads on `/lab/*`; phones **not measured** | voice dataset CC0 ([model card](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/kerstin/medium/MODEL_CARD)), fine-tuned from an English base voice trained on Hi-Fi TTS data – check its attribution terms before release; onnxruntime-web MIT; espeak-ng **GPL-3.0** (source must be offered) | runs on the student's device; first visit downloads ≈ 92 MB (cached a week): model 63 MB in three parts, phoneme data 18 MB, runtime 10.6 MB (+ threaded 10.7 MB) |
| Device voice (`speechSynthesis`, built as fallback) | on most phones | varies by device/OS | instant start | device vendor | none; voice differs per phone, some phones have no German voice |
| Piper on a server | yes | same as above | needs a server (Workers cannot run it) | as above | a small VM – **needs your approval** |
| Qwen3-TTS / NVIDIA Magpie multilingual | yes | more natural (per their publications; not tested) | GPU needed | Apache-2.0 / NVIDIA open model licence | GPU server – **needs approval** |
| XTTS-v2, F5-TTS, Voxtral | yes | – | – | non-commercial | excluded |
| Kokoro | no German | – | – | – | excluded |

Recommendation for now: Piper in the browser (one consistent «Frau Schulz» voice, no server, no cost), device voice as
fallback. Real-phone timing is the open risk.

## 5. Real-time interaction – architecture

Browser: `getUserMedia` with echo cancellation, noise suppression and gain control (the same audio processing as
WebRTC) → Web Audio level detector every 20 ms (adaptive noise floor) → 0.5 s pre-roll ring buffer → utterance as
16 kHz WAV → our Worker → Groq Whisper → our Worker → Groq chat **stream** → sentences → Piper (Web Worker) → playback.
**Barge-in**: while she speaks, voice above a higher threshold for 220 ms stops her playback immediately, cancels her
text stream, and keeps only the heard part in the history.

LiveKit: its Agents framework brings WebRTC transport, turn detection and interruption handling, but needs a LiveKit
server (self-hosted VM or LiveKit Cloud) **and** a long-running agent process – neither fits Cloudflare Pages/Workers,
both are new infrastructure (approval). With file-based Groq STT the biggest delays (end-of-speech silence, upload,
transcription) stay the same with or without WebRTC. Not recommended now; reconsider with a streaming STT.

## 6. The prototype – seven steps proven (local, Chromium, with mock AI)

`tests/ivchat_lab.js` (Pixel 7 and desktop): **30 passed, 0 failed** (latest run, after the changes in section 9).

| Step | Evidence (Pixel 7 / desktop) |
|---|---|
| 1 Frau Schulz speaks German | Piper voice made in the browser, output level 0.16 |
| 2 student interrupts | recorded German question played into the stand-in microphone while she talks |
| 3 she stops | voice onset → stop **201–261 ms** (220 ms of the threshold is the detector waiting to be sure), output level 0 after 150 ms; page never blocked > 21 ms |
| 4 spontaneous question | uploaded as WAV (≈ 110–250 kB), transcript became the next student turn; her cut turn kept as heard |
| 5 contextual answer | the request carried the full history incl. the cut turn; the answer answered the question and used «Alexandria» from earlier |
| 6 spoken in German | 4 pieces spoken by Piper as they arrived |
| 7 continues | follow-up question («Wie würden Sie mit einem unzufriedenen Kunden …?»), then the report |

Stand-ins (labelled in the test): the microphone (Piper «ramona» clips), the transcript (the mock server is told what the
clip says) and the interviewer's words (`AI_MOCK`). A student account alone gets 403 and a team-only message.

Measured per turn on this machine (mock AI, so STT/LLM ≈ 30 ms): VAD end 900 ms · first audio 340–580 ms after the
first text · student stops → her voice **1.3–1.5 s**. With real Groq add: upload (WAV 32 kB/s → switch to Opus,
≈ 4 kB/s), Whisper, and the first LLM text – measured since with the real API: **2.5–3.6 s**, see section 9.

## 7. Costs and infrastructure

- Infrastructure: none new. Worker endpoints + static files; the voice files (≈ 92 MB since the full-precision voice, in
  parts < 25 MB each) fit Pages or R2. They are **not committed** (assembled by `tools/piper_web.sh`).
- Groq paid prices (models page): gpt-oss-20b $0.17 / $0.36 per 1M input/output tokens, gpt-oss-120b $0.33 / $0.71,
  whisper-large-v3-turbo $0.04 per audio hour. A 15-minute interview (≈ 15 turns, ≈ 30k input + 5k output tokens,
  15 STT calls billed ≥ 10 s each) ≈ **$0.01** on the paid tier – estimate; section 9 has the estimate from measured tokens.
- Free tier: the rate-limit page lists 10 requests/min, 100/day and 200k tokens/day per model, 7,200 audio s/day for
  Whisper (shown as Developer-plan base limits; your account's own limits are visible in the Groq console). At
  2 requests per turn that is only a handful of full interviews per day – enough for testing, **not** for students.

## 8. What needs your decision

1. ~~A Groq key for measurement~~ – approved and done (section 9).
2. **Real recordings of Egyptian-accented German** (with consent, e.g. the owner's own voice): accent accuracy is
   still unknown.
3. **A real Android phone** test of the lab (voice speed on a phone CPU, echo and barge-in on the loudspeaker).
4. **Trying the call with your own voice**: the lab runs only in this cloud container. Options: a temporary private
   tunnel to the local copy (free, but it is a public link while it is open), or a preview deployment – both need your
   approval; or record answers on your phone and send them, and they are played into the lab here.
5. Before students: a paid Groq tier (the key's limits allow ≈ 4 interviews per day), the model (20b vs 120b, see the
   grammar note), where the 92 MB of voice files live, and whether the lab replaces the question-by-question interview.

## 9. Real Groq measurements (2026-12-15, dedicated key, through our own endpoints)

How: the local site (wrangler) calls Groq through `tools/groq_dev_relay.py` (`GROQ_DEV_RELAY`, honoured only for
`http://127.0.0.1:<port>`, so a deployed Worker always calls api.groq.com). The environment's proxy adds the key; the
relay writes a ledger per call (model, status, time to first byte, tokens, audio seconds, rate-limit headers) – no key,
no audio, no text. Latencies include this container → proxy → Groq path; from Cloudflare's edge they will differ.

**Models the key can use** (`/openai/v1/models`): gpt-oss-120b, gpt-oss-20b, gpt-oss-safeguard-20b, qwen3.8-27b
(preview), llama-prompt-guard-2, allam-2-7b, whisper-large-v3, whisper-large-v3-turbo, orpheus-v1-english,
orpheus-arabic-saudi. **No German voice.** (llama-3.3-70b / 3.1-8b are not offered to this key.)

**Account limits seen in the response headers**: chat models 100 requests per day and 8,000 tokens per minute each;
Whisper 100 requests per day and **10 per minute** (a burst of 11 got HTTP 429). One 10-minute interview needs ≈ 23 chat
+ 23 Whisper calls → about **4 interviews per day** on this account, and the 8,000 tokens/minute are reached near the end
of a single long interview. Enough for prototyping, **not** for students.

### Time to first token (streamed, `/api/me/ivchat/turn`, 9-turn call-centre conversation, B1)
| Model | server: first text (median, range) | whole reply | tokens per turn (in / out) |
|---|---|---|---|
| gpt-oss-20b | 360 ms (196–516) | ≤ 540 ms | 640–1,130 / 33–87 |
| gpt-oss-120b | 348 ms (255–755) | ≤ 813 ms | 640–1,110 / 35–85 |
| qwen3.8-27b (preview) | 329 ms (215–731) | ≤ 834 ms | 610–1,105 / 22–49 |
The first turn of a conversation is the slowest (≈ 500–750 ms). Groq's prompt cache showed up on some turns (512–768
cached tokens).

### Answer quality (same 8 student lines for each model; full transcripts kept outside the repository)
- All three answered the spontaneous questions from the facts (shifts 8–22 h, five days, paid training; salary → HR).
- All three **invented** a reply deadline («innerhalb von zwei/fünf Werktagen») that is not in the facts, even after a
  stricter rule. Fixed in the facts themselves: «Die Rückmeldung kommt per E-Mail; eine genaue Frist gibt es nicht».
- qwen3.8-27b was the most conversational (picked up «Alexandria», «Vodafone», came back to an unanswered question) but
  is a preview model (may be removed at short notice) and costs 4–11× more.
- gpt-oss-20b made one German grammar error in a reply («Sie haben … umgegangen»). For a German course this matters:
  before students, compare 20b and 120b on a larger set and decide.
- Changes made: Frau Schulz gets the registered name (Whisper wrote «Amit Sami» for «Ahmed Samir»; she now says
  «Herr Samir»), first reacts to the content, returns to her open question after a student question, and ends without
  a new question when the student says goodbye.

### Speech recognition (Groq Whisper, our prompt, synthetic Piper clips – not accented speech)
| Set | whisper-large-v3-turbo WER | median latency | whisper-large-v3 WER | median latency |
|---|---|---|---|---|
| clean (14 clips) | 6.9 % | 319 ms | 5.8 % | 445 ms |
| noise 10 dB (8) | 21.5 % | 429 ms | – | – |
| phone band (8) | 20.0 % | 463 ms | – | – |
Clip lengths 1.3–15.5 s: latency does not grow with length (file upload, whole clip at once – **not streaming**).
Typical errors: names («Ahmed» → «Amit/Tommy»), «Callcenter» → «Kalfinter» in noise, a cut sentence completed wrongly
(«dass ich» → «das Licht»), digits for numbers. Learner errors are kept («weil ich will», «mit einem Kunde», «der
Problem», «bin gearbeitet»). **Egyptian-accented German is still not measured**: no real recordings yet.

### End to end – recorded demo (`tools/ivchat_demo.js`, Pixel 7 screen, real Groq, Piper voice in the browser)
A stand-in student (Piper «thorsten», labelled) introduces himself, **interrupts her twice** with own questions, answers,
and says goodbye. Third run, after the fixes below:
| Per turn (6 turns) | median | range |
|---|---|---|
| end of speech detected (silence wait) | 920 ms | 900–921 |
| Whisper via our server (browser view) | 620 ms | 296–1,747 |
| first text from Groq (browser view) | 394 ms | 276–455 |
| first sentence synthesised | 853 ms | 514–1,236 |
| **student stops → her voice (time to first audible response)** | **2.64 s** | 2.47–3.61 |
| **interrupt: student's voice → her voice stops** | 272 / 163 ms | (two interruptions) |
Before the voice fix the same demo measured 2.7–5.2 s: the 8-bit voice made for the 25 MB limit was **2.5–3× slower**
than the full-precision voice in WebAssembly (6.2 s of speech: 2.4 s vs 1.0 s). Now the full voice is served in three
parts, the lab is cross-origin isolated so the voice may use several cores (COOP/COEP and `blob:` workers on `/lab/*`
only), and the first piece of a reply may end at an early comma. In the mock test the first voice now comes
174–416 ms after the first text (before: 330–580 ms).

Where the remaining ≈ 2.6 s go: ≈ 0.9 s waiting for silence (shorter cuts hesitating learners off), ≈ 0.3–0.6 s
Whisper, ≈ 0.3–0.45 s first text, ≈ 0.5–0.9 s first sentence of voice. Not yet measured on a real Android phone.

### Costs (Groq on-demand prices from the models page; tokens and audio from the ledger)
- Everything measured today: 60 + 14 Whisper calls (383 s audio), 61 chat calls (51k input / 5.5k output tokens):
  **≈ $0.03** at on-demand prices (what this key is actually billed is visible only in the Groq console).
- **Estimate per 10-minute interview** (≈ 23 turns, input growing from ≈ 700 to ≈ 3,500 tokens per turn → ≈ 46k input
  + ≈ 1.7k output tokens; ≈ 23 Whisper calls ≈ 280 s billed at ≥ 10 s each; one report ≈ 4k + 0.8k on 120b; voice in
  the browser $0): **≈ $0.013 with gpt-oss-20b, ≈ $0.021 with gpt-oss-120b**, Whisper turbo ≈ $0.003 of that.

## Files
`public/_worker.js` (ivchat endpoints, optional Whisper prompt in `stt()`), `public/_headers` (`/lab/*`: WebAssembly
allowed only there), `public/lab/piper.js`, `public/lab/piper-worker.js`, `public/lab/interview/*`, `tools/piper_web.sh`,
`tests/ivchat_lab.js`, `tests/fixtures/ivchat/*`, `public/app/avatar/photo.js` (her photo face, shared with the interview
simulator; in the lab the jaw follows the live voice), `tools/groq_dev_relay.py`, `tools/ivchat_demo.js`. Not in CI yet
(needs the voice files).
