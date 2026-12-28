"""Contact sheet of stills: sheet.py <stills folder> <out.jpg> [columns] (then the stills are removed)."""
import glob, os, sys
from PIL import Image, ImageDraw
fs = sorted(glob.glob(os.path.join(sys.argv[1], "f_*.jpg"))); n = int(sys.argv[3]) if len(sys.argv) > 3 else 3
w, h = 640, 360
im = Image.new("RGB", (n * w, -(-len(fs) // n) * h))
for i, f in enumerate(fs):
    im.paste(Image.open(f).convert("RGB").resize((w - 4, h - 4), Image.LANCZOS), (i % n * w, i // n * h))
    ImageDraw.Draw(im).text((i % n * w + 6, i // n * h + 340), os.path.basename(f)[2:-4], fill="red")
im.save(sys.argv[2], quality=90)
for f in fs: os.remove(f)
