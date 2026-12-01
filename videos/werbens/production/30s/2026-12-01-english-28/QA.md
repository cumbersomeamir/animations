# QA — Werbens English-28 30 s #01 "CLOSED ON BLACK FRIDAY?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-01-english-28/werbens-30s-english28-01.mp4`
**sha256:** `7c10b9a6b64128eacf92848e37a79e597fca2002a70680b347947d882caef29d` · 11,018,745 bytes · checked 2026-12-01
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english28-01-thumbnail.png` (1080×1920; sha256 `ab3f653b66c60753aded0345fb67937a379931de24ab2e9c0d7f501103ec107c`)
- `.jpg` (sha256 `55e68e5da49d0f6488d3f919cff30c5c1350ef286603c757e1fa10d760b7011d`)

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch28 brief.
**Topic:** how REI's Black Friday closure made #OptOutside newsworthy (not covered before; see `context/44` §2).
**Sources:** REI's own newsroom refused automated access, and an archived copy was not used (the session's safety check refused it;
not worked around). Instead, two contemporaneous reports quote REI's announcement and its chief executive directly: Bicycle Retailer
(27 Oct 2015) and ABC7/AP (27 Nov 2015) (`context/44` §4). No sales, participation, media-impression or award figures are used.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~194 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 1327.9 s; `build/page-log.txt`: no console errors or warnings | PASS |

## 2. First frame + story structure + pacing (context/27 incl. §5)
**Frame 0** (`qa/frames/f000-firstframe.png`): a Black Friday shopping street at night. Lit DEALS and SALE shopfronts with queues sit
either side of one nameless shuttered store with a CLOSED sign; the headline "CLOSED ON / BLACK FRIDAY?" (4 words) sits over a clear
night sky. The mountains are not yet visible; they rise later, on "go outside". No intro, no fade. The same image is the thumbnail,
with the app logo row added.

| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.5 s | L1 "Why would a store close on Black Friday?" 0.15–2.02 s; the CLOSED sign swings on "close"; SALE signs blink on "Black Friday". |
| Super hook | 2.5–8.8 s | L2 "In 2015 REI shut all 143 stores and paid staff to go outside." 2.53–8.30 s. The shutter drops its last bit on "shut". A panel of 143 store icons grows up out of the shuttered store's roof as the camera rises and goes dark on "stores" (143 STORES). Coins rise over the roof on "paid". The mountain range rises and the staff walk up a trail past the #OptOutside sign. |
| Build-up + proof | 8.8–22.5 s | **L3 (8.83–11.15 s):** a date rail draws on the road from OCT 26 by the viewer to NOV 27 at the closed door (A MONTH AHEAD). **L4 (11.68–14.59 s):** lateral dolly along the shopfronts as queues surge into the other stores; a spotlight finds the closed door on "closed". **L5 (14.98–17.13 s):** press pawns arrive, cameras flash, and news cards fly onto OCT 27, one day after the announcement (NEWS IN A DAY). **L6 (17.63–22.31 s):** over the roofs to the mountain; people appear along the trail, plan bubbles pop, and the #OptOutside sign lights. |
| Payoff | 22.5–26.25 s | L7 "Do the opposite, say why, and give people a way to join." 22.83–26.04 s. The CLOSED sign turns to show its mountain on "say why", then a high overview as people on the trail hop on "a way to join" (DO THE OPPOSITE). |
| CTA | 26.25–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s; stage sinks 26.25 s; logo tile 26.38–26.74 s; wordmark 27.55 s. |

**Claims** (tagged in `context/44` §4):
- **Documented in reports quoting REI:**
  - 2015, all 143 stores closed on Black Friday (Nov. 27), and employees paid for the day "to head outside";
  - announced Oct. 26, a month ahead;
  - by 27 Oct 2015, the day after the announcement, USA Today and Time.com had picked it up;
  - #optoutside encouraged people to share their plans to spend the day outdoors.
- **Interpretation, in the CEO's own framing:** "While others fought for shoppers" ("while the rest of the world is fighting it
  out in the aisles").
- **Practical advice:** "Do the opposite, say why, and give people a way to join."

## 3. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. "REI" is spoken as the letters R-E-I. The caption shows "#OptOutside" while the voice says "hashtag
OptOutside" (the new optional `say` field in `tts.mjs`). Pauses between lines (word timings, `src/words.json`): 0.39–0.53 s, and
0.99 s before the CTA.

**Final-mix ASR (Whisper base.en):** per-line windows:
- L1 8/8, L2 11/11, L3 9/9, L4 9/9, L5 9/9, L6 9/9 (heard "#optoutside"), L7 12/12.
- L8 6/7: "Werbens" heard as "Warbins" (known; the name is on screen).

The whole-mix transcript matches the script apart from the brand name, including "2015", "REI", "143 stores", "late October" and
"Hashtag Opt Outside".

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§6).

**Captions:** 12 groups (shortest 1.52 s, L6 group 1); words brighten at their onsets (Whisper + `WORD_FIX` pins for L2).

**Audio:** −15.0 LUFS integrated, peak −1.9 dBFS, LRA 2.7 LU, flat factor 0 (float mix and stems: 0 NaN/Inf). Stems: voice
−20.9, music −31.6, foley −35.6 LUFS. Same recipe as earlier episodes: held pads, piano cued to events, synthesised foley, no loops.

## 4. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
| Element | Measured | Allowed |
|---|---|---|
| Caption pill (text) | x 138–862 (text x 168–832), y 293–447 (text y 309–429), at most 2 lines | x 100–900 / y 280–460 |
| Frame-0 headline | 13 frames, x 116–884, y 330–581 | x 100–900 / y 230–1500 |
| Big labels, wordmark, tagline | x 130–870, y 574–1456 | x 100–900 / y 560–1500 |

All 900 frames were sampled: 0 captions outside, 0 elements outside, 0 overlaps, never two big labels, no headline conflicts, and
nothing in y 0–300 except the pill's top edge. Two caption groups were rebalanced before the render (L4 split in two, L5 broken after
"national news"); an earlier check had shown the widest pill touching the band edges. Labels carry a dark drop-shadow halo for contrast
(colours unchanged). Result: PASS.

## 5. Brand (live app.werbens.com, re-checked 2026-12-01; `context/17`, `context/44` §3)
Dark-navy hero theme and the app palette on the street, stores, signs and labels. The logo tile uses the unchanged app logo SVG
(sha256 816c1761…); the wordmark is Space Grotesk 700 with the 135° gradient. No REI logo, colours, typefaces, photos or store design;
the closed store has no name; "#OptOutside" appears only as plain text on a trail sign.

## 6. Visual review of the final MP4 (frames as stills; `qa/cuts.png`, `qa/cuts-b.png`, `qa/transition-sheet.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0; headline → caption; sign swing (1.0 s)
- push in; the panel grows out of the roof (4.7 s); 143 STORES lit, then dark in a wave (5.3–6.8 s)
- coins over the roof (7.5 s); range rising and staff on the trail (7.7–8.8 s)
- date rail OCT 26 → NOV 27 (9.2–10.7 s)
- dolly along the shopfronts; spotlight on the closed door (11.5–14.8 s)
- press, flashes, news cards on OCT 27 (15.3–17.5 s)
- mountain, people, plan bubbles, the #OptOutside sign lighting (18.2–21.7 s)
- the sign turning to its mountain (23.0–24.3 s); overview (25.3–26.3 s)
- CTA tile, wordmark, tagline (26.8–29.97 s)

Objects stay in frame through every move, no assets are missing, and the ending holds to the last frame.

**Render 1 was rejected after review** (kept in the scratchpad, not committed). Its stream checks passed (30.000 s, 900 frames, 0 decode
errors, −15.0 LUFS), but the camera rose into empty sky before the 143-store panel appeared, leaving two-thirds of the frame dark during
"shut all 143 stores" (4.4–5.0 s). Render 2 grows the panel up out of the shuttered store's roof as the camera rises; everything else
is unchanged. Render 2 is the delivered file.

## 7. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app.
- REI's own newsroom pages could not be read directly (automated access refused); facts rest on the two contemporaneous reports above.

## 8. Earlier outputs
All 30 earlier Werbens MP4s (including english-26 `c5276aef…` and english-27 `691a4def…`) match their committed git blobs; nothing was
deleted or overwritten.
