# CENLIX daily Shorts: setup and daily use

Every day at **17:00** (this PC's time), Windows runs `shorts.py daily`. It takes the next **approved** Short from `content/queue.json`, builds the video with original music, and uploads it to your YouTube channel as a public Short. It posts at most one a day. If it fails, it tries again later that day and writes the reason to `LAST_RUN.txt`.

**Already done:**
- the video and music engine;
- 30 Shorts in the queue;
- the Python environment (`.venv`);
- the Windows task "CENLIX daily Short".

**You need to do three things once:** steps 1 to 3 below. Allow about 20 minutes.

Run all commands in PowerShell, from this folder:

```powershell
cd C:\Users\DELL\Downloads\CENLIX\marketing\shorts
```

---

## Step 1: Create your Google upload key (Google Cloud Console, about 10 minutes)

1. Go to https://console.cloud.google.com/ and sign in with the Google account that owns the YouTube channel.
2. **Create a project.** Use the project menu at the top, then **New project**, and name it, for example, `CENLIX Shorts`. Then select it.
3. **Turn on the YouTube Data API v3.** Open **APIs & Services → Library**, search for **YouTube Data API v3**, and click **Enable**.
4. **Set up the sign-in screen.** Open **Google Auth Platform** (or **APIs & Services → OAuth consent screen**) and click **Get started**:
   - App name: `CENLIX Shorts`, with your email as the support email.
   - Audience: **External**.
   - Contact email: your email. Accept the policy and click **Create**.
5. **Publish the app.** Open **Audience** and click **Publish app** so the status reads **In production**.
   ⚠️ **Don't skip this.** In "Testing" status, Google's sign-in expires after 7 days and the daily uploads stop.
6. **Create the key.** Open **Clients → Create client**:
   - Application type: **Desktop app**.
   - Name: `shorts uploader`.
   - Click **Create**, then **Download JSON**.
7. **Save the key.** Save the downloaded file in this folder's `secrets` folder, renamed to exactly **`client_secret.json`**:
   `C:\Users\DELL\Downloads\CENLIX\marketing\shorts\secrets\client_secret.json`

**Keep the `secrets` folder private.** Git already ignores it, so it's never pushed to GitHub.

## Step 2: Sign in once (about 2 minutes)

```powershell
.\.venv\Scripts\python.exe shorts.py auth
```

A browser window opens:

1. Choose your Google account. If your channel is a **Brand Account**, pick the **channel** when asked.
2. Google warns **"Google hasn't verified this app"**. That's expected, because it's your own private app. Click **Advanced → Go to CENLIX Shorts (unsafe)**.
3. Allow **"Manage your YouTube videos"**. The uploader only requests permission to upload.

The terminal then says `Done`. Your permission is saved in `secrets\token.json` and renews itself automatically.

**Never type your password anywhere except Google's own sign-in page.**

## Step 3: Review and approve the Shorts

1. **Read the sheet.** Open `content\QUEUE-REVIEW.md`. It shows every Short's on-screen text, title and description.
2. **Watch a few if you like.** Render any one without uploading it:

```powershell
.\.venv\Scripts\python.exe shorts.py preview 07
```

   The video appears in `output\previews\`. Six are already there: 03, 05, 14, 15, 20 and 26.
3. **Approve.** Approve everything:

```powershell
.\.venv\Scripts\python.exe shorts.py approve all
```

   Or approve only specific Shorts:

```powershell
.\.venv\Scripts\python.exe shorts.py approve 01 02 03
```

**Only approved Shorts are ever posted.** To change any wording, tell Claude which Short to change and how.

---

## Day to day

| What you want | Command |
|---|---|
| See if today's Short went out | `.\.venv\Scripts\python.exe shorts.py status`, or open `LAST_RUN.txt` |
| See every Short and its YouTube link | `.\.venv\Scripts\python.exe shorts.py list` |
| Full history of runs | `logs\` (one file a month) |
| Post one right now instead of waiting | `Start-ScheduledTask -TaskName "CENLIX daily Short"` (skipped if one was already posted today) |
| Change the posting time | Edit `post_time` in `config.json`, then run `.\install_schedule.ps1` |
| See how the upcoming Shorts look (one still per scene, fast) | `.\.venv\Scripts\python.exe shorts.py stills`, then open `output\stills\` |
| See what people are searching for right now | `.\.venv\Scripts\python.exe shorts.py trends` (also runs by itself once a month; report in `content\trends\`) |
| Pause posting | `Disable-ScheduledTask -TaskName "CENLIX daily Short"` (undo with `Enable-ScheduledTask`) |
| Remove the schedule completely | `Unregister-ScheduledTask -TaskName "CENLIX daily Short" -Confirm:$false` |

**When the queue runs out**, `LAST_RUN.txt` says `QUEUE EMPTY` and nothing is posted. Ask Claude to "write the next 30 Shorts", review them, and approve them.

## Channel numbers (optional)

A second, read-only sign-in lets the system read views, watch time, search terms and countries. It can't upload, edit or delete anything, and daily posting doesn't depend on it.

1. In the `cenlix-shorts` Google Cloud project, turn on the **YouTube Analytics API**: https://console.cloud.google.com/apis/library/youtubeanalytics.googleapis.com
2. Run `.\.venv\Scripts\python.exe shorts.py stats-auth`, choose the CENLIX channel and tick both boxes.
3. Run `.\.venv\Scripts\python.exe shorts.py stats` whenever you want a report. It's saved in `stats/`, which stays out of git.

"Viewed vs. swiped away" isn't in Google's API. It's only in YouTube Studio.

## Voice-over

Set `"voice_over": true` in `config.json` to add a spoken voice to every Short that has text in `content/voiceover.json`, or `false` to go back to music only.
Each on-screen line appears when it's said, and the music gets quieter under the voice. It's the same voice as the long videos (`af_heart`) and runs on this PC.
Hear one without uploading it: `.\.venv\Scripts\python.exe shorts.py preview 11 --voice`. Check all lengths: `shorts.py check --voice`.
It needs the two model files in `marketing/long/voice/`. If they're missing, the Short is posted with music only and the log says so.

## How each Short gets its own look

Every Short is drawn in one of 12 visual worlds, each with its own setting, fonts, list design, animations, scene transitions and music:
neon, paper notebook, phone screen, terminal, blueprint, cork board with sticky notes, colour blocks, TV news, 80s retro tape, till receipt, frosted glass and chalkboard.
The world is set by `"style"` in `content/queue.json`, picked to fit the topic, and never the same twice in a row. A Short without one gets a world the last few Shorts didn't use.
Fonts come from the project's `assets` folder and from fonts that ship with Windows (Impact, Georgia, Consolas, Segoe UI, Rockwell and others). They're used only to draw the video; no font files are shared.

## Things that stop a post

- **The PC is off or signed out at 17:00.** The task runs as soon as you're signed in again (it has "run if missed" turned on). It can also wake the PC from sleep, but only if wake timers are allowed: in Windows, go to **Power Options → Change advanced settings → Sleep → Allow wake timers** and set it to **Enable**.
- **No internet:** it retries twice, 30 minutes apart.
- **Google sign-in expired or revoked:** `LAST_RUN.txt` says `FAILED: not signed in`. Run `shorts.py auth` again.
- **YouTube rejects a video:** the reason is in `logs\`, and the same Short is tried again the next day.

## Facts and rules this system keeps to

- **On-screen facts come only from the published guides** on cenlixiptv.com and from confirmed business facts: prices, the trial and payment methods.
- **All music and sound are generated by the code.** Nothing is downloaded, so there's nothing for a copyright claim to match.
- **No channels, sports, films or third-party logos appear on screen.**
- **Each upload is marked as not made for kids,** with no altered or synthetic media. These are motion graphics, not realistic footage.
- **If prices change on the site,** Short #30 (price per screen) must be updated before it's posted. `shorts.py check` doesn't know about price changes.

## YouTube API notes (checked December 19, 2026)

- **Public uploads work without an audit.** Since November 2, 2026, uploads from unaudited API projects are no longer forced to private (YouTube Data API revision history).
- **Upload limit:** each upload uses 1 unit of the separate upload quota, which allows 100 uploads a day per project. One a day is far below that.
