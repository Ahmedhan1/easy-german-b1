"""Transcribe a locally supplied Easy German video/audio file with Whisper large-v3-turbo (open source, runs offline on CPU).
Output: 01_sources/transcripts_timed/epNN_<videoid>.txt in the same "[mm:ss] text" format as the caption files,
so the normal chapter workflow (AGENT_BRIEF.md) can continue unchanged.
Usage: python3 transcribe_audio.py <episode_no> <media_file>
"""
import json, subprocess, sys, tempfile
from pathlib import Path
from faster_whisper import WhisperModel
ROOT = Path(__file__).resolve().parents[2]
ep, media = int(sys.argv[1]), Path(sys.argv[2])
e = json.load(open(ROOT / "01_sources/playlist_metadata/playlist.json"))["videos"][ep - 1]
with tempfile.TemporaryDirectory() as td:
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(media), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], check=True, capture_output=True).stdout
    audio = np.frombuffer(raw, dtype=np.float32)
    model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4, download_root="/home/user/models")
    segs, info = model.transcribe(audio, language="de", beam_size=5, vad_filter=True, word_timestamps=False,
                                  initial_prompt="Easy German. Janusch, Cari, Manuel. Deutsch für Anfänger.")
    lines = [f"[{int(s.start)//60:02d}:{int(s.start)%60:02d}] {s.text.strip()}" for s in segs]
hdr = (f"# EP{ep:02d} | {e["video_id"]} | {e['title']} | duration {e.get("duration_s")}s\n"
       f"# SOURCE: Whisper large-v3-turbo transcription of the original audio (punctuated; NOT human-verified).\n")
out = ROOT / "01_sources/transcripts_timed" / f"ep{ep:03d}_{e["video_id"]}.txt"
out.write_text(hdr + "\n".join(lines) + "\n")
print(out, len(lines), "lines")
