# 41 — Batch `2026-11-30-english-27` (batch27) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-11-30-english-27/tensorblue-30s-english27-01.mp4`, thumbnail `…/tensorblue-30s-english27-01-thumbnail.png`.
This file is copied to `production/30s/2026-11-30-english-27/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (30 Nov):**
- **Batch 26 was already finished:** its MP4 and thumbnail are on `origin/claude-video/tensorblue` (commit `efc6bdd`), the local MP4 hash matches its notes (`1bd5dfbe…`), and the working tree was clean. There was nothing to finish or re-push.
- **No batch-27 duplicate:** no `*english-27*` folder existed locally or remotely.
- **Disk:** 27 GB free at the start, 26 GB at the end. Frames stream straight into ffmpeg, so no frame files are written.

## Brief (user-authorised, 30 Nov 2026)
- **Proposed topic:** "Why two people can see different delivery estimates for the same route". Show the route vs the ETA, using published traffic or routing documentation.
- **Rule:** "If the topic overlaps, choose a substantially different question in the same approved genre and record the change." Verify claims from primary sources.
- **Kept:**
  - the established visual skill, current branding, English narration and captions, and original music;
  - a strong truthful first frame;
  - one mechanism, large spare text, upper safe-zone captions.

## Topic decision (why the proposal was replaced)
- **It overlaps english-16** (`29-production-30s-english16-01.md`, 15 Nov): *"how a maps app reroutes before you reach the traffic jam"*.
  - That episode's whole mechanism was the route vs its travel time: each road segment costs its **travel time now**, live traffic raises a segment's cost, and a shortest-time search compares 14 min vs 10 min.
  - It also cited Google saying Maps uses "live and predicted traffic".
  - Different ETAs for the same route are the same idea (time-dependent segment costs from live and historical traffic) asked from another angle. It would reuse the same sources and the same city-and-road visual.
- **The tunnel episode is close too:** english-22 (blue dot in a tunnel) is also maps and navigation.
- **Chosen instead:** *Why does a server get swamped again right after an outage, and how do apps prevent it?*
  - Retries with **exponential backoff and jitter**, as Amazon describes in the Builders' Library and AWS Architecture Blog, and as the AWS SDKs do by default.
  - A concrete builder rule: back off, then add randomness.
- **New to the channel:**
  - Idempotency (episode 14) covered making a **repeated** request safe, not **when** to retry.
  - english-20 (WhatsApp store-and-forward) covered a phone resending until acknowledged, not backoff, synchronization or jitter.
  - english-26 (typing expiry) covered presence TTLs.
  - No episode covers retry storms, backoff or jitter.
- **Different from batch26:**
  - question: overload recovery, not self-clearing presence;
  - setting: a crowd of phones and a server, stepping stones, lanes, a histogram board — not a chat desk;
  - mechanism: randomized, growing waits, not an expiring signal.

## Branding
Unchanged since the 27 Nov re-check of tensorblue.com:
- `#030610`, `#3B82F6`, `#D8E3F5` and `#B7C7DF`;
- the site tokens red-500 `#FB2C36` (busy, over capacity, "160 of 1,000") and green-400 `#05DF72` (OK, under capacity, "1,000 by 21s");
- the accepted logo, wordmark and end card.

## The test (`src/demo/retry_test.py`; Python 3 stdlib)
- **What it is:** our own model, not Amazon's code.
- **Setup:** 1,000 phones all fail at t = 0. The server is down until 5 s, then serves at most 40 requests per 100 ms (400/s); requests beyond that fail and retry.
- **Strategies:**
  - retry every 1 s;
  - capped exponential backoff with no jitter: wait min(16 s, 1 s × 2^attempt);
  - **full jitter**: wait random(0, that), as the AWS blog describes.
- Capacity, outage length, base and cap are **our choices**. Seed 20261130; 60 s horizon in 100 ms ticks.

| strategy | busiest 100 ms after recovery | requests sent (60 s) | phones served |
|---|---|---|---|
| retry every 1 s | 1,000 | 18,000 | all, by 32 s |
| backoff, no jitter | **1,000** (synchronized waves at 7.3 s, 15.4 s, 31.5 s, 47.6 s; 40 served per wave) | 6,760 | **160 in 60 s** |
| backoff + full jitter | **35** (under the 40 capacity) | 4,977 | **all 1,000, by 21 s** |

- The video shows only the two backoff rows. Retry-every-second is in the JSON and the caption.
- **Proof board:** requests per second from 5 s (when the server is back) to 30 s, with a "capacity" line at 400/s, drawn to scale (a 1,000-request spike is 2.5× the capacity line; no clipping).
- `scene.mjs` reads every number from `demo/out/retry-test.json` and stops if they change.

## Final script (as spoken; 79 words incl. CTA, 29.55 s; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.05 | The outage ended. Why was the server swamped again? |
| L2 | 3.35–4.87 | Every app tried again at once. |
| L3 | 5.17–8.21 | Amazon's answer: wait longer after each failure. |
| L4 | 8.46–11.02 | But if everyone waits the same, they collide again. |
| L5 | 11.27–14.10 | Jitter adds a random wait, so retries spread out. |
| L6 | 14.40–20.01 | Our test: a thousand phones. Without jitter, only 160 got through in a minute. |
| L7 | 20.26–22.74 | With jitter, all of them, in twenty-one seconds. |
| L8 | 23.09–23.90 | Building an app? |
| L8B | 24.30–25.89 | Back off, then add randomness. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Pronunciation:**
- "retried" is not in the misaki lexicon (❓), so the line says "tried again" instead.
- "160" is spoken "a hundred and sixty" via the `tts` field.
- "Amazon's", "jitter" and "outage" phonemise normally.
- `[Tensorblue](/tˈɛnsəɹblˌu/)` is the accepted override.
- The question "Building an app?" is its own line with a 0.4 s pause (english-26 practice).

## Source → claim map (read 2026-11-30; raw pages, quotes verbatim)
| claim | kind | source and what it says |
|---|---|---|
| The outage ended; the server was swamped again | documented failure mode + illustrative scene | **Amazon Builders' Library, "Timeouts, retries, and backoff with jitter", Marc Brooker, 5 Dec 2019** https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/: "When failures are caused by overload, retries that increase load can make matters significantly worse. They can even delay recovery by keeping the load high long after the original issue is resolved." |
| Every app tried again at once | documented | same: "If errors are caused by load, retries can be ineffective if all clients retry at the same time." |
| Amazon's answer: wait longer after each failure | documented | same: "To avoid this problem, we implement our clients to use backoff. This increases the time between subsequent retries, which keeps the load on the backend even." It also describes "exponential backoff, where the wait time is increased exponentially after every attempt." |
| But if everyone waits the same, they collide again | documented | same: "If all the failed calls back off to the same time, they cause contention or overload again when they are retried." |
| Jitter adds a random wait, so retries spread out | documented | same: "Our solution is jitter. Jitter adds some amount of randomness to the backoff to spread the retries around in time." **AWS Architecture Blog, "Exponential Backoff and Jitter", Marc Brooker, 4 Mar 2015** https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/: "The solution isn't to remove backoff. It's to add jitter." |
| Our test: 1,000 phones; without jitter 160 in a minute; with jitter all, in 21 s | measured on our model | above |
| Back off, then add randomness | documented practice | **AWS SDKs and Tools Reference Guide, Retry behavior** https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html: "The SDK uses exponential backoff with full jitter. On average, each retry waits longer than the last, with randomization to spread out requests from multiple clients." Blog update (May 2023): "Most AWS SDKs now support exponential backoff and jitter as part of their retry behavior when using standard or adaptive modes." |

**Illustrative, not claims:**
- the crowd of phones (48 drawn for 1,000), the server tower with BUSY/OK, the LOAD column, the stepping stones labelled 1 s / 2 s / 4 s (gap widths are proportional), the five lanes, the die and the request tokens.
- No AWS logo or UI is reproduced. "Amazon's answer" refers to Amazon's published engineering guidance, not a product feature.

**Deliberately not claimed:**
- any real outage, app or measured AWS traffic;
- that jitter fixes every overload (the Builders' Library also recommends limiting retries);
- exact AWS SDK delay values.

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.23 | **1 Hook — frame zero** | A high view of a crowd of phones facing a SERVER tower (red **BUSY**) with a LOAD column. Frame 0: a synchronized wave of retry tokens is already in flight, the phones' backs lit blue. The wave hits, the server punches and the LOAD column overflows red; another wave follows. **OUTAGE OVER. / SWAMPED AGAIN?** |
| 3.23–5.05 | **2 All at once** | A low camera moves among the crowd as every phone fires on "tried again", and the tokens flood the server. **ALL AT ONCE** |
| 5.05–8.34 | **3 Wait longer** | Stepping stones with gaps of **1 s, 2 s, 4 s** (widths in proportion). One phone hops each gap, each hop longer, toward a small server. **WAIT LONGER** |
| 8.34–11.15 | **4 Collide again** | Five lanes with identical stones. All five phones hop in lockstep and land on the server together; it punches and shows **BUSY**. **COLLIDE AGAIN** |
| 11.15–14.28 | **5 Add jitter** | A die rolls in on "random"; each lane's stones and start time shift by a different random amount. The phones now arrive one by one and the server stays **OK**. **ADD JITTER** |
| 14.28–20.14 | **6 Our test: no jitter** | A standing board rises: "1,000 phones" on "thousand". On "Without jitter", two red spikes of 1,000 and 960 requests/s rise far above the capacity line (synchronized waves); **160 of 1,000** pops on "only". **160 OF 1,000** |
| 20.14–22.97 | **7 With jitter** | A second row grows: low green bars, all under capacity (at most 267/s); **1,000 by 21s** pops on "all". **ALL IN 21 S** |
| 22.97–26.60 | **8 Payoff** | Back to the crowd: phones now fire at random moments, the tokens trickle in and the server stays green **OK**. **BACK OFF + JITTER** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Thumbnail** (`tensorblue-30s-english27-01-thumbnail.png`): frame zero (without the caption) plus the logo and wordmark. **OUTAGE OVER. SWAMPED AGAIN?** (4 words).

## Provenance and licences
New this round:
- `src/scene.mjs`;
- `src/demo/retry_test.py` + `src/demo/out/retry-test.json`;
- dev helpers `src/extent.mjs` (the rightmost bright object pixel per time) and `src/color-extent.mjs` (the rightmost red-500 / green-400 label pixel per time).

Reused from english-26:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `amber-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261130, a 9-scene chord list.

Licences and assets:
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper base.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english27-01.mp4` · SHA256 `5098e70232411658f3f72b41de4f9c445177703e415fb689676cc7a92d857211` · 5,480,444 bytes.

| gate | target | result |
|---|---|---|
| frame zero | composed subject + 2–5 words, no fade/logo intro | crowd + BUSY server + a wave of tokens in flight + "OUTAGE OVER. SWAMPED AGAIN?"; narration from 0.10 s, a sound at 0.00 s |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.26 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render checked at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 2.3 LU, **−3.0 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 12 groups pass: ink x 125–873, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels in 396 sampled frames |
| right-side controls | vital labels clear of the right edge | red-500 / green-400 result tags end at x ≤ 897 (measured at 4.3, 13.6, 18.8, 21.4, 22.3, 22.9, 24.6 s with `color-extent.mjs`); the backoff server block ≤ x 985. The crowd of phones (decor) bleeds off the edges in the hook and payoff. |
| legibility | board labels readable | half-scale crop at 22.3 s: "no jitter", "jitter", "capacity", "160 of 1,000", "1,000 by 21s" |
| text density | ≤ one headline + caption | one kinetic headline at a time; each exits before its cut |
| narration (one ASR pass on the final audio) | intelligible | Every scripted word heard. 73/79 matched, WER 3.9 %: "retry" for "retries", "160"/"21" as numerals, "TensorBlue". Mean start drift 0.11 s. |
| ASR max drift | — | 1.34 s on "Follow" (p 0.49) is a Whisper boundary in silence: voice RMS 0.0000 at 25.89–26.95 s, speech from 27.0 s; the pause before "Back off" (23.90–24.30 s) is also silent |
| audio identity | ASR-checked audio = final audio | audio-stream MD5 `c0394cfe…`, unchanged by the last visual-only re-render (SFX list verified identical) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file, plus `qa/transitions.png` (25 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Hook crowd.** It read as an anonymous dark mass: the phones faced away, so you saw their dark backs. The backs now light blue while their request is in flight, and the camera is higher so the waves read.
2. **Stepping stones.** They were too dark to see and were brightened; the 1 s / 2 s / 4 s labels were raised.
3. **Clipping.** The backoff server was clipped at the right (x 1079), then the "1s" stone at the left. The row was re-centred and the server made smaller: ≤ x 985. The lane shots were also clipped at the left and were re-centred.
4. **Histograms.** The first board used 0.5 s bins from 0 s, so pre-recovery retries showed as misleading red bars. It now shows requests per second from the moment the server is back (5 s), against the 400/s capacity line.
5. **Board layout.**
   - The jitter row's "capacity" label covered "1,000 by 21s", so the label is now on the first row only.
   - The no-jitter spikes were clipped to 2.2× capacity; they're now drawn at their true 2.5×, with the row label moved up to clear them.
6. **Empty board.** It showed nothing during "Our test: a thousand phones", so a "1,000 phones" tag now appears on "thousand".
7. **LOAD label.** It was hidden behind the flying tokens; it now sits above its column.
8. **Right edge.** The result tags reached x ≈ 980 near the right-side controls; they were moved left: ≤ 897.

**Known limits:**
- I can't listen here. Clarity rests on one ASR pass plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, crops, stills and pixel checks, not real-time playback.
- The test models the documented problem and fix with our own capacity, outage, base delay and cap; it does not measure AWS or any app.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
