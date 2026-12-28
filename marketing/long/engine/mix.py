"""Soundtrack for a long video: mix.py <output folder> <picture.mp4> <final.mp4>

Original music bed and effects, synthesised here with the Shorts instruments, ducked under the voice.
"""
import json, os, subprocess, sys
import numpy as np
import soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shorts", "engine"))
import audio as A

SR = A.SR


def keep(fn):
    """Make each distinct effect once; the same sound is then reused."""
    done = {}
    def get(m, *a):
        if a not in done:
            done[a] = fn(m, *a)
        return done[a]
    return get


for _n in ("pop", "tick", "bell", "impact", "whoosh", "glide"):
    setattr(A, _n, keep(getattr(A, _n)))
# one mood per chapter: transpose, lead sound, drums on, busier pattern
MOOD = [(0, "marimba", 1, 0), (0, "marimba", 1, 1), (3, "pluck", 1, 0), (-2, "piano", 1, 1), (-4, "piano", 0, 0),
        (3, "marimba", 1, 0), (1, "pluck", 1, 1), (-2, "marimba", 1, 0), (0, "piano", 1, 1)]
CHORDS = [([0, 4, 7], 0), ([-3, 0, 4], -3), ([-7, -3, 0], -7), ([-5, -1, 2], -5)]   # I vi IV V, friendly major
# every video has its own band: speed, key, chords, moods (used in turn), drum sounds
BAND = {
    "01": dict(bpm=100, key=60, chords=CHORDS, mood=MOOD),
    "02": dict(bpm=92, key=65, chords=[([0, 4, 7], 0), ([-7, -3, 0], -7), ([-3, 0, 4], -3), ([-5, -1, 2], -5)],                     # tidy and light
               mood=[(0, "pluck", 1, 0), (0, "piano", 1, 0), (2, "pluck", 1, 1), (-3, "marimba", 0, 0)]),
    "03": dict(bpm=126, key=57, chords=[([0, 3, 7], 0), ([-4, 0, 3], -4), ([-9, -5, -2], -9), ([-2, 2, 5], -2)],                  # minor, chip sounds
               mood=[(0, "chip", 1, 1), (0, "chip", 1, 0), (-2, "chip", 1, 0), (3, "chip", 1, 1), (3, "chip", 1, 1), (5, "chip", 1, 1)], chip=1),
    "04": dict(bpm=82, key=58, chords=[([2, 5, 9, 12], 2), ([-5, -1, 2, 5], -5), ([0, 4, 7, 11], 0), ([-3, 0, 4, 7], -3)],         # late-night jazz chords
               mood=[(0, "piano", 1, 0), (0, "piano", 1, 1), (-2, "piano", 1, 0), (3, "marimba", 1, 0)]),
    "05": dict(bpm=108, key=62, chords=[([0, 4, 7], 0), ([-5, -1, 2], -5), ([-3, 0, 4], -3), ([-7, -3, 0], -7)],                    # bouncy
               mood=[(0, "marimba", 1, 1), (0, "marimba", 1, 0), (5, "marimba", 1, 1), (-2, "pluck", 1, 0)]),
}


def chip(m, note, d=0.16):
    t = m.tt(d); f = A.mtof(note)
    return A.filt(np.where((t * f) % 1 < 0.25, 1.0, -1.0), "lowpass", 5200) * np.exp(-t / 0.07) * 0.10


def paper(m, d=0.75):
    t = m.tt(d)
    return A.filt(m.noise(d), "bandpass", [1800, 7500]) * np.sin(np.pi * t / d) ** 1.5 * (0.65 + 0.35 * np.sin(2 * np.pi * 23 * t + 3 * np.sin(9 * t))) * 0.5


def bubble(m, f):
    t = m.tt(0.11)
    return np.sin(2 * np.pi * np.cumsum(f * (1 + 5 * t)) / SR) * np.sin(np.pi * t / 0.11) * 0.3


def main(out, picture, final):
    d = json.load(open(os.path.join(out, "timing.json"), encoding="utf8"))
    events = json.load(open(os.path.join(out, "events.json"), encoding="utf8"))
    m = A.Mixer(d["duration"], 7)
    band = BAND[os.path.basename(os.path.normpath(out))[:2]]
    BEAT, chords, moods, isChip = 60 / band["bpm"], band["chords"], band["mood"], band.get("chip")
    ch = d["chapters"]
    starts = [c["start"] - (1.2 if i else 9) for i, c in enumerate(ch)]
    cache = {}

    def inst(kind, *a):
        k = (kind, *map(lambda q: tuple(q) if isinstance(q, list) else q, a))
        if k not in cache:
            cache[k] = {"marimba": A.marimba, "chip": chip, "chipkick": A.chipkick, "pluck": A.pluck, "piano": A.piano, "bass": A.bass, "pad": A.pad, "shaker": A.shaker, "kick": A.kick, "tick": A.tick}[kind](m, *a)
        return cache[k]

    bar = 4 * BEAT
    for b in range(int(d["duration"] / bar) + 1):
        t0 = b * bar
        k = max(i for i, s in enumerate(starts) if t0 + 0.01 >= s)
        tr, lead, drums, busy = moods[k % len(moods)]
        notes, root = chords[b % 4]
        tonic = band["key"] + tr
        m.add(m.music, inst("pad", [tonic + n for n in notes], bar + 0.4, 1500), t0, 0.9, rev=0.3)
        m.add(m.music, inst("bass", tonic - 24 + root, BEAT * 1.6), t0, 0.55)
        if drums:
            m.add(m.music, inst("bass", tonic - 24 + root, BEAT * 0.8), t0 + 2.5 * BEAT, 0.45)
        pat = [0, 1.5, 2, 3] if not busy else [0, 0.5, 1.5, 2, 3, 3.5]
        for j, q in enumerate(pat):
            n = tonic + 12 + (notes + [notes[1] + 12, notes[0] + 12])[(j * 2 + b) % 5]
            m.add(m.music, inst(lead, n), t0 + q * BEAT, 0.62 if j else 0.75, pan=0.3 if j % 2 else -0.3, rev=0.35)
        if drums:
            for q in (0, 2):
                m.add(m.music, inst("chipkick" if isChip else "kick"), t0 + q * BEAT, 0.22 if isChip else 0.32)
            for q in range(8):
                m.add(m.music, inst("shaker"), t0 + q * BEAT / 2, 0.38 if q % 2 else 0.2, pan=0.35)
    # ---- effects
    penta, n = [72, 74, 76, 79, 81, 84], 0
    for t, kind, p in events:
        s = lambda x, dt=0, g=1.0, **k: m.add(m.sfx, x, t + dt, g, **k)
        if kind == "pop":
            s(A.pop(m, A.mtof(penta[n % 6]), 0.55), pan=0.25 if n % 2 else -0.25); n += 1
        elif kind == "tick":
            s(A.tick(m, 2200), 0, 1.0)
        elif kind == "whoosh":
            s(A.whoosh(m, 0.45, 500, 3500, 0.5))
        elif kind == "travel":
            s(A.whoosh(m, 1.9, 250, 1800, 0.5)); s(A.bell(m, A.mtof(79), 1.4, 0.4), 1.75, rev=0.5); s(A.bell(m, A.mtof(76), 1.6, 0.4), 2.0, rev=0.5)
        elif kind == "page":
            s(paper(m), 0.0, 0.9); s(A.impact(m, 0.2, 0.2), 0.85)
        elif kind == "arcade":
            for q, nn in enumerate((69, 72, 76, 81, 84, 88)):
                s(chip(m, nn, 0.2), 0.35 + q * 0.085, 2.6)
            s(A.whoosh(m, 0.4, 400, 3000, 0.4))
        elif kind == "flow":
            s(A.whoosh(m, 1.9, 180, 900, 0.7))
            for q in range(9):
                s(bubble(m, 260 + 90 * (q * 5 % 7)), 0.2 + q * 0.17, 1.0, pan=0.4 if q % 2 else -0.4)
        elif kind == "stamp":
            s(A.impact(m, 0.32, 0.5), 0.26)
        elif kind == "thud":
            s(A.impact(m, 0.4, 0.8))
        elif kind == "punch":
            s(A.tick(m, 900), 0, 2.2); s(A.impact(m, 0.3, 0.35)); s(A.tick(m, 2600), 0.09, 1.6)
        elif kind == "snap":
            s(A.tick(m, 1500), 0, 2.4); s(A.glide(m, 700, 160, 0.6, 0.8), 0.05); s(A.impact(m, 0.25, 0.6), 0.85)
        elif kind == "ding":
            s(A.bell(m, A.mtof(84), 1.3, 0.55), rev=0.5)
        elif kind == "low":
            s(A.glide(m, 420, 150, 0.6, 1.1))
        elif kind == "grow":
            s(A.glide(m, 300, 800, 0.9, 0.7))
        elif kind == "roll":
            s(A.whoosh(m, 1.2, 200, 900, 0.35))
        elif kind == "type":
            for q in range(int(p.get("dur", 0.6) / 0.06)):
                s(A.tick(m, 3000 + 300 * (q * 7 % 5)), q * 0.06, 0.45)
        elif kind in ("flap", "flaps"):
            if "dur" not in p:                       # the TV guide opening, one step, and the next programme opening
                s(A.whoosh(m, 0.5, 700, 2600, 0.35)); s(A.bell(m, A.mtof(81), 0.8, 0.35), 0.85, rev=0.4); s(A.whoosh(m, 0.6, 500, 3200, 0.4), 1.4)
                continue
            for q in range(int(p.get("dur", 0.3) / 0.045)):
                s(A.tick(m, 1300 + 220 * (q * 3 % 4)), q * 0.045, 0.6)
    # ---- voice
    v, sr = sf.read(os.path.join(out, "voice.wav"))
    v = signal.resample_poly(v, 147, 80)[: m.N]
    v = np.pad(v, (0, m.N - len(v)))
    v = signal.sosfilt(A.sos("highpass", 75), v)
    env = np.sqrt(signal.sosfiltfilt(A.sos("lowpass", 12, 1), v ** 2).clip(1e-9))
    gain = np.minimum(1, (0.12 / np.maximum(env, 0.12)) ** 0.45)               # gentle levelling
    v = v * gain
    v = v / np.sqrt(np.mean(v[env > 0.02] ** 2)) * 10 ** (-19 / 20)
    talk = signal.sosfiltfilt(A.sos("lowpass", 1.6, 1), (env > 0.015).astype(float)).clip(0, 1)
    ir_t = m.tt(1.2)
    ir = np.stack([m.rng.standard_normal(len(ir_t)), m.rng.standard_normal(len(ir_t))], 1) * np.exp(-ir_t / 0.28)[:, None]
    ir /= np.sqrt((ir ** 2).sum(0))
    wet = np.stack([signal.oaconvolve(m.send[:, c], ir[:, c])[: m.N] for c in range(2)], 1)
    bed = m.music + wet * 0.35
    bed *= 10 ** (-24 / 20) / np.sqrt(np.mean(bed ** 2))
    bed *= 10 ** (-11 * talk[:, None] / 20)
    fx = m.sfx * 0.30
    fx *= 10 ** (-3 * talk[:, None] / 20)
    mix = bed + fx + v[:, None]
    f = int(3.0 * SR)
    mix[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.3
    mix[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))[:, None]
    voiced = env > 0.02
    lv = lambda x, w: 10 * np.log10(np.mean(x[w] ** 2) + 1e-12)
    print(f"voice {lv(v, voiced):.1f} dB, music under voice {lv(bed, voiced):.1f} dB, music in gaps {lv(bed, talk < 0.1):.1f} dB, effects peak {20 * np.log10(np.abs(fx).max()):.1f} dB")
    raw = os.path.join(out, "mix.wav")
    sf.write(raw, np.clip(mix / max(1, np.abs(mix).max() / 0.98), -1, 1), SR, subtype="PCM_24")
    import imageio_ffmpeg
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    r = subprocess.run([ff, "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    q = json.loads(r[r.rindex("{"): r.rindex("}") + 1])
    ln = f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={q['input_i']}:measured_TP={q['input_tp']}:measured_LRA={q['input_lra']}:measured_thresh={q['input_thresh']}:offset={q['target_offset']}:linear=true"
    if picture == "-":
        subprocess.run([ff, "-y", "-loglevel", "error", "-i", raw, "-af", ln, "-ar", "48000", final], check=True)
    else:
        subprocess.run([ff, "-y", "-loglevel", "error", "-i", picture, "-i", raw, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", ln, "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", final], check=True)
    os.remove(raw)
    print("loudness before", q["input_i"], "->", final)


if __name__ == "__main__":
    main(*sys.argv[1:])
