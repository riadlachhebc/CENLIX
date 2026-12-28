"""Record a script with the local Kokoro voice and write exact timings.

usage: voice.py <video folder> <output folder>
Writes voice.wav, timing.json (chapters, lines and {cue} times) and captions.srt.
Each sentence is recorded on its own, so sentence starts are exact; a {cue} inside a
sentence is placed by its share of the sentence's phonemes, then nudged to a nearby pause.
"""
import hashlib, json, os, re, sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = os.path.join(os.path.dirname(HERE), "voice")
SR = 24000
LEAD = 0.35                       # silence before the first word
GAP_SENT, GAP_LINE = 0.26, 0.50   # pauses between sentences and between lines
GAP_CHAPTER = 2.3                 # room for the map transition between chapters
TAIL = 7.0                        # end card
# longer names first, so "HD" never breaks "HDMI"
SAY = [("IPTV", "I P T V"), ("M3U", "M three U"), ("Xtream", "Extreme"), ("TiviMate", "Tivvy Mate"), ("4K", "four K"),
       ("Tubi", "Toobee"), ("Cenlix", "Senlix"), ("WhatsApp", "Whatsapp"), ("LG", "L G"), ("HDMI", "H D M I"), ("HD", "H D"),
       ("December 2026", "December twenty twenty-six"), ("summer of 2026", "summer of twenty twenty-six"), ("Tizen", "Tyzen"), ("webOS", "web O S"),
       ("Vega OS", "Vayga O S"), ("WHMCS", "W H M C S"), ("IBO", "I B O"), ("http", "H T T P"), ("QR", "Q R"), ("VPN", "V P N"), ("TCL", "T C L"),
       ("MAC address", "Mack address"), ("device ID", "device I D"), ("$9.99", "nine ninety-nine"), ("$33.99", "thirty-three ninety-nine"),
       ("5 gigahertz", "five gigahertz"), ("Armobsoft", "Armob-soft"), ("modded", "modded")]


def say(t):
    # Kokoro reads a commanding "use" like the noun ("yoose"); respell it
    t = re.sub(r"(^|[,:;] )[Uu]se ", r"\1Yooz ", t)
    t = re.sub(r"\buses\b", "yoozes", t)
    for a, b in SAY:
        t = t.replace(a, b)
    return t


def trim(x, thr=0.006):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx):
        return x
    return x[max(0, idx[0] - 240): idx[-1] + 1400]


def sentences(line):
    return [s for s in re.split(r"(?<=[.!?])\s+", line.strip()) if s]


def quiet_near(x, t, win=0.22):
    """End of the quietest gap near time t, so a cue lands on a word start."""
    n = 240
    e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, max(1, len(x) - n), n)])
    a, b = int((t - win) * SR / n), int((t + win) * SR / n)
    a, b = max(0, a), min(len(e), b)
    if b - a < 3:
        return t
    seg = e[a:b]
    if seg.min() > 0.012:
        return t
    q = a + int(np.where(seg <= seg.min() + 0.004)[0][-1])
    return (q + 1) * n / SR


def record(k, text, voice, speed, folder):
    """One sentence, kept on disk so only changed sentences are recorded again."""
    os.makedirs(folder, exist_ok=True)
    f = os.path.join(folder, hashlib.sha1(f"{voice}|{speed}|{text}".encode()).hexdigest()[:16] + ".npy")
    if not os.path.exists(f):
        x, sr = k.create(text, voice=voice, speed=speed, lang="en-us")
        assert sr == SR
        np.save(f, trim(np.asarray(x, dtype=np.float32)))
    return np.load(f).astype(np.float64)


def srt_time(t):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def main(src, out):
    os.makedirs(out, exist_ok=True)
    script = json.load(open(os.path.join(src, "script.json"), encoding="utf8"))
    k = Kokoro(os.path.join(VOICE, "kokoro-v1.0.onnx"), os.path.join(VOICE, "voices-v1.0.bin"))
    parts, t = [np.zeros(int(LEAD * SR))], LEAD
    chapters, cues, subs = [], {}, []

    def push(x):
        nonlocal t
        parts.append(x)
        t += len(x) / SR

    for ci, ch in enumerate(script["chapters"]):
        if ci:
            push(np.zeros(int(GAP_CHAPTER * SR)))
        info = {"id": ch["id"], "title": ch["title"], "start": t, "starts": [], "lines": []}
        for li, line in enumerate(ch["lines"]):
            if li:
                push(np.zeros(int(GAP_LINE * SR)))
            info["starts"].append(round(t, 3))
            for si, s in enumerate(sentences(line)):
                if si:
                    push(np.zeros(int(GAP_SENT * SR)))
                plain = re.sub(r"\{\w+\}", "", s)
                x = record(k, say(plain), script["voice"], script["speed"], os.path.join(out, "takes"))
                ph = lambda q: len(re.sub(r"\s", "", k.tokenizer.phonemize(say(q), "en-us"))) if q.strip(" ,.") else 0
                total = max(1, ph(plain))
                dur = len(x) / SR
                for m in re.finditer(r"\{(\w+)\}", s):
                    before = re.sub(r"\{\w+\}", "", s[:m.start()])
                    rel = 0.0 if not before.strip() else quiet_near(x, dur * ph(before) / total)
                    assert m.group(1) not in cues, m.group(1)
                    cues[m.group(1)] = round(t + rel, 3)
                info["lines"].append([round(t, 3), round(t + dur, 3), plain])
                subs.append((t, t + dur, plain))
                push(x)
        info["end"] = t
        chapters.append(info)
    push(np.zeros(int(TAIL * SR)))
    y = np.concatenate(parts)
    y = y / np.max(np.abs(y)) * 0.89
    sf.write(os.path.join(out, "voice.wav"), y, SR)
    json.dump({"duration": round(len(y) / SR, 3), "chapters": chapters, "cues": cues},
              open(os.path.join(out, "timing.json"), "w", encoding="utf8"), indent=1)
    with open(os.path.join(out, "timing.js"), "w", encoding="utf8") as fh:
        fh.write("window.TIMING=" + open(os.path.join(out, "timing.json"), encoding="utf8").read())
    # captions: at most two short lines each, split by length
    n, blocks = 1, []
    for a, b, text in subs:
        words, rows, cur = text.split(), [], ""
        for w in words:
            if len(cur) + len(w) + 1 > 74:
                rows.append(cur)
                cur = w
            else:
                cur = (cur + " " + w).strip()
        rows.append(cur)
        tot, p = sum(map(len, rows)), a
        for r in rows:
            q = p + (b - a) * len(r) / tot
            if len(r) > 40:
                mid = min((i for i, c in enumerate(r) if c == " "), key=lambda i: abs(i - len(r) / 2))
                r = r[:mid] + "\n" + r[mid + 1:]
            blocks.append(f"{n}\n{srt_time(p)} --> {srt_time(q)}\n{r}\n")
            n, p = n + 1, q
    open(os.path.join(out, "captions.srt"), "w", encoding="utf8").write("\n".join(blocks))
    print(f"{len(y) / SR:.1f}s, {sum(len(s[2].split()) for s in subs)} words")
    for c in chapters:
        print(f"{c['start']:7.2f} {c['end']:7.2f} {c['title']}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
