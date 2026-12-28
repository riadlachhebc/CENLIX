"""Which competitor long videos get views, from public YouTube data (read-only).

An "outlier" is a video with far more views than that channel normally gets: the topic or title
did the work, not the channel's size. Videos under min_len seconds or tagged #short are left out, which can still leave in some Shorts of 75 s to 3 min.
"""
from __future__ import annotations

import datetime as dt
import re
import statistics


def seconds(iso):
    m = re.match(r"P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso or "")
    d, h, mi, s = (int(x or 0) for x in m.groups()) if m else (0, 0, 0, 0)
    return d * 86400 + h * 3600 + mi * 60 + s


def channel(yt, handle, pages=2, min_len=75):
    r = yt.channels().list(part="snippet,statistics,contentDetails", forHandle=handle).execute().get("items")
    if not r:
        return None
    c, ids, page = r[0], [], None
    for _ in range(pages):
        p = yt.playlistItems().list(part="contentDetails", playlistId=c["contentDetails"]["relatedPlaylists"]["uploads"],
                                    maxResults=50, pageToken=page).execute()
        ids += [i["contentDetails"]["videoId"] for i in p.get("items", [])]
        page = p.get("nextPageToken")
        if not page:
            break
    vids, today = [], dt.datetime.now(dt.timezone.utc)
    for k in range(0, len(ids), 50):
        for v in yt.videos().list(part="snippet,statistics,contentDetails", id=",".join(ids[k:k + 50])).execute().get("items", []):
            s, t = seconds(v["contentDetails"].get("duration")), v["snippet"]["title"]
            if s < min_len or "#short" in t.lower():
                continue
            days = max(1, (today - dt.datetime.fromisoformat(v["snippet"]["publishedAt"].replace("Z", "+00:00"))).days)
            vids.append({"id": v["id"], "title": t, "secs": s, "days": days,
                         "views": int(v["statistics"].get("viewCount", 0))})
    med = statistics.median([v["views"] for v in vids]) if vids else 0
    for v in vids:
        v["x"], v["per_day"], v["channel"] = round(v["views"] / max(med, 1), 1), round(v["views"] / v["days"]), c["snippet"]["title"]
    return {"name": c["snippet"]["title"], "handle": handle, "subs": int(c["statistics"].get("subscriberCount", 0)), "median": med, "videos": vids}
