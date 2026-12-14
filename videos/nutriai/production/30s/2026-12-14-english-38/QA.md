# QA: CalMeter English 30 s english-38, canned red kidney beans: whole can vs drained vs rinsed (nearly half the sodium pours away with the liquid, rinsing trims a little more, most protein stays), "DRAIN / THE SALT?" (batch 38, 2026-12-14)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-14-english-38/nutriai-30s-english38-01.mp4`
sha256 `fe93ab81ea3809c0771b1b83ee1db4b74334c9540ee6570385cee6e0168497e2` · 17785141 bytes · status: final.

**Thumbnail:** `nutriai-30s-english38-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, 2105757 bytes, sha256 `30cadc6867e48a9a34fd761947c43c0e6cbf86cb4f15f71e02c67848459c4b86`.
- It was exported (rgb24) from `node render.mjs --thumb` of the committed sources.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "DRAIN" in white and "THE SALT?" in yellow; ink spans x 168–908, y 482–803, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline (rows 900–1920, mean difference 0.000; `qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.75/255, which is encoder noise.

## Pre-check
- Batch 37 was complete and pushed (`a4baf145`). No `2026-12-14*` or `english-38` folder existed before this batch.
- Topic: the requested "whole oats versus cooked oatmeal by dry-equivalent portion" repeats delivered work:
  - It is the same mechanism as english-13 (dry vs cooked rice by the same original portion, "water changed the number").
  - The same request type was already replaced twice: batch 27 (lentils) and batch 36 (pasta).
  - Oats were english-37 the day before.
- The replacement is canned red kidney beans (whole can vs drained vs rinsed). `git grep` finds no kidney-bean, pinto-bean or rinsing topic in the delivered history. Partial overlaps (sodium in english-27, canned foods in english-33, legumes in english-10 and Hindi #04) are listed in `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared:
- at 160 px wide;
- as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-30 to english-37, at 130 px cells.

Files: `qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt` and `candidate-B.png`; A is the exported thumbnail. Script: `source/qa_thumbs.py`.

**A (winner):** a tipped can pours salty brine through a yellow colander on a cobalt stage. Salt cubes ride the stream and drop out underneath, and three kidney beans with worried faces cling to the can's rim. Headline: "DRAIN / THE SALT?".
- One strong focal point: the diagonal pour from can to colander. At 130–160 px the can, the stream, the colander and the two-line headline still read.
- It previews the main finding (much of the sodium leaves with the liquid). The narration answers the question truthfully: "Nearly half pours away."
- Cobalt is new to the stage colours of the last eight covers (navy, teal, violet, navy, burgundy, amber, raspberry, leaf green).
- The feed check changed A twice:
  - Its first headline, "WHERE'S / THE SALT?", echoed english-32's "WHERE'S THE FIBRE?".
  - english-33 ("WHICH CAN?") already shows two upright cans on navy.
  A now leads with the action ("DRAIN") and uses a single tipped can, with the colander as a new prop.

**B (rejected):** beans in a colander under a running tap, salt cubes washing out below; "RINSE / IT OFF?".
- It measured almost the same: tonal spread 0.263 vs 0.259, subject band 0.227 vs 0.228, hook background 0.177 vs 0.176. It is also more distinct from the feed (no can).
- But it leads with rinsing. In USDA's rows rinsing is only a small further dip (231 → 208 mg per 100 g, within the rows' standard errors), so as the cover it would overstate the smaller effect.

Only A was exported. The opening pays it off from that exact frame:
- The salt cubes start riding the stream (1.47 s) and the headline fades (2.0–2.27 s).
- The camera pushes in on the pour (2.1–3.7 s) and "IN THE LIQUID!" pops on "liquid" (3.53 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames** (900 decoded), 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.1 LUFS integrated, LRA 2.8 LU, true peak **−1.4 dBFS**. The master target is −1.5 dBTP; the measured peak is 0.1 dB above that target and below −1.0 dBTP. |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 028 caption runs, **0** outside x 100–900 / y 280–460 (ink x 129–871, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 574 label runs and 130 CTA runs, **0** outside x 100–940 / y 480–1450, camera zoom included (labels x 125–934, y 486–1432); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 28 of 29 caption lines are within ±0.25 s by base.en word timestamps (largest −0.17 s, "Nearly half"). The other line, "Track your nutrition" (+0.64 s), is a base.en timestamp error: it starts "Track" at 26.66 s, inside the silence before the CTA. On the voice stem, searched from inside that pause, the onset is 27.34 s against the caption's 27.30 s (−0.04 s), and "Nearly half" is +0.00 s. **29 of 29** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spoken-numbers-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | See below. |
| Facts | USDA SR Legacy FDC 175195, 174285 and 175243 (SR28 rows 16034, 16145, 16335), and the AHA and FDA sodium pages. Every on-screen number matches `research/beans-sodium-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- small.en on the full MP4 (`qa/asr-final-small.txt`) is verbatim, brand included: "Canned beans. Where's the salt hiding? A lot of it is in the liquid. USDA lists a whole can of kidney beans, liquid included, at about 1,100 milligrams of sodium. Drained, the beans hold about 600, nearly half pours away. Rinse them, and USDA's number dips a little more. And most of the protein stays in the beans. So drain and rinse. Same beans, less salt. Track your nutrition with CalMeter." No sentence was invented over the music tail.
- base.en with VAD on the full MP4 (`qa/asr-final-mp4.txt`) gives the same words. The only differences are the brand spelling ("calmetre") and the split "1 ,100".
- small.en on the first 29.2 s (`qa/asr-tail-check.txt`) is verbatim ("calmeter"). The 2.4 s hook line on its own is "Canned beans, where's the salt hiding?".
- An excerpt of 23.9–25.7 s gives "Same beans, less salt." on both models, from the voice stem and from the final mix.
- Take pass (`qa/asr-takes.txt`): every take is verbatim on small.en and base.en, apart from punctuation, digits vs words and the brand spelling.
- The CTA is the same cached take as english-22..37 (`cmp`: byte-identical to english-37's T9).

**Audio balance.**
- The median voice-to-background ratio while speaking is 20.6 dB. **No** 50 ms window has the voice above −32 dBFS with the ratio under 6 dB.
- Background between lines has a median of −41.2 dBFS (max −36.9). The pre-master sample peak is −3.1 dBFS, with no clipping.
- Spoken numbers (`qa/spoken-numbers-balance.txt`), median voice-to-background in 50 ms windows:
  - "1,100": 27.2 dB.
  - "milligrams of sodium": 20.7.
  - "600": 16.7.
  - "nearly half": 27.2.
  - "a little more": 19.4.
- Over windows with the voice above −32 dBFS, the minimum is 12.9 dB ("600"). No foley sits on a spoken number: the nearest are the chimes after "sodium" (11.20 s) and after "six hundred" (14.13 s). Every number is transcribed correctly by both models.
- The bed is the accepted original chord bed, transposed up a major third for this episode (`audio/mix.py`, foley seed 38).
- Foley: pour, chime, whoosh, thud, clack, patter, hiss (tap water), tick, creak, boing and swish, all at least a few dB under the speech.
- Each whoosh ends before the next line starts.

**Visual review.**
- Every 6th frame (150 frames on five numbered sheets) was inspected on the encode before the last round of refinements.
- After those refinements (issues 7–8), the changed frames were rendered as stills and checked again: 0, 90, 110, 176, 200, 236, 370, 566, 574, 700 and 760.
- On the final encode: `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png`, with frames 120–138 (whip), 350–368 (vertical whip), 490–508 (zoom-dive into the colander), 670–688 (whip) and 786–810 (CTA wipe).

## Story timing
- **Hook 0–4.3 s:** frame 0 is the thumbnail composition: a can pouring brine through a colander, "DRAIN / THE SALT?".
  - Salt cubes start riding the stream (1.47 s), then the headline fades (2.0 s).
  - The camera pushes in on the pour while the beans' faces brighten on "A lot of it" (2.67 s).
  - "IN THE LIQUID!" (3.53 s): the stream widens, with a glow and a chime after the word.
- **USDA 4.3–12.0 s:** a whip to a pale-blue kitchen.
  - The can lands on a scale (4.37 s), which counts to 436 g. "USDA" (4.5 s).
  - "WHOLE CAN" (5.67 s): the can hops. Its two bean characters pop up on "kidney" (6.47 s).
  - "+ LIQUID" (7.6 s) with a brine splash.
  - Eleven salt cubes fly out of the can and stack 4-4-3 on the counter (from 7.8 s), with the legend "1 CUBE ≈ 100 mg".
  - "≈ 1,100 mg" (9.23 s, on "eleven hundred"): the cubes glow. Then "SODIUM" (10.73 s).
- **Drain 12.0–16.7 s:** a vertical whip to a peach counter.
  - "DRAINED" (12.2 s): a can tips and pours into a colander over a catch bowl, and three bean characters fly into the colander (12.47 s).
  - The 11 cubes split (12.8 s): 6 land on the beans and 5 slip through into the bowl's liquid.
  - "≈ 600 mg" (13.63 s), as the 6 cubes on the beans glow.
  - "NEARLY HALF" (14.87 s), as the beans cheer. "POURS AWAY" (15.27 s), as the bowl slides out of frame.
- **Rinse and protein 16.7–22.6 s:** a zoom-dive into the colander, out onto a mint counter.
  - A tap slides in and runs on "Rinse" (16.9 s): "RINSE". The beans squint under the water and a few salt grains wash out underneath.
  - "PER 100 g" (17.77 s), then "231 → 208 mg" counting down on "dips" (18.6 s).
  - The tap turns off (19.73 s) and leaves, and the colander slides left.
  - "PROTEIN" (20.6 s): two bars grow, "CAN" 22.8 g and "BEANS" 21.2 g.
  - "MOST STAYS ✓" (21.0 s), as the beans hop.
- **Payoff 22.6–26.3 s:** a whip back to the cobalt stage: a big bowl of beans with three bean characters.
  - "DRAIN + RINSE" (23.0 s).
  - "SAME BEANS" (24.07 s).
  - "LESS SALT ✓" (24.93 s): two leftover salt cubes hop out of the bowl and pop, the beans cheer and sparkles rise.
- **CTA 26.3–30 s:** a rotating square wipe, then the CalMeter seal and white wordmark (28.2 s), and two beans high-five (28.4 s). Narration runs 27.3–28.7 s.

## Brief and feedback
- The request's own criteria are kept on the replacement topic:
  - Water and portions: a whole can with its liquid vs the drained beans from one can.
  - Playful tactile characters: kidney beans with faces and arms that cling, hop, squint under the tap, cheer and high-five.
  - The CalMeter CTA.
- One question (where is the sodium in canned beans?) is answered with USDA values per can and the published advice to drain and rinse.
- One headline at a time, plus the current caption.
  - Captions are 80 px (auto-fit ≥ 60). Headlines are 130–172 px, capped at 720 px wide.
  - The main numbers are ≈ 1,100 vs ≈ 600 mg sodium per can, 231 → 208 mg per 100 g, and 22.8 vs 21.2 g protein.
- Six scenes are joined by a whip, a vertical whip, a zoom-dive and a whip, then a wipe to the CTA.
- Depth comes from sunbursts, a top vignette, the stage floor, counters, ceramic bowls, soft shadows, glows and drips.
- Motion: a pour, a hook push-in, a landing can on a counting scale, hopping and popping beans, a splash, cubes flying and stacking, a tipping can, cubes splitting between colander and bowl, a sliding bowl, a tap and running water with bubbles, a number counting down, growing bars, cheering, sparkles and a high-five.
- No food is called good or bad, and no health effect is claimed. The payoff is a kitchen step ("drain and rinse"), with its limits stated in `SOURCES.md`.
- English narration and upper safe-area English captions only. No brand names on screen apart from CalMeter.
- The music is the original synthesized chord bed below the speech.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Whole oats vs cooked oatmeal repeats english-13's mechanism (dry vs cooked by portion) and english-37's food. The same request type was replaced in batches 27 and 36. It was replaced by canned kidney beans, whole can vs drained vs rinsed, after a history search.
2. **Sources.** A journal page (Taylor & Francis) and a CDC page returned HTTP 403, and MyPlate did not connect. All three were discarded. The first HTML-to-text helper produced empty output and was replaced. All five AHA and FDA sentences were then found as exact substrings of the saved pages.
3. **Rinse claim.** USDA's rinse row is only 23 mg per 100 g below the drained row, within both rows' standard errors. The narration says "dips a little more" with no percentage, and the cover does not lead with rinsing (issue 5).
4. **Cover details.** The bean faces were too small at 160 px, and the cubes hid the stream. The faces were enlarged (0.072 × bean size), the beans set to 182 px and the stream widened to 58 px with 3 cubes. B's subject was enlarged too.
5. **Feed check.** A's first headline, "WHERE'S / THE SALT?", echoed english-32's cover. It was changed to "DRAIN / THE SALT?", and its catch bowl to the yellow colander, which no earlier cover uses.
6. **Scale at phone size.** The first stills had small objects and empty lower bands. The USDA, drain, rinse and payoff scenes were enlarged. "PER 100 g" overlapped the tap, so it moved to y 750 and the tap to y 1010.
7. **Bounds.** The first full render had 285 label runs outside the 100–940 / 480–1450 zone:
   - '1 CUBE ≈ 100 mg' reached x 966.
   - The scale readout '436 g' was at y 1452.
   - The bar names were at y 1466 and the '21.2 g' value at x 957.
   The scale moved to y 1270 (340 px wide), the bars to x 620/800 and the names to y 1408, and the legend was capped at 320 px. After the hook push-in was added (issue 9), 'IN THE LIQUID!' reached y 455; it now sits at y 705, capped at 680 px. Final: 0 runs outside.
8. **Word timing.** Two caption lines were early: "Nearly half" by 0.37 s and "less salt." by 0.28 s. The take's Whisper timestamps had put "nearly" inside the pause. The voice stem shows silence until 14.83 s, and excerpt ASR places "less" at ≈ 24.93 s. Both captions and their events (half 446, less 748) were retimed.
9. **Dense review.**
   - The hook was static, so a slow camera push-in on the pour was added.
   - The USDA can now hops on "whole", its beans pop on "kidney", and a brine splash marks "liquid included".
   - The drain bowl started half full; it now starts empty and fills as the can pours.
   - The rinse number now counts down from 231 to 208.
   - The payoff bowl moved up and was enlarged.
   The video was re-rendered and the changed frames re-inspected.
10. **QA run.** The first take and tail ASR outputs were empty, because the ASR path was set only for the wrapper script. They were re-run with the paths set; outputs are committed.

## Remaining limits (honest)
- The USDA rows are averages from separate sample sets with small counts (sodium n = 5, 4 and 4) and wide ranges, so "nearly half" (45 %) is an estimate from average values. AHA's "up to 40 %" uses a different baseline and is not quoted.
- Brands and low-sodium cans differ (USDA's low-sodium row lists 117 mg per 100 g with liquid), and no brand is named.
- The cubes (1 ≈ 100 mg) stand for dissolved sodium. The tap, washing grains and splash are illustrative; the scale readout, bars and numbers are exact.
- The true peak is −1.4 dBFS, 0.1 dB above the −1.5 dBTP master target.
- base.en spells the brand "calmetre". small.en is verbatim on the full file.
- The every-6th-frame sheets were reviewed on the encode before the last refinements. Changed frames were checked as stills, and the contact sheet and transition strip come from the final encode.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 38 s)
5. `./master.sh`
6. `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
7. `python3 qa_sync.py > ../qa/sync.txt`
8. `python qa_stem.py "Nearly half=14.5" "Track your nutrition=26.0"` (→ `../qa/sync-stem.txt`)
9. `python qa_audio.py > ../qa/audio-balance.txt` (plus the spoken-number windows in `../qa/spoken-numbers-balance.txt`)
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py` (the feed check and decision are appended to `measures.txt` afterwards)
12. `node render.mjs --still 0` and the frame-0 comparison (`../qa/frame0-vs-thumbnail.txt`)
