"""Read-only YouTube numbers for the channel (YouTube Analytics API v2 + YouTube Data API v3).

secrets/stats_token.json - written by `shorts.py stats-auth`. It is separate from token.json, so
nothing here can upload, edit or delete a video, and a stats problem can't stop the daily post.
"""
from __future__ import annotations

import datetime as dt
import os

SCOPES = [
    "https://www.googleapis.com/auth/yt-analytics.readonly",
    "https://www.googleapis.com/auth/youtube.readonly",
]
ENABLE_URL = "https://console.cloud.google.com/apis/library/youtubeanalytics.googleapis.com"


class NotReady(Exception):
    """Something the channel owner has to do first; the message says what."""


def _token(secrets_dir):
    return os.path.join(secrets_dir, "stats_token.json")


def _save(secrets_dir, creds):
    with open(_token(secrets_dir), "w", encoding="utf-8") as fh:
        fh.write(creds.to_json())


def authorize(secrets_dir):
    from google_auth_oauthlib.flow import InstalledAppFlow

    client = os.path.join(secrets_dir, "client_secret.json")
    if not os.path.exists(client):
        raise NotReady("secrets/client_secret.json is missing. See SETUP.md, step 1.")
    os.environ["OAUTHLIB_RELAX_TOKEN_SCOPE"] = "1"  # unticked boxes are reported below instead of crashing
    flow = InstalledAppFlow.from_client_secrets_file(client, SCOPES)
    creds = flow.run_local_server(port=0, prompt="consent", access_type="offline")
    granted = set(creds.granted_scopes or creds.scopes or [])
    if not set(SCOPES) <= granted:
        raise NotReady("Both read-only boxes must be ticked on the Google screen. Run stats-auth again.")
    _save(secrets_dir, creds)


def credentials(secrets_dir):
    from google.auth.exceptions import RefreshError
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials

    if not os.path.exists(_token(secrets_dir)):
        raise NotReady("Not signed in for stats yet. Run: shorts.py stats-auth")
    creds = Credentials.from_authorized_user_file(_token(secrets_dir), SCOPES)
    if not creds.valid:
        try:
            creds.refresh(Request())
        except RefreshError:
            raise NotReady("The stats sign-in has expired. Run: shorts.py stats-auth")
        _save(secrets_dir, creds)
    return creds


def services(secrets_dir):
    from googleapiclient.discovery import build

    creds = credentials(secrets_dir)
    return (
        build("youtube", "v3", credentials=creds, cache_discovery=False),
        build("youtubeAnalytics", "v2", credentials=creds, cache_discovery=False),
    )


def _query(yta, start, end, **kw):
    """One report as a list of dicts."""
    r = yta.reports().query(ids="channel==MINE", startDate=start, endDate=end, **kw).execute()
    names = [c["name"] for c in r.get("columnHeaders", [])]
    return [dict(zip(names, row)) for row in r.get("rows") or []]


def collect(secrets_dir, svc=None):
    from googleapiclient.errors import HttpError

    yt, yta = svc or services(secrets_dir)
    try:
        return _collect(yt, yta, HttpError)
    except HttpError as e:
        text = str(e) + (e.content or b"").decode("utf-8", "replace")
        if "accessNotConfigured" in text or "SERVICE_DISABLED" in text:
            raise NotReady(f"Turn on the YouTube Analytics API first, wait a few minutes, then retry: {ENABLE_URL}")
        raise


def _collect(yt, yta, HttpError):
    items = yt.channels().list(part="snippet,statistics,contentDetails", mine=True).execute().get("items") or []
    if not items:
        raise NotReady("That Google account has no YouTube channel. Run stats-auth and pick the CENLIX channel.")
    ch = items[0]
    ids, page = [], None
    uploads = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    while True:
        r = yt.playlistItems().list(part="contentDetails", playlistId=uploads, maxResults=50, pageToken=page).execute()
        ids += [i["contentDetails"]["videoId"] for i in r.get("items", [])]
        page = r.get("nextPageToken")
        if not page:
            break
    videos = []
    for k in range(0, len(ids), 50):
        r = yt.videos().list(part="snippet,statistics,status", id=",".join(ids[k:k + 50])).execute()
        for v in r.get("items", []):
            s = v.get("statistics", {})
            videos.append({
                "id": v["id"], "title": v["snippet"]["title"], "published": v["snippet"]["publishedAt"][:10],
                "privacy": v["status"]["privacyStatus"], "views_now": int(s.get("viewCount", 0)),
                "likes_now": int(s.get("likeCount", 0)), "comments_now": int(s.get("commentCount", 0)),
            })

    start = ch["snippet"]["publishedAt"][:10]
    end = dt.date.today().isoformat()
    skipped = []

    def report(name, **kw):
        """A report Google refuses is noted and left out; missing access still stops the run."""
        try:
            return _query(yta, start, end, **kw)
        except HttpError as e:
            if e.resp.status == 400:
                skipped.append(name)
                return []
            raise

    core = "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage"
    totals = report("totals", metrics=core + ",likes,shares,subscribersGained,subscribersLost")
    traffic = report("traffic sources", dimensions="insightTrafficSourceType", metrics="views,estimatedMinutesWatched")
    search = report("search terms", dimensions="insightTrafficSourceDetail", metrics="views",
                    filters="insightTrafficSourceType==YT_SEARCH", sort="-views", maxResults=25)
    countries = report("countries", dimensions="country", metrics="views,averageViewPercentage")
    for v in videos:
        rows = report(f"watch time {v['id']}", metrics=core + ",subscribersGained", filters=f"video=={v['id']}")
        v["analytics"] = rows[0] if rows and rows[0]["views"] else {}  # zeros only mean "not processed yet"
        v["retention"] = []
        if v["analytics"].get("views"):
            rows = report(f"retention {v['id']}", dimensions="elapsedVideoTimeRatio", metrics="audienceWatchRatio",
                          filters=f"video=={v['id']}")
            v["retention"] = [[r["elapsedVideoTimeRatio"], r["audienceWatchRatio"]] for r in rows]
    st = ch.get("statistics", {})
    return {
        "channel": ch["snippet"]["title"], "from": start, "to": end,
        "subscribers": int(st.get("subscriberCount", 0)), "views_now": int(st.get("viewCount", 0)),
        "totals": totals[0] if totals else {}, "traffic": sorted(traffic, key=lambda r: -r["views"]),
        "search_terms": search, "countries": sorted(countries, key=lambda r: -r["views"]),
        "videos": videos, "skipped": skipped,
    }


def _at(curve, x):
    return min(curve, key=lambda p: abs(p[0] - x))[1] if curve else None


def _pct(x, scale=1):
    return "-" if x is None else f"{x * scale:.0f}%"


def markdown(d):
    t = d["totals"]
    out = [f"# {d['channel']}: YouTube numbers, {d['from']} to {d['to']}", "",
           f"Subscribers: {d['subscribers']}. Views now: {d['views_now']}.", ""]
    if t.get("views"):
        out += [f"Analytics so far: {t['views']} views, {t['averageViewDuration']} s average watch time, "
                f"{t['averageViewPercentage']:.0f}% of each video watched on average.", ""]
    else:
        out += ["Google Analytics has no processed views for this period yet.", ""]
    out += ["| Short | Published | Privacy | Views now | Views analysed | Avg watched | Avg seconds | Watching at 25% | At 50% | At 75% |",
            "|---|---|---|---|---|---|---|---|---|---|"]
    for v in d["videos"]:
        a, r = v["analytics"], v["retention"]
        title = v["title"].replace("|", "/")
        out.append(f"| {title} | {v['published']} | {v['privacy']} | {v['views_now']} | "
                   f"{a.get('views', 0)} | "
                   f"{_pct(a.get('averageViewPercentage'))} | {a.get('averageViewDuration', '-')} | "
                   f"{_pct(_at(r, .25), 100)} | {_pct(_at(r, .5), 100)} | {_pct(_at(r, .75), 100)} |")
    for name, rows, key in (("Where views come from", d["traffic"], "insightTrafficSourceType"),
                            ("YouTube searches", d["search_terms"], "insightTrafficSourceDetail"),
                            ("Countries", d["countries"], "country")):
        out += ["", f"## {name}", ""]
        out += [f"- {r[key]}: {r['views']} views" for r in rows] or ["No data yet."]
    if d["skipped"]:
        out += ["", "Reports Google refused: " + ", ".join(d["skipped"])]
    out += ["", "Watching percentages can pass 100% when people replay a Short. Analytics runs behind the live view "
            "count, and the API has no \"viewed vs. swiped away\" figure: that one is only in YouTube Studio."]
    return "\n".join(out) + "\n"
