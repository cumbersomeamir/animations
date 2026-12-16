# 54 — Batch `2026-12-16-english-40` (batch40) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-16-english-40/tensorblue-30s-english40-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english40-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-16-english-40/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (16 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 39 was complete:** pushed as `5c4cd82`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-40 duplicate:** no `*english-40*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 16 Dec 2026)
- **Proposed topic:** "How an app groups background requests to reduce radio wakeups, with a concrete timeline, 3D and current Tensorblue branding."
- **Rule:** "Check actual delivered history and substitute a verified same-genre topic if repeated. Preserve approved app-specific format and feedback."
- **Thumbnail:** "Compare two truthful thumbnails at 160px and use the stronger as frame zero. Strong focal point, sparse large text, hook, animated proof, payoff and relevant CTA."
- **Kept:** English narration and upper safe-area English captions only; original music below speech; exactly 30.000 s vertical 1080×1920 H.264/yuv420p AAC; verify full decode, frames, captions and audio.

## Topic decision (kept: new to the channel)
- **Search:** all of `context/` for radio, wakeup, WorkManager, JobScheduler, doze, coalesc, piggyback, prefetch, tail, RRC, battery, polling, FCM, heartbeat, periodic and deferr.
- **Only unrelated hits:**
  - english-15 (write-ahead log) shows a phone at 1 % battery;
  - english-26 has a dead phone battery;
  - english-14 and english-32 carry "no battery figure" notes;
  - english-37 says "not a real Wi-Fi radio".
- **Closest delivered topic:** english-27 (exponential backoff with jitter) is about spreading *server retries*, a different mechanism.
- **Angle (app development, something every mobile app does):** each network transfer keeps the phone's radio awake long after the data is sent (a tail at full power, then a low-power state). Three small background requests spread over a minute wake the radio three times and keep it awake almost the whole minute; queued and sent together, they cost one wake-up and leave the radio asleep for 40 s.
- **Builder payoff:** if a request can wait (logs, analytics, prefetch), batch it; Android's JobScheduler itself batches and defers jobs.

## Branding check (16 Dec, tensorblue.com): **still down**
- **Fetch:** `https://tensorblue.com/`, `https://www.tensorblue.com/` and `/tensorblue-logo.svg` still return **HTTP 402 `DEPLOYMENT_DISABLED`** (Vercel). The Wayback "available" API's latest snapshot is 20261011191148, older than our 14 Dec copy.
- **Used instead:** the last served copy (14 Dec) and the committed `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69`, identical to the logo served on 14 Dec).
- **Palette (unchanged):** core `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`; tokens red-500 `#FB2C36`, green-400 `#05DF72`, amber-400 `#FFB900`.
- **Colours used this round:**
  - **blue-500:** data bars, the "1 s" tag, the QUEUE tray, "ANDROID'S 3G EXAMPLE", "QUEUE THEM", "BATCH AND DEFER", wipes;
  - **amber-400 (and a darker amber):** the full-power tail (and the low-power step), "18 s ON", "+5 s", "+12 s", "RADIO ON FOR 18", "5 s FULL · 12 s LOW";
  - **red-500:** the WAKE-UP 1/2/3 chips on the separate track and "AWAKE 54 OF 60 s";
  - **green-400:** the batched WAKE-UP 1 chip, "40 s ASLEEP", "1 WAKE-UP", "20 s ON · 40 s ASLEEP", "IF IT CAN WAIT, BATCH IT" and the ✓.
- **Action for the channel:** the website still returns 402 and should be restored; until then the 14 Dec copy is the latest verifiable branding.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** in the documented 3G example (and our model of it), one 1 s transfer keeps the radio drawing power for 18 s (6 s at full power, 12 s at low).
- **Candidate A ("one hump"):** hook **1 SECOND OF DATA** (white) / **RADIO ON FOR 18** (amber). One tall radio-state bar on a 0–30 s ruler: a thin blue 1 s data slice with the "analytics" block on top, the amber full-power tail and the lower low-power step; a blue "1 s" tag and an amber "18 s ON" tag.
- **Candidate B ("the board"):** hook **SAME 3 REQUESTS** / **3 WAKE-UPS OR 1?**. Both full tracks: three separate humps with red WAKE-UP chips behind one batched hump with a green chip and "40 s ASLEEP".
- **Comparison:** both rendered from the scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-39, 38, 37, 36): `qa/thumbnail-compare-160.png`.
- **A wins:** one focal point (the tall amber hump against the 1 s sliver), two big tags legible at 160 px, and a surprising number in the hook.
- **Why B lost:** at 160 px its six bars and five chips are small and compete; the chip labels can't be read.
- **Output:** only A was exported. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`.
- **The opening pays off the thumbnail:** frame 0 is the thumbnail without the wordmark. The first words are "One second of data kept the radio on for eighteen."; the "18 s ON" tag pulses on "eighteen". The next shot rebuilds the hump from nothing (block drops, data bar rises, tail grows).
- **Exported thumbnail:** byte-identical to the final candidate A (`cmp`), SHA256 `80ee3888b4e27910192490e08e0e63e8c583ec5a3bfbcaaa942c1a49bc3724d7`.

## The test (`src/demo/`; our own code, Node built-ins only)
**Model (`radio.mjs`), from the Android Developers page:**
- after each transfer: 5 s at full power ("tail time"), then 12 s at low power, then standby;
- a transfer that starts during the tail cuts it short; one that starts from standby counts as a wake-up;
- power-up latency (1.5 s from low, over 2 s from standby) is excluded by default, as in the page's figures; `latency: true` adds the lower bounds.

**Results (`radio_test.mjs`; the middle of three repeated minutes is measured):**

| case | wake-ups / min | awake (s) | of which | standby (s) |
|---|---|---|---|---|
| one 1 s transfer | 1 | 18 | full 6 (data 1 + tail 5), low 12 | — |
| separate: 1 s at 0, 20, 40 s (analytics, logs, headlines) | 3 | **54** | data 3, full tail 15, low 36 | **6** |
| separate, with power-up latency | 0 (never reaches standby) | — | — | **0** ("perpetually active") |
| batched: one 3 s transfer at 0 s | **1** | **20** | data 3, tail 5, low 12 | **40** |
| batched, with power-up latency | 1 | — | — | 38 |

- **Same data either way:** 3 s of transfer.
- **A fresh start equals the steady state** for both strategies.
- **Timelines:** separate = full 0–1 (data) · full 1–6 · low 6–18 · standby 18–20, repeated at 20 and 40, standby 58–60; batched = full 0–3 (data) · full 3–8 · low 8–20 · standby 20–60.
- **Result file:** `demo/out/radio-test.json`, deterministic (two runs byte-identical), SHA256 `1192174c…8320`.
- **The scene stops if anything changed:** `scene.mjs` recomputes both timelines at start-up and refuses to render unless every number and bar shape matches the JSON (DOC 5 s / 12 s; 18 s for one transfer; 3 / 54 / 6 separate; 1 / 20 / 40 batched; same data; 3 humps vs 1). Every bar on screen is built from those segments.

## Final script (as spoken; 83 words incl. CTA; speech ends at 25.56 s before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.02 | One second of data kept the radio on for eighteen. |
| L2 | 3.24–5.44 | A phone's radio doesn't switch off right away. |
| L3 | 5.66–10.18 | Android's three G example: five seconds at full power, then twelve at low. |
| L4 | 10.40–14.05 | So three tiny requests a minute keep it awake almost the whole minute. |
| L5 | 14.27–16.32 | Better: queue them, and send them together. |
| L6 | 16.54–19.30 | One wake-up. Twenty seconds on, forty asleep. |
| L7 | 19.52–22.78 | Android's job scheduler tries to batch and defer jobs. |
| L8 | 23.00–25.56 | Building an app? If a request can wait, batch it. |
| L9 | 27.00–29.62 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"One second of data kept the radio on for eighteen"** is the page's own case: "every data transfer session will cause the radio to draw energy for at least 18 seconds". L2 and L3 name where the numbers come from ("Android's three G example") before the minute is shown.
- **"Keep it awake almost the whole minute"** — the page says "perpetually active". Our model gives 54 of 60 s without power-up latency (as the page's figure) and 60 of 60 s with it; "almost the whole minute" and the headline "AWAKE 54 OF 60 s" use the conservative figure.
- **"One wake-up. Twenty seconds on, forty asleep."** — the page: "a total of only 20 seconds each minute … on standby for 40 seconds of every minute". "On" means not in standby (full power plus low power), as in our model.
- **"Android's job scheduler tries to batch and defer jobs"** paraphrases the JobScheduler reference ("attempt to batch and defer them as much as possible"); the card quotes it verbatim. It does not claim JobScheduler batches every request.
- **"If a request can wait, batch it"** is advice drawn from "Batch network requests" (queue a set of requests and process them together) and the guide's note that logs and analytics "lend themselves very well to batching and bundling". It is not a claim about any particular app.
- **Shortened after the first TTS run** (speech ended at 26.88 s, L1 was 3.35 s): L1, L3 and L7 were trimmed.
- **Timing:** proof by 22.78 s and payoff 23.00–25.56 s, inside the 27 s mark; speech ends 1.44 s before the CTA; the hook line is spoken by 3.02 s.

## Source → claim map (read 2026-12-16; quotes verbatim)
**Primary sources** (all fetched with curl on 16 Dec):
- **Android Developers, "Optimize network access"** (last updated 2026-12-04): https://developer.android.com/develop/connectivity/network-ops/network-access-optimization
- **Android Developers, "Minimize the effect of regular updates"** (last updated 2026-12-15): https://developer.android.com/develop/connectivity/minimize-effect-regular-updates
- **Android Developers, JobScheduler reference** (last updated 2026-12-04): https://developer.android.com/reference/android/app/job/JobScheduler
- **Android Developers, "Optimize for Doze and App Standby"** (last updated 2026-10-22; caption only): https://developer.android.com/training/monitoring-device-state/doze-standby

| claim | kind | source and what it says |
|---|---|---|
| One second of data kept the radio on for 18 | documented + modelled | Optimize network access: "it will remain at full power for the duration of your transfer—plus an additional 5 seconds of tail time—followed by 12 seconds at the low energy state. So for a typical 3G device, every data transfer session will cause the radio to draw energy for at least 18 seconds." Test: 18 s. |
| A phone's radio doesn't switch off right away | documented | Same page: the radio state machine and its "transition delay ("tail time")". |
| Android's 3G example: 5 s at full power, then 12 at low | documented | Same page: "Figure 1 uses AT&T's timings for a typical 3G radio." and the 5 s / 12 s quote above. Also: "The radio state machine on each device, particularly the associated transition delay ("tail time") and startup latency, will vary based on the wireless radio technology employed (3G, LTE, 5G, and so on) and is defined and configured by the carrier network" / "However, the general principles and resulting best practices are applicable for all wireless radio implementations." |
| Three tiny requests a minute keep it awake almost the whole minute (54 of 60 s) | documented + modelled | Same page: "an app which makes a one second data transfer, three times a minute, will keep the wireless radio perpetually active, moving it back to high power just as it is entering standby mode." Test: 54 s awake without power-up latency (Figure 2 "excludes "power up" latency between runs"); 0 s of standby with it. |
| Queue them and send them together | documented | Minimize the effect of regular updates, "Batch network requests": "A more efficient approach is to queue a set of network requests and process them together. This allows the system to pay the power cost of turning on the radio just once, and still get all the data requested by an app." |
| One wake-up. 20 s on, 40 asleep | documented + modelled | Optimize network access: "if the same app bundled its data transfers, running a single three-second transfer every minute, this would keep the radio in the high-power state for a total of only 20 seconds each minute. This would allow the radio to be on standby for 40 seconds of every minute, resulting in a significant reduction in battery consumption." Test: 1 wake-up, 20 s, 40 s. |
| Android's job scheduler tries to batch and defer jobs | documented | JobScheduler: "The framework will be intelligent about when it executes jobs, and attempt to batch and defer them as much as possible." Shown verbatim on the card. |
| If a request can wait, batch it | documented (advice drawn from the docs) | Optimize network access: "sending logs or analytics to a server and other, non-urgent, app-initiated data transfers, lend themselves very well to batching and bundling." Minimize the effect of regular updates: the "Batch network requests" quote above, shown on the payoff card ("…queue a set of network requests and process them together."). |

**Also read (not in the narration, stated in the caption):**
- Doze: "During this maintenance window, the system runs all pending syncs, jobs, and alarms, and lets apps access the network."
- Optimize network access: "Returning to full power from the low state takes around 1.5 seconds, and moving from standby to full power can take over 2 seconds." (used for the test's latency variant).
- `/develop/connectivity/network-ops/reduce-radio-usage` returned 404 and was not used.

**Illustrative, not claims:**
- The tracks, bars, request blocks, QUEUE tray, chips and docs cards are our own designs; the request names (analytics, logs, headlines) are examples.
- The docs cards show the documented sentences; they are not screenshots of Android's site.

**Deliberately not claimed:**
- any battery percentage, energy figure or measured saving (we measured nothing on a phone);
- that LTE or 5G radios have the same timings (the page says they vary);
- that any particular app works this way;
- any speed or benchmark figure.

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.12 | **1 Hook — frame zero (candidate A)** | **1 SECOND OF DATA / RADIO ON FOR 18**. The single hump: "analytics" block on a 1 s blue data slice, tall amber tail, lower low step; "1 s" and "18 s ON" tags; "18 s ON" pulses on "eighteen". |
| 3.12–5.54 | **2 No instant off** | Blue wipe. An empty ruler track; the block drops on "phone's", the data bar rises on "radio" and the amber tail grows 1 → 6 s from "doesn't" to "away". **NO INSTANT OFF**. |
| 5.54–10.28 | **3 The 3G example** | Slow orbit. "+5 s" pops on "five", the low step grows to 18 s on "twelve" and "+12 s" pops; "18 s ON" returns on "low". **ANDROID'S 3G EXAMPLE**, **5 s FULL · 12 s LOW**. |
| 10.28–14.15 | **4 Three requests** | The tags shrink, the camera pulls back to the full 60 s track; "logs" and "headlines" blocks drop on "tiny" and "requests", their humps rise and grow; red WAKE-UP 1/2/3 chips pop; the humps' amber edges pulse on "awake". **3 REQUESTS A MINUTE**, **AWAKE 54 OF 60 s**. |
| 14.15–16.42 | **5 Queue** | The red chips step aside; a second (batched) track drops in front; the QUEUE tray pops; the three blocks hop off their humps into the tray on "queue"; the tray edge glows on "together". **QUEUE THEM**. |
| 16.42–19.40 | **6 One wake-up** | The blocks hop onto the front track and stack; one data bar rises on "wake-up" with a green WAKE-UP 1 chip; the tail grows to 8 s, then to 20 s on "twenty"; the blocks are "sent" (shrink away); the camera pushes out to both tracks, the red chips return behind, and a green "40 s ASLEEP" plate pops on "forty". **1 WAKE-UP**, **20 s ON · 40 s ASLEEP**. |
| 19.40–22.88 | **7 JobScheduler** | Slow orbit of the two-track board; the JobScheduler docs card pops on "job" ("The framework will be intelligent about when it executes jobs, and attempt to batch and defer them as much as possible."); its edge glows on "batch". **JOBSCHEDULER**, **BATCH AND DEFER**. |
| 22.88–26.60 | **8 Payoff** | Blue wipe. A large QUEUE tray alone; the three blocks drop into it one by one from "app"; amber edge on "wait", green edge and a ✓ on "batch"; the "Batch network requests" docs card pops below on "If". **BUILDING AN APP?**, **IF IT CAN WAIT, BATCH IT**. |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Physical beats:** blocks that drop and squash onto the bars; radio-state bars that rise and grow along a 3D ruler; blocks that hop from track to tray to track; chips and plates that pop out; a second track that drops in front of the first; blocks that leave when the batched transfer is done.
- **Camera fitting:** cameras fitted with `fitcam.mjs` (principal point x 510) to `KEYS` points exported by the scene; shots 2–7 are one continuous set with orbit and push moves.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/demo/radio.mjs`, `src/demo/radio_test.mjs` and `demo/out/radio-test.json`;
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch and exported `KEYS`;
- `src/fitcam.mjs`: new shot list and viewing directions.

**Reused from english-39:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `left-extent.mjs`, `color-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: seed 20261216, and a 9-scene chord list in A major (F#m7, Dmaj7, Bm7, C#m7, Dmaj9, A, Esus4, Aadd9, A).

**Packages and licences:**
- **No new packages.** The test uses only Node built-ins. `@napi-rs/canvas` 1.1.0 is pinned as before.
- **Our own code:** the radio model is our own minimal version of the documented example, for an educational demonstration.
- **Drawings:** tracks, bars, blocks, tray, chips and docs cards are original drawings in code.
- **Fonts:** Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- **Voice:** Kokoro-82M (Apache-2.0), the approved blend.
- **ASR:** faster-whisper with Systran's official conversions of Whisper base.en and small.en (MIT).
- **Music and SFX:** original, synthesized by `mix.py`.

**Not used:** no paid APIs, Blender, secrets, personal data or other apps' files. The docs pages were only read. The test makes no network requests.

## QA (final exported MP4)
File `…/tensorblue-30s-english40-01.mp4` · SHA256 `cd420df7926c5e238c968e58aa000fe86ced9157373c9ea81e7e9ea84856d75c` · 5,648,189 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one striking focal point, sparse large text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px. Hook 2 lines, 8 words. Thumbnail 1080 × 1920, byte-identical to a fresh render of candidate A (SHA256 `80ee3888…24d7`). MP4 frame 0 vs thumbnail: mean abs difference 1.42 per channel in the stage (y ≥ 480; H.264 only). The top differs by design (3.5): the cover shows the wordmark, the video does not. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.31 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~190 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.3 LU, **−3.1 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 17 groups pass: ink x 126–869, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0) |
| edges / bottom UI | vital items inside x ≈ 100–920 and above y ≈ 1525 | vital colours sampled every 0.1 s, 0–26.5 s: red-500 x ≤ 887 (WAKE-UP 3 stepping aside at 14.4 s), y ≤ 1134; green-400 x ≤ 821, y ≤ 1171; amber-400 x ≤ 850, y ≤ 1398 (`qa/color-extent.json`) |
| narration (ASR on the final file) | intelligible | **base.en** and **small.en** both: transcript identical to the script except number style ("18", "3G", "12", "20", "40"), "wake up" and **"cue" for "queue"** (same sound; the caption and headline show "queue"). Raw WER 8.3 %; **normalised WER 1.2 %** (1/84, the homophone). Start drift: base mean 0.12 s, max 1.56 s ("Follow" placed early in the silence before the CTA); small mean 0.06 s, max 0.58 s. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s from the MP4 (`qa/contact-sheet-1fps.png` plus a sheet at the half-second offsets, viewed), `qa/transitions.png` (25 frames decoded from the MP4, viewed), and still sheets of every wipe, push and the CTA |

**Fixed during the build/QA:**
1. **Speech overran** (ended at 26.88 s; L1 3.35 s): L1, L3 and L7 shortened; speech now ends at 25.56 s.
2. **The full minute and the two-track board were tiny** when fitted by width: taller bars, diagonal camera directions, and close queue/front shots that push out to the wide board on "twenty".
3. **Tags and chips overlapped the blocks:** "18 s ON" moved to x 13 s above the low step; WAKE-UP chips moved above the low sections.
4. **A caption was too wide** ("Android's JobScheduler tries"): split into two groups.
5. **Payoff tray small, blocks dropping through the headline:** tray scaled 2.1×, lower drop height, a dedicated fit box; the docs card shrunk so its bottom stays above y 1525 (it reached about 1533).
6. **Red/amber past x 920 in the queue shot** (the far WAKE-UP 3 chip at x 1053, the third hump at x 949): the red chips now step aside for the queue and front close-ups and return for the wide board, and the queue camera's direction was turned so the whole back track stays inside x 850.
7. **Tray drifted off the left edge during the push to the front track:** it now shrinks away earlier.
8. **Blocks on the front stack hid the back chips in the wide board:** they leave ("sent") on "twenty".

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means 2 fps sheets, stills and pixel checks, not real-time playback.
- **A model of a documented example, not a measurement.** The 5 s / 12 s timings are Android's 3G example (AT&T); real radios and carriers differ. No phone, network or battery was measured. The 54 s and 20 s exclude power-up latency, as the page's figures do.
- **Branding from the 14 Dec copy:** tensorblue.com still returned 402 `DEPLOYMENT_DISABLED` on 16 Dec.
- **Short gaps without a headline:** about 3.1–3.6 s (wipe), 14.2–14.7 s, 19.4–20.0 s and 22.9–23.2 s (payoff wipe). The caption carries the line.
- **No real device check.**
- **Delivery.** The MP4 and thumbnail are delivered as chat attachments and on the branch.
