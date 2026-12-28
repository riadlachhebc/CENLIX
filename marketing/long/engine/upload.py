"""Upload finished long videos as PRIVATE, with title, description, tags and thumbnail: upload.py [--check] <video> ...
Uses the Shorts sign-in. Each id is saved at once in output/uploads.json, so a video is never uploaded twice."""
import glob, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); LONG = os.path.dirname(HERE); SHORTS = os.path.join(LONG, "..", "shorts")
sys.path.insert(0, os.path.join(SHORTS, "engine"))
import analytics, youtube
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload
SECRETS, STATE = os.path.join(SHORTS, "secrets"), os.path.join(LONG, "output", "uploads.json")


def parts(v):
    t = open(os.path.join(LONG, "output", v, "youtube.txt"), encoding="utf8").read()
    get = lambda a, b: re.search(rf"(?s)(?:^|\n){a}\n(.*?)\n\n{b}\n", t)[1].strip()
    return get("TITLE", "DESCRIPTION"), get("DESCRIPTION", "TAGS"), [x.strip() for x in get("TAGS", "CAPTIONS").split(",")]


check = "--check" in sys.argv; videos = [a for a in sys.argv[1:] if a != "--check"]
done = json.load(open(STATE)) if os.path.exists(STATE) else {}
if check:
    yt, _ = analytics.services(SECRETS)
    c = yt.channels().list(part="snippet,statistics", mine=True).execute()["items"][0]; print("channel:", c["snippet"]["title"], c["snippet"].get("customUrl"))
for v in videos:
    title, desc, tags = parts(v); f = glob.glob(os.path.join(LONG, "output", v, "*CENLIX.mp4")); th = os.path.join(LONG, "output", v, "thumbnail.jpg")
    assert len(f) == 1 and os.path.exists(th), v
    print(f"{v}: {title} | description {len(desc)} | {len(tags)} tags | thumbnail {os.path.getsize(th) // 1024} KB | {'already ' + done[v]['id'] if v in done else 'new'}", flush=True)
    if check: continue
    if v not in done:
        i = youtube.upload(SECRETS, f[0], title, desc, tags, privacy="private", category="28", log=lambda *a: None)
        done[v] = {"id": i, "thumbnail": False}; json.dump(done, open(STATE, "w"), indent=1); print("  uploaded", i, flush=True)
    if not done[v]["thumbnail"]:
        try:
            build("youtube", "v3", credentials=youtube.credentials(SECRETS), cache_discovery=False).thumbnails().set(videoId=done[v]["id"], media_body=MediaFileUpload(th, mimetype="image/jpeg")).execute()
            done[v]["thumbnail"] = True; json.dump(done, open(STATE, "w"), indent=1); print("  thumbnail set", flush=True)
        except HttpError as e:
            print("  thumbnail refused:", e.resp.status, e.reason, flush=True)
