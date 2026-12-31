"""CENLIX daily Shorts: render the next approved Short from content/queue.json and post it to YouTube.

  python shorts.py list                 queue status
  python shorts.py check [--voice]      layout and length check for every Short
  python shorts.py preview <id|next> [--voice]  render one Short to output/ (no upload) with scene snapshots
  python shorts.py approve <id ...|all> mark Shorts as approved for posting
  python shorts.py auth                 one-time Google sign-in (opens the browser)
  python shorts.py daily [--dry-run]    what the scheduled task runs: render + upload the next one
  python shorts.py status               last run, next Short, days left in the queue
  python shorts.py review               write content/QUEUE-REVIEW.md (every Short's on-screen text)
  python shorts.py test-upload <id ...> upload Shorts as PRIVATE copies to check on YouTube (schedule unchanged)
  python shorts.py stats-auth           one-time read-only sign-in for channel numbers
  python shorts.py stats                views, watch time, searches and countries -> stats/
  python shorts.py trends               what people search on Google and YouTube now -> content/trends/
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import traceback

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, "engine"))
QUEUE = os.path.join(ROOT, "content", "queue.json")
CONFIG = os.path.join(ROOT, "config.json")
SPOKEN = os.path.join(ROOT, "content", "voiceover.json")
STATE = os.path.join(ROOT, "state", "posted.json")
OUTPUT = os.path.join(ROOT, "output")
LOGS = os.path.join(ROOT, "logs")
SECRETS = os.path.join(ROOT, "secrets")
LAST_RUN = os.path.join(ROOT, "LAST_RUN.txt")
LOCK = os.path.join(ROOT, "state", "daily.lock")


# ------------------------------------------------------------------ small helpers
def now():
    return dt.datetime.now()


def log(msg):
    line = f"[{now():%Y-%m-%d %H:%M:%S}] {msg}"
    print(line, flush=True)
    os.makedirs(LOGS, exist_ok=True)
    with open(os.path.join(LOGS, f"{now():%Y-%m}.log"), "a", encoding="utf-8") as fh:
        fh.write(line + "\n")


def read_json(path, default):
    if not os.path.exists(path):
        return default
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def write_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.replace(tmp, path)


def queue():
    return read_json(QUEUE, {"shorts": []})


def posted():
    return read_json(STATE, [])


def config():
    return read_json(CONFIG, {})


def ready(item, done):
    """Approved, not posted yet, and (for timely Shorts) not past its post_by date."""
    if not item.get("approved") or item["id"] in done:
        return False
    return not item.get("post_by") or now().date().isoformat() <= item["post_by"]


def seed_for(item):
    return int(hashlib.sha1(item["id"].encode()).hexdigest()[:8], 16)


def find(items, key):
    if key == "next":
        done = {p["id"] for p in posted()}
        for it in items:
            if it["id"] not in done:
                return it
        return None
    for it in items:
        if it["id"] == key or it["id"].startswith(key + "-") or it["id"].split("-")[0] == key.zfill(2):
            return it
    return None


def ffmpeg():
    import imageio_ffmpeg

    return imageio_ffmpeg.get_ffmpeg_exe()


def description(item, cfg):
    site = cfg.get("site", "https://cenlixiptv.com")
    tags = " ".join(cfg.get("hashtags", []))
    return (
        f"{item['summary']}\n\n"
        f"Full guide: {site}{item['link']}\n"
        f"Try CENLIX free for 24 hours, no payment needed: {site}/free-trial\n\n"
        f"{tags}"
    )


# ------------------------------------------------------------------ build one Short
def with_style(item):
    """Give a Short without a chosen world one that none of the last few Shorts used."""
    import video

    if item.get("style"):
        return item
    items = queue()["shorts"]
    recent = [p.get("style") for p in posted()[-5:]]
    idx = next((k for k, it in enumerate(items) if it["id"] == item["id"]), len(items))
    recent += [it.get("style") for it in items[max(0, idx - 3):idx]] + [it.get("style") for it in items[idx + 1:idx + 3]]
    choices = [w for w in video.WORLD_ORDER if w not in recent] or video.WORLD_ORDER
    return dict(item, style=choices[seed_for(item) % len(choices)])


def with_voice(item, on=None):
    """The Short timed to its voice-over, and the recordings. Without a voice: the Short unchanged, and None."""
    cfg = config()
    say = read_json(SPOKEN, {"shorts": {}})["shorts"].get(item["id"])
    if not say or not (cfg.get("voice_over", False) if on is None else on):
        return item, None
    import speech

    try:
        return speech.plan(item, say, cfg.get("voice", "af_heart"), cfg.get("voice_speed", 1.0), os.path.join(OUTPUT, "takes"))
    except speech.NoVoice as e:
        log(f"NO VOICE-OVER for {item['id']}: {e}. Using music only.")
        return item, None


def make_video(item, out_dir, previews=False, voice=None):
    import audio
    import video

    item, clips = with_voice(with_style(item), voice)
    os.makedirs(out_dir, exist_ok=True)
    seed = seed_for(item)
    base = os.path.join(out_dir, item["id"])
    silent, wav, final = base + ".silent.mp4", base + ".wav", base + ".mp4"
    prev_dir = None
    if previews:
        prev_dir = base + "-scenes"
        os.makedirs(prev_dir, exist_ok=True)
    t0 = time.time()
    info = video.render(item, silent, seed, prev_dir)
    spoken = None
    if clips:
        import speech

        spoken = speech.track(clips, info["scene_starts"], info["duration"], audio.SR)
    levels = audio.make(info, seed, wav, voice=spoken)
    if clips:
        log("voice-over levels in dB: " + ", ".join(f"{k} {v}" for k, v in levels.items()))
    target = config().get("loudness_lufs", -14.2)
    meas = subprocess.run([ffmpeg(), "-hide_banner", "-nostats", "-i", wav, "-af", "loudnorm=I=-14:print_format=json", "-f", "null", "-"],
                          capture_output=True, text=True)
    m = re.search(r'"input_i"\s*:\s*"(-?[\d.]+)"', meas.stderr)
    gain = round(target - float(m.group(1)), 2) if m else -3.0
    subprocess.run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-i", silent, "-i", wav, "-map", "0:v:0", "-map", "1:a:0",
                    "-c:v", "copy", "-af", f"volume={gain}dB,alimiter=limit=0.89:attack=1:release=50:level=false", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest",
                    "-movflags", "+faststart", final], check=True)
    for p in (silent, wav):
        try:
            os.remove(p)
        except OSError:
            pass
    log(f"rendered {item['id']} ({info.get('style')}): {info['duration']:.0f}s in {time.time() - t0:.0f}s -> {final}")
    return final, info


# ------------------------------------------------------------------ commands
def cmd_list(_):
    items = queue()["shorts"]
    done = {p["id"]: p for p in posted()}
    for it in items:
        p = done.get(it["id"])
        state = f"posted {p['date']} {p.get('url', '')}" if p else ("approved" if it.get("approved") else "NOT approved")
        print(f"{it['id']:<34} {state}")
    left = sum(1 for it in items if ready(it, done))
    print(f"\n{left} approved Short(s) left to post.")


def cmd_check(a):
    import video

    bad = 0
    for it in queue()["shorts"]:
        issues, total = video.check(with_voice(with_style(it), True if a.voice else None)[0], seed_for(it))
        flag = "OK " if not issues else "FIX"
        if issues:
            bad += 1
        print(f"{flag} {it['id']:<34} {total:>4.0f}s  {'; '.join(issues)}")
        if len(it["title"]) > 100:
            print(f"    title is {len(it['title'])} characters (max 100)")
    print(f"\n{bad} Short(s) need attention.")
    return 1 if bad else 0


def cmd_preview(a):
    it = find(queue()["shorts"], a.id)
    if not it:
        sys.exit(f"No Short matches {a.id!r}.")
    path, _ = make_video(it, os.path.join(OUTPUT, "previews"), previews=True, voice=True if a.voice else None)
    print(path)


def cmd_stills(a):
    """Contact sheet of every upcoming Short (one still per scene), without rendering video."""
    import video
    from PIL import Image, ImageDraw

    done = {p["id"] for p in posted()}
    items = [it for it in queue()["shorts"] if it["id"] not in done]
    if a.ids:
        items = [find(queue()["shorts"], k) for k in a.ids]
    rows = []
    for it in items:
        it = with_style(it)
        paths, world, total = video.stills(it, seed_for(it), os.path.join(OUTPUT, "stills", it["id"]))
        ims = [Image.open(p).resize((180, 320)) for p in paths]
        row = Image.new("RGB", (190 + 186 * len(ims), 320), (255, 255, 255))
        ImageDraw.Draw(row).text((6, 140), f"{it['id'][:24]}\n{world}  {total:.0f}s", fill=(0, 0, 0))
        for k, im in enumerate(ims):
            row.paste(im, (190 + k * 186, 0))
        rows.append(row)
    os.makedirs(os.path.join(OUTPUT, "stills"), exist_ok=True)
    out = []
    for n in range(0, len(rows), 7):
        chunk = rows[n:n + 7]
        sheet = Image.new("RGB", (max(r.width for r in chunk), 326 * len(chunk)), (255, 255, 255))
        for k, r in enumerate(chunk):
            sheet.paste(r, (0, k * 326))
        path = os.path.join(OUTPUT, "stills", f"sheet{n // 7 + 1}.png")
        sheet.save(path)
        out.append(path)
    print("\n".join(out))


def cmd_approve(a):
    q = queue()
    ids = [i.lower() for i in a.ids]
    n = 0
    for it in q["shorts"]:
        if "all" in ids or it["id"] in ids or it["id"].split("-")[0] in [i.zfill(2) for i in ids]:
            if not it.get("approved"):
                it["approved"] = True
                n += 1
    write_json(QUEUE, q)
    print(f"Approved {n} Short(s).")


def cmd_auth(_):
    import youtube

    youtube.authorize(SECRETS)
    print("Done. The daily task can now upload to your channel.")


def cmd_stats_auth(_):
    import analytics

    try:
        analytics.authorize(SECRETS)
    except analytics.NotReady as e:
        print(e)
        return 3
    print("Done. Stats can now be read. Next: shorts.py stats")


def cmd_stats(_):
    import analytics

    try:
        data = analytics.collect(SECRETS)
    except analytics.NotReady as e:
        print(e)
        return 3
    base = os.path.join(ROOT, "stats", f"STATS-{now():%Y-%m-%d}")
    write_json(base + ".json", data)
    text = analytics.markdown(data)
    with open(base + ".md", "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    print(text + f"\nSaved: {base}.md")


def cmd_status(_):
    if os.path.exists(LAST_RUN):
        print(open(LAST_RUN, encoding="utf-8").read())
    items = queue()["shorts"]
    done = {p["id"] for p in posted()}
    nxt = next((it for it in items if ready(it, done)), None)
    left = sum(1 for it in items if ready(it, done))
    print(f"Next Short: {nxt['id'] if nxt else 'none (queue empty or nothing approved)'}")
    print(f"Approved Shorts left: {left}")
    print(f"Google sign-in: {'done' if os.path.exists(os.path.join(SECRETS, 'token.json')) else 'NOT done (run: shorts.py auth)'}")


def scene_text(s):
    k = s["type"]
    clean = lambda l: l.lstrip("*")
    out = []
    if s.get("tag"):
        out.append(f"[{s['tag']}]")
    out += [clean(l) for l in s.get("lines", [])] if k in ("hook", "offer") else [clean(l) for l in s.get("title", [])]
    if k == "hook" and s.get("sub"):
        out += s["sub"]
    if k in ("checklist", "steps"):
        for j, it in enumerate(s["items"], 1):
            out.append(f"{j}. {it['t']} -> {it['v']}" if isinstance(it, dict) else f"{j}. {it}")
    if k == "bars":
        out += [f"{r['label']}: {r.get('fmt', '{:g}').format(r['value'])} {r.get('unit', '')}".strip() for r in s["rows"]]
    if k == "stat":
        out.append(s.get("big", ""))
        out += s.get("lines", [])
    if k == "mythfact":
        out += [f"MYTH: {s['myth']}", f"FACT: {s['fact']}"]
    if k == "compare":
        out.append(f"{s['left']['name']}: " + " / ".join(s["left"]["items"]))
        out.append(f"{s['right']['name']}: " + " / ".join(s["right"]["items"]))
        if s.get("verdict"):
            out.append(s["verdict"])
    if k == "flow":
        out.append(" -> ".join(s["nodes"]))
    if k == "offer":
        if not s.get("lines") and not s.get("short"):
            out += ["THE REAL TEST?", "YOUR OWN TV."]
        out += ["TRY CENLIX", "FREE FOR 24 HOURS", "CENLIXIPTV.COM", "NO PAYMENT NEEDED · REQUEST ON WHATSAPP"]
    if s.get("note"):
        out.append(s["note"])
    if s.get("note2"):
        out.append(s["note2"])
    return out


def cmd_review(_):
    import video

    cfg = config()
    done = {p["id"]: p for p in posted()}
    md = ["# Daily Shorts: review sheet", "",
          "Read each Short below. If it's right, approve it (`shorts.py approve 01 02 ...` or `shorts.py approve all`).",
          "To change wording, tell Claude which Short and what to change, or edit `content/queue.json`.", ""]
    spoken = read_json(SPOKEN, {"shorts": {}})["shorts"]
    for it in queue()["shorts"]:
        _, total = video.check(it, seed_for(it))
        status = "posted" if it["id"] in done else ("approved" if it.get("approved") else "**not approved**")
        md += [f"## {it['id']}  ({total:.0f} s, {status})", "",
               f"**Why this topic ({it.get('angle', 'guide')}):** {it.get('why', '')}" + (f"  \n**Post by:** {it['post_by']} (skipped after that)" if it.get("post_by") else ""), "",
               f"**Look:** {it.get('style', 'picked automatically')}  ", f"**Title:** {it['title']}", ""]
        for n, s in enumerate(it["scenes"] + ([] if it["scenes"][-1]["type"] == "offer" else [{"type": "offer"}]), 1):
            md.append(f"{n}. *{s['type']}*: " + " · ".join(scene_text(s)))
        if it["id"] in spoken:
            md += ["", "**Voice-over:** " + " / ".join(" ".join(p) for p in spoken[it["id"]])]
        md += ["", "**Description:**", "", "> " + description(it, cfg).replace("\n", "\n> "), ""]
    path = os.path.join(ROOT, "content", "QUEUE-REVIEW.md")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(md))
    print(path)


TREND_SEEDS = [
    "iptv", "iptv not", "iptv keeps", "why is my iptv", "iptv buffering", "iptv freezing", "is iptv",
    "iptv firestick", "firestick", "firestick slow", "fire tv stick", "tivimate", "iptv smarters", "best iptv app",
    "iptv on samsung tv", "iptv apple tv", "iptv epg", "iptv vpn", "iptv sports", "iptv free trial",
    "cancel cable", "cord cutting tv", "youtube tv price", "streaming services", "watch football without cable",
]
TRENDS = os.path.join(ROOT, "content", "trends")


def suggestions(seed, youtube=False):
    import urllib.parse
    import urllib.request

    q = {"client": "firefox", "hl": "en", "gl": "us", "q": seed}
    if youtube:
        q["ds"] = "yt"
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode(q)
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=10) as r:
        return json.loads(r.read().decode("utf-8", "replace"))[1]


def cmd_trends(_=None):
    os.makedirs(TRENDS, exist_ok=True)
    snaps = sorted(f for f in os.listdir(TRENDS) if f.endswith(".json"))
    before = read_json(os.path.join(TRENDS, snaps[-1]), {}) if snaps else {}
    seen_before = {s.lower() for src in before.values() for lst in src.values() for s in lst}
    snap = {"google": {}, "youtube": {}}
    for seed in TREND_SEEDS:
        for src in snap:
            try:
                snap[src][seed] = suggestions(seed, youtube=(src == "youtube"))
            except Exception as e:  # one failed seed shouldn't stop the report
                snap[src][seed] = []
                log(f"trends: {src} '{seed}' failed ({e})")
            time.sleep(0.4)
    day = now().date().isoformat()
    write_json(os.path.join(TRENDS, f"{day}.json"), snap)
    covered = " ".join((it["title"] + " " + it.get("why", "")).lower() for it in queue()["shorts"])
    md = [f"# What people search for: {day}", "",
          "Google and YouTube autocomplete (US, English). These are real searches people type, ordered by Google; there are no volumes.",
          "**New** = not in the previous report. Ask Claude to turn the useful ones into Shorts.", ""]
    for seed in TREND_SEEDS:
        rows = []
        for src, tag in (("google", "G"), ("youtube", "YT")):
            for s in snap[src].get(seed, []):
                if s.lower() == seed:
                    continue
                flag = " **new**" if before and s.lower() not in seen_before else ""
                done = " (covered)" if s.lower() in covered else ""
                rows.append(f"- [{tag}] {s}{flag}{done}")
        md += [f"## {seed}", ""] + (rows or ["- (nothing returned)"]) + [""]
    path = os.path.join(TRENDS, f"TRENDS-{day}.md")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(md))
    log(f"trends report -> {path}")
    return path


def monthly_trends():
    """Called by the daily run: refresh the trends report once a month. Never blocks posting."""
    try:
        month = now().strftime("%Y-%m")
        if os.path.isdir(TRENDS) and any(f.startswith(f"TRENDS-{month}") for f in os.listdir(TRENDS)):
            return None
        return cmd_trends()
    except Exception as e:
        log(f"trends: skipped ({e})")
        return None


def cmd_test_upload(a):
    """Private copies for checking. Not recorded as posted, so the daily schedule still posts them publicly."""
    import youtube

    if youtube.credentials(SECRETS) is None:
        sys.exit("Not signed in. Run: shorts.py auth")
    items = queue()["shorts"]
    tests_path = os.path.join(ROOT, "state", "test_uploads.json")
    tests = read_json(tests_path, [])
    for key in a.ids:
        it = find(items, key)
        if not it:
            print(f"No Short matches {key!r}.")
            continue
        path, _ = make_video(it, os.path.join(OUTPUT, "test"))
        vid = youtube.upload(SECRETS, path, it["title"], description(it, config()), it.get("tags", []),
                             privacy="private", category=config().get("category", "26"), log=log)
        url = f"https://youtube.com/shorts/{vid}"
        tests.append({"id": it["id"], "video_id": vid, "url": url, "studio": f"https://studio.youtube.com/video/{vid}/edit",
                      "uploaded_at": now().isoformat(timespec="seconds")})
        write_json(tests_path, tests)
        log(f"TEST UPLOAD (private) {it['id']} -> {url}")


def finish(status, detail):
    with open(LAST_RUN, "w", encoding="utf-8") as fh:
        fh.write(f"Last run: {now():%Y-%m-%d %H:%M}\nResult: {status}\n{detail}\n")


def cmd_daily(a):
    cfg = config()
    os.makedirs(os.path.dirname(LOCK), exist_ok=True)
    if os.path.exists(LOCK) and time.time() - os.path.getmtime(LOCK) < 3 * 3600:
        log("another run is in progress; exiting")
        return 0
    open(LOCK, "w").write(str(os.getpid()))
    try:
        today = now().date().isoformat()
        history = posted()
        if any(p["date"] == today for p in history) and not a.dry_run:
            log("already posted today; nothing to do")
            finish("nothing to do", "Already posted today.")
            return 0
        done = {p["id"] for p in history}
        item = next((it for it in queue()["shorts"] if ready(it, done)), None)
        if item is None:
            log("QUEUE EMPTY: no approved Short left to post")
            finish("QUEUE EMPTY", "No approved Short left. Add or approve more in content/queue.json.")
            return 0
        if not a.dry_run:
            import youtube

            if youtube.credentials(SECRETS) is None:
                log("NOT AUTHORISED: run `shorts.py auth` once (see SETUP.md)")
                finish("FAILED: not signed in", "Run: shorts.py auth (see SETUP.md).")
                return 3
        path, info = make_video(item, os.path.join(OUTPUT, today))
        if a.dry_run:
            log(f"dry run: rendered {item['id']}, not uploaded")
            finish("dry run", f"Rendered {path}")
            return 0
        import youtube

        vid = youtube.upload(SECRETS, path, item["title"], description(item, cfg), item.get("tags", []),
                             privacy=cfg.get("privacy", "public"), category=cfg.get("category", "26"), log=log)
        url = f"https://youtube.com/shorts/{vid}"
        history.append({"id": item["id"], "date": today, "video_id": vid, "url": url, "style": info.get("style"),
                        "posted_at": now().isoformat(timespec="seconds")})
        write_json(STATE, history)
        left = sum(1 for it in queue()["shorts"] if ready(it, {p["id"] for p in history}))
        log(f"POSTED {item['id']} -> {url} ({left} approved left)")
        finish("posted", f"{item['id']}\n{url}\nApproved Shorts left: {left}")
        cleanup(cfg.get("keep_rendered_days", 14))
        monthly_trends()
        return 0
    except Exception as e:  # keep a readable trail for the morning after
        log("FAILED: " + "".join(traceback.format_exception_only(type(e), e)).strip())
        log(traceback.format_exc())
        finish("FAILED", f"{type(e).__name__}: {e}\nSee logs/{now():%Y-%m}.log")
        return 1
    finally:
        try:
            os.remove(LOCK)
        except OSError:
            pass


def cleanup(days):
    cutoff = now().date() - dt.timedelta(days=days)
    if not os.path.isdir(OUTPUT):
        return
    for name in os.listdir(OUTPUT):
        try:
            if dt.date.fromisoformat(name) < cutoff:
                shutil.rmtree(os.path.join(OUTPUT, name), ignore_errors=True)
        except ValueError:
            pass


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list").set_defaults(fn=cmd_list)
    sp = sub.add_parser("check"); sp.add_argument("--voice", action="store_true"); sp.set_defaults(fn=cmd_check)
    sp = sub.add_parser("preview"); sp.add_argument("id"); sp.add_argument("--voice", action="store_true"); sp.set_defaults(fn=cmd_preview)
    sp = sub.add_parser("approve"); sp.add_argument("ids", nargs="+"); sp.set_defaults(fn=cmd_approve)
    sub.add_parser("auth").set_defaults(fn=cmd_auth)
    sub.add_parser("stats-auth").set_defaults(fn=cmd_stats_auth)
    sub.add_parser("stats").set_defaults(fn=cmd_stats)
    sub.add_parser("status").set_defaults(fn=cmd_status)
    sub.add_parser("review").set_defaults(fn=cmd_review)
    sp = sub.add_parser("stills"); sp.add_argument("ids", nargs="*"); sp.set_defaults(fn=cmd_stills)
    sp = sub.add_parser("test-upload"); sp.add_argument("ids", nargs="+"); sp.set_defaults(fn=cmd_test_upload)
    sub.add_parser("trends").set_defaults(fn=lambda a: (cmd_trends(), 0)[1])
    sp = sub.add_parser("daily"); sp.add_argument("--dry-run", action="store_true"); sp.set_defaults(fn=cmd_daily)
    a = p.parse_args()
    sys.exit(a.fn(a) or 0)


if __name__ == "__main__":
    main()
