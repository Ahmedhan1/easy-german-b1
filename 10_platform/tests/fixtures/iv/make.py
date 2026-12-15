# Recorded "student" answers for tests/interview_live.js: real German speech (free Piper voice «ramona», not one of the
# interviewer voices) that the test plays into a stand-in microphone. Run with the Piper environment:
#   /opt/tts/bin/python tests/fixtures/iv/make.py      (needs ffmpeg and /opt/voices/de_DE-ramona-low.onnx)
# The texts are also in answers.json: the test uses them for its labelled speech-recognition stand-in.
import json, os, subprocess, tempfile, wave
from piper import PiperVoice
HERE = os.path.dirname(os.path.abspath(__file__))
A = json.load(open(os.path.join(HERE, "answers.json"), encoding="utf-8"))
v = PiperVoice.load(os.path.join(os.environ.get("VOICES", "/opt/voices"), "de_DE-ramona-low.onnx"))
for k, text in A.items():
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        with wave.open(f.name, "wb") as w: v.synthesize_wav(text, w)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f.name, "-ac", "1", "-ar", "22050", "-b:a", "32k", os.path.join(HERE, k + ".mp3")], check=True)
    print(k, os.path.getsize(os.path.join(HERE, k + ".mp3")))
