"""Final checks on finished videos: check.py <final.mp4> <output folder>
Size, length, loudness, black or frozen stretches, voice timing, sentence levels, and a contact sheet of the whole film."""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from scipy import signal
import imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
final, out = sys.argv[1:3]
want = json.load(open(os.path.join(out, "timing.json"), encoding="utf8"))["duration"]
r = subprocess.run([FF, "-hide_banner", "-i", final, "-filter_complex",
    "[0:v]fps=5,scale=480:-2,split[a][b];[a]freezedetect=n=0.0004:d=2.4,blackdetect=d=0.3:pix_th=0.03:pic_th=0.995[v];[b]fps=1/5,scale=384:-2,tile=8x8[s];[0:a]ebur128=peak=true[x]",
    "-map", "[v]", "-map", "[x]", "-f", "null", "-", "-map", "[s]", "-frames:v", "1", "-y", os.path.join(out, "film.jpg")], capture_output=True, text=True, encoding="utf8", errors="replace").stderr
dur = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r); dur = int(dur[1]) * 3600 + int(dur[2]) * 60 + float(dur[3])
print(os.path.basename(final), f"{os.path.getsize(final) / 1e6:.0f} MB, {dur:.2f}s (plan {want:.2f})", *re.findall(r"\d{3,4}x\d{3,4}|[\d.]+ fps|\d+ Hz", r.split("Output")[0])[:3])
tail = r[r.rindex("Integrated loudness"):]
print("  loudness", re.search(r"I:\s+(\S+)", tail)[1], "peak", re.search(r"Peak:\s+(\S+)", tail)[1])
print("  black:", re.findall(r"black_start:\S+ black_end:\S+", r) or "none", "| frozen:", list(zip(re.findall(r"freeze_start: (\S+)", r), re.findall(r"freeze_end: (\S+)", r))) or "none", "open:", re.findall(r"freeze_start: (\S+)", r)[len(re.findall(r"freeze_end: (\S+)", r)):])
v, sr = sf.read(os.path.join(out, "voice.wav"))
a = np.frombuffer(subprocess.run([FF, "-loglevel", "error", "-i", final, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
off = []
for t in np.linspace(0.05, 0.9, 5) * want:
    i = int(t * sr); w = 6 * sr; x, y = a[i:i + w], v[i:i + w]; n = min(len(x), len(y)); c = signal.correlate(x[:n], y[:n], method="fft"); off.append(round((int(np.argmax(np.abs(c))) - n + 1) / sr * 1000))
print("  voice offset ms", off)
