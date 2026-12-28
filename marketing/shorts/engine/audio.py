"""Original soundtrack generator for CENLIX Shorts. Everything is synthesized here (no samples),
so there is nothing to license. Music follows the 120 BPM grid used by video.py, and sound
effects are placed from the events video.render() returns.
"""
from __future__ import annotations

import random

import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
BEAT = 0.5


class Mixer:
    def __init__(self, dur, seed):
        self.N = int(SR * dur)
        self.dur = dur
        self.rng = np.random.default_rng(seed)
        self.music = np.zeros((self.N, 2))
        self.sfx = np.zeros((self.N, 2))
        self.send = np.zeros((self.N, 2))

    # ---- helpers
    def tt(self, d):
        return np.arange(int(d * SR)) / SR

    def noise(self, d):
        return self.rng.uniform(-1, 1, int(d * SR))

    def add(self, buf, sig, t0, gain=1.0, pan=0.0, rev=0.0):
        i0 = int(round(t0 * SR))
        if i0 < 0:
            sig, i0 = sig[-i0:], 0
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l, sig * r], 1) * np.sqrt(2)
        n = min(len(sig), self.N - i0)
        if n <= 0:
            return
        buf[i0:i0 + n] += sig[:n] * gain
        if rev:
            self.send[i0:i0 + n] += sig[:n] * gain * rev


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def sos(kind, f, order=2):
    return signal.butter(order, f, btype=kind, fs=SR, output="sos")


def filt(x, kind, f, order=2):
    return signal.sosfilt(sos(kind, f, order), x)


def saw(f, t, ph=0.0):
    return 2 * ((t * f + ph) % 1.0) - 1


# ---------------------------------------------------------------- instruments
def kick(m):
    t = m.tt(0.45)
    f = 46 + 120 * np.exp(-t / 0.03)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.17)
    click = filt(m.noise(0.45), "highpass", 3000) * np.exp(-t / 0.003) * 0.5
    return np.tanh((body + click) * 1.6) * 0.9


def clap(m):
    t = m.tt(0.35)
    n = filt(m.noise(0.35), "bandpass", [900, 3800])
    env = sum(np.where(t >= o, np.exp(-(t - o) / 0.005), 0) for o in (0, 0.011, 0.022))
    env = env + np.where(t >= 0.022, np.exp(-(t - 0.022) / 0.11), 0) * 0.7
    return n * env * 0.9


def hat(m, open_=False):
    d = 0.18 if open_ else 0.06
    t = m.tt(d)
    return filt(m.noise(d), "highpass", 7500) * np.exp(-t / (0.06 if open_ else 0.018)) * 0.6


def bass(m, note, d):
    t = m.tt(d)
    f = mtof(note)
    x = filt(0.6 * saw(f, t) + 0.8 * np.sin(2 * np.pi * f * t), "lowpass", 420)
    env = np.minimum(1, t / 0.005) * np.minimum(1, (d - t) / 0.03)
    return np.tanh(x * 1.3) * env * 0.55


def pad(m, notes, d, cutoff=1800, attack=0.25):
    t = m.tt(d)
    L, R = np.zeros_like(t), np.zeros_like(t)
    for n in notes:
        f = mtof(n)
        for k, det in enumerate((-0.12, -0.05, 0.0, 0.06, 0.13)):
            ff = f * 2 ** (det / 12)
            ph = m.rng.random()
            (L if k % 2 == 0 else R)[:] += saw(ff, t, ph)
            (R if k % 2 == 0 else L)[:] += saw(ff, t, ph) * 0.5
    env = np.minimum(1, t / attack) * np.minimum(1, (d - t) / 0.35)
    st = np.stack([filt(L, "lowpass", cutoff), filt(R, "lowpass", cutoff)], 1)
    return st * env[:, None] * 0.045


def pluck(m, note, d=0.35, bright=4200):
    t = m.tt(d)
    f = mtof(note)
    x = saw(f, t) + 0.5 * saw(f * 2.005, t)
    return (filt(x, "lowpass", bright) * np.exp(-t / 0.05) * 0.6 + filt(x, "lowpass", 1100) * np.exp(-t / 0.22)) * 0.22


def piano(m, note, d=0.6):
    t = m.tt(d)
    f = mtof(note)
    x = sum(a * np.sin(2 * np.pi * f * p * t) * np.exp(-t / dec) for p, a, dec in ((1, 1, 0.55), (2, 0.5, 0.3), (3, 0.22, 0.18), (4, 0.1, 0.1)))
    return x * np.minimum(1, t / 0.003) * 0.2


def marimba(m, note, d=0.4):
    t = m.tt(d)
    f = mtof(note)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.16) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / 0.03)
    return x * np.minimum(1, t / 0.002) * 0.26


def square(m, note, d=0.18):
    t = m.tt(d)
    f = mtof(note)
    x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + 0.25 * np.sign(np.sin(2 * np.pi * f * 2 * t))
    return filt(x, "lowpass", 5000) * np.minimum(1, (d - t) / 0.01).clip(0, 1) * np.exp(-t / 0.3) * 0.11


def synthsaw(m, note, d=0.45):
    t = m.tt(d)
    f = mtof(note)
    x = saw(f, t) + saw(f * 1.006, t, 0.3) + 0.5 * saw(f * 0.5, t)
    return filt(x, "lowpass", 2600) * np.exp(-t / 0.25) * np.minimum(1, t / 0.01) * 0.12


def stab(m, notes, d=0.22):
    t = m.tt(d)
    x = sum(saw(mtof(n), t) + saw(mtof(n) * 1.004, t, 0.5) for n in notes)
    return filt(x, "lowpass", 3200) * np.exp(-t / 0.09) * 0.08


def shaker(m):
    t = m.tt(0.08)
    return filt(m.noise(0.08), "bandpass", [5000, 11000]) * np.exp(-t / 0.02) * np.minimum(1, t / 0.01) * 0.35


def chipkick(m):
    t = m.tt(0.2)
    f = 60 + 300 * np.exp(-t / 0.02)
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t / 0.06) * 0.5


def gated_snare(m):
    t = m.tt(0.4)
    n = filt(m.noise(0.4), "bandpass", [700, 6000])
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05)
    env = np.where(t < 0.22, 1.0, np.exp(-(t - 0.22) / 0.01))
    return (n * 0.8 + tone * 0.5) * env * np.exp(-t / 0.5) * 0.55


def bell(m, f, d=1.6, gain=1.0):
    t = m.tt(d)
    x = 0
    for p, a, dec in ((1, 1, 0.9), (2.0, 0.45, 0.55), (2.76, 0.32, 0.4), (5.4, 0.18, 0.2), (8.9, 0.08, 0.1)):
        x = x + a * np.sin(2 * np.pi * f * p * t) * np.exp(-t / dec)
    return x * np.minimum(1, t / 0.002) * 0.28 * gain


def pop(m, f, gain=1.0):
    t = m.tt(0.16)
    fr = f * (1 + 0.9 * np.exp(-t / 0.012))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / 0.045) * 0.5 * gain


def tick(m, f=2600):
    t = m.tt(0.025)
    return np.sin(2 * np.pi * f * t) * np.exp(-t / 0.004) * 0.25


def sweep_noise(m, d, f0, f1, env, width=0.6, blk=256):
    x = m.noise(d)
    out = np.zeros_like(x)
    zi = None
    for i in range(0, len(x), blk):
        fc = f0 * (f1 / f0) ** (i / len(x))
        lo, hi = max(40, fc * (1 - width / 2)), min(SR / 2 - 200, fc * (1 + width / 2))
        s = sos("bandpass", [lo, hi])
        if zi is None:
            zi = signal.sosfilt_zi(s) * 0
        out[i:i + blk], zi = signal.sosfilt(s, x[i:i + blk], zi=zi)
    return out * env


def whoosh(m, d=0.5, f0=400, f1=4000, gain=1.0):
    t = m.tt(d)
    x = sweep_noise(m, d, f0, f1, np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2)
    pan = np.linspace(-0.7, 0.7, len(x))
    return np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * 1.6 * gain


def riser(m, d, gain=1.0):
    t = m.tt(d)
    p = t / d
    nz = sweep_noise(m, d, 300, 9000, p ** 2, width=0.9)
    tone = filt(saw(1, np.cumsum(180 * (4.5 ** p)) / SR) * p ** 3 * 0.12, "lowpass", 5000)
    return (nz * 0.9 + tone) * gain


def impact(m, gain=1.0, d=1.4):
    t = m.tt(d)
    f = 34 + 60 * np.exp(-t / 0.08)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.45)
    crack = filt(m.noise(d), "lowpass", 2500) * np.exp(-t / 0.12) * 0.6
    return np.tanh((sub + crack) * 1.4) * 0.75 * gain


def glide(m, f0, f1, d, gain=1.0):
    t = m.tt(d)
    f = f0 * (f1 / f0) ** (t / d)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.01) * np.exp(-np.maximum(0, t - d * 0.8) / 0.05)
    return x * 0.18 * gain


def glitch(m, d=0.55, gain=1.0):
    t = m.tt(d)
    x = np.zeros_like(t)
    for _ in range(9):
        a = m.rng.uniform(0, d - 0.05)
        ln = m.rng.uniform(0.015, 0.05)
        f = m.rng.choice([220, 330, 440, 880, 1760])
        sel = (t >= a) & (t < a + ln)
        x[sel] += np.sign(np.sin(2 * np.pi * f * t[sel])) * 0.35
    crushed = np.round(filt(m.noise(d), "bandpass", [600, 5000]) * 6) / 6 * 0.25
    return (x + crushed * np.sin(np.pi * t / d) ** 2) * gain


def buzz(m, d=0.38):
    t = m.tt(d)
    x = np.sign(np.sin(2 * np.pi * 98 * t)) + np.sign(np.sin(2 * np.pi * 104 * t))
    return filt(x, "lowpass", 900) * np.minimum(1, t / 0.01) * np.exp(-np.maximum(0, t - 0.25) / 0.04) * 0.22


# ---------------------------------------------------------------- composition
PROGRESSIONS = [  # scale degrees in natural minor, as (pad chord, bass root) offsets from the tonic
    [([0, 3, 7], 0), ([-4, 0, 3], -4), ([-2, 3, 7], 3), ([-2, 2, 5], -2)],    # i  VI  III VII
    [([0, 3, 7], 0), ([0, 5, 8], 5), ([-4, 0, 3], -4), ([-1, 2, 7], 7)],      # i  iv  VI  V
    [([0, 3, 7], 0), ([-2, 2, 5], -2), ([-4, 0, 3], -4), ([-2, 2, 5], -2)],   # i  VII VI  VII
    [([-4, 0, 3], -4), ([-2, 2, 5], -2), ([0, 3, 7], 0), ([0, 3, 7], 0)],     # VI VII i   i
]
PENTA = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22]


def make(info: dict, seed: int, out_wav: str, voice=None):
    dur = info["duration"]
    starts = info["scene_starts"]
    kinds = info["scene_kinds"]
    r = random.Random(seed)
    m = Mixer(dur, seed)
    prof = info.get("music") or {}
    lead_kind = prof.get("lead", "pluck")
    drums = prof.get("drums", "full")
    pad_cut = {"warm": (900, 2200), "bright": (1400, 3600), "dark": (600, 1300)}[prof.get("pad", "warm")]
    tonic = 57 + r.choice([0, -2, 2, 3, -4, 5, -5])      # A minor and neighbours
    prog = r.choice(PROGRESSIONS)
    drop = starts[1] if len(starts) > 1 else 0.0
    offer = starts[-1]
    gaps = [(offer - 1.0, offer)] if offer - 1.0 > drop else []
    end = dur - 0.25

    def in_gap(x):
        return any(a <= x < b for a, b in gaps)

    def scene_index(x):
        idx = 0
        for k, s in enumerate(starts):
            if x >= s:
                idx = k
        return idx

    n_bars = int(np.ceil(dur / 2.0))
    for b in range(n_bars):
        s = 2.0 * b
        notes, root = prog[b % 4]
        if s >= offer and b == n_bars - 1:
            notes, root = [0, 3, 7, 12], 0
        intro = s < drop
        m.add(m.music, pad(m, [tonic + n for n in notes], 2.3, cutoff=pad_cut[0] if intro else pad_cut[1], attack=0.35 if intro else 0.05), s,
              gain=0.8 if lead_kind in ("piano", "marimba") else 1.0, rev=0.35)
        # bass
        if not intro:
            for j in range(8):
                t0 = s + j * 0.25
                if in_gap(t0) or t0 >= end:
                    continue
                m.add(m.music, bass(m, tonic - 24 + root + (12 if j % 4 == 3 else 0), 0.22), t0)
        # arp: sparse in the intro, busier in odd scenes and in the offer
        idx = scene_index(s)
        step = 0.5 if intro else (0.125 if (idx % 2 == 0 or s >= offer) else 0.25)
        arp = [tonic + 12 + n for n in (notes + [notes[1] + 12])][:4]
        for j in range(int(2.0 / step)):
            t0 = s + j * step
            if in_gap(t0) or t0 >= dur - 0.4:
                continue
            if lead_kind == "stab":
                if j % 3 == 0:
                    m.add(m.music, stab(m, [tonic + 12 + n for n in notes[:3]]), t0, gain=0.9 if intro else 1.1, rev=0.2)
                continue
            note = arp[j % 4]
            sig = {"pluck": pluck, "piano": piano, "marimba": marimba, "square": square, "saw": synthsaw}.get(lead_kind, pluck)(m, note)
            if lead_kind == "bell":
                sig = bell(m, mtof(note + 12), 0.6, 0.45)
            m.add(m.music, sig, t0, gain=0.6 if intro else 0.8, pan=(-0.35 if j % 2 else 0.35), rev=0.45 if lead_kind in ("piano", "bell") else 0.3)

    beats = [b for b in range(int(drop / BEAT), int(end / BEAT)) if not in_gap(b * BEAT)]
    if drums == "trap":
        kicks = [b * BEAT for b in beats if b % 4 == 0] + [b * BEAT + 0.25 for b in beats if b % 4 == 1]
    elif drums == "soft":
        kicks = [b * BEAT for b in beats if b % 2 == 0]
    else:
        kicks = [b * BEAT for b in beats]
    kick_bus = np.zeros((m.N, 2))
    kfn = chipkick if drums == "chip" else kick
    for k in kicks:
        m.add(kick_bus, kfn(m), k, gain=0.7 if drums == "soft" else 1.0)
    for b in beats:
        t0 = b * BEAT
        busy = scene_index(t0) % 2 == 0 or t0 >= offer
        if drums in ("full", "chip"):
            if b % 2 == 1:
                m.add(m.music, clap(m), t0, gain=0.55, rev=0.25)
            m.add(m.music, hat(m, open_=True), t0 + 0.25, gain=0.35 if drums == "full" else 0.25, pan=0.25)
            if busy:
                m.add(m.music, hat(m), t0 + 0.125, gain=0.18, pan=-0.3)
                m.add(m.music, hat(m), t0 + 0.375, gain=0.18, pan=-0.3)
        elif drums == "trap":
            if b % 4 == 2:
                m.add(m.music, clap(m), t0, gain=0.6, rev=0.3)
            for q in range(4 if busy else 2):
                m.add(m.music, hat(m), t0 + q * (0.125 if busy else 0.25), gain=0.16, pan=-0.2)
        elif drums == "soft":
            m.add(m.music, shaker(m), t0 + 0.25, gain=0.5, pan=0.3)
            if busy:
                m.add(m.music, shaker(m), t0, gain=0.3, pan=-0.3)
            if b % 4 == 2:
                m.add(m.music, tick(m, 1800), t0, gain=1.2, rev=0.3)
        elif drums == "minimal":
            m.add(m.music, hat(m), t0 + 0.25, gain=0.22, pan=0.2)
            if busy and b % 2 == 1:
                m.add(m.music, hat(m), t0 + 0.375, gain=0.14, pan=-0.2)
        elif drums == "gated":
            if b % 2 == 1:
                m.add(m.music, gated_snare(m), t0, gain=0.8, rev=0.5)
            m.add(m.music, hat(m), t0 + 0.25, gain=0.2, pan=0.25)
    sc = np.ones(m.N)
    tn = np.arange(m.N) / SR
    for k in kicks:
        sel = tn >= k
        sc[sel] = np.minimum(sc[sel], 1 - 0.55 * np.exp(-(tn[sel] - k) / 0.11))
    m.music = m.music * sc[:, None] + kick_bus

    # ---- sound effects from video events
    if drop >= 1.0:
        m.add(m.sfx, riser(m, 0.75, 0.9), drop - 0.75)
    if gaps:
        m.add(m.sfx, riser(m, 1.0, 1.0), offer - 1.0)
    item_n = 0
    for t0, kind, p in info["events"]:
        if kind == "scene":
            if t0 == 0:
                m.add(m.sfx, impact(m, 0.6, 1.2), 0.0, rev=0.3)
            else:
                m.add(m.sfx, whoosh(m, 0.4, 4000, 600, 0.6), t0 - 0.15)
                m.add(m.sfx, impact(m, 0.8 if p.get("kind") == "offer" else 0.5, 1.0), t0, rev=0.3)
        elif kind == "item":
            note = tonic + 12 + PENTA[(p.get("i", item_n)) % len(PENTA)]
            m.add(m.sfx, pop(m, mtof(note), 0.75), t0, pan=0.3 if item_n % 2 else -0.3)
            item_n += 1
        elif kind == "glitch":
            m.add(m.sfx, glitch(m, 0.55, 0.85), t0)
        elif kind == "grow":
            m.add(m.sfx, glide(m, 300, 900 + 150 * (item_n % 4), p.get("dur", 0.7), 1.0), t0)
        elif kind == "count":
            d = p.get("dur", 0.9)
            for q in range(1, 12):
                m.add(m.sfx, tick(m, 2300 + 80 * q), t0 + d * (1 - (1 - q / 12) ** (1 / 3)), gain=0.55)
        elif kind == "done":
            m.add(m.sfx, bell(m, mtof(tonic + 19 + PENTA[item_n % 5]), 1.0, 0.5), t0, rev=0.4)
        elif kind == "big":
            m.add(m.sfx, impact(m, 0.9, 1.6), t0, rev=0.4)
            for k, n in enumerate((24, 27, 31, 36)):
                m.add(m.sfx, bell(m, mtof(tonic + n), 1.0, 0.4), t0 + k * 0.06, rev=0.6, pan=-0.5 + k * 0.33)
        elif kind == "impact":
            m.add(m.sfx, impact(m, p.get("g", 0.6), 1.0), t0, rev=0.3)
        elif kind == "typing":
            d = p.get("dur", 0.5)
            for q in range(int(d / 0.045)):
                m.add(m.sfx, tick(m, 3200 + 400 * ((q * 7) % 5)), t0 + q * 0.045, gain=0.5)
        elif kind == "buzz":
            m.add(m.sfx, buzz(m), t0)
        elif kind == "good":
            m.add(m.sfx, bell(m, mtof(tonic + 24), 1.2, 0.7), t0, rev=0.5)
            m.add(m.sfx, bell(m, mtof(tonic + 28), 1.2, 0.5), t0 + 0.08, rev=0.5)
        elif kind == "chime":
            m.add(m.sfx, bell(m, mtof(tonic + 27), 2.0, 0.9), t0, rev=0.5)
            m.add(m.sfx, bell(m, mtof(tonic + 31), 2.0, 0.6), t0, rev=0.5)

    # ---- reverb + master
    ir_t = m.tt(1.4)
    ir = np.stack([m.rng.standard_normal(len(ir_t)), m.rng.standard_normal(len(ir_t))], 1) * np.exp(-ir_t / 0.32)[:, None]
    for c in range(2):
        ir[:, c] = filt(ir[:, c], "lowpass", 6500)
    ir /= np.sqrt((ir ** 2).sum(0))
    wet = np.stack([signal.fftconvolve(m.send[:, c], ir[:, c])[:m.N] for c in range(2)], 1)
    if voice is not None:
        return with_voice(m, wet, voice, out_wav)
    mix = m.music * 0.62 + m.sfx + wet * 0.55
    mix = np.stack([filt(mix[:, c], "highpass", 28) for c in range(2)], 1)
    fade = np.ones(m.N)
    fn = int(0.5 * SR)
    fade[-fn:] = np.linspace(1, 0, fn) ** 1.5
    fade[:int(0.004 * SR)] = np.linspace(0, 1, int(0.004 * SR))
    mix *= fade[:, None]
    mix = np.tanh(mix / np.max(np.abs(mix)) * 1.8) / np.tanh(1.8)
    mix *= 10 ** (-1.0 / 20) / np.max(np.abs(mix))
    wavfile.write(out_wav, SR, (mix * 32767).astype(np.int16))
    return {"tonic": tonic, "progression": PROGRESSIONS.index(prog)}


def with_voice(m, wet, v, out_wav):
    """Mix the voice-over on top; the music and effects step back while it speaks."""
    lp = lambda x, f: signal.sosfiltfilt(sos("lowpass", f, 1), x)
    v = np.pad(v, (0, max(0, m.N - len(v))))[: m.N]
    v = filt(v, "highpass", 75)
    env = np.sqrt(lp(v ** 2, 12).clip(1e-9))
    v = v * np.minimum(1, (0.12 / np.maximum(env, 0.12)) ** 0.45)              # gentle levelling
    v = v / np.sqrt(np.mean(v[env > 0.02] ** 2)) * 10 ** (-17 / 20)
    talk = lp((env > 0.015).astype(float), 2.2).clip(0, 1)[:, None]
    bed = m.music * 0.62 + wet * 0.55
    bed = np.stack([filt(bed[:, c], "highpass", 28) for c in range(2)], 1)
    bed *= 10 ** (-21 / 20) / np.sqrt(np.mean(bed ** 2)) * 10 ** (-10 * talk / 20)
    fx = m.sfx * 0.24 * 10 ** (-6 * talk / 20)
    mix = bed + fx
    fn, fi = int(0.5 * SR), int(0.004 * SR)
    mix[-fn:] *= np.linspace(1, 0, fn)[:, None] ** 1.5
    mix[:fi] *= np.linspace(0, 1, fi)[:, None]
    voiced, db = env > 0.02, lambda x: round(float(10 * np.log10(np.mean(x ** 2) + 1e-12)), 1)
    levels = {"voice": db(v[voiced]), "music under voice": db(bed[voiced]), "effects under voice": db(fx[voiced])}
    mix = mix + v[:, None]
    mix *= 10 ** (-1.0 / 20) / np.max(np.abs(mix))
    wavfile.write(out_wav, SR, (mix * 32767).astype(np.int16))
    return levels
