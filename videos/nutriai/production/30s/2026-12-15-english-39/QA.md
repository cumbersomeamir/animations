# QA: CalMeter English 30 s english-39, ground beef 85/15: a quarter pound raw cooks into an 83 g patty (water cooks off, about a third of the fat drips out; per 100 g the calories rise, per patty they fall, nearly all protein stays), "BURGER / SHRANK?" (batch 39, 2026-12-15)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-15-english-39/nutriai-30s-english39-01.mp4`
sha256 `dc6893a008b3a1e1cbad85c79a1393be8cba87eda976c7739dca8eb2191be451` · 16046635 bytes · status: final.

**Thumbnail:** `nutriai-30s-english39-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, 1463918 bytes, sha256 `6985b615c37c5e943f9a5b45a0cc18af04fd48ea73d58d930aaf5fee34672599`.
- It was exported (rgb24) from `node render.mjs --thumb` of the committed sources.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "BURGER" in white and "SHRANK?" in yellow; ink spans x 134–923, y 487–836, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline: rows 900–1920 have a mean difference of 0.000, and the only differing rows are 478–844, the headline (`qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.62/255, which is encoder noise.

## Pre-check
- Batch 38 was complete and pushed (`2e707a23`). No `2026-12-15*` or `english-39` folder existed before this batch.
- Topic: the requested "how lentils change in weight as they absorb water during cooking" repeats delivered work:
  - It is english-13's mechanism (dry vs cooked rice by the same original portion, "water changed the number").
  - The same lentils request was already replaced in batch 27, and the same request type for pasta (batch 36) and oats (batch 38).
  - Lentils were english-31.
  - The reverse (water leaving) is grapes vs raisins, english-08.
- The replacement is ground beef 85/15, a quarter pound raw vs the patty it cooks into (USDA's "yield from 1/4 lb raw meat" portion). `git grep` finds no beef, burger, patty, pork, lamb or drippings topic. Partial overlaps (english-34 chicken skin, english-13 raw vs cooked weight) are listed in `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared:
- at 160 px wide;
- as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-31 to english-38, at 130 px cells.

Files: `qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt` and `candidate-B.png`; A is the exported thumbnail. Script: `source/qa_thumbs.py`.

**A (winner):** a browned patty character with a worried face sizzles in a cast-iron skillet, inside a dashed outline of its raw size. Steam rises and fat drops with tiny faces slide into the drippings. Headline: "BURGER / SHRANK?".
- One strong focal point: the patty in the pan, with the dashed outline showing the shrink. At 130–160 px the skillet, the outline and the two short headline lines still read.
- It previews the main finding (the patty loses weight in the pan). The narration answers it: "Into the pan… a quarter pound of raw beef cooks down to about eighty-three grams."
- The ember-charcoal stage is new to the covers (english-31..38: teal, violet, navy, burgundy, amber, raspberry, leaf green, cobalt). Its orange core is closest to english-35's amber cover, which is not an adjacent neighbour in delivery order.
- The feed check changed A: its first headline, "WHO SHRANK / MY BURGER?", came out the smallest headline in the feed at 130 px. It was shortened to "BURGER / SHRANK?" (184/200 px instead of 160/176).

**B (rejected):** a raw patty on a tray on a scale (113 g) and the cooked patty on a plate on a second scale (83 g), joined by an arrow; "¼ lb IN / 83 g OUT?".
- It measured higher on tonal spread (0.256 vs 0.223) and subject-band spread (0.244 vs 0.147). The hook background was equal (0.089).
- But it splits the eye between two small scenes, and at 130 px the 113 g / 83 g readouts are barely legible. Its type is also about 15 % smaller. The numbers work better as the animated proof than as the cover.

Only A was exported. The opening pays it off from that exact frame:
- The dashed outline glows on "quarter" (0.47 s) and the patty looks more worried on "burger" (1.0 s); the headline fades at 1.83 s.
- The camera pushes in on the pan (1.97–2.5 s), and "INTO THE PAN!" pops on "Into" (2.3 s). A fat drop plops into the drippings on "pan" (2.53 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames** (900 decoded), 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 2.8 LU, true peak **−1.4 dBFS**. The master target is −1.5 dBTP; the measured peak is 0.1 dB above that target and below −1.0 dBTP. |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 105 caption runs, **0** outside x 100–900 / y 280–460 (ink x 126–874, y 291–459); ≤ 2 lines |
| Headlines / CTA | 3 489 label runs and 91 CTA runs, **0** outside x 100–940 / y 480–1450, camera zoom included (labels x 136–937, y 486–1433); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 22 of 25 caption lines are within ±0.25 s by base.en word timestamps. The other three are base.en timestamp errors: "to about 190." (+0.61 s), "and you also count" (+0.64 s) and "Track your nutrition" (+1.24 s); base.en puts each first word inside the preceding pause. On the voice stem, searched from inside each pause, the onsets are −0.01, −0.01 and −0.04 s from the captions. **25 of 25** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spoken-numbers-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | See below. |
| Facts | USDA SR Legacy FDC 171796 and 174033 (SR28 23567, 23569), cross-checked with 174032 (23568) and the USDA cooking-yields table (73 % for a medium-fat pan-broiled patty). Every on-screen number matches `research/ground-beef-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- small.en on the full MP4 (`qa/asr-final-small.txt`) is verbatim: "Where does a quarter of this burger go? Into the pan. USDA. A quarter pound of raw beef cooks down to about 83 grams. Water cooks off, and about a third of the fat drips out. So per hundred grams, cooked beef lists more calories. But the whole patty drops from about 240 to about 190. Nearly all the protein stays. Count the raw package, and you also count the fat left in the pan. Track your nutrition with calmeter." No sentence was invented over the music tail.
- base.en with VAD on the full MP4 (`qa/asr-final-mp4.txt`) gives the same words. The only differences are punctuation ("Into the pan?"), "100" for "hundred" and the brand spelling "calmetre".
- small.en on the first 29.2 s (`qa/asr-tail-check.txt`) is verbatim ("Cal Meter"). The 2.2 s hook line on its own is "Where does a quarter of this burger go?".
- Take pass (`qa/asr-takes.txt`): every take is verbatim on small.en and base.en, apart from punctuation, digits vs words and the brand spelling.
- The CTA is the same cached take as english-22..38 (`cmp`: byte-identical to english-38's T9).
- "USDA" was checked on the take: speech runs to 0.86 s in T2, followed by a 0.43 s pause. base.en had ended the word at 0.3 s, so the caption timing uses the RMS gap.

**Audio balance.**
- The median voice-to-background ratio while speaking is 19.9 dB. **No** 50 ms window has the voice above −32 dBFS with the ratio under 6 dB.
- Background between lines has a median of −38.9 dBFS (max −35.3). The pre-master sample peak is −3.0 dBFS, with no clipping.
- Spoken numbers (`qa/spoken-numbers-balance.txt`), voice vs background RMS over each word window:
  - "83": 15.6 dB.
  - "a third": 25.7.
  - "hundred": 23.1.
  - "240": 19.7.
  - "190": 21.4.
- No foley sits on a spoken number:
  - The landing thud is at 7.0 s, before "eighty-three" (7.32 s), and the chime comes after it (8.2 s).
  - The falling blocks and their sizzle stay silent until "one ninety" has been spoken; the patter follows at 19.6 s.
  - Every number is transcribed correctly by both models.
- The bed is the accepted original chord bed, transposed up a whole tone for this episode (`audio/mix.py`, foley seed 39). New foley this episode is a pan sizzle. The others are drips, whoosh, thud, chime, steam hiss, tick, clack, patter, boing and swish, all at least a few dB under the speech.
- Each whoosh ends before the next line starts (3.62 < 3.80 s, 9.18 < 9.30, 12.83 < 12.90, 20.2 < 20.45, 22.6 < 22.65).

**Visual review.**
- Every 6th frame (150 frames on five numbered sheets) was inspected on an encode made before the last two fixes (issues 7–8).
- After those fixes, the changed frames were rendered as stills and checked again: 0, 494, 498 and 502, plus the frame-0 / thumbnail pair.
- On the final encode: `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png`, with frames 98–116 (whip), 264–282 (zoom-dive into the cooked patty), 374–392 (vertical whip), 596–614 (whip), 668–686 (whip) and 790–808 (CTA wipe).

## Story timing
- **Hook 0–3.3 s:** frame 0 is the thumbnail composition: a patty in a skillet inside a dashed outline of its raw size, "BURGER / SHRANK?".
  - The outline glows on "quarter" (0.47 s), then the headline fades (1.83 s).
  - The camera pushes in. "INTO THE PAN!" pops on "Into" (2.3 s), and a fat drop plops into the drippings on "pan" (2.53 s).
- **USDA 3.3–8.9 s:** a whip to a warm butter kitchen.
  - "USDA" (3.8 s). A foam tray with a raw patty lands on the left scale (3.93 s), which counts to 113 g.
  - "¼ lb RAW" (5.1 s) with a "RAW" chip; the raw patty waves (5.83 s).
  - The patty hops to a plate on the right scale (6.33–7.0 s), browning and shrinking in mid-air with steam.
  - The right scale counts to 83 g: "≈ 83 g" (7.33 s), "PAN-BROILED", a dashed outline of the raw size and "−30 g".
- **Pan 8.9–12.5 s:** a zoom-dive into the cooked patty, out into a big skillet on the ember stage.
  - "WATER" (9.3 s): the steam surges and "≈ 24 g" pops.
  - "⅓ OF THE FAT" (10.7 s). From 11.27 s, five fat drops with faces slide off the patty into the drippings, which rise. "DRIPS OUT" (11.5 s), then "≈ 5 g".
- **Calories 12.5–19.9 s:** a vertical whip to a lavender kitchen.
  - "PER 100 g" (12.9 s): raw and cooked pieces on two scales at 100 g. "215 kcal" and "232 kcal" with ↑ (14.87 s).
  - "PER PATTY" (16.57 s): 24 kcal blocks (1 block = 10 kcal) stack on a raw patty on a plate. "≈ 240 kcal" (17.77 s).
  - From 18.57 s the patty browns and shrinks, and five blocks fall into a small pan. "≈ 190 kcal" (19.0 s).
- **Protein 19.9–22.3 s:** a whip back to the ember stage. "PROTEIN" (20.47 s): two bars grow, "¼ lb RAW" 21.0 g and "PATTY" 20.4 g. "NEARLY ALL STAYS ✓" (21.27 s), as both patties hop.
- **Payoff 22.3–26.4 s:** a whip to the ember stage.
  - "RAW PACKAGE" (22.67 s): the tray (≈ 240 kcal), the plated patty (≈ 190 kcal) and a skillet of drippings with fat drops.
  - An arrow draws from the tray into the pan (24.2 s). "≈ 50 kcal" and "LEFT IN THE PAN" (25.07 s), as the drippings glow.
- **CTA 26.4–30 s:** an ember square wipe, then the raw and the cooked patty characters, and the CalMeter seal and white wordmark (28.2 s). The two patties high-five (28.4 s). Narration runs 27.3–28.7 s.

## Brief and feedback
- The request's own criteria are kept on the replacement topic:
  - A food's weight changing during cooking.
  - The same starting portion followed through cooking: USDA's quarter pound raw → 83 g patty, the raw-weight analogue of a dry-equivalent portion.
  - Fun tactile characters: patties and fat drops with faces and arms that worry, wave, hop, shrink, slide, flex and high-five.
  - The CalMeter CTA.
- One question (where does the weight go, and what happens to the calories?) is answered with USDA values for one portion, with the per-100 g view shown next to the per-patty view.
- One headline at a time, plus the current caption.
  - Captions are 80 px (auto-fit ≥ 60). Headlines are 124–180 px, capped at 720 px wide.
  - The main numbers are 113 → 83 g, ≈ 24 g water and ≈ 5 g fat, 215 → 232 kcal per 100 g, ≈ 240 → ≈ 190 kcal per patty, 21.0 vs 20.4 g protein, and ≈ 50 kcal in the pan.
- Six scenes are joined by a whip, a zoom-dive, a vertical whip and two whips, then a wipe to the CTA.
- Depth comes from sunbursts, an ember glow, a dark top vignette, the stage floor, counters, a cast-iron skillet, soft shadows, glows and drifting embers.
- Motion: a sizzle, rising steam, sliding fat drops, a hook push-in, a landing tray on a counting scale, a hop with mid-air cooking, stacking and falling kcal blocks, a shrinking patty, growing bars, an arrow drawing, hopping characters and a high-five.
- No food is called good or bad, and no health effect is claimed. The payoff is a logging step (match what you weigh to the right entry), with its limits stated in `SOURCES.md` and the caption.
- English narration and upper safe-area English captions only. No brand names on screen apart from CalMeter.
- The music is the original synthesized chord bed below the speech.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Lentils absorbing water repeats english-13's mechanism and english-31's food. The same request was replaced in batch 27, the same request type in batches 36 and 38, and water leaving (grapes → raisins) is english-08. It was replaced by ground beef raw vs pan-broiled patty after a history search. Turkey (generic portion, almost no fat loss), lamb (n = 0 rows) and chicken (english-34) were considered and rejected.
2. **"About a third of the fat."** The SR rows give 31 % and the cooking-yields category average implies up to 41 %. The narration uses the conservative SR value.
3. **Patty character.** The first patty was cake-thick, with a small face on its side band that would not read at 160 px. The band was thinned (0.14–0.18 × width) and the face enlarged (eye radius 0.05 × width) so it straddles the front edge.
4. **Cover headline.** "WHO SHRANK / MY BURGER?" was the smallest headline in the feed check. It became "BURGER / SHRANK?" and moved 12 px down to clear the 480 px line.
5. **Scale at phone size.** The USDA and per-100 g scenes had small props. Both were enlarged 1.22× about the counter, with chips drawn at screen positions.
6. **Bounds.** The first full render had 285 label runs outside the 100–940 / 480–1450 zone:
   - The "COOKED" and "232 kcal" chips reached x 979.
   - The per-100 g panel slid out below y 1450.
   - The falling tray's sticker showed at y 111.
   - "INTO THE PAN!" reached x 948 under the hook push-in, and "BURGER" reached y 478 in its fade.
   Fixes: chips moved to x 284 / 778 (USDA) and 270 / 800 (per 100 g). The panel now fades and shrinks in place, and the per-patty panel slides in only 380 px. The tray starts off-screen and its sticker appears on landing. "INTO THE PAN!" is capped at 630 px and the in-video headline moved down 10 px. Final: 0 runs outside.
7. **Freeze.** The strict scan found a 0.53 s near-still at 13.33 s (the per-100 g hold). The two patties now breathe, glance and swing their arms; 0 freeze events after.
8. **Fading characters.** Dense review found a patty's speckles and seared ring left floating as its scene faded (frame 498): the patty set an absolute alpha inside its texture block. It now scales from the inherited alpha; changed frames re-checked.
9. **Frame zero.** At first, frame 0 differed from the thumbnail below the headline (mean 3.8): the cover used fixed steam and drip positions. Both now use the f = 0 positions, so they are identical (0.000) below the headline.
10. **Word timing.** base.en ended "USDA" at 0.3 s inside T2, but the take's RMS shows speech until 0.86 s. Captions were timed from the RMS gaps, and three base.en outliers were verified on the voice stem (see Sync).

## Remaining limits (honest)
- The USDA raw and cooked rows are averages from separate samples (regression estimates), and energy is calculated (n = 0). With the yield's SD the patty is 183–203 kcal, and pans, heat and cooking times vary.
- "About a third of the fat" uses the SR rows (31 %); the cooking-yields category average implies more.
- The drippings are mostly water; the ≈ 50 kcal they carry is mostly fat.
- Beef may not suit every audience (see `SOURCES.md`, Topic note).
- The pan, steam, drippings level and patty shrink are illustrative; the scale readouts, kcal blocks, bars and numbers are exact.
- The true peak is −1.4 dBFS, 0.1 dB above the −1.5 dBTP master target.
- base.en spells the brand "calmetre". small.en is verbatim on the full file.
- The every-6th-frame sheets were reviewed on an encode made before the last two fixes. Changed frames were checked as stills, and the contact sheet and transition strip come from the final encode.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 37 s)
5. `./master.sh`
6. `PY=<venv python>; ASR=<asr_takes.py>; export PY ASR; ./qa_run.sh` (set both as shell variables)
7. `python3 qa_sync.py > ../qa/sync.txt`
8. `python qa_stem.py "to about 190.=18.62" "and you also count=24.0" "Track your nutrition=27.0" "Nearly all=20.2" "and about a third=10.3"` (→ `../qa/sync-stem.txt`)
9. `python qa_audio.py > ../qa/audio-balance.txt` (plus the spoken-number windows in `../qa/spoken-numbers-balance.txt`)
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py` (the feed check and decision are appended to `measures.txt` afterwards)
12. `node render.mjs --still 0` and the frame-0 comparison (`../qa/frame0-vs-thumbnail.txt`)
