"""Record chosen sentences of a finished video again without moving anything: retake.py <output folder> <text in the sentence> ..."""
import os, sys, json
from voice import *

out, keys = sys.argv[1], sys.argv[2:]
k = Kokoro(os.path.join(VOICE, "kokoro-v1.0.onnx"), os.path.join(VOICE, "voices-v1.0.bin"))
d = json.load(open(os.path.join(out, "timing.json"), encoding="utf8"))
y, sr = sf.read(os.path.join(out, "voice.wav"))
L = [l for c in d["chapters"] for l in c["lines"]]
for key in keys:
    i = next(j for j, l in enumerate(L) if key in l[2])
    a, b, text = L[i]
    room = (L[i + 1][0] if i + 1 < len(L) else d["duration"]) - a
    x = record(k, say(text), "af_heart", 1.0, os.path.join(out, "takes"))
    old = y[int(a * sr):int(b * sr)]
    x = x * np.sqrt(np.mean(old ** 2) / np.mean(x ** 2))
    print(f"{text}  old {b - a:.2f}s new {len(x) / sr:.2f}s room {room:.2f}s")
    assert len(x) / sr < room - 0.1
    y[int(a * sr):int((a + room) * sr)] = 0
    y[int(a * sr):int(a * sr) + len(x)] = x
sf.write(os.path.join(out, "voice.wav"), y, sr)
