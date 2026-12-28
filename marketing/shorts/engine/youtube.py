"""Upload to YouTube with the official YouTube Data API v3 (OAuth, upload scope only).

secrets/client_secret.json  - the OAuth client you create in Google Cloud Console (Desktop app)
secrets/token.json          - written once by `shorts.py auth`, refreshed automatically after that
"""
from __future__ import annotations

import os
import random
import time

SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
RETRY_STATUS = {500, 502, 503, 504}


def _paths(secrets_dir):
    return os.path.join(secrets_dir, "client_secret.json"), os.path.join(secrets_dir, "token.json")


def authorize(secrets_dir):
    """Opens the browser once so the channel owner can grant upload permission."""
    from google_auth_oauthlib.flow import InstalledAppFlow

    client, token = _paths(secrets_dir)
    if not os.path.exists(client):
        raise FileNotFoundError(f"Missing {client}. See SETUP.md, step 1.")
    flow = InstalledAppFlow.from_client_secrets_file(client, SCOPES)
    creds = flow.run_local_server(port=0, prompt="consent", access_type="offline")
    with open(token, "w", encoding="utf-8") as fh:
        fh.write(creds.to_json())
    return creds


def credentials(secrets_dir):
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials

    _, token = _paths(secrets_dir)
    if not os.path.exists(token):
        return None
    creds = Credentials.from_authorized_user_file(token, SCOPES)
    if not creds.valid:
        if creds.expired and creds.refresh_token:
            creds.refresh(Request())
            with open(token, "w", encoding="utf-8") as fh:
                fh.write(creds.to_json())
        else:
            return None
    return creds


def clean(text):
    """YouTube rejects < and > in titles and descriptions."""
    return text.replace(" > ", " › ").replace(">", "›").replace("<", "‹")


def upload(secrets_dir, path, title, description, tags, privacy="public", category="26", log=print):
    from googleapiclient.discovery import build
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload

    creds = credentials(secrets_dir)
    if creds is None:
        raise PermissionError("Not authorised yet. Run: shorts.py auth")
    youtube = build("youtube", "v3", credentials=creds, cache_discovery=False)
    tags_ok, total = [], 0
    for t in tags:
        t = clean(t).replace(",", " ")
        if total + len(t) + 1 > 480:
            break
        tags_ok.append(t)
        total += len(t) + 1
    body = {
        "snippet": {
            "title": clean(title)[:100],
            "description": clean(description)[:4900],
            "tags": tags_ok,
            "categoryId": category,
            "defaultLanguage": "en",
            "defaultAudioLanguage": "en",
        },
        "status": {
            "privacyStatus": privacy,
            "selfDeclaredMadeForKids": False,
            "embeddable": True,
            "containsSyntheticMedia": False,  # motion graphics, no realistic altered or synthetic people or events
        },
    }
    media = MediaFileUpload(path, mimetype="video/mp4", chunksize=8 * 1024 * 1024, resumable=True)
    request = youtube.videos().insert(part="snippet,status", body=body, media_body=media, notifySubscribers=(privacy == "public"))
    response, attempt = None, 0
    while response is None:
        try:
            status, response = request.next_chunk()
            if status:
                log(f"upload {int(status.progress() * 100)}%")
        except HttpError as e:
            if e.resp.status in RETRY_STATUS and attempt < 6:
                attempt += 1
                wait = min(60, 2 ** attempt + random.random())
                log(f"server error {e.resp.status}, retrying in {wait:.0f}s")
                time.sleep(wait)
                continue
            raise
        except (ConnectionError, TimeoutError, OSError) as e:
            if attempt < 6:
                attempt += 1
                wait = min(60, 2 ** attempt + random.random())
                log(f"network error ({e}), retrying in {wait:.0f}s")
                time.sleep(wait)
                continue
            raise
    return response["id"]
