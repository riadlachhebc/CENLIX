"""Video engine for CENLIX Shorts (1080x1920, 30 fps, 120 BPM grid).

Every Short is drawn in one of several visual worlds (see WORLDS): each world has its own
setting, fonts, colours, list and label design, hook animation, scene transition and music
feel, so two Shorts never look alike. A Short picks its world with "style" in the queue.

A Short is a list of scenes from content/queue.json. Each scene is built from blocks
(text, checklist rows, bars, counters...) stacked in the world's content area, animated on
a beat grid. render() writes a silent MP4 and returns the timed events that audio.py turns
into music and sound effects.
"""
from __future__ import annotations

import math
import os
import random

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS = 1080, 1920, 30
BEAT, BAR = 0.5, 2.0
ORANGE, PURPLE, GREEN = (255, 74, 39), (167, 122, 255), (200, 243, 74)
RED, DARK, WHITE = (255, 82, 82), (16, 16, 16), (245, 245, 242)
SAFE_TOP, SAFE_BOTTOM = 300, 1470          # Shorts overlay title/buttons outside this band

ASSETS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
ANTON = os.path.join(ASSETS, "Anton-Regular.ttf")
BARLOW = os.path.join(ASSETS, "BarlowCondensed-Bold.ttf")
WINFONTS = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts")


def _win(name, fallback):
    p = os.path.join(WINFONTS, name)
    return p if os.path.exists(p) else fallback


# name -> (file, size scale relative to Anton/Barlow so layouts stay similar)
FONTS = {
    "anton": (ANTON, 1.0), "barlow": (BARLOW, 1.0),
    "impact": (_win("impact.ttf", ANTON), 0.95),
    "georgia": (_win("georgiab.ttf", ANTON), 0.8),
    "franklin": (_win("FRAMDCN.TTF", BARLOW), 1.0),
    "segoe_black": (_win("seguibl.ttf", ANTON), 0.8),
    "segoe_bold": (_win("segoeuib.ttf", BARLOW), 0.8),
    "segoe_semi": (_win("seguisb.ttf", BARLOW), 0.82),
    "consolas": (_win("consolab.ttf", BARLOW), 0.84),
    "inkfree": (_win("Inkfree.ttf", BARLOW), 0.92),
    "segoe_print": (_win("segoeprb.ttf", ANTON), 0.76),
    "rockwell": (_win("ROCKB.TTF", ANTON), 0.78),
    "trebuchet": (_win("trebucbd.ttf", BARLOW), 0.8),
    "bahn": (_win("bahnschrift.ttf", ANTON), 0.92),
}
_fonts: dict = {}
ST = None          # the active Style (set by build)


def font(path, size):
    key = (path, size)
    if key not in _fonts:
        f = ImageFont.truetype(path, size)
        if os.path.basename(path).lower() == "bahnschrift.ttf":
            for name in (b"Bold Condensed", "Bold Condensed"):
                try:
                    f.set_variation_by_name(name)
                    break
                except Exception:
                    pass
        _fonts[key] = f
    return _fonts[key]


def fpath(role):
    name = ST.head if role == "head" else ST.body if role == "body" else role
    return FONTS[name][0] if name in FONTS else name


def paint(img, painter):
    """Draw semi-transparent shapes on a separate layer, then blend (drawing directly would punch holes)."""
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    painter(ImageDraw.Draw(layer))
    img.alpha_composite(layer)
    return img


def hsz(n):
    return max(14, int(n * FONTS[ST.head][1] * ST.k))


def bsz(n):
    return max(14, int(n * FONTS[ST.body][1] * ST.k))


# ---------------------------------------------------------------- easing
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease_out_cubic(t):
    t = clamp(t)
    return 1 - (1 - t) ** 3


def ease_in_cubic(t):
    t = clamp(t)
    return t ** 3


def ease_out_back(t, s=1.7):
    t = clamp(t) - 1
    return t * t * ((s + 1) * t + s) + 1


# ---------------------------------------------------------------- drawing helpers
_chalk = None


def _chalk_noise():
    global _chalk
    if _chalk is None:
        rng = np.random.default_rng(7)
        n = rng.uniform(0.7, 1.0, (1400, 2200))
        n = np.where(rng.random((1400, 2200)) < 0.07, n * 0.5, n)
        _chalk = n.astype(np.float32)
    return _chalk


def chalkify(im):
    a = np.asarray(im).copy()
    h, w = a.shape[:2]
    n = _chalk_noise()
    oy, ox = (h * 7) % 300, (w * 13) % 500
    a[..., 3] = (a[..., 3] * n[oy:oy + h, ox:ox + w]).astype(np.uint8)
    return Image.fromarray(a, "RGBA")


def text_img(text, role, size, fill, tracking=0):
    f = font(fpath(role), size)
    widths = [f.getlength(c) for c in text]
    total = int(sum(widths) + tracking * max(0, len(text) - 1)) + 16
    asc, desc = f.getmetrics()
    im = Image.new("RGBA", (max(1, total), asc + desc + 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if tracking == 0:
        d.text((8, 8), text, font=f, fill=fill)
    else:
        x = 8
        for c, w in zip(text, widths):
            d.text((x, 8), c, font=f, fill=fill)
            x += w + tracking
    bb = im.getbbox()
    im = im.crop(bb) if bb else im
    if ST is not None and ST.fx == "chalk" and im.width > 2 and im.height > 2:
        im = chalkify(im)
    return im


def fit_text(text, role, size, fill, max_w=None, tracking=3, min_size=26):
    max_w = max_w or ST.maxw
    im = text_img(text, role, size, fill, tracking)
    while im.width > max_w and size > min_size:
        size -= 3
        im = text_img(text, role, size, fill, tracking)
    return im


def wrap(text, role, size, max_w, tracking=3):
    words, lines, cur = text.split(), [], ""
    f = font(fpath(role), size)
    for w_ in words:
        trial = (cur + " " + w_).strip()
        if cur and f.getlength(trial) + tracking * len(trial) > max_w:
            lines.append(cur)
            cur = w_
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines


def stack(ims, gap=8, align="left"):
    w = max(i.width for i in ims)
    h = sum(i.height for i in ims) + gap * (len(ims) - 1)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    y = 0
    for i in ims:
        x = 0 if align == "left" else (w - i.width) // 2
        out.alpha_composite(i, (x, y))
        y += i.height + gap
    return out


def stack_lines(lines, role, size, fill, tracking=3, gap=8, align="left"):
    return stack([text_img(l, role, size, fill, tracking) for l in lines], gap, align)


def rrect(w, h, fill, radius=None, outline=None, width=0):
    im = Image.new("RGBA", (max(1, int(w)), max(1, int(h))), (0, 0, 0, 0))
    r = (h // 2 if ST.corner == "round" else 8) if radius is None else radius
    ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), radius=r, fill=fill, outline=outline, width=width)
    return im


def pill(label, role, size, fill, text_fill, pad=(44, 22), border=None, dot=None, tracking=3, radius=None):
    t = text_img(label, role, size, text_fill, tracking)
    dot_w = 34 if dot else 0
    w, h = t.width + pad[0] * 2 + dot_w, t.height + pad[1] * 2
    im = rrect(w, h, fill, radius, outline=border, width=3 if border else 0)
    if dot:
        r = 9
        ImageDraw.Draw(im).ellipse((pad[0], h // 2 - r, pad[0] + 2 * r, h // 2 + r), fill=dot)
    im.alpha_composite(t, (pad[0] + dot_w, (h - t.height) // 2))
    return im


def with_alpha(im, a):
    if a >= 0.999:
        return im
    im = im.copy()
    im.putalpha(im.getchannel("A").point(lambda v: int(v * a)))
    return im


def place(base, im, cx, cy, alpha=1.0, scale=1.0):
    if alpha <= 0.003:
        return
    if abs(scale - 1) > 0.002:
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.BILINEAR)
    base.alpha_composite(with_alpha(im, alpha), (int(cx - im.width / 2), int(cy - im.height / 2)))


def place_at(base, im, x, y, alpha=1.0):
    if alpha <= 0.003:
        return
    base.alpha_composite(with_alpha(im, alpha), (int(x), int(y)))


def radial(color, radius, strength):
    size = radius * 2
    y, x = np.mgrid[0:size, 0:size]
    d = np.sqrt((x - radius) ** 2 + (y - radius) ** 2) / radius
    a = np.clip(1 - d, 0, 1) ** 2.2 * 255 * strength
    arr = np.zeros((size, size, 4), np.uint8)
    arr[..., :3] = color
    arr[..., 3] = a.astype(np.uint8)
    return Image.fromarray(arr, "RGBA")


def tinted(im, color):
    out = Image.new("RGBA", im.size, tuple(color[:3]) + (0,))
    out.putalpha(im.getchannel("A"))
    return out


def vgradient(top, bottom, w=W, h=H):
    t = np.linspace(0, 1, h)[:, None, None]
    arr = (np.array(top)[None, None, :] * (1 - t) + np.array(bottom)[None, None, :] * t)
    arr = np.repeat(arr, w, axis=1).astype(np.uint8)
    return Image.fromarray(np.dstack([arr, np.full((h, w), 255, np.uint8)]), "RGBA")


def grain(img, amount, seed=1, mono=True):
    rng = np.random.default_rng(seed)
    a = np.asarray(img).astype(np.int16)
    n = rng.normal(0, amount, a.shape[:2])[..., None]
    a[..., :3] = np.clip(a[..., :3] + n, 0, 255)
    return Image.fromarray(a.astype(np.uint8), "RGBA")


def vignette(strength=200, inner=0.55):
    v = np.zeros((H, W, 4), np.uint8)
    yy, xx = np.mgrid[0:H, 0:W]
    dist = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2)
    v[..., 3] = (np.clip(dist - inner, 0, 1) * 330).clip(0, strength).astype(np.uint8)
    return Image.fromarray(v, "RGBA")


def scanlines(gap=4, alpha=46):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for y in range(0, H, gap):
        d.line((0, y, W, y), fill=(0, 0, 0, alpha), width=max(1, gap // 2))
    return im


def lum(c):
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


# ---------------------------------------------------------------- icons (drawn, no third-party logos)
def _cv(w, h):
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def ic_tv(a, ink, body, w=600, h=350):
    im, d = _cv(w, h + 40)
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=w // 18, fill=body, outline=ink + (110,), width=6)
    m = w // 22
    d.rounded_rectangle((m, m, w - 1 - m, h - 1 - m), radius=w // 30, fill=(24, 24, 30, 255))
    d.rectangle((w // 2 - 6, h, w // 2 + 6, h + 22), fill=ink + (110,))
    d.rounded_rectangle((w // 2 - w // 6, h + 22, w // 2 + w // 6, h + 34), radius=6, fill=ink + (110,))
    return im


def ic_router(a, ink, body):
    im, d = _cv(300, 300)
    for k, r in enumerate((60, 100, 140)):
        d.arc((150 - r, 120 - r, 150 + r, 120 + r), 225, 315, fill=ink + (255 - k * 60,), width=12)
    d.line((95, 205, 75, 140), fill=ink + (150,), width=10)
    d.line((205, 205, 225, 140), fill=ink + (150,), width=10)
    d.rounded_rectangle((40, 195, 260, 280), radius=20, fill=body, outline=ink + (110,), width=6)
    for k, c in enumerate((GREEN, GREEN, a)):
        d.ellipse((85 + k * 45, 230, 101 + k * 45, 246), fill=c + (255,))
    return im


def ic_lock(a, ink, body):
    im, d = _cv(260, 300)
    d.arc((55, 10, 205, 170), 180, 360, fill=ink + (230,), width=24)
    d.line((67, 90, 67, 130), fill=ink + (230,), width=24)
    d.line((193, 90, 193, 130), fill=ink + (230,), width=24)
    d.rounded_rectangle((20, 120, 240, 295), radius=30, fill=a + (255,))
    d.ellipse((112, 175, 148, 211), fill=DARK + (255,))
    d.rectangle((122, 200, 138, 250), fill=DARK + (255,))
    return im


def ic_warning(a, ink, body):
    im, d = _cv(320, 290)
    d.polygon([(160, 10), (310, 280), (10, 280)], fill=a + (255,))
    d.rounded_rectangle((146, 90, 174, 200), radius=12, fill=DARK + (255,))
    d.ellipse((143, 220, 177, 254), fill=DARK + (255,))
    return im


def ic_question(a, ink, body):
    im, d = _cv(300, 300)
    d.ellipse((10, 10, 290, 290), fill=a + (50,), outline=a + (255,), width=12)
    q = text_img("?", "head", 190, ink + (255,))
    im.alpha_composite(q, (150 - q.width // 2, 150 - q.height // 2))
    return im


def ic_clock(a, ink, body):
    im, d = _cv(300, 300)
    d.ellipse((10, 10, 290, 290), fill=body, outline=ink + (210,), width=12)
    for k in range(12):
        g = 2 * math.pi * k / 12
        d.line((150 + 112 * math.cos(g), 150 + 112 * math.sin(g), 150 + 128 * math.cos(g), 150 + 128 * math.sin(g)), fill=ink + (130,), width=6)
    d.line((150, 150, 150, 62), fill=ink + (255,), width=12)
    d.line((150, 150, 215, 180), fill=a + (255,), width=12)
    d.ellipse((138, 138, 162, 162), fill=a + (255,))
    return im


def ic_card(a, ink, body):
    im, d = _cv(380, 250)
    d.rounded_rectangle((0, 0, 379, 249), radius=26, fill=body, outline=ink + (90,), width=5)
    d.rectangle((0, 50, 379, 95), fill=(10, 10, 12, 255))
    d.rounded_rectangle((32, 130, 110, 185), radius=10, fill=a + (255,))
    for k in range(4):
        d.rounded_rectangle((140 + k * 55, 200, 180 + k * 55, 214), radius=6, fill=ink + (150,))
    return im


def ic_download(a, ink, body):
    im, d = _cv(300, 300)
    d.ellipse((10, 10, 290, 290), fill=a + (50,), outline=a + (255,), width=12)
    d.rectangle((134, 70, 166, 170), fill=ink + (255,))
    d.polygon([(90, 160), (210, 160), (150, 225)], fill=ink + (255,))
    d.rounded_rectangle((85, 235, 215, 251), radius=8, fill=ink + (255,))
    return im


def ic_firestick(a, ink, body):
    im, d = _cv(520, 240)
    d.rounded_rectangle((20, 70, 380, 190), radius=34, fill=(30, 30, 36, 255), outline=ink + (120,), width=5)
    d.rounded_rectangle((380, 100, 470, 160), radius=8, fill=(190, 190, 198, 255))
    d.rectangle((470, 112, 500, 148), fill=(150, 150, 158, 255))
    d.ellipse((60, 122, 80, 142), fill=a + (255,))
    for k, r in enumerate((36, 62, 88)):
        d.arc((200 - r, 60 - r, 200 + r, 60 + r), 225, 315, fill=a + (255 - k * 70,), width=9)
    return im


def ic_remote(a, ink, body):
    im, d = _cv(220, 470)
    d.rounded_rectangle((30, 10, 190, 460), radius=70, fill=(34, 34, 40, 255), outline=ink + (130,), width=5)
    d.ellipse((60, 60, 160, 160), outline=ink + (170,), width=8)
    d.ellipse((92, 92, 128, 128), fill=a + (255,))
    for row in range(3):
        for col in range(3):
            x, y = 62 + col * 36, 200 + row * 46
            d.ellipse((x, y, x + 24, y + 24), fill=ink + (120,))
    d.rounded_rectangle((70, 350, 150, 376), radius=12, fill=ink + (90,))
    d.rounded_rectangle((70, 396, 150, 422), radius=12, fill=ink + (90,))
    return im


def ic_dish(a, ink, body):
    im, d = _cv(420, 380)
    d.polygon([(70, 150), (300, 90), (350, 210), (120, 270)], fill=(232, 232, 236, 255), outline=ink + (160,))
    d.line((210, 190, 220, 330), fill=ink + (200,), width=14)
    d.rounded_rectangle((150, 320, 290, 350), radius=10, fill=ink + (200,))
    for k, (x, y) in enumerate(((70, 40), (210, 20), (360, 50))):
        d.ellipse((x - 12, y - 12, x + 12, y + 12), fill=a + (255,))
        for s in range(6):
            t0, t1 = s / 6, s / 6 + 0.08
            d.line((x + (210 - x) * t0, y + (180 - y) * t0, x + (210 - x) * t1, y + (180 - y) * t1), fill=ink + (150,), width=4)
    return im


def ic_phone(a, ink, body):
    im, d = _cv(260, 460)
    d.rounded_rectangle((20, 10, 240, 450), radius=40, fill=(24, 24, 30, 255), outline=ink + (150,), width=6)
    d.rounded_rectangle((40, 50, 220, 410), radius=18, fill=a + (70,))
    d.rounded_rectangle((95, 22, 165, 36), radius=7, fill=ink + (120,))
    for k in range(3):
        d.rounded_rectangle((60, 90 + k * 70, 200, 130 + k * 70), radius=10, fill=ink + (90 if k else 170,))
    return im


def ic_epg(a, ink, body):
    im, d = _cv(560, 360)
    d.rounded_rectangle((0, 0, 559, 359), radius=24, fill=body, outline=ink + (110,), width=5)
    d.rectangle((20, 20, 539, 60), fill=ink + (40,))
    cols = [a, ink, a, ink]
    for r in range(4):
        y = 80 + r * 66
        d.rounded_rectangle((20, y, 110, y + 52), radius=8, fill=ink + (70,))
        x = 125
        for k, wid in enumerate(((160, 250), (230, 180), (120, 290), (300, 110))[r]):
            c = cols[(r + k) % 4]
            d.rounded_rectangle((x, y, x + wid - 10, y + 52), radius=8, fill=c + (200 if c == a else 60,))
            x += wid
    d.line((300, 20, 300, 340), fill=RED + (255,), width=5)
    return im


def ic_receipt(a, ink, body):
    im, d = _cv(300, 420)
    pts = [(20, 10), (280, 10), (280, 380)]
    for k in range(13):
        pts.append((280 - k * 20 - 10, 400 if k % 2 == 0 else 380))
    pts.append((20, 380))
    d.polygon(pts, fill=(250, 248, 240, 255))
    for k in range(6):
        d.rounded_rectangle((50, 50 + k * 45, 190 if k % 2 else 220, 64 + k * 45), radius=6, fill=(120, 120, 125, 255))
        d.rounded_rectangle((215 if k % 2 else 235, 50 + k * 45, 250, 64 + k * 45), radius=6, fill=(120, 120, 125, 255))
    d.rectangle((50, 330, 250, 350), fill=a + (255,))
    return im


def ic_ball(a, ink, body):
    im, d = _cv(420, 300)
    d.ellipse((30, 60, 390, 240), fill=(150, 78, 38, 255), outline=(90, 45, 20, 255), width=6)
    d.line((120, 150, 300, 150), fill=(245, 245, 240, 255), width=8)
    for k in range(6):
        x = 150 + k * 24
        d.line((x, 132, x, 168), fill=(245, 245, 240, 255), width=7)
    d.arc((60, 80, 150, 220), 120, 240, fill=(245, 245, 240, 200), width=6)
    d.arc((270, 80, 360, 220), -60, 60, fill=(245, 245, 240, 200), width=6)
    return im.rotate(-25, resample=Image.BICUBIC, expand=False)


def ic_wifi(a, ink, body):
    im, d = _cv(340, 280)
    for k, r in enumerate((60, 120, 180)):
        d.arc((170 - r, 250 - r, 170 + r, 250 + r), 225, 315, fill=(a if k == 2 else ink) + (255,), width=26)
    d.ellipse((150, 230, 190, 270), fill=ink + (255,))
    return im


def ic_gauge(a, ink, body):
    im, d = _cv(400, 260)
    for k, c in enumerate((GREEN, (255, 200, 60), ORANGE)):
        d.arc((20, 20, 380, 380), 180 + k * 60, 240 + k * 60, fill=c + (255,), width=36)
    d.line((200, 200, 300, 90), fill=ink + (255,), width=14)
    d.ellipse((180, 180, 220, 220), fill=ink + (255,))
    return im


def ic_shield(a, ink, body):
    im, d = _cv(280, 320)
    d.polygon([(140, 10), (260, 55), (250, 180), (140, 305), (30, 180), (20, 55)], fill=a + (255,))
    d.line((85, 160, 125, 205, 200, 110), fill=DARK + (255,), width=22, joint="curve")
    return im


def ic_scissors(a, ink, body):
    im, d = _cv(440, 300)
    d.line((10, 150, 170, 150), fill=ink + (230,), width=22)
    d.line((270, 150, 430, 150), fill=ink + (230,), width=22)
    for k in range(5):
        g = -0.9 + k * 0.45
        d.line((220 + 30 * math.cos(g), 150 + 30 * math.sin(g), 220 + 70 * math.cos(g), 150 + 70 * math.sin(g)), fill=a + (255,), width=8)
    d.ellipse((150, 20, 230, 100), outline=a + (255,), width=14)
    d.ellipse((210, 200, 290, 280), outline=a + (255,), width=14)
    d.line((205, 95, 300, 170), fill=ink + (255,), width=16)
    d.line((235, 205, 300, 130), fill=ink + (255,), width=16)
    return im


def ic_apps(a, ink, body):
    im, d = _cv(330, 330)
    cols = [a, ink, PURPLE, GREEN, a, ink, ORANGE, ink, a]
    for k in range(9):
        x, y = 10 + (k % 3) * 110, 10 + (k // 3) * 110
        d.rounded_rectangle((x, y, x + 90, y + 90), radius=24, fill=cols[k] + (255 if cols[k] != ink else 110,))
    return im


def ic_devices(a, ink, body):
    im, d = _cv(560, 340)
    d.rounded_rectangle((0, 0, 400, 240), radius=18, fill=body, outline=ink + (160,), width=6)
    d.rounded_rectangle((16, 16, 384, 224), radius=10, fill=a + (80,))
    d.rectangle((190, 240, 210, 270), fill=ink + (160,))
    d.rounded_rectangle((130, 270, 270, 284), radius=6, fill=ink + (160,))
    d.rounded_rectangle((330, 110, 470, 330), radius=18, fill=body, outline=ink + (200,), width=6)
    d.rounded_rectangle((344, 128, 456, 312), radius=8, fill=PURPLE + (110,))
    d.rounded_rectangle((470, 170, 550, 330), radius=16, fill=body, outline=ink + (220,), width=6)
    d.rounded_rectangle((480, 186, 540, 314), radius=6, fill=GREEN + (120,))
    return im


def ic_calendar(a, ink, body):
    im, d = _cv(320, 320)
    d.rounded_rectangle((10, 30, 310, 310), radius=30, fill=(250, 248, 242, 255), outline=ink + (120,), width=4)
    d.rounded_rectangle((10, 30, 310, 110), radius=30, fill=a + (255,))
    d.rectangle((10, 80, 310, 110), fill=a + (255,))
    for x in (80, 240):
        d.rounded_rectangle((x - 10, 5, x + 10, 60), radius=8, fill=ink + (200,))
    t = text_img("24H", "anton", 130, DARK + (255,), 2)
    im.alpha_composite(t, (160 - t.width // 2, 210 - t.height // 2))
    return im


def ic_playlist(a, ink, body):
    im, d = _cv(360, 300)
    for k in range(4):
        d.rounded_rectangle((10, 20 + k * 70, 220, 56 + k * 70), radius=12, fill=ink + (200 if k == 0 else 110,))
    d.ellipse((220, 150, 350, 280), fill=a + (255,))
    d.polygon([(268, 185), (268, 245), (318, 215)], fill=DARK + (255,))
    return im


def ic_multi(a, ink, body):
    im, d = _cv(420, 300)
    cols = [a, PURPLE, GREEN, ORANGE]
    for k in range(4):
        x, y = 10 + (k % 2) * 210, 10 + (k // 2) * 145
        d.rounded_rectangle((x, y, x + 190, y + 125), radius=14, fill=body, outline=ink + (170,), width=5)
        d.rounded_rectangle((x + 12, y + 12, x + 178, y + 113), radius=8, fill=cols[k] + (110,))
    return im


ICONS = {
    "tv": ic_tv, "router": ic_router, "lock": ic_lock, "warning": ic_warning, "question": ic_question, "clock": ic_clock,
    "card": ic_card, "download": ic_download, "firestick": ic_firestick, "remote": ic_remote, "dish": ic_dish,
    "phone": ic_phone, "epg": ic_epg, "receipt": ic_receipt, "ball": ic_ball, "wifi": ic_wifi, "gauge": ic_gauge,
    "shield": ic_shield, "scissors": ic_scissors, "apps": ic_apps, "devices": ic_devices, "calendar": ic_calendar,
    "playlist": ic_playlist, "multi": ic_multi,
}


def icon(name, scale=1.0):
    im = ICONS[name](ST.accents[0], ST.text, ST.icon_body)
    if ST.fx == "chalk":
        im = chalkify(im)
    s = scale * min(1.0, 0.55 + 0.45 * ST.k)
    if abs(s - 1) > 0.01:
        im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    return im


def icon_mark(size=110):
    return Image.open(os.path.join(ASSETS, "cenlix-mark.png")).convert("RGBA").resize((size, size), Image.LANCZOS)


# ---------------------------------------------------------------- styles ("worlds")
class Style:
    """Default world. Subclasses change the setting, type, colours, layout and motion."""
    name = "neon"

    def __init__(self, seed):
        self.seed = seed
        self.r = random.Random(seed)
        self.left, self.right, self.top, self.bottom = 120, 960, SAFE_TOP, SAFE_BOTTOM
        self.text, self.dim_a = WHITE, 190
        self.accents = [ORANGE, PURPLE, GREEN]
        self.on_accent = DARK
        self.good, self.bad = GREEN, RED
        self.panel, self.line = (255, 255, 255, 16), (255, 255, 255, 46)
        self.node_fill = (28, 28, 33, 255)
        self.icon_body = (28, 28, 33, 255)
        self.head, self.body = "anton", "barlow"
        self.head_track, self.body_track = 4, 3
        self.rows, self.badge, self.row_anim = "plain", "circle", "up"
        self.tag_style, self.hl, self.bar, self.corner = "pill", "color", "round", "round"
        self.box_fill, self.box_text = (16, 16, 16, 255), WHITE
        self.trans, self.align, self.hook, self.title_anim = "fade", "center", "up", "up"
        self.fx, self.clip, self.per_scene = None, None, False
        self.label = None
        self.music = {"lead": "pluck", "drums": "full", "pad": "warm"}
        self.k = 1.0
        self._base = {}
        self.setup()

    # geometry
    @property
    def maxw(self):
        return self.right - self.left

    @property
    def cx(self):
        return (self.left + self.right) / 2

    @property
    def dim(self):
        return self.text + (self.dim_a,)

    def setup(self):
        pass

    def scene_colors(self, idx, n, final):
        pass

    def make_base(self, idx):
        return Image.new("RGBA", (W, H), (14, 14, 16, 255))

    def base(self, idx):
        key = idx if self.per_scene else 0
        if key not in self._base:
            self._base[key] = self.make_base(idx)
        return self._base[key]

    def under(self, f, t, idx):
        pass

    def over(self, f, t, idx, ts):
        pass


class Neon(Style):
    name = "neon"

    def setup(self):
        r = self.r
        r.shuffle(self.accents)
        self.pattern = r.choice(["grid", "dots", "diag"])
        g1 = r.choice([ORANGE, PURPLE, (40, 120, 255)])
        g2 = r.choice([c for c in (ORANGE, PURPLE, (255, 40, 140)) if c != g1])
        self.glow_o = radial(g1, 760, 0.5)
        self.glow_p = radial(g2, 620, 0.34)
        self.vig = vignette()
        self.hook = r.choice(["up", "glitch"])

    def make_base(self, idx):
        bg = Image.new("RGBA", (W, H), (14, 14, 16, 255))
        d = ImageDraw.Draw(bg)
        if self.pattern == "grid":
            for x in range(0, W, 90):
                d.line((x, 0, x, H), fill=(26, 26, 29, 255), width=2)
            for y in range(0, H, 90):
                d.line((0, y, W, y), fill=(26, 26, 29, 255), width=2)
        elif self.pattern == "dots":
            for x in range(45, W, 90):
                for y in range(45, H, 90):
                    d.ellipse((x - 3, y - 3, x + 3, y + 3), fill=(40, 40, 44, 255))
        else:
            for k in range(-H, W, 70):
                d.line((k, 0, k + H, H), fill=(22, 22, 26, 255), width=3)
        return bg

    def under(self, f, t, idx):
        f.alpha_composite(self.glow_o, (int(W / 2 - 760 + 60 * math.sin(t * 0.9)), int(820 + 120 * math.sin(t * 0.7) - 760)))
        f.alpha_composite(self.glow_p, (int(-420 + 40 * math.cos(t * 0.8)), int(H - 900)))

    def over(self, f, t, idx, ts):
        f.alpha_composite(self.vig)


class Paper(Style):
    """Editorial notebook page: dark serif type, highlighter marks, slide transitions."""
    name = "paper"

    def setup(self):
        self.text, self.dim_a = (30, 30, 34), 200
        self.accents = [(226, 70, 34), (96, 62, 210), (30, 132, 76)]
        self.r.shuffle(self.accents)
        self.good, self.bad = (30, 132, 76), (214, 48, 48)
        self.on_accent = WHITE
        self.panel, self.line = (0, 0, 0, 14), (0, 0, 0, 60)
        self.node_fill = (255, 255, 255, 255)
        self.icon_body = (60, 60, 66, 255)
        self.head, self.body = "georgia", "franklin"
        self.head_track, self.body_track = 1, 2
        self.hl, self.marker = "marker", self.r.choice([(255, 214, 80), (255, 150, 120), (170, 220, 255)])
        self.tag_style, self.badge, self.corner = "box", "square", "square"
        self.trans, self.align, self.hook, self.title_anim, self.row_anim = "slide", "left", "slide_l", "slide_l", "slide"
        self.paper = self.r.choice([(244, 239, 228), (248, 246, 240), (240, 236, 226)])
        self.music = {"lead": "piano", "drums": "soft", "pad": "warm"}

    def make_base(self, idx):
        bg = Image.new("RGBA", (W, H), self.paper + (255,))
        d = ImageDraw.Draw(bg)
        for y in range(150, H, 76):
            d.line((0, y, W, y), fill=(170, 195, 225, 255), width=2)
        d.line((92, 0, 92, H), fill=(232, 120, 120, 255), width=3)
        for y in (330, 960, 1590):
            d.ellipse((30, y - 18, 66, y + 18), fill=(222, 216, 204, 255))
        bg = grain(bg, 6, self.seed)
        return bg


class Phone(Style):
    """Everything happens inside a phone screen, chat-bubble lists, scrolling transitions."""
    name = "phone"

    def setup(self):
        r = self.r
        self.light = r.random() < 0.5
        self.text = (22, 22, 28) if self.light else WHITE
        self.screen = (246, 246, 250) if self.light else (16, 16, 22)
        self.accents = [ORANGE, (120, 80, 240) if self.light else PURPLE, (40, 150, 80) if self.light else GREEN]
        r.shuffle(self.accents)
        self.good = (30, 140, 70) if self.light else GREEN
        self.on_accent = WHITE if self.light else DARK
        self.bubble = (229, 229, 236, 255) if self.light else (40, 40, 50, 255)
        self.panel, self.line = self.bubble, (0, 0, 0, 40) if self.light else (255, 255, 255, 50)
        self.node_fill = self.bubble
        self.icon_body = (60, 60, 70, 255) if self.light else (34, 34, 42, 255)
        self.head, self.body = "segoe_black", "segoe_bold"
        self.head_track, self.body_track = 1, 1
        self.rows, self.badge, self.row_anim = "bubble", "none", "pop"
        self.trans, self.hook = "scroll", "pop"
        self.left, self.right, self.top, self.bottom = 165, 915, 330, 1480
        self.sx0, self.sy0, self.sx1, self.sy1 = 112, 200, 968, 1690
        self.clip = (self.sx0, self.sy0 + 70, self.sx1, self.sy1)
        self.grad = r.choice([((90, 40, 200), (255, 90, 50)), ((20, 30, 70), (150, 90, 255)), ((255, 80, 60), (60, 20, 90))])
        self.music = {"lead": "bell", "drums": "trap", "pad": "bright"}

    def make_base(self, idx):
        bg = vgradient(self.grad[0], self.grad[1])
        blob = radial((255, 255, 255), 500, 0.18)
        bg.alpha_composite(blob, (-300, 100))
        bg.alpha_composite(blob, (600, 1200))
        d = ImageDraw.Draw(bg)
        d.rounded_rectangle((90, 178, 990, 1712), radius=110, fill=(10, 10, 12, 255))
        d.rounded_rectangle((self.sx0, self.sy0, self.sx1, self.sy1), radius=92, fill=self.screen + (255,))
        d.rounded_rectangle((440, 222, 640, 270), radius=24, fill=(8, 8, 10, 255))
        st = self.text
        clock = text_img("5:00", "segoe_bold", 34, st + (255,), 1)
        bg.alpha_composite(clock, (190, 230))
        d.rounded_rectangle((830, 236, 880, 260), radius=6, outline=st + (200,), width=3)
        d.rectangle((834, 240, 866, 256), fill=st + (200,))
        for k in range(4):
            d.rectangle((770 + k * 11, 256 - k * 6, 777 + k * 11, 260), fill=st + (200,))
        d.rounded_rectangle((440, 1660, 640, 1670), radius=5, fill=st + (150,))
        return bg


class Terminal(Style):
    """A command-line window: monospace type, typed-out lines, hard cuts, scanlines."""
    name = "terminal"

    def setup(self):
        self.text, self.dim_a = (205, 255, 205), 170
        self.accents = [(120, 255, 140), (255, 205, 90), (120, 200, 255)]
        self.r.shuffle(self.accents)
        self.good, self.bad = (120, 255, 140), (255, 95, 95)
        self.panel, self.line = (120, 255, 140, 18), (120, 255, 140, 80)
        self.node_fill = (12, 22, 14, 255)
        self.icon_body = (16, 30, 20, 255)
        self.head = self.body = "consolas"
        self.head_track, self.body_track = 0, 0
        self.rows, self.badge, self.row_anim = "term", "none", "reveal"
        self.tag_style, self.corner, self.bar = "bracket", "square", "square"
        self.trans, self.align, self.hook, self.title_anim = "cut", "left", "reveal", "reveal"
        self.left, self.right, self.top, self.bottom = 120, 960, 330, 1480
        self.scan = scanlines(4, 60)
        self.vig = vignette(220, 0.5)
        self.music = {"lead": "square", "drums": "chip", "pad": "dark"}

    def make_base(self, idx):
        bg = Image.new("RGBA", (W, H), (5, 9, 7, 255))
        bg.alpha_composite(radial((40, 120, 60), 900, 0.25), (W // 2 - 900, H // 2 - 900))
        d = ImageDraw.Draw(bg)
        d.rounded_rectangle((70, 190, 1010, 1580), radius=26, fill=(9, 16, 11, 255), outline=(60, 110, 70, 255), width=3)
        d.rounded_rectangle((70, 190, 1010, 262), radius=26, fill=(22, 36, 26, 255))
        d.rectangle((70, 236, 1010, 262), fill=(22, 36, 26, 255))
        for k, c in enumerate(((255, 95, 87), (255, 189, 46), (40, 200, 64))):
            d.ellipse((104 + k * 46, 212, 130 + k * 46, 238), fill=c + (255,))
        t = text_img("cenlix@help: ~", "consolas", 30, (150, 200, 160, 255), 0)
        bg.alpha_composite(t, (W // 2 - t.width // 2, 210))
        return bg

    def over(self, f, t, idx, ts):
        f.alpha_composite(self.scan)
        f.alpha_composite(self.vig)
        if ts < 0.12 and idx > 0:
            f.alpha_composite(Image.new("RGBA", (W, H), (120, 255, 140, int(60 * (1 - ts / 0.12)))))


class Blueprint(Style):
    """Technical drawing: blue sheet, grid, outlined boxes, wipe transitions."""
    name = "blueprint"

    def setup(self):
        self.paper = self.r.choice([(18, 58, 122), (14, 48, 100), (22, 70, 130)])
        self.text = (240, 246, 255)
        self.accents = [(255, 210, 90), (120, 225, 255), (255, 140, 100)]
        self.r.shuffle(self.accents)
        self.good, self.bad = (150, 255, 170), (255, 120, 110)
        self.panel, self.line = (255, 255, 255, 14), (255, 255, 255, 150)
        self.node_fill = self.paper + (255,)
        self.icon_body = (30, 80, 150, 255)
        self.head, self.body = "bahn", "segoe_semi"
        self.head_track, self.body_track = 3, 1
        self.rows, self.badge, self.row_anim = "outline", "square", "slide"
        self.tag_style, self.corner, self.bar = "bracket", "square", "square"
        self.trans, self.align, self.hook = "wipe", "left", "slide_l"
        self.music = {"lead": "pluck", "drums": "minimal", "pad": "dark"}

    def make_base(self, idx):
        bg = Image.new("RGBA", (W, H), self.paper + (255,))
        d = ImageDraw.Draw(bg)
        for x in range(0, W, 30):
            d.line((x, 0, x, H), fill=(255, 255, 255, 14) if x % 150 else (255, 255, 255, 40), width=1 if x % 150 else 2)
        for y in range(0, H, 30):
            d.line((0, y, W, y), fill=(255, 255, 255, 14) if y % 150 else (255, 255, 255, 40), width=1 if y % 150 else 2)
        bg = Image.alpha_composite(Image.new("RGBA", (W, H), self.paper + (255,)), bg)

        def frame_(d):
            d.rectangle((50, 150, W - 50, H - 150), outline=(255, 255, 255, 150), width=3)
            for (x, y) in ((50, 150), (W - 50, 150), (50, H - 150), (W - 50, H - 150)):
                d.line((x - 25, y, x + 25, y), fill=(255, 255, 255, 220), width=3)
                d.line((x, y - 25, x, y + 25), fill=(255, 255, 255, 220), width=3)
            d.line((120, 255, 960, 255), fill=(255, 255, 255, 90), width=2)
            d.polygon([(120, 255), (140, 245), (140, 265)], fill=(255, 255, 255, 120))
            d.polygon([(960, 255), (940, 245), (940, 265)], fill=(255, 255, 255, 120))
            d.rectangle((760, 1640, 1030, 1770), outline=(255, 255, 255, 120), width=2)
        paint(bg, frame_)
        t = text_img("CENLIX  ·  DWG 01", "bahn", 30, (255, 255, 255, 170), 3)
        bg.alpha_composite(t, (780, 1690))
        return bg


class Corkboard(Style):
    """Sticky notes pinned on a cork board, handwritten lists."""
    name = "corkboard"

    def setup(self):
        self.text, self.dim_a = (34, 28, 22), 210
        self.notes = [(255, 228, 110), (255, 176, 196), (190, 238, 150), (160, 212, 255)]
        self.r.shuffle(self.notes)
        self.accents = [(214, 60, 30), (110, 60, 200), (30, 120, 60)]
        self.good, self.bad = (30, 120, 60), (200, 40, 40)
        self.on_accent = WHITE
        self.panel, self.line = (255, 255, 255, 120), (60, 40, 20, 120)
        self.node_fill = (250, 248, 240, 255)
        self.icon_body = (70, 60, 50, 255)
        self.head, self.body = "impact", "inkfree"
        self.head_track, self.body_track = 2, 1
        self.rows, self.badge, self.row_anim = "sticky", "none", "pop"
        self.tag_style, self.hl = "tape", "box"
        self.box_fill, self.box_text = (34, 28, 22, 255), self.notes[0]
        self.trans, self.hook, self.title_anim = "slide", "drop", "drop"
        self.sub_card = True
        self.music = {"lead": "marimba", "drums": "soft", "pad": "warm"}

    def make_base(self, idx):
        rng = np.random.default_rng(self.seed)
        base = np.zeros((H, W, 3), np.float32) + np.array([186, 146, 98], np.float32)
        n = rng.normal(0, 1, (H // 4, W // 4)).astype(np.float32)
        n = np.kron(n, np.ones((4, 4), np.float32))[:H, :W]
        base += n[..., None] * 18
        speck = rng.random((H, W)) < 0.02
        base[speck] *= 0.6
        img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
        d = ImageDraw.Draw(img)
        d.rectangle((0, 0, W, 40), fill=(112, 74, 44, 255))
        d.rectangle((0, H - 40, W, H), fill=(112, 74, 44, 255))
        d.rectangle((0, 0, 40, H), fill=(120, 80, 48, 255))
        d.rectangle((W - 40, 0, W, H), fill=(120, 80, 48, 255))
        img.alpha_composite(vignette(120, 0.6))
        return img


class ColorBlock(Style):
    """Flat full-screen brand colours that change every scene, huge type, punchy cuts."""
    name = "colorblock"

    def setup(self):
        self.per_scene = True
        combos = [ORANGE, PURPLE, GREEN, (40, 120, 255)]
        self.r.shuffle(combos)
        self.cycle = combos
        self.head, self.body = "impact", "franklin"
        self.head_track, self.body_track = 3, 2
        self.badge, self.tag_style, self.hl, self.corner, self.bar = "square", "box", "box", "square", "square"
        self.trans, self.hook, self.title_anim, self.row_anim = "wipe", "punch", "punch", "slide"
        self.music = {"lead": "stab", "drums": "full", "pad": "bright"}
        self.scene_colors(0, 3, False)

    def scene_colors(self, idx, n, final):
        if final:
            self.bgc = (16, 16, 18)
        else:
            self.bgc = self.cycle[idx % len(self.cycle)]
        dark_bg = lum(self.bgc) < 130
        self.text = WHITE if dark_bg else DARK
        self.dim_a = 200
        if dark_bg:
            self.accents = [GREEN, ORANGE, PURPLE] if final else [WHITE, (255, 220, 90), GREEN]
            self.box_fill, self.box_text = (WHITE + (255,)), self.bgc
            self.panel, self.line = (255, 255, 255, 30), (255, 255, 255, 90)
            self.good = GREEN
        else:
            self.accents = [DARK, WHITE, DARK]
            self.box_fill, self.box_text = (DARK + (255,)), self.bgc
            self.panel, self.line = (0, 0, 0, 34), (0, 0, 0, 110)
            self.good = DARK
        self.on_accent = self.bgc if not dark_bg else DARK
        self.node_fill = (0, 0, 0, 60) if not dark_bg else (255, 255, 255, 30)
        self.icon_body = (30, 30, 34, 255)
        self.bg_by_idx = getattr(self, "bg_by_idx", {})
        self.bg_by_idx[idx] = self.bgc

    def make_base(self, idx):
        c = self.bg_by_idx.get(idx, self.bgc)
        bg = Image.new("RGBA", (W, H), c + (255,))
        d = ImageDraw.Draw(bg)
        shade = tuple(int(v * 0.88) for v in c) + (255,)
        r = random.Random(self.seed + idx)
        if r.random() < 0.5:
            d.ellipse((W - 520, -260, W + 380, 640), fill=shade)
        else:
            d.polygon([(0, H), (0, H - 700), (W, H - 1200), (W, H)], fill=shade)
        for k in range(6):
            d.rectangle((60 + k * 26, 120, 72 + k * 26, 180), fill=tuple(int(v * 0.8) for v in c) + (255,))
        return bg


class News(Style):
    """TV news desk: navy studio, red label, crawling ticker, left-aligned headlines."""
    name = "news"

    def setup(self):
        self.text = WHITE
        self.accents = [(255, 200, 60), (90, 190, 255), ORANGE]
        self.r.shuffle(self.accents)
        self.panel, self.line = (255, 255, 255, 18), (255, 255, 255, 60)
        self.node_fill = (20, 34, 70, 255)
        self.icon_body = (24, 40, 80, 255)
        self.head, self.body = "franklin", "segoe_semi"
        self.head_track, self.body_track = 2, 1
        self.rows, self.badge, self.row_anim = "news", "square", "slide"
        self.tag_style, self.corner, self.bar = "box", "square", "square"
        self.trans, self.align, self.hook, self.title_anim = "slide", "left", "slide_l", "slide_l"
        self.top = 340
        self.music = {"lead": "stab", "drums": "full", "pad": "dark"}
        self.ticker = None

    def set_ticker(self, text, label):
        self.label = label
        self.ticker = text_img(("   •   ".join([text] * 4)).upper(), "segoe_semi", 34, WHITE + (255,), 1)

    def make_base(self, idx):
        bg = vgradient((8, 16, 40), (24, 44, 96))
        bg.alpha_composite(radial((60, 140, 255), 800, 0.25), (W // 2 - 800, 300))
        def streaks(d):
            for k in range(8):
                x = 120 + k * 150
                d.polygon([(x, 0), (x + 40, 0), (x - 500, H), (x - 540, H)], fill=(255, 255, 255, 7))
            d.rectangle((0, 196, W, 276), fill=(0, 0, 0, 150))
            d.rectangle((0, 1500, W, 1506), fill=(255, 255, 255, 40))
        paint(bg, streaks)
        d = ImageDraw.Draw(bg)
        lab = self.label or "HEADS UP"
        t = text_img(lab, "franklin", 50, WHITE + (255,), 3)
        d.rectangle((0, 196, t.width + 70, 276), fill=(220, 30, 40, 255))
        bg.alpha_composite(t, (35, 236 - t.height // 2))
        self.ticker_x0 = t.width + 90
        return bg

    def over(self, f, t, idx, ts):
        if self.ticker is None:
            return
        x0 = getattr(self, "ticker_x0", 300)
        span = self.ticker.width // 4
        off = int((t * 120) % max(1, span))
        strip = Image.new("RGBA", (W - x0, 80), (0, 0, 0, 0))
        strip.alpha_composite(self.ticker, (-off, 40 - self.ticker.height // 2))
        f.alpha_composite(strip, (x0, 196))


class Retro(Style):
    """80s video tape: synthwave sun, scanlines, play OSD, VHS tear transitions."""
    name = "retro"

    def setup(self):
        self.text = (255, 242, 230)
        self.accents = [(255, 90, 180), (90, 230, 255), (255, 200, 80)]
        self.r.shuffle(self.accents)
        self.good = (90, 230, 255)
        self.panel, self.line = (255, 255, 255, 16), (255, 120, 200, 90)
        self.node_fill = (40, 16, 50, 255)
        self.icon_body = (50, 22, 60, 255)
        self.head, self.body = "rockwell", "trebuchet"
        self.head_track, self.body_track = 2, 1
        self.trans, self.hook, self.title_anim = "cut", "glitch", "up"
        self.scan = scanlines(3, 50)
        self.vig = vignette(235, 0.45)
        self.music = {"lead": "saw", "drums": "gated", "pad": "bright"}

    def make_base(self, idx):
        bg = vgradient((14, 6, 28), (70, 18, 70))
        sun = Image.new("RGBA", (700, 700), (0, 0, 0, 0))
        d = ImageDraw.Draw(sun)
        for y in range(0, 700, 4):
            tt = y / 700
            c = (int(255), int(200 - 140 * tt), int(80 + 60 * tt), 255)
            d.line((0, y, 700, y), fill=c)
        mask = Image.new("L", (700, 700), 0)
        md = ImageDraw.Draw(mask)
        md.ellipse((0, 0, 699, 699), fill=255)
        for k in range(7):
            y0 = 380 + k * 46
            md.rectangle((0, y0, 700, y0 + 6 + k * 3), fill=0)
        sun.putalpha(mask)
        bg.alpha_composite(with_alpha(sun, 0.55), (W // 2 - 350, 1260))
        hz = 1610
        ImageDraw.Draw(bg).rectangle((0, hz, W, H), fill=(20, 6, 30, 255))

        def grid(d):
            for k in range(-12, 13):
                d.line((W / 2 + k * 40, hz, W / 2 + k * 260, H), fill=(255, 80, 200, 150), width=2)
            y, gap = hz, 8
            while y < H:
                d.line((0, y, W, y), fill=(255, 80, 200, 150), width=2)
                y += gap
                gap *= 1.35
        return paint(bg, grid)

    def over(self, f, t, idx, ts):
        f.alpha_composite(self.scan)
        f.alpha_composite(self.vig)
        if int(t * 2) % 2 == 0:
            d = ImageDraw.Draw(f)
            d.polygon([(120, 214), (120, 250), (150, 232)], fill=WHITE + (230,))
        osd = text_img("PLAY", "consolas", 40, WHITE + (230,), 2)
        f.alpha_composite(osd, (166, 232 - osd.height // 2))
        tc = text_img(f"00:00:{int(t):02d}", "consolas", 40, WHITE + (230,), 2)
        f.alpha_composite(tc, (960 - tc.width, 232 - tc.height // 2))
        if ts < 0.16 and idx > 0:
            rnd = random.Random(int(t * FPS))
            for _ in range(7):
                y = rnd.randint(300, 1500)
                h = rnd.randint(10, 60)
                band = f.crop((0, y, W, y + h))
                f.paste(band, (rnd.randint(-60, 60), y))


class Receipt(Style):
    """Everything printed on a till receipt on a wooden table; prices with dotted leaders."""
    name = "receipt"

    def setup(self):
        self.text, self.dim_a = (34, 34, 36), 190
        self.accents = [(210, 50, 30), (30, 110, 60), (60, 60, 190)]
        self.good, self.bad = (30, 110, 60), (200, 40, 40)
        self.on_accent = WHITE
        self.panel, self.line = (0, 0, 0, 16), (0, 0, 0, 90)
        self.node_fill = (250, 248, 242, 255)
        self.icon_body = (70, 70, 74, 255)
        self.head = self.body = "consolas"
        self.head_track, self.body_track = 0, 0
        self.rows, self.badge, self.row_anim = "receipt", "none", "reveal"
        self.tag_style, self.corner, self.bar = "bracket", "square", "thin"
        self.trans, self.hook, self.title_anim = "scroll", "reveal", "reveal"
        self.left, self.right, self.top, self.bottom = 195, 885, 310, 1480
        self.clip = (150, 200, 930, 1620)
        self.music = {"lead": "piano", "drums": "minimal", "pad": "warm"}

    def make_base(self, idx):
        rng = np.random.default_rng(self.seed)
        xs = np.arange(W)[None, :]
        ys = np.arange(H)[:, None]
        g = np.sin(xs / 9 + np.sin(ys / 140) * 3) * 10 + rng.normal(0, 4, (H, W))
        wood = np.stack([82 + g, 54 + g * 0.7, 34 + g * 0.5], -1)
        bg = Image.fromarray(np.clip(wood, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(sh).rectangle((170, 200, 950, 1650), fill=(0, 0, 0, 120))
        bg.alpha_composite(sh.filter(ImageFilter.GaussianBlur(24)))
        d = ImageDraw.Draw(bg)
        pts = [(150, 200)]
        for k in range(40):
            pts.append((150 + (k + 0.5) * 19.5, 186 if k % 2 == 0 else 200))
        pts += [(930, 200), (930, 1620)]
        for k in range(40):
            pts.append((930 - (k + 0.5) * 19.5, 1634 if k % 2 == 0 else 1620))
        pts.append((150, 1620))
        d.polygon(pts, fill=(251, 249, 243, 255))
        t = text_img("* * *  CENLIX  * * *", "consolas", 34, (60, 60, 64, 255), 2)
        bg.alpha_composite(t, (540 - t.width // 2, 236))
        for x in range(190, 890, 18):
            d.line((x, 288, x + 9, 288), fill=(120, 120, 124, 255), width=2)
        return bg


class Glass(Style):
    """Soft moving colour mesh with frosted-glass cards, zoom transitions."""
    name = "glass"

    def setup(self):
        r = self.r
        self.text = WHITE
        self.accents = [GREEN, (255, 196, 90), (140, 220, 255)]
        r.shuffle(self.accents)
        self.panel, self.line = (255, 255, 255, 34), (255, 255, 255, 90)
        self.node_fill = (255, 255, 255, 40)
        self.icon_body = (40, 30, 70, 255)
        self.head, self.body = "segoe_black", "segoe_semi"
        self.head_track, self.body_track = 1, 1
        self.rows, self.badge = "glass", "circle"
        self.trans, self.hook = "zoom", "pop"
        cols = [ORANGE, PURPLE, (50, 110, 255), (255, 60, 150), (40, 200, 180)]
        r.shuffle(cols)
        self.blobs = [(radial(c, 700, 0.75), r.uniform(0, 6.28), r.uniform(0.25, 0.55)) for c in cols[:4]]
        self.deep = r.choice([(18, 12, 38), (10, 16, 40), (30, 10, 30)])
        self.music = {"lead": "bell", "drums": "trap", "pad": "bright"}

    def make_base(self, idx):
        return Image.new("RGBA", (W, H), self.deep + (255,))

    def under(self, f, t, idx):
        for k, (b, ph, sp) in enumerate(self.blobs):
            x = W / 2 + 380 * math.sin(t * sp + ph) - 700
            y = 300 + k * 420 + 220 * math.cos(t * sp * 0.8 + ph) - 700
            f.alpha_composite(b, (int(x), int(y)))


class Chalkboard(Style):
    """Classroom chalkboard: chalk-textured handwriting, written-on reveals."""
    name = "chalkboard"

    def setup(self):
        self.text, self.dim_a = (242, 242, 234), 245
        self.accents = [(250, 226, 120), (250, 166, 186), (150, 212, 250)]
        self.r.shuffle(self.accents)
        self.good, self.bad = (170, 240, 150), (250, 140, 140)
        self.panel, self.line = (255, 255, 255, 14), (255, 255, 255, 110)
        self.node_fill = (40, 66, 54, 255)
        self.icon_body = (44, 72, 58, 255)
        self.head, self.body = "segoe_print", "inkfree"
        self.head_track, self.body_track = 1, 1
        self.badge, self.tag_style = "hand", "underline"
        self.fx = "chalk"
        self.trans, self.hook, self.title_anim, self.row_anim = "fade", "reveal", "reveal", "reveal"
        self.board = self.r.choice([(34, 58, 46), (30, 40, 44), (38, 52, 40)])
        self.music = {"lead": "piano", "drums": "soft", "pad": "warm"}

    def make_base(self, idx):
        rng = np.random.default_rng(self.seed)
        n = rng.normal(0, 1, (H // 32, W // 32)).astype(np.float32)
        n = np.array(Image.fromarray(((n - n.min()) / (np.ptp(n) + 1e-6) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
        base = np.array(self.board, np.float32)[None, None, :] + (n[..., None] - 0.5) * 22
        img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
        img = grain(img, 5, self.seed)
        d = ImageDraw.Draw(img)
        d.rectangle((0, 0, W, 34), fill=(120, 84, 50, 255))
        d.rectangle((0, H - 120, W, H), fill=(120, 84, 50, 255))
        d.rectangle((0, H - 120, W, H - 104), fill=(90, 60, 36, 255))
        d.rectangle((0, 0, 34, H), fill=(110, 76, 46, 255))
        d.rectangle((W - 34, 0, W, H), fill=(110, 76, 46, 255))
        d.rounded_rectangle((700, H - 150, 820, H - 122), radius=8, fill=(240, 240, 232, 255))
        d.rounded_rectangle((840, H - 146, 900, H - 124), radius=8, fill=(250, 220, 120, 255))
        return img


WORLDS = {c.name: c for c in (Neon, Paper, Phone, Terminal, Blueprint, Corkboard, ColorBlock, News, Retro, Receipt, Glass, Chalkboard)}
WORLD_ORDER = ["glass", "terminal", "paper", "colorblock", "blueprint", "retro", "corkboard", "news", "chalkboard", "phone", "receipt", "neon"]


# ---------------------------------------------------------------- labels, badges, titles
def tag_img(text, color=None):
    c = color or ST.accents[0]
    s = ST.tag_style
    size = bsz(46)
    if s == "box":
        return pill(text, "body", size, c + (255,), ST.on_accent if color is None else DARK, pad=(30, 12), tracking=3, radius=4)
    if s == "bracket":
        return text_img(f"[ {text} ]", "body", size, c + (255,), 2)
    if s == "underline":
        t = text_img(text, "body", size, c + (255,), 2)
        out = Image.new("RGBA", (t.width + 10, t.height + 22), (0, 0, 0, 0))
        out.alpha_composite(t, (5, 0))
        d = ImageDraw.Draw(out)
        d.line((0, t.height + 12, t.width + 10, t.height + 8), fill=c + (255,), width=6)
        return chalkify(out) if ST.fx == "chalk" else out
    if s == "tape":
        t = text_img(text, "body", size, (34, 28, 22, 255), 2)
        out = Image.new("RGBA", (t.width + 70, t.height + 50), (0, 0, 0, 0))
        d = ImageDraw.Draw(out)
        d.rectangle((0, 10, out.width - 1, out.height - 1), fill=(250, 248, 240, 255))
        out.alpha_composite(t, (35, 10 + (out.height - 10 - t.height) // 2))
        d.rectangle((out.width // 2 - 50, 0, out.width // 2 + 50, 26), fill=(255, 255, 255, 140))
        return out.rotate(-2, resample=Image.BICUBIC, expand=True)
    return pill(text, "body", size, ST.panel, ST.text + (255,), border=ST.line)


def label_img(text, color):
    """Coloured label for MYTH / FACT / compare heads."""
    if ST.tag_style == "bracket":
        return text_img(f"[ {text} ]", "head", hsz(56), color + (255,), 2)
    if ST.tag_style == "underline":
        return tag_img(text, color)
    return pill(text, "head", hsz(50), color + (255,), DARK if lum(color) > 120 else WHITE, pad=(34, 12), tracking=3,
                radius=None if ST.corner == "round" else 6)


def make_badge(kind, color, n, size=58):
    shape = ST.badge
    im, d = _cv(size, size)
    if shape == "none":
        return None
    jitter = shape == "hand"
    if kind == "num":
        if shape == "square":
            d.rounded_rectangle((0, 0, size - 1, size - 1), radius=8, fill=color + (255,))
        elif jitter:
            d.ellipse((2, 2, size - 3, size - 3), outline=color + (255,), width=5)
        else:
            d.ellipse((0, 0, size - 1, size - 1), fill=color + (255,))
        tc = color if jitter else (DARK if lum(color) > 120 else WHITE)
        t = text_img(str(n), "anton" if not jitter else "body", int(size * 0.62), tc + (255,))
        im.alpha_composite(t, ((size - t.width) // 2, (size - t.height) // 2))
    elif kind == "cross":
        bad = ST.bad
        if shape == "square":
            d.rounded_rectangle((0, 0, size - 1, size - 1), radius=8, fill=bad + (60,), outline=bad + (255,), width=4)
        elif not jitter:
            d.ellipse((0, 0, size - 1, size - 1), fill=bad + (50,), outline=bad + (255,), width=4)
        m = size * 0.3
        d.line((m, m, size - m, size - m), fill=bad + (255,), width=7)
        d.line((m, size - m, size - m, m), fill=bad + (255,), width=7)
    elif kind == "dot":
        r = size * 0.22
        if shape == "square":
            d.rectangle((size / 2 - r, size / 2 - r, size / 2 + r, size / 2 + r), fill=color + (255,))
        else:
            d.ellipse((size / 2 - r, size / 2 - r, size / 2 + r, size / 2 + r), fill=color + (255,))
    else:  # check
        g = ST.good
        if shape == "square":
            d.rounded_rectangle((0, 0, size - 1, size - 1), radius=8, fill=g + (50,), outline=g + (255,), width=4)
        elif not jitter:
            d.ellipse((0, 0, size - 1, size - 1), fill=g + (45,), outline=g + (255,), width=4)
        d.line((size * 0.24, size * 0.52, size * 0.43, size * 0.7, size * 0.78, size * 0.3), fill=g + (255,), width=7, joint="curve")
    return chalkify(im) if ST.fx == "chalk" else im


def title_img(txt, hl, size):
    if not hl:
        return fit_text(txt, "head", size, ST.text + (255,), tracking=ST.head_track)
    if ST.hl == "marker":
        t = fit_text(txt, "head", size, ST.text + (255,), tracking=ST.head_track)
        out = Image.new("RGBA", (t.width + 24, t.height + 16), (0, 0, 0, 0))
        d = ImageDraw.Draw(out)
        d.rectangle((0, int(t.height * 0.42), out.width, t.height + 10), fill=ST.marker + (170,))
        out.alpha_composite(t, (12, 4))
        return out
    if ST.hl == "box":
        t = fit_text(txt, "head", size, tuple(ST.box_text[:3]) + (255,), max_w=ST.maxw - 50, tracking=ST.head_track)
        out = rrect(t.width + 50, t.height + 34, ST.box_fill, radius=6)
        out.alpha_composite(t, (25, 17))
        return out
    return fit_text(txt, "head", size, ST.accents[0] + (255,), tracking=ST.head_track)


# ---------------------------------------------------------------- blocks
def enter(t, delay, dur=0.45):
    p = (t - delay) / dur
    return ease_out_cubic(p), (1 - ease_out_cubic(p)) * 70


class Block:
    h = 0
    delay = 0.0
    gap_after = 34

    def events(self):
        return []

    def end_time(self):
        return self.delay + 0.5

    def draw(self, f, y, t):
        raise NotImplementedError


class Img(Block):
    """An image with an entrance animation: up, pop, glitch, punch, drop, slide_l, reveal."""

    def __init__(self, img, delay, anim="up", event="pop", align=None):
        self.img, self.delay, self.anim, self.event = img, delay, anim, event
        self.align = align or "center"
        self.h = img.height
        self.left, self.cx = ST.left, ST.cx
        self.ghost = tinted(img, (60, 220, 255)) if anim == "glitch" else None
        self.rev = clamp(img.width / 1500, 0.3, 0.75)

    def events(self):
        if not self.event:
            return []
        ev = [(self.delay, self.event, {})]
        if self.anim == "glitch":
            ev.append((self.delay, "glitch", {}))
        if self.anim == "reveal":
            ev.append((self.delay, "typing", {"dur": self.rev}))
        if self.anim == "punch":
            ev.append((self.delay, "impact", {"g": 0.35}))
        return ev

    def end_time(self):
        return self.delay + (self.rev if self.anim == "reveal" else 0.5)

    def draw(self, f, y, t):
        g = t - self.delay
        if g < 0:
            return
        x = self.left if self.align == "left" else self.cx - self.img.width / 2
        cy = y + self.h / 2
        a = self.anim
        if a == "pop":
            pa = clamp(g / 0.2)
            sc = max(0.01, 0.55 + 0.45 * ease_out_back(g / 0.5))
            place(f, self.img, x + self.img.width / 2, cy, alpha=pa, scale=sc)
        elif a == "punch":
            p = ease_out_cubic(g / 0.28)
            sc = 1.7 - 0.7 * p
            shake = (1 - clamp(g / 0.35)) * 10
            rnd = random.Random(int(t * FPS))
            place(f, self.img, x + self.img.width / 2 + rnd.uniform(-shake, shake), cy + rnd.uniform(-shake, shake), alpha=clamp(g / 0.12), scale=sc)
        elif a == "drop":
            p = ease_out_back(g / 0.5, 2.2)
            place(f, self.img, x + self.img.width / 2, cy - 160 * (1 - p), alpha=clamp(g / 0.15))
        elif a == "slide_l":
            p = ease_out_cubic(g / 0.45)
            place_at(f, self.img, x - 260 * (1 - p), y, alpha=p)
        elif a == "reveal":
            p = clamp(g / self.rev)
            w = int(self.img.width * p)
            if w > 0:
                place_at(f, self.img.crop((0, 0, w, self.img.height)), x, y)
            if p < 1 and ST.name in ("terminal", "receipt"):
                cur = Image.new("RGBA", (max(8, self.h // 7), self.h), ST.text + (220,))
                place_at(f, cur, x + w + 6, y)
        elif a == "glitch" and g < 0.6:
            al, dy = enter(t, self.delay)
            rnd = random.Random(int(t * FPS))
            jx, jy = rnd.randint(-14, 14), rnd.randint(-6, 6)
            place_at(f, self.ghost, x + jx - 8, y + dy + jy, alpha=al * 0.7)
            place_at(f, self.img, x + jx + 6, y + dy, alpha=al)
        else:
            al, dy = enter(t, self.delay)
            place_at(f, self.img, x, y + dy, alpha=al)


class Spinner(Block):
    """TV with a buffering wheel (hook icon)."""

    def __init__(self, delay=0.0):
        self.delay = delay
        self.tv = ICONS["tv"](ST.accents[0], ST.text, ST.icon_body, 560, 320)
        self.h = self.tv.height
        self.dot = Image.new("RGBA", (24, 24), (0, 0, 0, 0))
        ImageDraw.Draw(self.dot).ellipse((0, 0, 23, 23), fill=WHITE + (255,))
        self.cx = ST.cx

    def events(self):
        return [(self.delay, "glitch", {})]

    def draw(self, f, y, t):
        a, dy = enter(t, self.delay)
        cy = y + self.h / 2 + dy
        place(f, self.tv, self.cx, cy, alpha=a)
        for k in range(12):
            ang = 2 * math.pi * k / 12
            ph = ((k - t * 14) % 12) / 12
            place(f, self.dot, self.cx + 66 * math.cos(ang), cy - 20 + 66 * math.sin(ang), alpha=a * (0.15 + 0.85 * ph), scale=0.6 + 0.4 * ph)


class Row(Block):
    """One checklist / steps row, drawn in the world's list style."""

    def __init__(self, text, delay, j, n, kind, color, value=None):
        self.delay, self.j = delay, j
        self.anim = ST.row_anim
        size = bsz(62 if n <= 3 else 56)
        s = ST.rows
        ink = ST.text
        self.left, self.cx = ST.left, ST.cx
        if s == "sticky":
            note = ST.notes[j % len(ST.notes)]
            prefix = {"num": f"{j + 1}. ", "cross": "X  ", "check": "✓ " if False else "", "dot": "• "}.get(kind, "")
            body = f"{prefix}{text}" + (f"  —  {value}" if value else "")
            lines = wrap(body, "body", size, ST.maxw - 80, 1)
            t = stack_lines(lines, "body", size, (34, 28, 22, 255), 1, gap=4)
            note_im = Image.new("RGBA", (ST.maxw - 20, t.height + 56), note + (255,))
            d = ImageDraw.Draw(note_im)
            d.rectangle((0, note_im.height - 10, note_im.width, note_im.height), fill=tuple(int(v * 0.9) for v in note) + (255,))
            note_im.alpha_composite(t, (40, 28))
            sh = Image.new("RGBA", (note_im.width + 30, note_im.height + 30), (0, 0, 0, 0))
            ImageDraw.Draw(sh).rectangle((18, 22, note_im.width + 12, note_im.height + 16), fill=(0, 0, 0, 90))
            sh = sh.filter(ImageFilter.GaussianBlur(8))
            sh.alpha_composite(note_im, (8, 6))
            pin_c = ST.accents[j % 3]
            ImageDraw.Draw(sh).ellipse((sh.width // 2 - 14, 0, sh.width // 2 + 14, 28), fill=pin_c + (255,))
            ang = random.Random(ST.seed + j).uniform(-2.2, 2.2)
            self.img = sh.rotate(ang, resample=Image.BICUBIC, expand=True)
        elif s in ("term", "receipt"):
            prefix = {"num": f"{j + 1:02d} " if s == "term" else f"{j + 1:>2}. ", "check": "[+] ", "cross": "[x] ", "dot": "> " if s == "term" else "-  "}.get(kind, "> ")
            pc = ST.bad if kind == "cross" else ST.accents[0]
            p_im = text_img(prefix, "body", size, pc + (255,), 0)
            v_im = text_img(value, "head", hsz(62), (color or ST.accents[0]) + (255,), 0) if value else None
            avail = ST.maxw - p_im.width - 18 - (v_im.width + 30 if v_im else 0)
            lines = wrap(text, "body", size, avail, 0)
            t = stack_lines(lines, "body", size, ink + (255,), 0, gap=4)
            hgt = max(t.height, p_im.height, v_im.height if v_im else 0)
            pw = p_im.width + 18
            im = Image.new("RGBA", (ST.maxw, hgt + 6), (0, 0, 0, 0))
            im.alpha_composite(p_im, (0, (min(hgt, t.height) - p_im.height) // 2 if t.height < 2 * p_im.height else 4))
            im.alpha_composite(t, (pw, 0))
            if v_im:
                im.alpha_composite(v_im, (ST.maxw - v_im.width, (hgt - v_im.height) // 2))
                if s == "receipt":
                    d = ImageDraw.Draw(im)
                    lw = p_im.width + 18 + text_img(lines[-1], "body", size, ink, 0).width + 16
                    for x in range(lw, ST.maxw - v_im.width - 12, 16):
                        d.ellipse((x, hgt - 16, x + 5, hgt - 11), fill=ink + (140,))
            self.img = im
        else:
            badge = make_badge(kind, color, j + 1)
            pad = (26, 20) if s in ("card", "glass", "news", "outline", "bubble") else (0, 0)
            inner_w = ST.maxw - pad[0] * 2 - (16 if s == "news" else 0)
            v_im = fit_text(value, "head", hsz(56), color + (255,), max_w=int(inner_w * 0.42), tracking=2) if value else None
            bw = (badge.width + 22) if badge is not None else 0
            avail = inner_w - bw - ((v_im.width + 26) if v_im else 0)
            while True:
                lines = wrap(text, "body", size, avail, ST.body_track)
                t = stack_lines(lines, "body", size, ink + (255,), ST.body_track, gap=6)
                if t.width <= avail or size <= 28:
                    break
                size -= 3
            hgt = max(badge.height if badge is not None else 0, t.height, v_im.height if v_im else 0)
            if s == "bubble":
                mine = (j % 2 == 1) and not v_im          # alternate sides like a chat
                fill = (ST.accents[0] + (255,)) if mine else ST.bubble
                if mine:
                    t = stack_lines(lines, "body", size, tuple(ST.on_accent) + (255,), ST.body_track, gap=6)
                content_w = bw + t.width + ((v_im.width + 26) if v_im else 0)
                width = int(min(ST.maxw, content_w + pad[0] * 2))
                bh_ = hgt + pad[1] * 2
                im = Image.new("RGBA", (width, bh_ + 18), (0, 0, 0, 0))
                d = ImageDraw.Draw(im)
                d.rounded_rectangle((0, 0, width - 1, bh_), radius=36, fill=fill)
                if mine:
                    d.polygon([(width - 18, bh_ - 20), (width - 52, bh_ - 4), (width - 6, bh_ + 16)], fill=fill)
                else:
                    d.polygon([(18, bh_ - 20), (52, bh_ - 4), (6, bh_ + 16)], fill=fill)
                x = pad[0]
                if badge is not None:
                    im.alpha_composite(badge, (x, pad[1] + (hgt - badge.height) // 2))
                    x += bw
                im.alpha_composite(t, (x, pad[1] + (hgt - t.height) // 2))
                if v_im:
                    im.alpha_composite(v_im, (width - pad[0] - v_im.width, pad[1] + (hgt - v_im.height) // 2))
                if mine:
                    self.offset_right = ST.maxw - width
                self.img = im
            else:
                width = ST.maxw
                im = Image.new("RGBA", (width, hgt + pad[1] * 2), (0, 0, 0, 0))
                d = ImageDraw.Draw(im)
                x0 = pad[0]
                if s in ("card", "glass"):
                    d.rounded_rectangle((0, 0, width - 1, im.height - 1), radius=26 if ST.corner == "round" else 8, fill=ST.panel,
                                        outline=ST.line if s == "glass" else None, width=2 if s == "glass" else 0)
                elif s == "news":
                    d.rectangle((0, 0, width - 1, im.height - 1), fill=ST.panel)
                    d.rectangle((0, 0, 10, im.height - 1), fill=ST.accents[j % 3] + (255,))
                    x0 += 16
                elif s == "outline":
                    d.rectangle((0, 0, width - 1, im.height - 1), outline=ST.line, width=3)
                    for (cx_, cy_) in ((0, 0), (width - 1, 0), (0, im.height - 1), (width - 1, im.height - 1)):
                        d.rectangle((cx_ - 5, cy_ - 5, cx_ + 5, cy_ + 5), fill=ST.text + (255,))
                if badge is not None:
                    im.alpha_composite(badge, (x0, pad[1] + (hgt - badge.height) // 2))
                im.alpha_composite(t, (x0 + bw, pad[1] + (hgt - t.height) // 2))
                if v_im:
                    im.alpha_composite(v_im, (width - pad[0] - v_im.width, pad[1] + (hgt - v_im.height) // 2))
                self.img = im
        self.h = self.img.height
        self.gap_after = 22 if s in ("card", "glass", "news", "outline", "bubble") else (6 if s == "sticky" else 30)
        self.rev = clamp(self.img.width / 1600, 0.3, 0.6)
        self.off = getattr(self, "offset_right", 0)

    def events(self):
        ev = [(self.delay, "item", {"i": self.j})]
        if self.anim == "reveal":
            ev.append((self.delay, "typing", {"dur": self.rev}))
        return ev

    def end_time(self):
        return self.delay + (self.rev if self.anim == "reveal" else 0.4)

    def draw(self, f, y, t):
        g = t - self.delay
        if g < 0:
            return
        x = self.left + self.off
        if self.anim == "pop":
            pa = clamp(g / 0.18)
            sc = max(0.01, 0.6 + 0.4 * ease_out_back(g / 0.45))
            place(f, self.img, x + self.img.width / 2, y + self.h / 2, alpha=pa, scale=sc)
        elif self.anim == "slide":
            p = ease_out_cubic(g / 0.4)
            place_at(f, self.img, x - 200 * (1 - p), y, alpha=p)
        elif self.anim == "reveal":
            p = clamp(g / self.rev)
            w = int(self.img.width * p)
            if w > 0:
                place_at(f, self.img.crop((0, 0, w, self.img.height)), x, y)
        else:
            a, dy = enter(t, self.delay, 0.4)
            place_at(f, self.img, x, y + dy, alpha=a)


class BarRow(Block):
    def __init__(self, label, value, unit, color, vmax, delay, fmt="{:g}"):
        self.label = text_img(label, "body", bsz(56), ST.text + (255,), ST.body_track + 2)
        self.value, self.unit, self.color, self.vmax, self.delay, self.fmt = value, unit, color, vmax, delay, fmt
        self.bh = {"thin": 22, "square": 56, "round": 64}[ST.bar]
        self.maxw, self.left, self.right = ST.maxw, ST.left, ST.right
        self.track = Image.new("RGBA", (self.maxw, self.bh), (0, 0, 0, 0))
        self.radius = self.bh // 2 if ST.bar == "round" else 2
        ImageDraw.Draw(self.track).rounded_rectangle((0, 0, self.maxw - 1, self.bh - 1), radius=self.radius, fill=ST.panel if ST.bar != "thin" else ST.line)
        self.vsize, self.vfont = hsz(70), fpath("head")
        self.h = 92 + self.bh
        self.gap_after = 40
        self.chalk = ST.fx == "chalk"

    def events(self):
        return [(self.delay, "item", {}), (self.delay + 0.1, "grow", {"dur": 0.7}), (self.delay + 0.8, "done", {})]

    def end_time(self):
        return self.delay + 0.9

    def draw(self, f, y, t):
        a, dy = enter(t, self.delay)
        yy = y + dy
        place_at(f, self.label, self.left, yy + 46 - self.label.height / 2, a)
        place_at(f, self.track, self.left, yy + 92, a)
        g = ease_out_cubic((t - self.delay - 0.1) / 0.7)
        if g > 0:
            w = max(self.bh, int(self.maxw * self.value / self.vmax * g))
            fill = Image.new("RGBA", (w, self.bh), (0, 0, 0, 0))
            ImageDraw.Draw(fill).rounded_rectangle((0, 0, w - 1, self.bh - 1), radius=self.radius, fill=self.color + (255,))
            if self.chalk:
                fill = chalkify(fill)
            place_at(f, fill, self.left, yy + 92, a)
        shown = self.value * g if g > 0 else 0
        val = text_img(f"{self.fmt.format(round(shown, 2))} {self.unit}".strip(), self.vfont, self.vsize, self.color + (255,), 2)
        place_at(f, val, self.right - val.width, yy + 46 - val.height / 2, a)


class Counter(Block):
    def __init__(self, target, prefix, suffix, color, delay, size=200, dur=0.9, fmt="{:,.0f}"):
        self.target, self.prefix, self.suffix, self.color, self.delay, self.dur, self.fmt = target, prefix, suffix, color, delay, dur, fmt
        self.size, self.font, self.cx = hsz(size), fpath("head"), ST.cx
        sample = self._img(target)
        while sample.width > ST.maxw and self.size > 60:
            self.size -= 8
            sample = self._img(target)
        self.h = sample.height

    def _img(self, v):
        return text_img(f"{self.prefix}{self.fmt.format(v)}{self.suffix}", self.font, self.size, self.color + (255,), 4)

    def events(self):
        return [(self.delay, "item", {}), (self.delay, "count", {"dur": self.dur}), (self.delay + self.dur, "done", {})]

    def end_time(self):
        return self.delay + self.dur

    def draw(self, f, y, t):
        a, dy = enter(t, self.delay)
        v = self.target * ease_out_cubic((t - self.delay) / self.dur)
        place(f, self._img(v), self.cx, y + self.h / 2 + dy, alpha=a)


class Myth(Block):
    def __init__(self, text, delay):
        self.delay = delay
        self.tag = label_img("MYTH", ST.bad)
        size = hsz(78)
        lines = wrap(text, "head", size, ST.maxw, ST.head_track)
        self.text = stack_lines(lines, "head", size, ST.text + (200,), ST.head_track, gap=10, align="center")
        self.h = self.tag.height + 24 + self.text.height
        self.cx, self.bad = ST.cx, ST.bad
        self.strike = 1.0

    def events(self):
        return [(self.delay, "item", {}), (self.delay + self.strike, "buzz", {})]

    def end_time(self):
        return self.delay + self.strike + 0.4

    def draw(self, f, y, t):
        a, dy = enter(t, self.delay)
        yy = y + dy
        place(f, self.tag, self.cx, yy + self.tag.height / 2, alpha=a)
        ty = yy + self.tag.height + 24
        place(f, self.text, self.cx, ty + self.text.height / 2, alpha=a * (1 - 0.45 * clamp((t - self.delay - self.strike) / 0.3)))
        s = ease_out_cubic((t - self.delay - self.strike) / 0.35)
        if s > 0:
            x0 = self.cx - self.text.width / 2 - 10
            line = Image.new("RGBA", (max(1, int((self.text.width + 20) * s)), 12), self.bad + (255,))
            place_at(f, line, x0, ty + self.text.height / 2 - 6, a)


class Fact(Block):
    def __init__(self, text, delay):
        self.delay = delay
        self.tag = label_img("FACT", ST.good)
        size = hsz(84)
        lines = wrap(text, "head", size, ST.maxw, ST.head_track)
        self.text = stack_lines(lines, "head", size, ST.accents[0] + (255,), ST.head_track, gap=10, align="center")
        self.h = self.tag.height + 24 + self.text.height
        self.cx = ST.cx

    def events(self):
        return [(self.delay, "good", {})]

    def draw(self, f, y, t):
        pa = clamp((t - self.delay) / 0.2)
        sc = max(0.01, 0.6 + 0.4 * ease_out_back((t - self.delay) / 0.5))
        place(f, self.tag, self.cx, y + self.tag.height / 2, alpha=pa, scale=sc)
        place(f, self.text, self.cx, y + self.tag.height + 24 + self.text.height / 2, alpha=pa, scale=sc)


class Compare(Block):
    def __init__(self, left, right, delay, colors, winner=None):
        self.delay = delay
        col_w = (ST.maxw - 36) // 2
        self.cols = []
        size = bsz(50)
        for k, side in enumerate((left, right)):
            color = colors[k]
            head = label_img(side["name"], color)
            if head.width > col_w:
                head = head.resize((col_w, int(head.height * col_w / head.width)), Image.LANCZOS)
            items = []
            for it in side["items"]:
                lines = wrap(it, "body", size, col_w - 76, ST.body_track)
                items.append(stack_lines(lines, "body", size, ST.text + (255,), ST.body_track, gap=4))
            self.cols.append((head, items, color))
        self.col_w, self.left = col_w, ST.left
        self.dot = {c: make_badge("dot", c, 0, 36) or badge_dot(c) for c in colors}
        self.winner = winner
        self.panel, self.line, self.corner = ST.panel, ST.line, ST.corner
        hs = [head.height + 30 + sum(i.height + 26 for i in items) for head, items, _ in self.cols]
        self.h = max(hs)
        self.heads = [delay, delay + 0.5 + 0.5 * len(self.cols[0][1])]
        self.steps = [0.5, 0.5]

    def item_delay(self, k, j):
        return self.heads[k] + 0.5 + j * self.steps[k]

    def events(self):
        ev = []
        for k, (_, items, _) in enumerate(self.cols):
            ev.append((self.heads[k], "item", {"i": k * 3}))
            for j in range(len(items)):
                ev.append((self.item_delay(k, j), "item", {"i": k * 3 + j + 1}))
        return ev

    def end_time(self):
        return self.item_delay(1, len(self.cols[1][1]) - 1) + 0.4

    def draw(self, f, y, t):
        for k, (head, items, color) in enumerate(self.cols):
            x0 = self.left + k * (self.col_w + 36)
            hd = self.heads[k]
            a, dy = enter(t, hd)
            if a > 0.01:
                box = Image.new("RGBA", (self.col_w, self.h + 40), (0, 0, 0, 0))
                win = self.winner is not None and k == self.winner and t > self.end_time()
                ImageDraw.Draw(box).rounded_rectangle((0, 0, self.col_w - 1, self.h + 39), radius=28 if self.corner == "round" else 6,
                                                     fill=self.panel, outline=(color + (255,)) if win else self.line, width=6 if win else 2)
                place_at(f, box, x0, y - 20 + dy, a)
            place_at(f, head, x0 + (self.col_w - head.width) / 2, y + dy, a)
            yy = y + head.height + 30
            for j, it in enumerate(items):
                a2, dy2 = enter(t, self.item_delay(k, j), 0.4)
                place_at(f, self.dot[color], x0 + 16, yy + dy2 + 4, a2)
                place_at(f, it, x0 + 60, yy + dy2, a2)
                yy += it.height + 26


def badge_dot(c):
    im, d = _cv(36, 36)
    d.ellipse((10, 10, 26, 26), fill=c + (255,))
    return im


class Flow(Block):
    """Vertical chain of nodes joined by arrows."""

    def __init__(self, nodes, delay, colors):
        self.delay = delay
        self.nodes = []
        size = hsz(58)
        for k, n in enumerate(nodes):
            c = colors[k % len(colors)]
            node = pill(n, "head", size, ST.node_fill, ST.text + (255,), pad=(44, 20), border=c + (255,), dot=c + (255,), tracking=ST.head_track,
                        radius=None if ST.corner == "round" else 6)
            if node.width > ST.maxw:
                node = node.resize((ST.maxw, int(node.height * ST.maxw / node.width)), Image.LANCZOS)
            self.nodes.append(node)
        self.arrow = Image.new("RGBA", (40, 56), (0, 0, 0, 0))
        d = ImageDraw.Draw(self.arrow)
        d.rectangle((16, 0, 24, 34), fill=ST.text + (160,))
        d.polygon([(4, 30), (36, 30), (20, 54)], fill=ST.text + (160,))
        self.h = sum(n.height for n in self.nodes) + (len(self.nodes) - 1) * 70
        self.cx = ST.cx
        self.at = [delay + k * 0.5 for k in range(len(nodes))]

    def events(self):
        return [(d, "item", {"i": k}) for k, d in enumerate(self.at)]

    def end_time(self):
        return self.at[-1] + 0.5

    def draw(self, f, y, t):
        yy = y
        for k, n in enumerate(self.nodes):
            d = self.at[k]
            pa = clamp((t - d) / 0.2)
            sc = max(0.01, 0.6 + 0.4 * ease_out_back((t - d) / 0.4))
            place(f, n, self.cx, yy + n.height / 2, alpha=pa, scale=sc)
            yy += n.height
            if k < len(self.nodes) - 1:
                place(f, self.arrow, self.cx, yy + 35, alpha=clamp((t - d - 0.25) / 0.2))
                yy += 70


class IconBlock(Block):
    def __init__(self, img, delay, anim="pop"):
        self.img, self.delay, self.anim = img, delay, anim
        self.h = img.height
        self.cx = ST.cx

    def events(self):
        return [(self.delay, "impact", {"g": 0.5})]

    def draw(self, f, y, t):
        g = t - self.delay
        if self.anim == "drop":
            p = ease_out_back(g / 0.55, 2.0)
            place(f, self.img, self.cx, y + self.h / 2 - 200 * (1 - p), alpha=clamp(g / 0.15))
            return
        if self.anim == "spin":
            p = ease_out_cubic(g / 0.6)
            place(f, self.img.rotate((1 - p) * 90, resample=Image.BILINEAR, expand=False), self.cx, y + self.h / 2, alpha=clamp(g / 0.2), scale=0.6 + 0.4 * p)
            return
        pa = clamp(g / 0.25)
        sc = max(0.01, 0.6 + 0.4 * ease_out_back(g / 0.55))
        bob = 6 * math.sin(t * 3)
        place(f, self.img, self.cx, y + self.h / 2 + bob, alpha=pa, scale=sc)


class Pulse(Img):
    """CTA pill that bumps on every beat once it has appeared."""

    def draw(self, f, y, t):
        a, dy = enter(t, self.delay)
        start = self.delay + 0.5
        sc = 1 + 0.045 * math.exp(-((t - start) % BEAT) * 9) if t >= start else 1
        place(f, self.img, self.cx, y + self.h / 2 + dy, alpha=a, scale=sc)


# ---------------------------------------------------------------- scenes
class Scene:
    def __init__(self, blocks, kind, final=False, bars=None, talk=None, tail=0.3):
        self.blocks, self.kind, self.final = blocks, kind, final
        end = max([b.end_time() for b in blocks] + [0.5])
        if talk:                                           # with a voice-over: as long as the speech, in whole seconds
            bars = max(2, math.ceil(max(end + 0.7, talk + tail))) / BAR
        need = end + 2.6                                   # time to read before moving on
        self.bars = bars or max(2, math.ceil(need / BAR))
        self.dur = self.bars * BAR
        total = sum(b.h for b in blocks) + sum(b.gap_after for b in blocks[:-1])
        avail = ST.bottom - ST.top
        y = ST.top + max(0, (avail - total) / 2)
        self.tops = []
        for b in blocks:
            self.tops.append(y)
            y += b.h + b.gap_after
        self.overflow = total > avail
        self.trans, self.clip = ST.trans, ST.clip

    def events(self, start):
        ev = [(start, "scene", {"kind": self.kind})]
        for b in self.blocks:
            ev += [(start + d, k, p) for d, k, p in b.events()]
        return ev

    def _draw_blocks(self, f, t):
        for b, y in zip(self.blocks, self.tops):
            b.draw(f, y, t)

    def draw(self, f, t):
        tw = 0.3
        p = (t - (self.dur - tw)) / tw
        if self.final or p <= 0 or self.trans == "cut":
            self._draw_blocks(f, t)
            return
        e = ease_in_cubic(p)
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        self._draw_blocks(layer, t)
        tr = self.trans
        if tr == "slide":
            out, dx, dy, a = layer, -int(W * 0.7 * e), 0, 1 - e
        elif tr == "scroll":
            out, dx, dy, a = layer, 0, -int(520 * e), 1 - 0.8 * e
        elif tr == "wipe":
            ImageDraw.Draw(layer).rectangle((0, 0, int(W * e), H), fill=(0, 0, 0, 0))
            out, dx, dy, a = layer, 0, 0, 1.0
        elif tr == "zoom":
            s = 1 + 0.14 * e
            out = layer.resize((int(W * s), int(H * s)), Image.BILINEAR)
            dx, dy, a = -(out.width - W) // 2, -(out.height - H) // 2, 1 - e
        else:  # fade
            out, dx, dy, a = layer, 0, -int(50 * e), 1 - e
        out = with_alpha(out, a)
        if self.clip:
            x0, y0, x1, y1 = self.clip
            canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            canvas.paste(out, (dx, dy), out)
            region = canvas.crop((x0, y0, x1, y1))
            f.alpha_composite(region, (x0, y0))
        else:
            canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            canvas.paste(out, (dx, dy), out)
            f.alpha_composite(canvas)


def _title_lines(spec_lines, size, start=0.0, step=0.25, anim=None, glitch=False):
    blocks = []
    anim = anim or ST.title_anim
    for k, line in enumerate(spec_lines):
        txt, hl = (line[1:], True) if line.startswith("*") else (line, False)
        im = title_img(txt, hl, hsz(size))
        a = "glitch" if (glitch and hl and anim in ("up", "glitch")) else anim
        blocks.append(Img(im, start + k * step, anim=a, event="item", align=ST.align))
        blocks[-1].gap_after = 14 if ST.hl != "box" else 18
    return blocks


def _tag(text, delay):
    b = Img(tag_img(text), delay, anim="up" if ST.title_anim not in ("slide_l", "drop") else ST.title_anim, event="item", align=ST.align)
    b.gap_after = 28
    return b


def paper_note(img):
    """Small text on a taped paper card (for busy backgrounds such as cork)."""
    card = Image.new("RGBA", (img.width + 56, img.height + 40), (0, 0, 0, 0))
    d = ImageDraw.Draw(card)
    d.rectangle((0, 6, card.width - 1, card.height - 1), fill=(250, 248, 240, 255))
    card.alpha_composite(img, (28, 6 + (card.height - 6 - img.height) // 2))
    d.rectangle((card.width // 2 - 46, 0, card.width // 2 + 46, 20), fill=(255, 255, 255, 150))
    return card


def _sub(lines, delay, step=0.125, size=56):
    out, k = [], 0
    s = bsz(size)
    if getattr(ST, "sub_card", False):
        parts = [p for l in lines for p in wrap(l, "body", s, ST.maxw - 60, ST.body_track + 1)]
        img = paper_note(stack_lines(parts, "body", s, (34, 28, 22, 255), ST.body_track + 1, gap=6, align="center"))
        b = Img(img, delay, event=None, align=ST.align)
        b.gap_after = 10
        return [b]
    for l in lines:
        for part in wrap(l, "body", s, ST.maxw, ST.body_track + 2):
            b = Img(text_img(part, "body", s, ST.dim, ST.body_track + 2), delay + k * step, event=None, align=ST.align)
            b.gap_after = 10
            out.append(b)
            k += 1
    return out


def follow_voice(blocks, spec):
    """Show each line when the voice-over says it. spec["_at"] holds the start of every spoken part."""
    at, k = spec["_at"], spec["type"]
    on = [max(0.0, a - 0.1) for a in at]                   # on screen just before the words

    def move(bs, start):
        if bs:
            shift = start - bs[0].delay
            for b in bs:
                b.delay += shift

    if k in ("checklist", "steps", "bars"):
        rows = [b for b in blocks if isinstance(b, (Row, BarRow))]
        for j, b in enumerate(rows):
            b.delay = on[1 + j]
        rest = blocks[blocks.index(rows[-1]) + 1:]
        move(rest, on[1 + len(rows)] if len(on) > 1 + len(rows) else rows[-1].delay + 0.75)
    elif k == "flow":
        n = next(i for i, b in enumerate(blocks) if isinstance(b, Flow))
        m = len(blocks[n].nodes)
        blocks[n].at = on[1:1 + m]
        move(blocks[n + 1:], on[1 + m] if len(on) > 1 + m else blocks[n].end_time() + 0.25)
    elif k == "mythfact":
        blocks[0].strike = max(1.0, on[1] - 0.45)
        blocks[1].delay = on[1]
        move(blocks[2:], on[2] if len(on) > 2 else on[1] + 0.75)
    elif k == "compare":
        n = next(i for i, b in enumerate(blocks) if isinstance(b, Compare))
        c = blocks[n]
        c.heads = [on[1], on[2]]
        c.steps = [clamp((b - a - 0.7) / len(col[1]), 0.3, 1.1) for a, b, col in zip(on[1:3], on[2:4], c.cols)]
        move(blocks[n + 1:], on[3])
    elif k == "stat":
        n = next(i for i, b in enumerate(blocks) if isinstance(b, Counter) or getattr(b, "event", None) == "big")
        move(blocks[n + 1:], max(on[1], blocks[n].end_time()))
    elif k == "hook" and spec.get("sub") and len(on) > 1:
        n = 1 + len(spec["lines"]) if spec.get("icon") else len(spec["lines"])
        move(blocks[n:], on[1])
    elif k == "offer" and spec.get("short"):
        move(blocks[1:3], max(on[0], 0.1))                 # TRY CENLIX / FREE FOR 24 HOURS
        move(blocks[3:], on[1])                            # the site, then the small print
    elif k == "offer":
        n = 1 + len(spec.get("lines", ["", ""]))
        move(blocks[n:n + 2], max(on[1], 1.0))             # TRY CENLIX / FREE FOR 24 HOURS
        move(blocks[n + 2:], max(on[2], blocks[n + 1].delay + 0.3))   # the site, then the small print
    return blocks


def build_scene(spec: dict, final=False, idx=0) -> Scene:
    sc = _build_scene(spec, final, idx)
    if not spec.get("_talk"):
        return sc
    return Scene(follow_voice(sc.blocks, spec), sc.kind, final=final, talk=spec["_talk"],
                 tail=0.3 if not final else 0.5 if spec.get("short") else 0.9)


def _build_scene(spec: dict, final=False, idx=0) -> Scene:
    k = spec["type"]
    A = ST.accents[0]
    if k == "hook":
        blocks = []
        ic = spec.get("icon")
        if ic == "spinner":
            blocks.append(Spinner(0.0))
        elif ic in ICONS:
            blocks.append(IconBlock(icon(ic, 0.9 if ic in ("tv", "epg", "devices") else 1.0), 0.0,
                                    anim="drop" if ST.hook == "drop" else ("spin" if ST.hook == "punch" else "pop")))
        if blocks:
            blocks[-1].gap_after = 46
        hook_anim = "glitch" if (spec.get("glitch") and ST.hook in ("up", "glitch")) else ST.hook
        blocks += _title_lines(spec["lines"], spec.get("size", 150), start=0.0, step=0.25, anim=hook_anim, glitch=spec.get("glitch", False))
        if spec.get("sub"):
            blocks[-1].gap_after = 40
            blocks += _sub(spec["sub"], 0.25 * len(spec["lines"]) + 1.0)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k in ("checklist", "steps"):
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), spec.get("size", 100), start=0.125, step=0.125)
        if blocks:
            blocks[-1].gap_after = 46
        style = spec.get("style", "num" if k == "steps" else "check")
        n = len(spec["items"])
        for j, it in enumerate(spec["items"]):
            text, value = (it["t"], it.get("v")) if isinstance(it, dict) else (it, None)
            color = ST.accents[j % 3] if style == "num" else (ST.good if style == "check" else A)
            blocks.append(Row(text, 1.0 + j * 0.5 * spec.get("pace", 1), j, n, style, color, value=value))
        if spec.get("note"):
            blocks[-1].gap_after = 36
            blocks += _sub([spec["note"]], blocks[-1].delay + 0.75, size=44)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "bars":
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), spec.get("size", 96), start=0.125, step=0.125)
        blocks[-1].gap_after = 46
        vmax = spec.get("max") or max(r["value"] for r in spec["rows"])
        for j, r in enumerate(spec["rows"]):
            blocks.append(BarRow(r["label"], r["value"], r.get("unit", ""), ST.accents[j % 3], vmax, 0.75 + j * 1.0, fmt=r.get("fmt", "{:g}")))
        if spec.get("source"):
            blocks[-1].gap_after = 26
            blocks += _sub([spec["source"]], blocks[-1].delay + 1.0, size=36)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "stat":
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), spec.get("size", 100), start=0.125, step=0.125)
        if spec.get("count") is not None:
            blocks.append(Counter(spec["count"], spec.get("prefix", ""), spec.get("suffix", ""), A, 0.5 + 0.125 * len(spec.get("title", [])),
                                  size=spec.get("big_size", 200), fmt=spec.get("fmt", "{:,.0f}")))
        else:
            big = title_img(spec["big"], True, hsz(spec.get("big_size", 190)))
            blocks.append(Img(big, 0.5 + 0.125 * len(spec.get("title", [])), anim="punch" if ST.hook == "punch" else "pop", event="big", align=ST.align))
        blocks[-1].gap_after = 40
        blocks += _sub(spec.get("lines", []), blocks[-1].end_time() + 0.25, step=0.25)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "mythfact":
        blocks = [Myth(spec["myth"], 0.0)]
        blocks[-1].gap_after = 70
        blocks.append(Fact(spec["fact"], 2.0))
        if spec.get("note"):
            blocks[-1].gap_after = 40
            blocks += _sub([spec["note"]], 2.75, size=46)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "compare":
        blocks = _title_lines(spec.get("title", []), spec.get("size", 96), start=0.0, step=0.125)
        blocks[-1].gap_after = 60
        blocks.append(Compare(spec["left"], spec["right"], 0.5, [ST.accents[1], A], winner=spec.get("winner")))
        if spec.get("verdict"):
            blocks[-1].gap_after = 56
            v = fit_text(spec["verdict"], "head", hsz(64), A + (255,), tracking=ST.head_track)
            blocks.append(Img(v, blocks[-1].end_time() + 0.25, anim="pop", event="good", align=ST.align))
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "flow":
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), spec.get("size", 96), start=0.125, step=0.125)
        blocks[-1].gap_after = 46
        blocks.append(Flow(spec["nodes"], 0.75, ST.accents))
        if spec.get("note"):
            blocks[-1].gap_after = 40
            blocks += _sub([spec["note"]], blocks[-1].end_time() + 0.25, size=46)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "offer":
        mark = Img(icon_mark(int(120 * ST.k)), 0.0, anim="pop", event=None)
        mark.gap_after = 30
        lines = spec.get("lines", ["THE REAL TEST?", "*YOUR OWN TV."])
        short = spec.get("short")                          # about 5 s: straight to the trial and the site, no opening line
        blocks = [mark]
        if not short:
            blocks += _title_lines(lines, 130, start=0.0, step=0.5, anim="up" if ST.title_anim == "reveal" else None)
            blocks[-1].gap_after = 44
        b1 = Img(fit_text("TRY CENLIX", "head", hsz(118), ST.text + (255,), tracking=ST.head_track), 1.5, event="item"); b1.gap_after = 12
        b2 = Img(fit_text("FREE FOR 24 HOURS", "head", hsz(110), ST.good + (255,), tracking=ST.head_track), 1.75, event="item"); b2.gap_after = 40
        cta = Pulse(pill("CENLIXIPTV.COM", "anton", int(84 * ST.k), ORANGE + (255,), DARK, pad=(64, 30), tracking=3,
                         radius=None if ST.corner == "round" else 10), 2.25, event="chime")
        cta.gap_after = 28
        small = ["NO PAYMENT NEEDED  ·  REQUEST ON WHATSAPP"] + ([spec["note2"]] if spec.get("note2") else [])
        if getattr(ST, "sub_card", False):
            n1 = Img(paper_note(stack([fit_text(s_, "body", bsz(38), (34, 28, 22, 255), max_w=ST.maxw - 80, tracking=2) for s_ in small], 6, "center")),
                     2.5, event=None)
            blocks += [b1, b2, cta, n1]
        else:
            n1 = Img(fit_text(small[0], "body", bsz(38), ST.dim, tracking=3), 2.5, event=None); n1.gap_after = 12
            blocks += [b1, b2, cta, n1]
            if len(small) > 1:
                blocks.append(Img(fit_text(small[1], "body", bsz(38), ST.dim, tracking=3), 2.75, event=None))
        if short:
            for b in blocks[1:]:
                b.delay -= 1.3
        return Scene(blocks, k, final=True, bars=spec.get("bars", 2.5 if short else 3))

    raise ValueError(f"unknown scene type: {k}")


# ---------------------------------------------------------------- build / check / render
def world_for(short: dict, seed: int) -> str:
    return short.get("style") or WORLD_ORDER[seed % len(WORLD_ORDER)]


def build(short: dict, seed: int):
    global ST
    ST = WORLDS[world_for(short, seed)](seed)
    if isinstance(ST, News):
        is_news = short.get("angle") == "trend"
        ST.set_ticker(f"{short['title'].replace('#shorts', '').strip()}   •   FREE 24-HOUR TRIAL AT CENLIXIPTV.COM", "NEWS" if is_news else "HEADS UP")
    specs = list(short["scenes"])
    if specs[-1]["type"] != "offer":
        specs.append({"type": "offer"})
    scenes = []
    for i, s in enumerate(specs):
        final = i == len(specs) - 1
        ST.scene_colors(i, len(specs), final)
        sc = None
        for k in (1.0, 0.92, 0.85, 0.78, 0.7, 0.62):
            ST.k = k
            sc = build_scene(s, final=final, idx=i)
            if not sc.overflow:
                break
        scenes.append(sc)
    ST.k = 1.0
    starts, t = [], 0.0
    for s in scenes:
        starts.append(t)
        t += s.dur
    return ST, scenes, starts, t


def check(short: dict, seed: int):
    """Return a list of layout problems (text overflowing the content area) and the length."""
    _, scenes, _, total = build(short, seed)
    issues = [f"scene {i + 1} ({s.kind}) is too tall" for i, s in enumerate(scenes) if s.overflow]
    if not 20 <= total <= 40:
        issues.append(f"length {total:.0f}s is outside 20-40 s")
    return issues, total


def frame(style, scenes, starts, t):
    idx = 0
    for k, s in enumerate(starts):
        if t >= s - 0.001:
            idx = k
    ts = t - starts[idx]
    f = style.base(idx).copy()
    if style.per_scene and idx > 0 and ts < 0.3:
        p = ease_out_cubic(ts / 0.3)
        f = style.base(idx - 1).copy()
        w = int(W * p)
        if w > 0:
            f.paste(style.base(idx).crop((0, 0, w, H)), (0, 0))
    style.under(f, t, idx)
    scenes[idx].draw(f, ts)
    style.over(f, t, idx, ts)
    return f.convert("RGB")


def stills(short: dict, seed: int, out_dir: str):
    """Save one still near the end of each scene (fast preview without rendering video)."""
    style, scenes, starts, total = build(short, seed)
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for k, (s, sc) in enumerate(zip(starts, scenes)):
        p = os.path.join(out_dir, f"scene{k + 1}.png")
        frame(style, scenes, starts, s + sc.dur - 0.45).save(p)
        paths.append(p)
    return paths, style.name, total


def render(short: dict, out_path: str, seed: int, preview_dir: str | None = None):
    style, scenes, starts, total = build(short, seed)
    n = int(round(total * FPS))
    writer = imageio_ffmpeg.write_frames(
        out_path, (W, H), fps=FPS, codec="libx264", pix_fmt_in="rgb24", pix_fmt_out="yuv420p", macro_block_size=8,
        output_params=["-crf", "18", "-preset", "medium", "-profile:v", "high", "-movflags", "+faststart",
                       "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709"],
    )
    writer.send(None)
    preview_frames = {}
    if preview_dir:
        for s, sc in zip(starts, scenes):
            preview_frames[int((s + sc.dur - 0.45) * FPS)] = len(preview_frames)
    for i in range(n):
        fr = frame(style, scenes, starts, i / FPS)
        if i in preview_frames:
            fr.save(os.path.join(preview_dir, f"scene{preview_frames[i] + 1}.png"))
        writer.send(np.asarray(fr).tobytes())
    writer.close()
    events = []
    for s, sc in zip(starts, scenes):
        events += sc.events(s)
    return {"duration": total, "scene_starts": starts, "scene_kinds": [s.kind for s in scenes],
            "events": sorted(events, key=lambda e: e[0]), "style": style.name, "music": style.music}
