"""Template video engine for CENLIX Shorts (1080x1920, 30 fps, 120 BPM grid).

A Short is a list of scenes from content/queue.json. Each scene is built from blocks
(text, checklist rows, bars, counters...) stacked vertically in the safe area, animated
on a beat grid. render() writes a silent MP4 and returns the timed events that
audio.py turns into music and sound effects.
"""
from __future__ import annotations

import math
import os
import random

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
BEAT, BAR = 0.5, 2.0
ORANGE, PURPLE, GREEN = (255, 74, 39), (167, 122, 255), (200, 243, 74)
RED, WHITE, BG = (255, 82, 82), (245, 245, 242), (14, 14, 16)
DIM = WHITE + (180,)
SAFE_TOP, SAFE_BOTTOM = 300, 1470          # Shorts overlay title/buttons outside this band
LEFT, RIGHT = 120, 960                      # keep clear of the right-hand buttons
MAX_W = RIGHT - LEFT

ASSETS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
ANTON = os.path.join(ASSETS, "Anton-Regular.ttf")
BARLOW = os.path.join(ASSETS, "BarlowCondensed-Bold.ttf")
_fonts: dict = {}


def font(path, size):
    key = (path, size)
    if key not in _fonts:
        _fonts[key] = ImageFont.truetype(path, size)
    return _fonts[key]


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


# ---------------------------------------------------------------- drawing
def text_img(text, path, size, fill, tracking=0):
    f = font(path, size)
    widths = [f.getlength(c) for c in text]
    total = int(sum(widths) + tracking * max(0, len(text) - 1)) + 12
    asc, desc = f.getmetrics()
    im = Image.new("RGBA", (max(1, total), asc + desc + 12), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if tracking == 0:
        d.text((6, 6), text, font=f, fill=fill)
    else:
        x = 6
        for c, w in zip(text, widths):
            d.text((x, 6), c, font=f, fill=fill)
            x += w + tracking
    bb = im.getbbox()
    return im.crop(bb) if bb else im


def fit_text(text, path, size, fill, max_w=MAX_W, tracking=3, min_size=36):
    im = text_img(text, path, size, fill, tracking)
    while im.width > max_w and size > min_size:
        size -= 4
        im = text_img(text, path, size, fill, tracking)
    return im


def wrap(text, path, size, max_w, tracking=3):
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        trial = (cur + " " + w_).strip()
        if cur and text_img(trial, path, size, WHITE, tracking).width > max_w:
            lines.append(cur)
            cur = w_
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines


def stack_lines(lines, path, size, fill, tracking=3, gap=8, align="left"):
    ims = [text_img(l, path, size, fill, tracking) for l in lines]
    w = max(i.width for i in ims)
    h = sum(i.height for i in ims) + gap * (len(ims) - 1)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    y = 0
    for i in ims:
        x = 0 if align == "left" else (w - i.width) // 2
        out.alpha_composite(i, (x, y))
        y += i.height + gap
    return out


def pill(label, path, size, fill, text_fill, pad=(44, 24), border=None, dot=None, tracking=3):
    t = text_img(label, path, size, text_fill, tracking)
    dot_w = 34 if dot else 0
    w, h = t.width + pad[0] * 2 + dot_w, t.height + pad[1] * 2
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=h // 2, fill=fill, outline=border, width=3 if border else 0)
    if dot:
        r = 9
        d.ellipse((pad[0], h // 2 - r, pad[0] + 2 * r, h // 2 + r), fill=dot)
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
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.LANCZOS)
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
    out = Image.new("RGBA", im.size, color + (0,))
    out.putalpha(im.getchannel("A"))
    return out


# ---------------------------------------------------------------- icons (drawn, no third-party logos)
def _canvas(w, h):
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def icon_tv(w=600, h=350, screen=(27, 27, 32, 255)):
    im, d = _canvas(w, h + 40)
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=w // 18, fill=(20, 20, 24, 255), outline=(255, 255, 255, 70), width=6)
    m = w // 22
    d.rounded_rectangle((m, m, w - 1 - m, h - 1 - m), radius=w // 30, fill=screen)
    d.rectangle((w // 2 - 6, h, w // 2 + 6, h + 22), fill=(255, 255, 255, 70))
    d.rounded_rectangle((w // 2 - w // 6, h + 22, w // 2 + w // 6, h + 34), radius=6, fill=(255, 255, 255, 70))
    return im


def icon_router(accent):
    im, d = _canvas(300, 300)
    for k, r in enumerate((60, 100, 140)):
        d.arc((150 - r, 120 - r, 150 + r, 120 + r), 225, 315, fill=WHITE + (255 - k * 60,), width=12)
    d.line((95, 205, 75, 140), fill=WHITE + (150,), width=10)
    d.line((205, 205, 225, 140), fill=WHITE + (150,), width=10)
    d.rounded_rectangle((40, 195, 260, 280), radius=20, fill=(28, 28, 33, 255), outline=WHITE + (90,), width=6)
    for k, c in enumerate((GREEN, GREEN, accent)):
        d.ellipse((85 + k * 45, 230, 101 + k * 45, 246), fill=c + (255,))
    return im


def icon_lock(accent):
    im, d = _canvas(260, 300)
    d.arc((55, 10, 205, 170), 180, 360, fill=WHITE + (220,), width=24)
    d.line((67, 90, 67, 130), fill=WHITE + (220,), width=24)
    d.line((193, 90, 193, 130), fill=WHITE + (220,), width=24)
    d.rounded_rectangle((20, 120, 240, 295), radius=30, fill=accent + (255,))
    d.ellipse((112, 175, 148, 211), fill=(16, 16, 16, 255))
    d.rectangle((122, 200, 138, 250), fill=(16, 16, 16, 255))
    return im


def icon_warning(accent):
    im, d = _canvas(320, 290)
    d.polygon([(160, 10), (310, 280), (10, 280)], fill=accent + (255,))
    d.rounded_rectangle((146, 90, 174, 200), radius=12, fill=(16, 16, 16, 255))
    d.ellipse((143, 220, 177, 254), fill=(16, 16, 16, 255))
    return im


def icon_question(accent):
    im, d = _canvas(300, 300)
    d.ellipse((10, 10, 290, 290), fill=accent + (40,), outline=accent + (255,), width=12)
    q = text_img("?", ANTON, 200, WHITE)
    im.alpha_composite(q, (150 - q.width // 2, 150 - q.height // 2))
    return im


def icon_clock(accent):
    im, d = _canvas(300, 300)
    d.ellipse((10, 10, 290, 290), fill=(28, 28, 33, 255), outline=WHITE + (200,), width=12)
    for k in range(12):
        a = 2 * math.pi * k / 12
        d.line((150 + 112 * math.cos(a), 150 + 112 * math.sin(a), 150 + 128 * math.cos(a), 150 + 128 * math.sin(a)), fill=WHITE + (120,), width=6)
    d.line((150, 150, 150, 62), fill=WHITE + (255,), width=12)
    d.line((150, 150, 215, 180), fill=accent + (255,), width=12)
    d.ellipse((138, 138, 162, 162), fill=accent + (255,))
    return im


def icon_card(accent):
    im, d = _canvas(380, 250)
    d.rounded_rectangle((0, 0, 379, 249), radius=26, fill=(36, 36, 44, 255), outline=WHITE + (80,), width=5)
    d.rectangle((0, 50, 379, 95), fill=(10, 10, 12, 255))
    d.rounded_rectangle((32, 130, 110, 185), radius=10, fill=accent + (255,))
    for k in range(4):
        d.rounded_rectangle((140 + k * 55, 200, 180 + k * 55, 214), radius=6, fill=WHITE + (140,))
    return im


def icon_download(accent):
    im, d = _canvas(300, 300)
    d.ellipse((10, 10, 290, 290), fill=accent + (40,), outline=accent + (255,), width=12)
    d.rectangle((134, 70, 166, 170), fill=WHITE + (255,))
    d.polygon([(90, 160), (210, 160), (150, 225)], fill=WHITE + (255,))
    d.rounded_rectangle((85, 235, 215, 251), radius=8, fill=WHITE + (255,))
    return im


def icon_mark(size=300):
    return Image.open(os.path.join(ASSETS, "cenlix-mark.png")).convert("RGBA").resize((size, size), Image.LANCZOS)


def badge(kind, color, label=None, size=58):
    im, d = _canvas(size, size)
    if kind == "num":
        d.ellipse((0, 0, size - 1, size - 1), fill=color + (255,))
        t = text_img(str(label), ANTON, int(size * 0.62), (16, 16, 16))
        im.alpha_composite(t, ((size - t.width) // 2, (size - t.height) // 2))
    elif kind == "cross":
        d.ellipse((0, 0, size - 1, size - 1), fill=RED + (40,), outline=RED + (255,), width=4)
        m = size * 0.32
        d.line((m, m, size - m, size - m), fill=RED + (255,), width=6)
        d.line((m, size - m, size - m, m), fill=RED + (255,), width=6)
    elif kind == "dot":
        r = size * 0.22
        d.ellipse((size / 2 - r, size / 2 - r, size / 2 + r, size / 2 + r), fill=color + (255,))
    else:  # check
        d.ellipse((0, 0, size - 1, size - 1), fill=color + (40,), outline=color + (255,), width=4)
        d.line((size * 0.27, size * 0.52, size * 0.44, size * 0.68, size * 0.74, size * 0.34), fill=color + (255,), width=6, joint="curve")
    return im


# ---------------------------------------------------------------- theme
class Theme:
    def __init__(self, seed: int):
        r = random.Random(seed)
        self.accent = r.choice([ORANGE, PURPLE, GREEN])
        self.second = r.choice([c for c in (ORANGE, PURPLE, GREEN) if c != self.accent])
        self.glow_main = r.choice([ORANGE, PURPLE]) if self.accent != PURPLE else ORANGE
        self.glow_side = PURPLE if self.glow_main == ORANGE else ORANGE
        self.pattern = r.choice(["grid", "dots"])
        self.palette = [self.accent, self.second] + [c for c in (ORANGE, PURPLE, GREEN) if c not in (self.accent, self.second)]
        self.bg = self._background()
        self.glow_o = radial(self.glow_main, 760, 0.5)
        self.glow_p = radial(self.glow_side, 620, 0.32)
        v = np.zeros((H, W, 4), np.uint8)
        yy, xx = np.mgrid[0:H, 0:W]
        dist = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2)
        v[..., 3] = (np.clip(dist - 0.55, 0, 1) * 330).clip(0, 200).astype(np.uint8)
        self.vig = Image.fromarray(v, "RGBA")

    def _background(self):
        bg = Image.new("RGBA", (W, H), BG + (255,))
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        if self.pattern == "grid":
            for x in range(0, W, 90):
                d.line((x, 0, x, H), fill=(255, 255, 255, 9), width=2)
            for y in range(0, H, 90):
                d.line((0, y, W, y), fill=(255, 255, 255, 9), width=2)
        else:
            for x in range(45, W, 90):
                for y in range(45, H, 90):
                    d.ellipse((x - 3, y - 3, x + 3, y + 3), fill=(255, 255, 255, 22))
        bg.alpha_composite(layer)
        return bg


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

    def draw(self, f, y, t, xa, xdy):
        raise NotImplementedError


class Img(Block):
    def __init__(self, img, delay, anim="up", event="pop", align="center", glitch_tint=None):
        self.img, self.delay, self.anim, self.event, self.align = img, delay, anim, event, align
        self.h = img.height
        self.ghost = tinted(img, glitch_tint) if glitch_tint else None

    def events(self):
        if not self.event:
            return []
        return [(self.delay, self.event, {})] + ([(self.delay, "glitch", {})] if self.anim == "glitch" else [])

    def draw(self, f, y, t, xa, xdy):
        cy = y + self.h / 2 + xdy
        cx = W / 2 if self.align == "center" else LEFT + self.img.width / 2
        if self.anim == "pop":
            pa = clamp((t - self.delay) / 0.2)
            sc = max(0.01, 0.55 + 0.45 * ease_out_back((t - self.delay) / 0.5))
            place(f, self.img, cx, cy, alpha=pa * xa, scale=sc)
            return
        a, dy = enter(t, self.delay)
        g = t - self.delay
        if self.anim == "glitch" and 0 <= g < 0.6:
            rnd = random.Random(int(t * FPS))
            jx, jy = rnd.randint(-14, 14), rnd.randint(-6, 6)
            place(f, self.ghost, cx + jx - 8, cy + dy + jy, alpha=a * xa * 0.7)
            place(f, self.img, cx + jx + 6, cy + dy, alpha=a * xa)
        else:
            place(f, self.img, cx, cy + dy, alpha=a * xa)


class Spinner(Block):
    """TV with a buffering wheel (hook icon)."""

    def __init__(self, delay=0.0):
        self.delay = delay
        self.tv = icon_tv(560, 320)
        self.h = self.tv.height
        self.dot = Image.new("RGBA", (24, 24), (0, 0, 0, 0))
        ImageDraw.Draw(self.dot).ellipse((0, 0, 23, 23), fill=WHITE + (255,))

    def events(self):
        return [(self.delay, "glitch", {})]

    def draw(self, f, y, t, xa, xdy):
        a, dy = enter(t, self.delay)
        cy = y + self.h / 2 + dy + xdy
        place(f, self.tv, W / 2, cy, alpha=a * xa)
        for k in range(12):
            ang = 2 * math.pi * k / 12
            ph = ((k - t * 14) % 12) / 12
            place(f, self.dot, W / 2 + 66 * math.cos(ang), cy - 20 + 66 * math.sin(ang), alpha=a * xa * (0.15 + 0.85 * ph), scale=0.6 + 0.4 * ph)


class Row(Block):
    """Checklist / steps row: badge + wrapped text (+ optional right-hand value)."""

    def __init__(self, text, delay, badge_img, color, value=None, size=52, event_idx=0):
        self.delay, self.badge, self.event_idx = delay, badge_img, event_idx
        value_img = text_img(value, ANTON, 64, color + (255,), 2) if value else None
        text_w = MAX_W - 80 - ((value_img.width + 30) if value_img else 0)
        lines = wrap(text, BARLOW, size, text_w, 3)
        self.text = stack_lines(lines, BARLOW, size, WHITE, 3, gap=6)
        self.value = value_img
        self.gap_after = 30
        self.h = max(self.badge.height, self.text.height, value_img.height if value_img else 0)
        self.gap_after = 30

    def events(self):
        return [(self.delay, "item", {"i": self.event_idx})]

    def draw(self, f, y, t, xa, xdy):
        a, dy = enter(t, self.delay, 0.4)
        yy = y + dy + xdy
        place_at(f, self.badge, LEFT, yy + (self.h - self.badge.height) / 2, a * xa)
        place_at(f, self.text, LEFT + 80, yy + (self.h - self.text.height) / 2, a * xa)
        if self.value:
            place_at(f, self.value, RIGHT - self.value.width, yy + (self.h - self.value.height) / 2, a * xa)


class BarRow(Block):
    def __init__(self, label, value, unit, color, vmax, delay, fmt="{:g}"):
        self.label = text_img(label, BARLOW, 58, WHITE, 5)
        self.value, self.unit, self.color, self.vmax, self.delay, self.fmt = value, unit, color, vmax, delay, fmt
        self.track = Image.new("RGBA", (MAX_W, 64), (0, 0, 0, 0))
        ImageDraw.Draw(self.track).rounded_rectangle((0, 0, MAX_W - 1, 63), radius=32, fill=(255, 255, 255, 18))
        self.h = 92 + 64
        self.gap_after = 44

    def events(self):
        return [(self.delay, "item", {}), (self.delay + 0.1, "grow", {"dur": 0.7}), (self.delay + 0.8, "done", {})]

    def end_time(self):
        return self.delay + 0.9

    def draw(self, f, y, t, xa, xdy):
        a, dy = enter(t, self.delay)
        yy = y + dy + xdy
        place_at(f, self.label, LEFT, yy + 46 - self.label.height / 2, a * xa)
        place_at(f, self.track, LEFT, yy + 92, a * xa)
        g = ease_out_cubic((t - self.delay - 0.1) / 0.7)
        if g > 0:
            w = max(64, int(MAX_W * self.value / self.vmax * g))
            fill = Image.new("RGBA", (w, 64), (0, 0, 0, 0))
            ImageDraw.Draw(fill).rounded_rectangle((0, 0, w - 1, 63), radius=32, fill=self.color + (255,))
            place_at(f, fill, LEFT, yy + 92, a * xa)
        shown = self.value * g if g > 0 else 0
        val = text_img(f"{self.fmt.format(round(shown, 2))} {self.unit}".strip(), ANTON, 70, self.color + (255,), 2)
        place_at(f, val, RIGHT - val.width, yy + 46 - val.height / 2, a * xa)


class Counter(Block):
    def __init__(self, target, prefix, suffix, color, delay, size=200, dur=0.9, fmt="{:,.0f}"):
        self.target, self.prefix, self.suffix, self.color, self.delay, self.size, self.dur, self.fmt = target, prefix, suffix, color, delay, size, dur, fmt
        sample = self._img(target)
        while sample.width > MAX_W and self.size > 80:
            self.size -= 8
            sample = self._img(target)
        self.h = sample.height

    def _img(self, v):
        return text_img(f"{self.prefix}{self.fmt.format(v)}{self.suffix}", ANTON, self.size, self.color + (255,), 4)

    def events(self):
        return [(self.delay, "item", {}), (self.delay, "count", {"dur": self.dur}), (self.delay + self.dur, "done", {})]

    def end_time(self):
        return self.delay + self.dur

    def draw(self, f, y, t, xa, xdy):
        a, dy = enter(t, self.delay)
        v = self.target * ease_out_cubic((t - self.delay) / self.dur)
        place(f, self._img(v), W / 2, y + self.h / 2 + dy + xdy, alpha=a * xa)


class Myth(Block):
    def __init__(self, text, delay):
        self.delay = delay
        self.tag = pill("MYTH", ANTON, 50, RED + (255,), (16, 16, 16), pad=(36, 12), tracking=4)
        lines = wrap(text, ANTON, 78, MAX_W, 3)
        self.text = stack_lines(lines, ANTON, 78, WHITE + (215,), 3, gap=10, align="center")
        self.h = self.tag.height + 24 + self.text.height

    def events(self):
        return [(self.delay, "item", {}), (self.delay + 1.0, "buzz", {})]

    def end_time(self):
        return self.delay + 1.4

    def draw(self, f, y, t, xa, xdy):
        a, dy = enter(t, self.delay)
        yy = y + dy + xdy
        place(f, self.tag, W / 2, yy + self.tag.height / 2, alpha=a * xa)
        ty = yy + self.tag.height + 24
        place(f, self.text, W / 2, ty + self.text.height / 2, alpha=a * xa * (1 - 0.45 * clamp((t - self.delay - 1.0) / 0.3)))
        s = ease_out_cubic((t - self.delay - 1.0) / 0.35)
        if s > 0:
            x0 = W / 2 - self.text.width / 2 - 10
            line = Image.new("RGBA", (max(1, int((self.text.width + 20) * s)), 12), RED + (255,))
            place_at(f, line, x0, ty + self.text.height / 2 - 6, a * xa)


class Fact(Block):
    def __init__(self, text, delay, color):
        self.delay = delay
        self.tag = pill("FACT", ANTON, 50, GREEN + (255,), (16, 16, 16), pad=(36, 12), tracking=4)
        lines = wrap(text, ANTON, 84, MAX_W, 3)
        self.text = stack_lines(lines, ANTON, 84, color + (255,), 3, gap=10, align="center")
        self.h = self.tag.height + 24 + self.text.height

    def events(self):
        return [(self.delay, "good", {})]

    def draw(self, f, y, t, xa, xdy):
        pa = clamp((t - self.delay) / 0.2)
        sc = max(0.01, 0.6 + 0.4 * ease_out_back((t - self.delay) / 0.5))
        place(f, self.tag, W / 2, y + self.tag.height / 2 + xdy, alpha=pa * xa, scale=sc)
        place(f, self.text, W / 2, y + self.tag.height + 24 + self.text.height / 2 + xdy, alpha=pa * xa, scale=sc)


class Compare(Block):
    def __init__(self, left, right, delay, colors, winner=None):
        self.delay = delay
        col_w = (MAX_W - 40) // 2
        self.cols = []
        for k, side in enumerate((left, right)):
            color = colors[k]
            head = pill(side["name"], ANTON, 54, color + (255,), (16, 16, 16), pad=(30, 12), tracking=3)
            if head.width > col_w:
                head = pill(side["name"], ANTON, 42, color + (255,), (16, 16, 16), pad=(24, 10), tracking=2)
            items = []
            for it in side["items"]:
                lines = wrap(it, BARLOW, 50, col_w - 76, 2)
                items.append(stack_lines(lines, BARLOW, 50, WHITE, 2, gap=4))
            self.cols.append((head, items, color))
        self.col_w = col_w
        self.dot = {c: badge("dot", c, size=36) for c in colors}
        self.winner = winner
        hs = [head.height + 30 + sum(i.height + 26 for i in items) for head, items, _ in self.cols]
        self.h = max(hs)
        self.n = max(len(c[1]) for c in self.cols)

    def item_delay(self, k, j):
        return self.delay + k * (0.5 + 0.5 * len(self.cols[0][1])) + 0.5 + j * 0.5

    def events(self):
        ev = []
        for k, (_, items, _) in enumerate(self.cols):
            ev.append((self.delay + k * (0.5 + 0.5 * len(self.cols[0][1])), "item", {"i": k * 3}))
            for j in range(len(items)):
                ev.append((self.item_delay(k, j), "item", {"i": k * 3 + j + 1}))
        return ev

    def end_time(self):
        return self.item_delay(1, len(self.cols[1][1]) - 1) + 0.4

    def draw(self, f, y, t, xa, xdy):
        for k, (head, items, color) in enumerate(self.cols):
            x0 = LEFT + k * (self.col_w + 40)
            hd = self.delay + k * (0.5 + 0.5 * len(self.cols[0][1]))
            a, dy = enter(t, hd)
            box_alpha = a * xa
            if box_alpha > 0.01:
                box = Image.new("RGBA", (self.col_w, self.h + 40), (0, 0, 0, 0))
                win = self.winner is not None and k == self.winner and t > self.end_time()
                ImageDraw.Draw(box).rounded_rectangle((0, 0, self.col_w - 1, self.h + 39), radius=28,
                                                     fill=(255, 255, 255, 14), outline=(color + (255,)) if win else (255, 255, 255, 30), width=5 if win else 2)
                place_at(f, box, x0, y - 20 + dy + xdy, box_alpha)
            place_at(f, head, x0 + (self.col_w - head.width) / 2, y + dy + xdy, box_alpha)
            yy = y + head.height + 30
            for j, it in enumerate(items):
                a2, dy2 = enter(t, self.item_delay(k, j), 0.4)
                place_at(f, self.dot[color], x0 + 16, yy + dy2 + xdy + 4, a2 * xa)
                place_at(f, it, x0 + 60, yy + dy2 + xdy, a2 * xa)
                yy += it.height + 26


class Flow(Block):
    """Vertical chain of nodes joined by arrows."""

    def __init__(self, nodes, delay, colors):
        self.delay = delay
        self.nodes = []
        for k, n in enumerate(nodes):
            c = colors[k % len(colors)]
            self.nodes.append(pill(n, ANTON, 60, (28, 28, 33, 255), WHITE, pad=(48, 20), border=c + (255,), dot=c + (255,), tracking=3))
        self.arrow = Image.new("RGBA", (40, 56), (0, 0, 0, 0))
        d = ImageDraw.Draw(self.arrow)
        d.rectangle((16, 0, 24, 34), fill=WHITE + (150,))
        d.polygon([(4, 30), (36, 30), (20, 54)], fill=WHITE + (150,))
        self.h = sum(n.height for n in self.nodes) + (len(self.nodes) - 1) * 76

    def events(self):
        return [(self.delay + k * 0.5, "item", {"i": k}) for k in range(len(self.nodes))]

    def end_time(self):
        return self.delay + 0.5 * len(self.nodes)

    def draw(self, f, y, t, xa, xdy):
        yy = y + xdy
        for k, n in enumerate(self.nodes):
            d = self.delay + k * 0.5
            pa = clamp((t - d) / 0.2)
            sc = max(0.01, 0.6 + 0.4 * ease_out_back((t - d) / 0.4))
            place(f, n, W / 2, yy + n.height / 2, alpha=pa * xa, scale=sc)
            yy += n.height
            if k < len(self.nodes) - 1:
                place(f, self.arrow, W / 2, yy + 38, alpha=clamp((t - d - 0.25) / 0.2) * xa)
                yy += 76


class IconBlock(Block):
    def __init__(self, img, delay):
        self.img, self.delay = img, delay
        self.h = img.height

    def events(self):
        return [(self.delay, "impact", {"g": 0.5})]

    def draw(self, f, y, t, xa, xdy):
        pa = clamp((t - self.delay) / 0.25)
        sc = max(0.01, 0.6 + 0.4 * ease_out_back((t - self.delay) / 0.55))
        bob = 6 * math.sin(t * 3)
        place(f, self.img, W / 2, y + self.h / 2 + xdy + bob, alpha=pa * xa, scale=sc)


class Pulse(Img):
    """CTA pill that bumps on every beat once it has appeared."""

    def draw(self, f, y, t, xa, xdy):
        a, dy = enter(t, self.delay)
        start = self.delay + 0.5
        sc = 1 + 0.045 * math.exp(-((t - start) % BEAT) * 9) if t >= start else 1
        place(f, self.img, W / 2, y + self.h / 2 + dy + xdy, alpha=a * xa, scale=sc)


class Spacer(Block):
    def __init__(self, h):
        self.h, self.delay = h, 0.0
        self.gap_after = 0

    def draw(self, f, y, t, xa, xdy):
        pass


# ---------------------------------------------------------------- scenes
class Scene:
    def __init__(self, blocks, kind, final=False, bars=None, top_mark=False):
        self.blocks, self.kind, self.final, self.top_mark = blocks, kind, final, top_mark
        end = max([b.end_time() for b in blocks] + [0.5])
        need = end + 2.6                                   # time to read before moving on
        self.bars = bars or max(2, math.ceil(need / BAR))
        self.dur = self.bars * BAR
        total = sum(b.h for b in blocks) + sum(b.gap_after for b in blocks[:-1])
        avail = SAFE_BOTTOM - SAFE_TOP
        y = SAFE_TOP + max(0, (avail - total) / 2)
        self.tops = []
        for b in blocks:
            self.tops.append(y)
            y += b.h + b.gap_after
        self.overflow = total > avail
        self.mark = icon_mark(110) if top_mark else None

    def events(self, start):
        ev = [(start, "scene", {"kind": self.kind})]
        for b in self.blocks:
            ev += [(start + d, k, p) for d, k, p in b.events()]
        return ev

    def draw(self, f, t):
        if self.final:
            xa, xdy = 1.0, 0.0
        else:
            p = (t - (self.dur - 0.28)) / 0.28
            xa, xdy = 1 - ease_in_cubic(p), -ease_in_cubic(p) * 50
        if self.mark:
            place(f, self.mark, W / 2, 200, alpha=enter(t, 0)[0] * xa)
        for b, y in zip(self.blocks, self.tops):
            b.draw(f, y, t, xa, xdy)


def _title_lines(spec_lines, theme, size=110, start=0.0, step=0.25, glitch=False):
    blocks = []
    for k, line in enumerate(spec_lines):
        txt, hl = (line[1:], True) if line.startswith("*") else (line, False)
        color = theme.accent if hl else WHITE
        im = fit_text(txt, ANTON, size, color + (255,), tracking=4)
        g = glitch and hl
        blocks.append(Img(im, start + k * step, anim="glitch" if g else "up", event="item", glitch_tint=(60, 220, 255) if g else None))
        blocks[-1].gap_after = 14
    return blocks


def _tag(text, delay):
    b = Img(pill(text, BARLOW, 46, (255, 255, 255, 22), WHITE, border=(255, 255, 255, 40)), delay, event="item")
    b.gap_after = 30
    return b


def _sub(lines, delay, step=0.125, size=56):
    out, k = [], 0
    for l in lines:
        for part in wrap(l, BARLOW, size, MAX_W, 5):
            b = Img(text_img(part, BARLOW, size, WHITE + (215,), 5), delay + k * step, event=None)
            b.gap_after = 10
            out.append(b)
            k += 1
    return out


ICONS = {"router": icon_router, "lock": icon_lock, "warning": icon_warning, "question": icon_question,
         "clock": icon_clock, "card": icon_card, "download": icon_download}


def build_scene(spec: dict, theme: Theme, final=False) -> Scene:
    k = spec["type"]
    A = theme.accent
    if k == "hook":
        blocks = []
        icon = spec.get("icon")
        if icon == "spinner":
            blocks.append(Spinner(0.0))
        elif icon in ICONS:
            blocks.append(IconBlock(ICONS[icon](A), 0.0))
        elif icon == "tv":
            blocks.append(IconBlock(icon_tv(520, 300), 0.0))
        t0 = 0.0
        blocks += _title_lines(spec["lines"], theme, size=spec.get("size", 150), start=t0, step=0.25, glitch=spec.get("glitch", False))
        if spec.get("sub"):
            blocks[-1].gap_after = 40
            blocks += _sub(spec["sub"], 0.25 * len(spec["lines"]) + 1.0)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k in ("checklist", "steps"):
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), theme, size=spec.get("size", 100), start=0.125, step=0.125)
        if blocks:
            blocks[-1].gap_after = 50
        style = spec.get("style", "num" if k == "steps" else "check")
        for j, it in enumerate(spec["items"]):
            text, value = (it["t"], it.get("v")) if isinstance(it, dict) else (it, None)
            color = theme.palette[j % 3] if style == "num" else (GREEN if style == "check" else A)
            b = badge(style, color, label=j + 1)
            size = 62 if len(spec["items"]) <= 3 else 56
            blocks.append(Row(text, 1.0 + j * 0.5 * spec.get("pace", 1), b, color if value else WHITE, value=value, size=size, event_idx=j))
        if spec.get("note"):
            blocks[-1].gap_after = 40
            blocks += _sub([spec["note"]], blocks[-1].delay + 0.75, size=44)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "bars":
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), theme, size=spec.get("size", 96), start=0.125, step=0.125)
        blocks[-1].gap_after = 50
        vmax = spec.get("max") or max(r["value"] for r in spec["rows"])
        for j, r in enumerate(spec["rows"]):
            blocks.append(BarRow(r["label"], r["value"], r.get("unit", ""), theme.palette[j % 3], vmax, 0.75 + j * 1.0, fmt=r.get("fmt", "{:g}")))
        if spec.get("source"):
            blocks[-1].gap_after = 30
            blocks += _sub([spec["source"]], blocks[-1].delay + 1.0, size=36)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "stat":
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), theme, size=spec.get("size", 100), start=0.125, step=0.125)
        if spec.get("count") is not None:
            c = spec["count"]
            blocks.append(Counter(c, spec.get("prefix", ""), spec.get("suffix", ""), A, 0.5 + 0.125 * len(spec.get("title", [])),
                                  size=spec.get("big_size", 200), fmt=spec.get("fmt", "{:,.0f}")))
        else:
            big = fit_text(spec["big"], ANTON, spec.get("big_size", 190), A + (255,), tracking=5)
            blocks.append(Img(big, 0.5 + 0.125 * len(spec.get("title", [])), anim="pop", event="big"))
        blocks[-1].gap_after = 40
        blocks += _sub(spec.get("lines", []), blocks[-1].end_time() + 0.25, step=0.25)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "mythfact":
        blocks = [Myth(spec["myth"], 0.0)]
        blocks[-1].gap_after = 70
        blocks.append(Fact(spec["fact"], 2.0, A))
        if spec.get("note"):
            blocks[-1].gap_after = 40
            blocks += _sub([spec["note"]], 2.75, size=46)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "compare":
        blocks = _title_lines(spec.get("title", []), theme, size=spec.get("size", 96), start=0.0, step=0.125)
        blocks[-1].gap_after = 60
        blocks.append(Compare(spec["left"], spec["right"], 0.5, [theme.second, A], winner=spec.get("winner")))
        if spec.get("verdict"):
            blocks[-1].gap_after = 60
            v = fit_text(spec["verdict"], ANTON, 64, A + (255,), tracking=3)
            blocks.append(Img(v, blocks[-1].end_time() + 0.25, anim="pop", event="good"))
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "flow":
        blocks = []
        if spec.get("tag"):
            blocks.append(_tag(spec["tag"], 0.0))
        blocks += _title_lines(spec.get("title", []), theme, size=spec.get("size", 96), start=0.125, step=0.125)
        blocks[-1].gap_after = 50
        blocks.append(Flow(spec["nodes"], 0.75, theme.palette))
        if spec.get("note"):
            blocks[-1].gap_after = 44
            blocks += _sub([spec["note"]], blocks[-1].end_time() + 0.25, size=46)
        return Scene(blocks, k, bars=spec.get("bars"))

    if k == "offer":
        lines = spec.get("lines", ["THE REAL TEST?", "*YOUR OWN TV."])
        blocks = _title_lines(lines, theme, size=130, start=0.0, step=0.5)
        blocks[-1].gap_after = 50
        b1 = Img(fit_text("TRY CENLIX", ANTON, 120, WHITE + (255,), tracking=4), 1.5, event="item"); b1.gap_after = 12
        b2 = Img(fit_text("FREE FOR 24 HOURS", ANTON, 112, GREEN + (255,), tracking=4), 1.75, event="item"); b2.gap_after = 44
        cta = Pulse(pill("CENLIXIPTV.COM", ANTON, 84, ORANGE + (255,), (16, 16, 16), pad=(64, 30), tracking=3), 2.25, event="chime")
        cta.gap_after = 30
        n1 = Img(fit_text("NO PAYMENT NEEDED  ·  REQUEST ON WHATSAPP", BARLOW, 38, DIM, tracking=4), 2.5, event=None); n1.gap_after = 12
        blocks += [b1, b2, cta, n1]
        if spec.get("note2"):
            blocks.append(Img(fit_text(spec["note2"], BARLOW, 38, DIM, tracking=4), 2.75, event=None))
        return Scene(blocks, k, final=True, bars=spec.get("bars", 3), top_mark=True)

    raise ValueError(f"unknown scene type: {k}")


# ---------------------------------------------------------------- render
def build(short: dict, seed: int):
    theme = Theme(seed)
    specs = list(short["scenes"])
    if specs[-1]["type"] != "offer":
        specs.append({"type": "offer"})
    scenes = [build_scene(s, theme, final=(i == len(specs) - 1)) for i, s in enumerate(specs)]
    starts, t = [], 0.0
    for s in scenes:
        starts.append(t)
        t += s.dur
    return theme, scenes, starts, t


def check(short: dict, seed: int):
    """Return a list of layout problems (text overflowing the safe area)."""
    _, scenes, _, total = build(short, seed)
    issues = [f"scene {i + 1} ({s.kind}) is too tall for the safe area" for i, s in enumerate(scenes) if s.overflow]
    if not 20 <= total <= 40:
        issues.append(f"length {total:.0f}s is outside 20-40 s")
    return issues, total


def render(short: dict, out_path: str, seed: int, preview_dir: str | None = None):
    theme, scenes, starts, total = build(short, seed)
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
        t = i / FPS
        f = theme.bg.copy()
        f.alpha_composite(theme.glow_o, (int(W / 2 - 760 + 60 * math.sin(t * 0.9)), int(820 + 120 * math.sin(t * 0.7) - 760)))
        f.alpha_composite(theme.glow_p, (int(-420 + 40 * math.cos(t * 0.8)), int(H - 900)))
        for s, sc in zip(starts, scenes):
            if s - 0.001 <= t < s + sc.dur:
                sc.draw(f, t - s)
        f.alpha_composite(theme.vig)
        frame = f.convert("RGB")
        if i in preview_frames:
            frame.save(os.path.join(preview_dir, f"scene{preview_frames[i] + 1}.png"))
        writer.send(np.asarray(frame).tobytes())
    writer.close()
    events = []
    for s, sc in zip(starts, scenes):
        events += sc.events(s)
    return {"duration": total, "scene_starts": starts, "scene_kinds": [s.kind for s in scenes], "events": sorted(events, key=lambda e: e[0])}
