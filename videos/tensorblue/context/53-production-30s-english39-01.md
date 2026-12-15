# 53 — Batch `2026-12-15-english-39` (batch39) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-15-english-39/tensorblue-30s-english39-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english39-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-15-english-39/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (15 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 38 was complete:** pushed as `eddf65a`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-39 duplicate:** no `*english-39*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 15 Dec 2026)
- **Proposed topic:** "How a calendar app computes recurring events in different time zones around daylight saving. Use an animated concrete example and exact current Tensorblue branding."
- **Rule:** "Check actual prior deliveries and substitute a verified fresh same-genre angle if needed. Preserve approved format and feedback."
- **Thumbnail:** "Compare two truthful thumbnails at 160 px and use the stronger as frame zero. Strong focal point, little text, immediate hook, animated proof, payoff and relevant app CTA."
- **Kept:** English voiceover and upper safe-area English captions only; original music below narration; exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC; verify full decode, frames, audio and captions.

## Topic decision (kept: new to the channel)
- **Search:** all of `context/` for time zone, daylight, DST, recurr, RRULE, calendar, iCalendar, tzdata, IANA, UTC offset, clock change, summer time, meeting, reminder, alarm and local time.
- **Only unrelated hits:**
  - english-13 mentions a "Calendar" screen as a navigation example (undo episode);
  - english-20 has a "30 DAYS" block;
  - english-36 (TOTP) has a note on clock sync.
- **Delivered hooks:** none of the delivered caption hooks covers recurring events, time zones or daylight saving.
- **Angle (app development, a feature every calendar app ships):** a weekly meeting set in New York is stored as **a rule plus a named time zone**. Each instance keeps New York's wall-clock time and gets New York's offset *for that date*. Around the March clock changes (US first, UK two weeks later) a viewer in London sees it at 1 PM for two Mondays, although nobody moved it. Storing one fixed UTC time instead would move it for New York.
- **Builder payoff:** store the time zone name (e.g. `America/New_York`), not the offset (`UTC−05:00`). Google's Calendar API makes the zone name required for recurring events.

## Branding check (15 Dec, tensorblue.com): **site down**
- **Fetch:** `https://tensorblue.com/`, `https://www.tensorblue.com/`, `http://tensorblue.com/` and `/tensorblue-logo.svg` all returned **HTTP 402 "Payment required" — `DEPLOYMENT_DISABLED`** (server Vercel, header `x-vercel-error: DEPLOYMENT_DISABLED`). The Wayback Machine API returned 429 or nothing.
- **Used instead:** the last served copy, fetched 14 Dec for english-38 (homepage HTML, the three Next.js stylesheets `0a91c3848d592176.css`, `d62d7f7fb71b1aec.css`, `f4853a8061db570d.css`, and the logo). These were byte-identical to the 13 Dec copies.
- **Logo:** the committed `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69`) is identical to the logo served on 14 Dec.
- **Palette (unchanged):** core `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`; tokens red-500 `#FB2C36`, green-400 `#05DF72`, amber-400 `#FFB900`.
- **Colours used this round:**
  - **blue-500:** New York header and date bands, "A RULE, NOT TIMES", the "UTC−4" offset chips, wipes;
  - **amber-400:** London's 1 PM tiles, the "+1 h" clock-change strips, "1 HOUR EARLY?", "NEW YORK: MAR 14", "LONDON: MAR 28", "1 PM, NOT 2";
  - **red-500:** the "−1 h" chip, the "stored UTC 14:00" chips, New York's wrong 10 AM tiles, "FIXED UTC", "NEW YORK: 10 AM", the struck "UTC−05:00" and ✗ chips;
  - **green-400:** "STORE THE ZONE NAME", the highlighted `America/New_York` and the ✓ chip.
- **Action for the channel:** the website currently returns 402 and should be restored; until then the 14 Dec copy is the latest verifiable branding.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** in our test, London sees the New York 9 AM meeting at 2 PM on Mon 8 March 2027 and at 1 PM on Mon 15 March (and 22 March), with no change to the event.
- **Candidate A ("the jump"):** hook **NOBODY MOVED IT** (white) / **1 HOUR EARLY?** (amber). Close-up of London's column: "MON MAR 8 · 2 PM" (white) above "MON MAR 15 · 1 PM" (amber), with a red "−1 h" chip.
- **Candidate B ("the board"):** hook **SAME MEETING** / **1 PM, NOT 2?**. The whole board: New York's four 9 AM tiles beside London's 2 / 1 / 1 / 2 PM.
- **Comparison:** both rendered from the scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-38, 37, 36, 35): `qa/thumbnail-compare-160.png`.
- **A wins:** one focal point (the amber 1 PM tile and the red −1 h chip), two big tiles legible at 160 px, the question carries the tension.
- **Why B lost:** at 160 px its eight small tiles compete and their dates and times are tiny; there is no single focal point.
- **Output:** only A was exported. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`.
- **The opening pays off the thumbnail:** frame 0 is the thumbnail without the wordmark. The first words are "Nobody moved this meeting. Why is it an hour early?"; the 1 PM tile hops on "moved" and its amber edge pulses on "hour".
- **Exported thumbnail:** byte-identical to the final candidate A (`cmp`), SHA256 `e62ff72c602ff60012acc169951775b7e19011d148399f935a3abc3fd3302a8b`.

## The test (`src/demo/`; our own code, Node built-ins only)
**Setup:**
- **Expander (`tzrule.mjs`):** steps the *local* date by 7 days, keeps the local wall-clock time, then converts it to UTC with the zone's offset on that date (time zone data from Node's ICU via `Intl.DateTimeFormat`). Repeated local times take the first occurrence; skipped ones use the offset from before the gap (RFC 5545 §3.3.5, §3.3.10).
- **Shortcut for comparison:** store the first instance's UTC time and add 7 × 24 h.
- **Engine:** Node v22.23.5, ICU 78.3, tzdata 2026e. The current IANA release is 2026f (2026-10-27); its NEWS lists changes for Cuba, leap seconds and 1965/66 Brazil only, so New York and London are unaffected.

**RFC 5545's own examples (all pass):**
- `TZID=America/New_York:20071104T013000` (repeated) → 2007-11-04T05:30:00Z (1:30 AM EDT).
- `TZID=America/New_York:20070311T023000` (skipped) → 2007-03-11T07:30:00Z (3:30 AM EDT).
- "Weekly until December 24, 1997" from 2 Sep 1997 9:00 AM New York → 17 instances, all at 9:00 AM local, 8 in EDT then 9 in EST, as listed in §3.8.5.3.

**Episode case:** `DTSTART;TZID=America/New_York:20270308T090000`, `RRULE:FREQ=WEEKLY;COUNT=4`.

| Monday (2027) | New York | offset | UTC | London | fixed-UTC shortcut: New York / London |
|---|---|---|---|---|---|
| Mar 8 | 9 AM EST | UTC−5 | 14:00 | 2 PM GMT | 9 AM / 2 PM |
| Mar 15 | 9 AM EDT | UTC−4 | 13:00 | **1 PM** GMT | **10 AM** / 2 PM |
| Mar 22 | 9 AM EDT | UTC−4 | 13:00 | **1 PM** GMT | **10 AM** / 2 PM |
| Mar 29 | 9 AM EDT | UTC−4 | 13:00 | 2 PM BST | **10 AM** / 3 PM |

- **Clock changes found to the minute:** New York 2027-03-14T07:00:00Z (2 AM EST → 3 AM EDT); London 2027-03-28T01:00:00Z (1 AM GMT → 2 AM BST).
- **Result file:** `demo/out/tz-test.json`, deterministic (two runs byte-identical), SHA256 `2e9a6fdf…3780`.
- **Cross-check:** Python `zoneinfo` (system tzdata 2026e) gives the same UTC times (14/13/13/13) and London times (14/13/13/14, BST on 29 March).
- **The scene stops if anything changed:** `scene.mjs` re-expands the rule at start-up and refuses to render unless the dates, New York times, London times (2/1/1/2 PM, two Mondays at 1 PM), offsets, clock-change instants and the fixed-UTC shortcut (9/10/10/10 AM) match the JSON. Every time on screen is formatted from those results.

## Final script (as spoken; 81 words as timed, incl. CTA; speech ends at 25.95 s before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.99 | Nobody moved this meeting. Why is it an hour early? |
| L2 | 3.21–5.90 | It's a New York meeting: Mondays, nine a.m. |
| L3 | 6.12–8.35 | The app stores that rule, not fixed times. |
| L4 | 8.57–11.06 | Each Monday gets New York's offset for that date. |
| L5 | 11.28–15.09 | New York's clocks jump March fourteenth; London's, the twenty-eighth. |
| L6 | 15.31–18.50 | So for two Mondays, London gets one p.m., not two. |
| L7 | 18.72–22.26 | Store fixed UTC instead, and New York gets ten a.m. |
| L8 | 22.48–25.95 | Building a calendar? Store the time zone name, not the offset. |
| L9 | 27.00–29.62 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"Nobody moved this meeting. Why is it an hour early?"** is from London's point of view: 2 PM on 8 March, 1 PM on 15 March. The board shows that it is London's view.
- **"The app stores that rule"** means the event is stored as a start time in a named zone plus a recurrence rule (RFC 5545 DTSTART;TZID + RRULE; Google Calendar API `start.timeZone` + `recurrence[]`). It does not claim how any particular app stores events internally.
- **"Each Monday gets New York's offset for that date"** is the expansion step: same local time, offset looked up per date (RFC 5545's 1997 example: 9:00 AM EDT then 9:00 AM EST).
- **The dates** are the 2027 rules: the US "second Sunday of March" (NIST; "at present") = 14 March 2027; the UK "last Sunday in March" = 28 March 2027 (GOV.UK table). The example is in March 2027 so it lies in the future and uses currently published rules.
- **"Store the time zone name, not the offset"** — L8 first said "zone name"; ASR heard "own name", so it became "time zone name". The headline stays "STORE THE ZONE NAME" (short).
- **Timing:** proof by 22.26 s and payoff 22.48–25.95 s, inside the 27 s mark; speech ends 1.05 s before the CTA; the hook question is spoken by 2.99 s.

## Source → claim map (read 2026-12-15; quotes verbatim)
**Primary sources** (all fetched with curl on 15 Dec):
- **RFC 5545, Internet Calendaring and Scheduling Core Object Specification (iCalendar):** https://www.rfc-editor.org/rfc/rfc5545.txt
- **Google Calendar API v3, Events resource:** https://developers.google.com/workspace/calendar/api/v3/reference/events
- **GOV.UK, "When do the clocks change?":** https://www.gov.uk/when-do-the-clocks-change
- **NIST, Daylight Saving Time:** https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst
- **IANA Time Zone Database:** https://data.iana.org/time-zones/tzdb/ (`version`, `northamerica`, `europe`, `NEWS`)

| claim | kind | source and what it says |
|---|---|---|
| A New York meeting, Mondays 9 AM, is stored as a rule, not fixed times | documented + illustrative | RFC 5545 §3.8.5.3 example: "Weekly until December 24, 1997: DTSTART;TZID=America/New_York:19970902T090000 RRULE:FREQ=WEEKLY;UNTIL=19971224T000000Z". Google Calendar API `recurrence[]`: "List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545." The "Standup" event and its dates are our example. |
| Each Monday gets New York's offset for that date | documented + measured | RFC 5545 §3.8.5.3: "==> (1997 9:00 AM EDT) September 2,9,16,23,30; October 7,14,21 (1997 9:00 AM EST) October 28; November 4,11,18,25; December 2,9,16,23". Google: start.timeZone "For recurring events this field is required and specifies the time zone in which the recurrence is expanded." Test: offsets −300, −240, −240, −240 min. |
| New York's clocks jump March 14 (2027) | documented + measured | NIST: "At present, daylight saving time in the United States begins at 2:00 a.m. on the second Sunday of March (at 2 a.m. the local time time skips ahead to 3 a.m. so there is one less hour in that day)". tzdb `northamerica`: "Rule US 2007 max - Mar Sun>=8 2:00 1:00 D". Test: 2027-03-14T07:00:00Z. |
| London's, the 28th | documented + measured | GOV.UK: "In the UK the clocks go forward 1 hour at 1am on the last Sunday in March"; table row "2027 28 March 31 October". tzdb `europe`: "Rule EU 1981 max - Mar lastSun 1:00u 1:00 S"; Europe/London "0:00 EU GMT/BST". Test: 2027-03-28T01:00:00Z. |
| So for two Mondays, London gets 1 PM, not 2 | measured | Test: London 2 PM, 1 PM, 1 PM, 2 PM (15 and 22 March at 13:00 GMT). |
| Store fixed UTC instead, and New York gets 10 AM | measured | Test: 14:00Z + 7 × 24 h → New York 9, 10, 10, 10 AM. |
| Building a calendar? Store the time zone name, not the offset | documented (advice drawn from the docs) | Google: start.timeZone "(Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) For recurring events this field is required and specifies the time zone in which the recurrence is expanded." Shown verbatim on the docs card. A fixed offset like UTC−05:00 is right for only part of the year (test). |

**Also read (edge cases; not in the narration, stated in the caption):**
- RFC 5545 §3.3.5: "If, based on the definition of the referenced time zone, the local time described occurs more than once (when changing from daylight to standard time), the DATE-TIME value refers to the first occurrence of the referenced time." / "If the local time described does not occur (when changing from standard to daylight time), the DATE-TIME value is interpreted using the UTC offset before the gap in local times."
- RFC 5545 §3.3.10: "If the computed local start time of a recurrence instance does not exist, or occurs more than once, for the specified time zone, the time of the recurrence instance is interpreted in the same manner as an explicit DATE-TIME value describing that date and time, as specified in Section 3.3.5."
- `uscode.house.gov` (15 U.S.C. 260a) returned 404 and was not used; NIST is the US source.

**Illustrative, not claims:**
- The tilted week board, tiles, chips, strips and the stored-event card are our own designs. "Standup" is an illustrative event name.
- The docs card shows Google's documented sentence; it is not a screenshot of Google's site.

**Deliberately not claimed:**
- that we ran anything in Google Calendar or any other app (we didn't; our own expander produced the numbers);
- that every calendar app behaves exactly like this;
- that the US or UK rules will stay the same (NIST says "at present"; the example uses rules currently in force for 2027);
- any speed or benchmark figure.

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.09 | **1 Hook — frame zero (candidate A)** | **NOBODY MOVED IT / 1 HOUR EARLY?**. Close-up of London's column: "MON MAR 8 · 2 PM", then "MON MAR 15 · 1 PM" in amber with a red "−1 h" chip; the tile hops on "moved", its edge pulses on "hour". |
| 3.09–6.00 | **2 New York** | Blue wipe. The tilted week board; the NEW YORK header and the first tile ("MON MAR 8 · 9 AM") pop on "New York". **SET IN NEW YORK**. |
| 6.00–8.45 | **3 The rule** | The camera pulls back; the stored-event card pops in front of the board ("Stored event: Standup · Every Monday · 9:00 AM · America/New_York · from Mon, Mar 8, 2027"). **A RULE, NOT TIMES**. |
| 8.45–11.16 | **4 Offset per date** | The card shrinks away; New York's three later Mondays pop on "Each", all 9 AM; offset chips pop beside them on "offset": navy "UTC−5", then blue "UTC−4". **OFFSET PER DATE**. |
| 11.16–15.19 | **5 Clock changes** | An amber strip "+1 h · MAR 14" pops between the first two Mondays on "jump", and the −4 chips pulse on "fourteenth". On "London's" the camera pulls back, the LONDON header and four blank tiles drop in, and "+1 h · MAR 28" pops between the last two on "twenty-eighth". **NEW YORK: MAR 14**, **LONDON: MAR 28**. |
| 15.19–18.60 | **6 London** | London's tiles flip to their times (2, 1, 1, 2 PM) from "So"; the two 1 PM tiles turn amber and pop on "one"; the 2 PM tiles pulse on "two". **TWO MONDAYS**, **1 PM, NOT 2**. |
| 18.60–22.36 | **7 Fixed UTC** | London's column shrinks away; red "stored UTC 14:00" chips pop beside New York's tiles on "store"; from "York" the tiles flip to 9, 10, 10, 10 AM (the 10 AMs red) and a ✗ pops on "ten". **FIXED UTC**, **NEW YORK: 10 AM**. |
| 22.36–26.60 | **8 Payoff** | Blue wipe. The stored-event card alone; on "calendar" the Google Calendar API docs card pops ("start.timeZone" — "For recurring events this field is required and specifies the time zone in which the recurrence is expanded."); on "zone" `America/New_York` lights green with a ✓; on "offset" a struck red "UTC−05:00" appears with a ✗. **BUILDING A CALENDAR?**, **STORE THE ZONE NAME**. |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Physical beats:** a thick, tilted board on a foot; tiles that drop in and flip over like cards to reveal their times; chips and strips that pop out of the board's surface; a card standing in front of the board in depth; a column that shrinks away when it stops mattering.
- **Camera fitting:** cameras fitted with `fitcam.mjs` (principal point x 510) to `KEYS` points exported by the scene; shots 2–7 are one continuous set with orbit and push moves.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/demo/tzrule.mjs`, `src/demo/tz_test.mjs` and `demo/out/tz-test.json`;
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch and exported `KEYS`;
- `src/fitcam.mjs`, rewritten to read `KEYS` from the scene.

**Reused from english-38:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `left-extent.mjs`, `color-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: seed 20261215, and a 9-scene chord list in D major (Bm7, Gmaj7, Dmaj9, Em7, Asus4, F#m7, Gmaj7, A, D).

**Packages and licences:**
- **No new packages.** The test uses only Node built-ins (`Intl`, `crypto`, `fs`, `path`, `url`). `@napi-rs/canvas` 1.1.0 is pinned as before.
- **Our own code:** the expander is our own minimal version for an educational demonstration (weekly rules only). The README says not to reuse it in a product.
- **Drawings:** the board, tiles, chips, strips, stored-event card and docs card are original drawings in code.
- **Fonts:** Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- **Voice:** Kokoro-82M (Apache-2.0), the approved blend.
- **ASR:** faster-whisper with Systran's official conversions of Whisper base.en and small.en (MIT).
- **Music and SFX:** original, synthesized by `mix.py`.

**Not used:** no paid APIs, Blender, secrets, personal data or other apps' files. The RFC, docs and government pages were only read. The test makes no network requests.

## QA (final exported MP4)
File `…/tensorblue-30s-english39-01.mp4` · SHA256 `e77ac9a6d3cfed45ece12ff693731a41605b0f6fed0547fd49377033e4e13a74` · 6,568,120 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one striking focal point, sparse large text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px. Hook 2 lines, 6 words. Thumbnail 1080 × 1920, byte-identical to a fresh render of candidate A (SHA256 `e62ff72c…302a8b`). MP4 frame 0 vs thumbnail: mean abs difference 1.35 per channel in the stage (y ≥ 480; H.264 only). The top differs by design (3.5): the video shows the first caption from frame 0, the cover shows the wordmark. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.55 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.3 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 17 groups pass: ink x 128–870, y 312–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0) |
| edges / bottom UI | vital items inside x ≈ 100–920 and above y ≈ 1525 | vital colours sampled every 0.1 s, 0–26.5 s: red-500 x ≤ 874 (the hook's −1 h chip), y ≤ 1498; green-400 x ≤ 772, y ≤ 1082; amber-400 x ≤ 816, y ≤ 1493 |
| narration (ASR on the final file) | intelligible | **base.en:** transcript identical to the script except number style ("9 a.m.", "14th", "28th") and punctuation. Raw WER 8.2 %; **numeral-normalised WER 0.0 %** (0/81); start drift mean 0.10 s, max 0.44 s ("instead"). **small.en:** the same, plus a stray "that." (confidence 0.06) at 25.76 s, on the tail of "offset" where the reject SFX sits. Raw WER 9.4 %, **normalised 1.2 %** (1/81); drift mean 0.06 s, max 0.43 s. The voice track is digitally silent 25.99–26.98 s, so "that" is not in the narration. small.en on `voice.wav` alone gives the exact script. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s from the MP4 (two sheets of 30, viewed), `qa/contact-sheet-1fps.png` and `qa/transitions.png` (25 frames decoded from the MP4, viewed) |

**Fixed during the build/QA:**
1. **Board too tall and narrow:** tiles were about 250 px wide on screen. The board and tiles were widened and the rows spread.
2. **Board top in the headline zone (rule shot):** the stored-event card was raised and the board's top corners were added to that shot's `KEYS`, so the fitted camera keeps the stage below the headline.
3. **The rule card flashed huge and cropped at 6.0 s:** it popped while the camera was still close. Its entrance now waits for the pull-back (on "stores").
4. **New York's tiles turned red before "ten a.m." was spoken:** the flip is now keyed to "York".
5. **Small chip and band text:** chips enlarged with short labels; date bands enlarged; strips slimmed.
6. **ASR on the final mix:** "zone name" was heard as "own name", so the line says "time zone name"; small.en then dropped "time" from "Save the time zone name" in the final mix (it heard it on the bare voice track), so three phrasings were tested. The final "Store the time zone name, not the offset." is transcribed correctly by both models.
7. **Tooling:** the clock-change search returned fractional milliseconds (now whole minutes); the camera paste helper overwrote the `KEYS` block (now scoped to `const CAM = {`).

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means 2 fps sheets, stills and pixel checks, not real-time playback.
- **Branding from the 14 Dec copy:** tensorblue.com returned 402 `DEPLOYMENT_DISABLED` on 15 Dec, so "exact current branding" could only be checked against the last served copy and the committed logo.
- **A toy expander.** Weekly rules only, using Node's ICU tz data (2026e). We did not run Google Calendar or any app.
- **Short gaps without a headline:** about 18.5–19.0 s (between "1 PM, NOT 2" and "FIXED UTC") and 22.4–22.7 s (the payoff wipe). The caption carries the line.
- **No real device check.**
- **Delivery.** The MP4 and thumbnail are delivered as chat attachments and on the branch.
