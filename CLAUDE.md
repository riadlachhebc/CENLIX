# CENLIX project handoff

Claude Code reads this file at the start of every chat. It carries what earlier chats decided, did and left open.
**State as of January 1, 2027.** Update the "Status" and "Next" sections whenever something is finished.

## The business (confirmed by the owner)

- CENLIX sells IPTV subscriptions to viewers in the United States. Site: **https://cenlixiptv.com**. The owner does **not** own cenlix.com; never link or redirect to it.
- `lib/businessFacts.ts` and `lib/pricingData.ts` are the only sources for facts and prices. Read them; don't quote from memory.
- Plans: 3, 6 or 12 months, 1 to 4 connections. No 1-month plan. One-time payment, no auto-renewal.
- Free 24-hour trial, requested on WhatsApp, no payment needed. **The trial covers one screen only** (owner, December 28, 2026); never suggest testing several screens during it. The wording lives in `BUSINESS.freeTrial.covers`. Plan and trial buttons open WhatsApp with the message filled in.
- No registered company or postal address yet.

## Rules the owner set

- Never invent facts, prices, features, reviews, ratings, customer numbers, awards, licences, search volumes or rankings. Don't say CENLIX is licensed or authorized.
- No fake urgency, fake discounts or misleading claims.
- Don't change prices, remove pages or redesign the site unless asked. Keep the CENLIX brand identity.
- Separate verified findings from recommendations and assumptions.
- **Commit and push only when the owner says so.** Every push to `main` deploys the live site through Vercel.
- **Publish nothing on YouTube without the owner's go-ahead.** The daily Shorts are already approved.
- Every video, Short or long, needs its **own** design, environment and content, not just a new topic.
- Shorts topics should come from what people search for and the problems they have, not only from our own guides.
- Never commit keys, tokens, customer phone numbers or trial logins. The owner does every sign-in personally.
- Explain things simply, in plain English, with short clear steps.

## Status

**Website: live.** Next.js 14, TypeScript, Tailwind, on Vercel. Articles are in `lib/blogData.ts`; each has at least 3 SVG pictures, 3 brand links to the home page, and a call to action. Articles are listed newest first. Policy pages are published. Search Console is connected and the sitemap submitted.

**SEO reports: `seo-audit/`.** Start with `09-full-seo-audit-2026-12-16.md` (latest audit and what was fixed) and `10-profile-and-outreach-kit-2026-12-19.md` (bios, listings and outreach texts).

**Daily Shorts: running on the second PC only** (`C:\Users\DELL\Downloads\CENLIX`), moved there on December 28, 2026. The owner turned the task off on the first PC (`C:\Users\Ryad\Downloads\Mybrnd`); don't turn it on again there. `marketing/shorts/`, guide in `SETUP.md`. Windows task "CENLIX daily Short" posts one approved Short at 17:00 on that PC's clock, which is Morocco time (noon Eastern in winter), not Mountain Time. 18 approved Shorts were left on January 1, 2027, enough through January 18 at one a day. No Short was posted on December 31: the laptop was asleep on battery and hibernated at 12:17, so it must be plugged in at 17:00.

**Voice-over for Shorts:** asked for by the owner on December 28, 2026. The owner heard the sample and approved it the same day, so it is on (`voice_over` in `config.json`) from the December 29 Short. The spoken text is in `content/voiceover.json`; every new Short needs an entry there.

**Five long videos: uploaded to @cenlixtv, scheduled by the owner in YouTube Studio.** The owner approved the voice.

| # | Topic | Look | YouTube id | Planned |
|---|---|---|---|---|
| 1 | What is IPTV? | subway map | VRUpYv_CCxk | Dec 28 |
| 2 | Samsung and LG TVs | printed manual | 2Bme3cMiYhk | Dec 30 |
| 3 | IPTV Smarters: Xtream Codes or M3U | pixel arcade fight | kNgJS7oeHoU | Jan 2 |
| 4 | TiviMate | neon TV guide | qDxuaYy2eCw | Jan 4 |
| 5 | Fix buffering | water pipes | _aSwLW56IsY | Jan 6 |

## Next

1. **Shorts numbers, checked December 31, 2026:** 220 views analysed, 192 of them (87%) from YouTube search and 22 from the Shorts feed. In the three Shorts with enough data, viewers stay through the opening and leave during the CENLIX ending. With the voice-over, openings are already about 3 s, but endings are about 8 s. The owner chose shorter endings: Shorts 13 to 30 now end in 5 s (Short 21: 6 s) with `"short": true` on the offer scene; use it for every new Short. The second PC pulled this on January 1, before posting any of them. Most views come from search, so on December 31 the waiting Shorts also got titles built from real YouTube searches and were reordered, most-searched problems first. Write new titles the same way: check autocomplete, name the device or app, and keep the title true to the video. Next check: about January 10, together with the long videos.
2. **About January 6:** ask the owner for a new Search Console export and compare it with December.
3. **About January 10:** check views and watch time of the long videos and choose the next topics from that.
4. **Before January 17:** write the next Shorts, let the owner review them, then approve them.
5. **Outreach:** the kit is written; the owner hasn't started it. First send a test email to support@cenlixiptv.com: its mail records exist since late December 2026, but delivery hasn't been tested.
6. **Owner's own steps:** request indexing for updated pages in Search Console; YouTube end screens (last 7 seconds); channel name and banner; WhatsApp away message.
7. **Offered, no answer yet:** an email option beside the WhatsApp trial button; cookie-free visit counting.
8. **Open question for the owner:** the first FAQ answer in `lib/faqData.ts` says "authorized video feeds". Confirm it is true or remove the phrase.

## Working on another PC

**Website**
```powershell
npm install
npm run dev
```

**Git.** The second PC works on `main` and pushes with `git push origin main`. The first PC works on branch `seo-optimization` and pushes with `git push origin seo-optimization:main`. On a fresh clone, work on `main` and use `git push origin main`. Always `git pull` before starting, on both PCs.

**Video tools** (Windows, Python 3.12, Node, Microsoft Edge)
```powershell
cd marketing\shorts
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r ..\requirements.txt
```

These are deliberately not in Git. Copy them from the first PC with a USB drive if they're needed:

| Folder | What it is |
|---|---|
| `marketing/shorts/secrets/` | YouTube sign-in. Keep it private, or sign in again with `shorts.py auth` and `shorts.py stats-auth` |
| `marketing/long/voice/` | voice model, 354 MB, needed to record new speech |
| `marketing/long/output/` | finished videos and recordings (only text, captions and thumbnails are in Git) |

**The second PC** has Python 3.12, the Shorts packages and both YouTube sign-ins (upload and read-only numbers). It also has the voice model and the speech packages.

**Only one PC may run `install_schedule.ps1` or `shorts.py daily`: the second PC.** Each PC keeps its own list of posted Shorts (`state/posted.json`), so the same Short could be posted twice.

## Making a long video

Folder `marketing/long/`. `PY` is `../shorts/.venv/Scripts/python.exe`; run the steps in Git Bash.

1. `videos/<name>/script.json`: the text by chapter, with `{cue}` markers.
2. `$PY engine/voice.py videos/<name> output/<name>`: speech (`af_heart`, speed 1.0), timings and captions. Respell hard names in `SAY`. `engine/retake.py` re-records single sentences. Then `$PY engine/captions.py output/<name>/captions.srt`.
3. `videos/<name>/scene.html` and `scene.js`: the picture, built with `engine/stage.js`, `art.js` and `kit.js`.
4. `node engine/render.mjs lint videos/<name>/scene.html`: finds text that overlaps or leaves the screen. `bash engine/look.sh <name> a 5,20,60`: contact sheet of those seconds.
5. `bash engine/film.sh <name>`: renders the picture. **5 browsers, one video at a time;** 8 used all 16 GB of memory.
6. Add the video's own music to `BAND` in `engine/mix.py`, then run `mix.py` and `check.py`.
7. `thumb.html` and `output/<name>/youtube.txt`, then `engine/upload.py <name>`: uploads as **private** and never uploads the same video twice.

The YouTube permission covers uploads and thumbnails only. Publishing, end screens and caption files are done by the owner in Studio.
