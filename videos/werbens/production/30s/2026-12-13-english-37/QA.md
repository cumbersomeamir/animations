# QA — Werbens English-37 30 s #01 "HOW DID IT RISE?" (final export = render 3)

**File:** `videos/werbens/production/30s/2026-12-13-english-37/werbens-30s-english37-01.mp4`
**sha256:** `c4c000ee85e7579dc786216dfed7f5fcda0eca0cfaea2602a2871288cda69868` · 8,695,338 bytes · checked 2026-12-13
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english37-01-thumbnail.png` (1080×1920; sha256 `bfff00bd00090341da0e25c4799073f46bdc8de8e8b07ca431e551bb69378ae9`)
- `.jpg` (1080×1920; sha256 `d9b679d1d59a2b39f9c70d057fad498c29acde6e8bba42c2dc619e3c261755b9`)
- Rendered from the final scene (`build/thumb/t_0.00.png`); byte-identical to the candidate-B render used in the 160 px comparison.
  Above the logo row it matches frame 0 of the MP4 (PSNR 45.9 dB; the difference is H.264 compression).

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch37 brief (verify the marketing mechanism; check delivered history for repeats and substitute a
substantially different verified same-genre subject; two truthful 160 px thumbnails with one strong focal point, visual tension and
minimal large text; hook, animated proof, useful payoff and short app CTA; English narration and upper safe-area English captions only;
original music below speech).
**Topic:** the brief's IKEA flat-pack customer promise repeats #15 English-13 (IKEA's "we do our part, you do yours" promise, flat-pack
parcel and hex key) and overlaps #26 English-24 (flat packs in IKEA's self-serve), so it was replaced by a same-genre customer-promise
case not covered before: **Hyundai Assurance (US, 2009)** (`context/53` §2).
**Sources:** cited and quoted in `context/53` §4 — Hyundai Motor America releases (5 Jan 2009, 3 Feb 2009, 5 Jan 2010), AP via NBC
News (3 Feb 2009), WardsAuto (1 Mar 2009), AP via 6abc (21 Oct 2009), The Truth About Cars reporting NPR (12 Jan 2010).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~192 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render3.log`: video written in 429.1 s, EXIT 0, "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch37 brief)
**Frame 0** (`qa/frames/f000.jpg`): a low, close view of the mint toy car high on its tall teal sales column. The grey market cars
sit low on short dark columns, clipped at both frame edges. "HOW DID / IT RISE?" (white + mint) is set large on clear dark navy above
the mint car. There is no intro and no fade. The same image is the thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the mint car on its column;
- visual tension: the tall column towers over the sunk grey cars; the headline asks how;
- minimal large text: 4 words, nothing behind them;
- truthful: the column heights are the data (market 0.63× and Hyundai 1.14× a level start, i.e. −37% and +14%);
- palette: navy, teal, mint, white; grey for the market cars.

**Two candidates, compared at 160 px:**
- **The candidates:** A was a frontal view of the whole five-column chart. B was low and close on the mint column. Both were rendered
  (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid. A first pass put the mint car behind "IT RISE?" in both;
  both cameras were lowered so the car sits just under the headline before the comparison.
- **Why B won:**
  - the mint car and its column are about twice the size at 160 px and read at once;
  - in A the five columns read as a busy chart, and the mint car is small;
  - both headlines read at 160 px.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the grey cars jolt down with dust puffs on "crashed" (0.89 s);
- the mint column hops and glows, and an up arrow pops on "rise" (2.42 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3.1 s | L1 "Car sales crashed. So how did Hyundai's rise?" 0.12–2.93 s. The grey cars jolt; the mint column glows with an up arrow. |
| Super hook | 3.1–8.9 s | L2 "In January 2009, job fears sent auto sales down 37%." 3.32–8.72 s. The columns level out as the camera pulls back over the showroom floor; U.S. · JANUARY 2009 chip; four buyers walk up from below the frame; a worry cloud with a briefcase pops on "job" and its bolt flashes on "fears"; the buyers turn away on "sent"; the grey columns sink on "down" (−37%). |
| Build-up | 8.9–14.0 s | **L3 (9.12–10.26 s):** the chart sinks into the floor; a steep view of a mint car on a turntable; the promise seal pops on "promise" (THE PROMISE). **L4 (10.45–13.75 s):** a buyer pops up on "buy"; the car drives out to the buyer on "one"; the briefcase drops on "lose"; a worry cloud over the buyer on "job"; a 12-month ring fills on "within a year"; a U-turn arrow on the floor on "and"; the car drives back on the U-turn on "we'll take it back"; the buyer hops with relief (TAKE IT BACK). |
| Proof | 14.0–24.0 s | **L5 (14.17–18.15 s):** the chart rises again; HYUNDAI · FEB 2009 chip; the seal flies to the mint column on "credited"; the mint column climbs on "rise" (+14%) and the car hops on "sales". **L6 (18.57–23.82 s):** crane up; HYUNDAI · 2009 chip; a car park pops up in rings on "count"; three cars turn white with U-turn arrows on "fewer" (FEWER THAN 100) and drive back on "came back"; a light wave runs through the rest while the count runs up to 435,000 SOLD; the lot sinks. |
| Payoff | 24.0–26.9 s | L7 "Find the buyer's fear, and take it off the table." 24.22–26.80 s. A table with buyer, car and worry tokens; the lens slides across and finds the worry on "fear"; the car pushes it on "take it", and it falls off the edge and bursts on "off the table"; the buyer token hops (OFF THE TABLE). |
| CTA | 26.9–30 s | L8 "Follow Werbens to decode how brands sell." 27.17–29.49 s. The stage sinks (26.85–27.15 s); the logo tile pops up (26.99–27.35 s); the wordmark appears at 27.75 s, then the tagline. |

**Claims** (tagged in `context/53` §4):
- **Documented (AP, 3 Feb 2009):** buyers "frightened by the prospect of losing their jobs" sent U.S. car and truck sales "falling 37
  percent" in January 2009 (L2; U.S. · JANUARY 2009 chip).
- **Documented, paraphrased (WardsAuto; Hyundai; AP):** the automaker would buy back its vehicles if owners lost their jobs within 12
  months of purchase; complimentary for the first 12 months. "We'll take it back" is a paraphrase (L3–L4).
- **Hyundai's attribution, stated as such (Hyundai release and AP, 3 Feb 2009):** January sales "up 14 percent"; "a quick start in
  January thanks to the rollout of our all new Hyundai Assurance Program"; "Hyundai credited its offer" (L5, "Hyundai credited it").
- **Attributed, as reported (NPR via TTAC, 12 Jan 2010; Hyundai, 5 Jan 2010):** fewer than 100 uses in the first year; 435,064 sales
  in 2009, said as "435,000" (L6, "By its count").
- **Hook question:** rhetorical framing (L1).
- **Advice:** L7.
- **Illustration:** all props. No car shown is a real Hyundai model; no Hyundai logo, wordmark or campaign art; no real person; the
  car park is illustrative, not one car per sale.
- **Not claimed anywhere:** that the promise alone caused the rise; later years; profit; market share.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. No new phoneme overrides ("Hyundai" is read "HUN-day"). Gaps between line files: 0.19 s at the colon
between L3 and L4, 0.37–0.42 s elsewhere.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Full-mix pass:** every script word is heard, in order: "Car sales crashed, so how did Hyundai's rise? In January 2009, job fears
  sent auto sales down 37%. Hyundai made a promise, buy one, lose your job within a year, and we'll take it back. Hyundai credited it
  for a 14% rise in January sales. By its count, fewer than a hundred came back, of 435,000 sold. Find the buyer's fear and take it off
  the table. Follow Warbans to decode how brands sell." The only differences are punctuation, case, "a hundred" for "100" (the spoken
  form) and the app name.
- **Per-line pass:** L1–L7 match word for word (8/8, 8/8, 4/4, 13/13, 9/9, 9/9, 10/10 as the checker counts tokens).
  - L3's window also catches the start of L4 ("Bye!"), which begins 0.19 s later.
  - L8 6/7: the app name "Werbens" is transcribed "Warbins" (full-mix pass "Warbans"). This is the same known ASR limit with the
    established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 12 groups, each on screen for 1.3–4.4 s. The shortest is L3 "Hyundai made a promise:" (9.05–10.36 s), four words on
screen for as long as they are spoken. The first group waits for the headline (0.42 s); the CTA group holds from 27.10 s to the end.
Words brighten at their onsets (Whisper timing plus `WORD_FIX` pins for L1, L2 and L5–L8, read from the voiced segments of the
envelope). `src/qa_caption_cover.mjs` checks that the groups cover every script word in order, with no gap
(`qa/caption-coverage.txt`: all words covered). This check caught L6's second group stopping one word short ("sold." was missing)
before the first render; it was fixed and re-checked.

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.95 dBFS), LRA 2.4 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.7, music −31.2, foley −37.3 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley (new types: `step`,
`zap`, `drive`), no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames of the final source and found 0 issues:
- **Captions:** the pill spans x 142–858, y 293–447; the caption lines span x 172–828, y 309–429 (inside the y 280–460 band). At most
  2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 117–883, y 330–764, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 187–813, y 562–1456. None is in y < 300, none is outside the safe
  area, never two at once, no overlaps.

The same check on render 2's scene flagged 52 frames: THE PROMISE and TAKE IT BACK, then set at y 600, reached y 544, above the y 560
label floor. Both were moved to y 620 and the small worry cloud over the buyer was lowered so it clears TAKE IT BACK. Render 3 carries
the fix and the re-run is clean.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7). The
chart, buyers, clouds, seal, ring, car park and table stay below the caption pill. In the crane shot the car park was cut back to z ≥
−0.62 so its far rows end below the labels and well below the caption band.

## 6. Brand (live app.werbens.com, re-checked 2026-12-13; `context/17`, `context/53` §3)
- The saved page snapshot is byte-identical to 2026-12-12.
- The dark-navy app theme and app palette are used throughout (teal columns, turntable and table; mint hero car, seal, ring and car
  park; white pawns; grey market cars; a slate worry cloud).
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Hyundai logo, wordmark, vehicle design or campaign art; no real people and no platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0, the headline-to-caption handover, the jolt and the rise (0–3.0 s);
- the pull back as the columns level out, and the buyers walking in after the camera settles (3.0–5.4 s); the cloud, the bolt, the
  buyers leaving, the sink and −37% (5.3–8.85 s);
- the chart sinking and the move to the promise scene (8.5–9.7 s); the seal, the buyer, the drive out, the briefcase, the cloud, the
  ring, the U-turn and the return (9.7–14.0 s);
- the chart rising, the seal flying to the mint column, +14%, the climb and the hop (14.0–18.2 s);
- the crane, the car park popping up, the three cars coming back, the wave and the count (18.2–23.95 s); the lot sinking (23.75–24.1 s);
- the table, the lens, the push, the fall and burst, the hop (24.0–26.8 s); the CTA move and tile (26.85–27.35 s) and the CTA hold to
  the last frame.

The dense sheets show the main moves every 3–10 frames:
- `qa/cuts.png`: 0.00–5.33 s (frame 0, headline out, jolt, rise, the pull back, the buyers walking in);
- `qa/cuts-b.png`: 8.50–14.60 s (the chart sinks, the promise scene, the chart rises, the seal arrives);
- `qa/cuts-c.png`: 18.20–25.20 s (the crane, the car park, the come-back, the wave, the count, the move to the table, the lens);
- `qa/cuts-d.png`: 25.67–28.67 s (the push, the fall, the burst, the CTA move, tile and wordmark).

Objects stay in frame through every move and no frame is empty. Seen in motion only, and left as they are:
- at 13.97–14.1 s and 24.03–24.1 s the column caps show as flat slabs at floor level as the chart rises or finishes sinking;
- at 14.2–14.4 s the seal is large in the lower left as the camera arrives at the chart, just before it flies to the mint column.

**Reviews and fixes before the final render** (stills passes `build/st1`–`build/st6`, then renders 1–3):
- frame 0: the mint car sat behind "IT RISE?" in both candidates → both cameras lowered;
- stills pass 1: the promise scene was mostly off-screen at the bottom left, the super-hook chart sat in the caption band with the
  cloud and −37% on top of each other, the car park's far rows ran up into the caption band, and the payoff table was too close (cut at
  both edges). The super hook, promise, proof and payoff cameras were reframed. The promise props were moved closer together. The chart
  now sinks into the floor during the promise scene. The car park was cut back to z ≥ −0.62. The table was narrowed and moved left;
- stills pass 2: one returning car was cut by the frame edge and the three were hard to pick out → new positions in front of the chart,
  1.3× larger while they turn white; the worry was pushed off the table by nothing → the toy car now pushes it;
- caption coverage before render 1: L6's second group ended one word early ("sold." missing) → fixed and re-checked;
- render 1's frame review: the buyers started walking while the camera was still pulling back and loomed huge at the bottom
  (3.7–4.0 s) → they now start when the camera settles (3.85 s) and walk in from below the frame; the lens entered half outside the left
  edge (24.4 s) → it now starts over the buyer token;
- render 2's DOM check: two promise-scene labels above the label floor → y 620, worry cloud lowered (§5).

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: superseded after the DOM check (not delivered);
- render 3: the delivered file. Compared frame by frame (PSNR filter): render 3 differs from render 2 only in frames 272–423
  (9.07–14.1 s, the labels and cloud), and from render 1 only in frames 96–249 (the buyers), 272–423 and 721–810 (the lens). All
  other frames match exactly (MSE 0.00). The sound track differs from render 1's only because the footsteps moved with the buyers.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).
- NPR's own page (403) and CNN Money (503) could not be read; the "fewer than 100" figure is taken from The Truth About Cars' report of
  NPR, consistent with the AP and WardsAuto counts (`context/53` §4).

## 9. Earlier outputs
All 39 earlier Werbens MP4s (including english-36, `werbens-30s-english36-01.mp4`) match their committed git blobs; nothing was
deleted or overwritten.
