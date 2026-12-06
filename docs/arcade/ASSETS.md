# Dabei Arcade – asset register

Every file a player hears or sees, where it comes from and under which licence. Licence pages and model cards as
downloaded are in `docs/arcade/evidence/licences/` (date in `downloaded_at_utc.txt`), hashes next to them.
Chapter files are built by `10_platform/tools/arcade_build.py` into `10_platform/arcade_media/` and uploaded to the
private bucket by `tools/arcade_r2.sh`. They are never in the public site files or the public deploy repository.

## «Die letzten 60 Sekunden» – Kapitel 1 «Der letzte Zug»

### Story, text, puzzle
Original, written for this project (`10_platform/content/arcade/last60/c1.json`): fictional city Lindenhafen, fictional
operator LBN, fictional people. No real company, station, procedure or emergency instruction is shown.

### Voices (Piper, offline, rendered once at build time)
| Character | Voice model | Licence of the model | Effect |
|---|---|---|---|
| Mira Weiss | de_DE-kerstin-medium | CC0, fine-tuned from hifi_tts_92 (CC BY 4.0) | room |
| Emil Hartmann | de_DE-thorsten-medium | CC0, base rdh (CC0) | phone |
| Loudspeaker | de_DE-thorsten-medium, pitch −180 cents, tempo 0.96 | CC0 | loudspeaker |

Piper itself (piper1-gpl) is GPL-3.0: a tool used offline, it is not shipped; its `COMMERCIAL_USE.md` says the output
audio is governed by the voice's licence. 48 lines (A and B level), Whisper check: 47/48 (evidence/tts/c1_whisper_qa.txt).
Attribution for the CC BY 4.0 dataset under kerstin: *Hi-Fi Multi-Speaker English TTS Dataset (hifi_tts), speaker 92* –
shown in the credits of the chapter debrief.

### Sound
| File | Source | Licence |
|---|---|---|
| amb_rain | Mixkit SFX 1253 «Rain long loop» | Mixkit Free License (use in video games allowed; no standalone redistribution) |
| amb_roof | Mixkit SFX 2401 «Heavy rain over metal roof» | Mixkit Free License |
| amb_station | Mixkit SFX 1639 «Train waiting at station» | Mixkit Free License |
| sfx_thunder | Mixkit SFX 2415 «Thunder rumble» | Mixkit Free License |
| sfx_depart | Mixkit SFX 1632 (reversed arrival) | Mixkit Free License |
| sfx_doors | Mixkit SFX 182 «Train door close» | Mixkit Free License |
| sfx_chime | Mixkit SFX 1631 | Mixkit Free License |
| amb_hum, mus_pulse | made with SoX from sine waves and noise (no source material) | own work |

Source hashes: evidence/licences/mixkit_sfx_sha256.txt. Files are only served inside the game to signed-in accounts.

### Pictures
| File | Source | Licence |
|---|---|---|
| platform.webp, desk.webp, /arcade/art/last60.webp | FLUX.1 schnell (Q4 GGUF) on local ComfyUI, seed 7, prompt in evidence/flux/batch_c1.sh; source sha1 95b0630a… | model weights Apache-2.0; output used as own work |
| notice.webp | FLUX.1 schnell, seed 23; sha1 2b8782d6… | as above |
| av_mira.webp | FLUX.1 schnell, seed 42 (evidence/flux/bench_mira_00001_.png); sha1 e041ee0f… | as above |
| underpass.webp | FLUX.1 schnell, seed 31, 980 s; sha1 7bf9aad0… | as above |
| Documents, departure board, station map | HTML/CSS/SVG in the player | own work |

FLUX output with readable text is never used for text: signs in the pictures are blurred/unreadable on purpose, and
every readable document is drawn in HTML from the chapter file.

### Fonts
Inter, IBM Plex Sans Arabic, JetBrains Mono (SIL Open Font License 1.1), loaded from Google Fonts like the rest of the site.

## Open points before switching the Arcade on
- (done) Credits in the debrief of every chapter, from `credits` in the chapter file (CC BY 4.0 attribution for hifi_tts speaker 92 included).
- Human-recorded dialogue with written permission, if it becomes available, replaces the Piper lines one by one.
- Sonniss GDC sounds could not be downloaded here (browser challenge); add by hand if wanted, with their licence PDF.
