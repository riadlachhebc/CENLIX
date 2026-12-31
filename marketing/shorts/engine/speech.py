"""Voice-over for Shorts, with the same local Kokoro voice as the long videos (marketing/long/engine/voice.py).

The spoken text is in content/voiceover.json: for each Short, one list per scene, one entry per spoken
part. plan() records the parts, says how long each scene must last and when each part starts, so
video.py can show every line on screen as it is said. Recordings are kept in output/takes, so
only changed text is recorded again.
"""
from __future__ import annotations

import importlib.util
import os

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
LONG = os.path.join(os.path.dirname(os.path.dirname(HERE)), "long", "engine", "voice.py")
LEAD_FIRST, LEAD = 0.12, 0.22   # quiet before the first word of the Short / of a scene
GAP = 0.16                      # between two parts of a scene
EXPECT = {"checklist": lambda s: 1 + len(s["items"]), "steps": lambda s: 1 + len(s["items"]), "bars": lambda s: 1 + len(s["rows"]),
          "flow": lambda s: 1 + len(s["nodes"]), "mythfact": lambda s: 2, "compare": lambda s: 4, "stat": lambda s: 2,
          "hook": lambda s: 1, "offer": lambda s: 2 if s.get("short") else 3}


class NoVoice(Exception):
    """The voice can't be used; the message says why."""


def _long():
    spec = importlib.util.spec_from_file_location("long_voice", LONG)
    mod = importlib.util.module_from_spec(spec)
    try:
        spec.loader.exec_module(mod)
    except ImportError as e:
        raise NoVoice(f"speech packages are missing ({e.name})")
    return mod


class _Model:
    """Loads the 326 MB model only when something really has to be recorded."""

    def __init__(self, lv):
        self.lv, self.k = lv, None

    def create(self, *a, **kw):
        if self.k is None:
            files = [os.path.join(self.lv.VOICE, f) for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin")]
            if not all(os.path.exists(f) for f in files):
                raise NoVoice("the voice model is not in marketing/long/voice")
            self.k = self.lv.Kokoro(*files)
        return self.k.create(*a, **kw)


_model = None


def respell(text):
    """Words with two readings: "live TV" (not "to live") and "close the app" (not "close by")."""
    return text.replace("live TV", "lyve TV").replace("close the", "cloze the")


def problems(item, say):
    """Spoken parts that don't match the scenes on screen."""
    if len(say) != len(item["scenes"]):
        return [f"{len(say)} spoken scenes for {len(item['scenes'])} scenes"]
    out = []
    for n, (spec, parts) in enumerate(zip(item["scenes"], say), 1):
        need = EXPECT[spec["type"]](spec)
        extra = 1 if spec.get("note") or spec.get("sub") or spec.get("source") else 0
        if not need <= len(parts) <= need + extra:
            out.append(f"scene {n} ({spec['type']}) has {len(parts)} spoken parts, needs {need}")
    return out


def plan(item, say, voice, speed, takes):
    """Copy of the Short whose scenes know when each part is said, and the recordings per scene."""
    global _model
    bad = problems(item, say)
    if bad:
        raise ValueError(f"{item['id']}: " + "; ".join(bad))
    if _model is None:
        _model = _Model(_long())
    lv, scenes, clips = _model.lv, [], []
    for i, (spec, parts) in enumerate(zip(item["scenes"], say)):
        t, at, rec = LEAD_FIRST if i == 0 else LEAD, [], []
        for part in parts:
            x = lv.record(_model, lv.say(respell(part)), voice, speed, takes)
            at.append(round(t, 3))
            rec.append((t, x))
            t += len(x) / lv.SR + GAP
        scenes.append(dict(spec, _at=at, _talk=round(t - GAP, 3)))
        clips.append(rec)
    return dict(item, scenes=scenes), clips


def track(clips, starts, dur, sr):
    """All recordings on one mono track at the music's sample rate."""
    from scipy import signal

    y = np.zeros(int(dur * sr))
    for start, rec in zip(starts, clips):
        for t, x in rec:
            v = signal.resample_poly(x, sr // 300, 24000 // 300)
            a = int((start + t) * sr)
            v = v[: len(y) - a]
            y[a:a + len(v)] += v
    return y
