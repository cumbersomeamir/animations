# QA: CalMeter English 30 s english-34, roasted chicken breast skin on vs skin off, "SKIN ON / OR OFF?" (batch 34, 2026-12-09)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-09-english-34/nutriai-30s-english34-01.mp4`
sha256 `b637309f36917e03632c6b4eb33d9973447bd26834f6c5409fa61a08b393a0ff` · 17911109 bytes · status: final.

**Thumbnail:** `nutriai-30s-english34-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, sha256 `e26b34ad16d2f2388b3c5d36aee21ef43f0d18eef7be693720c61d02395da968`.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "SKIN ON" in white and "OR OFF?" in yellow. The headline ink spans x 137–939, y 482–814, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline (rows 900–1920, mean difference 0.0; `qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.79/255, which is encoder noise.

## Pre-check
- Batch 33 was complete and pushed (`0e556fc3`). The working tree was clean.
- No `2026-12-09*` or `english-34` folder existed before this batch.
- Topic: the requested fresh grapes vs raisins was replaced as a repeat of english-08. The same water-leaving mechanism also drove english-10 and english-17, and english-26 had already refused this exact repeat. The replacement is roasted chicken breast, skin on vs skin off, compared by equal weight and per half breast. See `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared at 160 px wide and as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-26 to english-33, at 130 px cells (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`, `candidate-B.png`; A is the exported thumbnail; script `source/qa_thumbs.py`).

**A (winner):** one big roast chicken breast on a deep-red roast-house stage, lifting the corner of its golden skin with one hand.
- Fat drips hang under the lifted skin, with "SKIN ON / OR OFF?" above.
- One focal point (the half-lifted skin) and immediate visual tension (off or on?), with two short lines of text.
- At 160 px the subject fills about half the frame. Overall tonal spread is 0.303 vs B's 0.289.
- The burgundy field stands apart from the four navy/indigo neighbours (english-29 to english-33). Behind the type it is as dark as B (0.161).

**B (rejected):** a skin-on and a skinless breast side by side under fat-cube stacks to scale per 100 g (7.8 vs 3.6 g), "WHICH / BREAST?".
- Its subject band has more local contrast (0.330 vs 0.308) because of the white plate and cubes.
- It has two small subjects, and at feed size the cubes read as a small bar chart.
- "WHICH BREAST?" needs the narration to make sense.

Only A was exported. The opening pays it off from that exact frame:
- The skin settles back as "Same chicken breast" is spoken, and the drips fall.
- On "skin off?" (2.1 s) the skin lifts straight up and hovers. The breast looks up, surprised, then the skin drops back (3.3–3.6 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 3.4 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 144 caption runs, **0** outside x 100–900 / y 280–460 (ink x 136–864, y 291–459); ≤ 2 lines |
| Headlines / CTA | 2 269 label runs and 106 CTA runs, **0** outside x 100–940 / y 480–1450 (labels x 145–933, y 481–1421); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 25 of 28 caption lines are within ±0.25 s by base.en word timestamps. For the other three, base.en put the first word before the voice even starts. On the voice stem they are in range: "Gram for gram," −0.02 s, "Protein?" −0.06 s, "Track your nutrition" −0.04 s. **28 of 28** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | Every 6th frame of the whole video (150 frames) was inspected on numbered sheets after the final render. Also `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png`: frames 112–124 whip, 236–248 vertical whip, 440–452 whip, 572–584 vertical whip, 640–652 whip, 812–832 CTA wipe. |
| Facts | USDA SR Legacy FDC 171075 and 171477 (cross-check FDC 171055) and SR28 household weights and refuse. Every on-screen number matches `research/chicken-skin-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- small.en on the MP4's first 29.2 s (`qa/asr-tail-check.txt`) is verbatim, apart from US "flavor" and "Cal Meter": "Same chicken breast, skin on or skin off. Gram for gram, skin on has more than twice the fat. A half breast with skin, about 190 calories. Skin off, about 140. The skin is just 12 grams, but carries over half the fat. Protein, almost the same. Keep it for flavor, or peel it and save about 50 calories. Track your nutrition with Cal Meter."
- small.en on the full file (`qa/asr-final-small.txt`) gives the same words.
- base.en with VAD (`qa/asr-final-mp4.txt`) gives the same words too, but hears the brand as "cow meter", as in batch 33. The CTA is the same cached take; small.en hears it correctly.
- Take pass (`qa/asr-takes.txt`): every take is verbatim on both models after one fix (issue 2 below).

**Audio balance.**
- Median voice-to-background ratio while speaking is 20.6 dB. There are **0** 50 ms windows with the voice above −32 dBFS and the ratio under 6 dB.
- Background between lines has a median of −39.4 dBFS (max −35.1). Pre-master sample peak is −3.1 dBFS; no clipping.
- No foley sits on a spoken number or fraction. "twice" (f193–199), "190" (f310–328), "140" (f401–422), "twelve grams" (f479–499), "over half" (f526–539) and "fifty" (f727–736) are all clear; the scale and flame counts run silently.
- The bed is the accepted original chord bed, transposed up a whole tone for this episode (`audio/mix.py`, rng seed 34).

## Story timing
- **Hook 0–3.7 s:** the frame-zero composition, as described above. The headline fades at 3.1–3.3 s, before the whip.
- **Gram for gram 3.7–7.9 s:**
  - A whip to a warm counter. A skin-on piece and a skinless piece drop onto two scales, which count to 100 g, and "100 g EACH" appears at 4.2 s.
  - "FAT" at 5.3 s. Fat cubes fly out of each piece into two-wide stacks (7.78 vs 3.57 cubes), and "7.8 g" and "3.6 g" appear at 6.1 s.
  - "OVER 2× FAT" at 6.4 s ("twice"). The skin-on piece throws its arms up.
- **Half breast 7.9–14.7 s:**
  - A vertical whip to a green kitchen. One half breast with skin lands on a big scale (98 g). "½ BREAST", then "WITH SKIN" at 9.1 s.
  - The flame badge counts to 193 (9.8–10.3 s).
  - At 11.9 s the breast grabs its skin, peels it and tosses it onto the counter. "SKIN OFF" at 12.4 s. The scale drops 98 → 86 g (12.8 s), highlighted, and the flame re-counts to 142 (13.0–13.3 s).
- **The skin 14.7–19.1 s:**
  - A whip to a lilac counter. The skinless breast stands on a scale (86 g), and the peeled skin, now a little character, pops onto a second scale.
  - "THE SKIN" at 15.2 s. The skin's scale stays blank until "twelve grams" (15.9 s), then reads 12 g, with "JUST 12 g".
  - Fat cubes rise: 3.07 on the meat and 4.55 on the skin (16.7–17.8 s). "OVER ½ THE FAT" at 17.5 s; the skin cheers. "3.1 g" and "4.6 g" appear at 18.1 s.
- **Protein 19.1–21.3 s:** a vertical whip to pink. "PROTEIN / 100 g" appears; protein bars rise to 29.8 and 31.0 g ("30 g", "31 g"); "≈ SAME" at 20.5 s, and both breasts nod.
- **Payoff 21.3–27.1 s:**
  - A whip to a blue plate with two skin-on breasts.
  - "FOR FLAVOUR" at 22.1 s: the left one glows, sparkles and wiggles.
  - "OR PEEL IT" at 23.0 s: the right one peels its skin and flings it away.
  - Flames count to 193 and 142 (23.2–23.9 s). "SAVE ≈ 50 kcal" at 24.2 s.
- **CTA 27.1–30 s:** a rotating square wipe to the roast-house stage. The skin-on and skinless breasts high-five, then the CalMeter seal and white wordmark appear. Narration runs 27.3–28.9 s.

## Brief and feedback
- One question (does the skin change the fat and calories?) is answered with USDA figures at equal weight and per typical portion. The tangible mechanism is that the fat sits in the skin: it is 12 g of the half breast, but holds 60 % of its fat.
- One headline at a time, plus the current caption. Captions are 80 px (auto-fit ≥ 60); headlines are 112–150 px.
- Six scenes are joined by whip, vertical whip, whip, vertical whip and whip, then a wipe to the CTA.
- Depth comes from the sunbursts, parallax bokeh, the stage floor and plates, and the scales.
- Motion:
  - Characters drop in with squash, and fat cubes fly into stacks.
  - The skin lifts and hovers, then is peeled and tossed. The skin itself becomes a character.
  - Protein bars rise, badges count, and there is a wiggle, a nod and a high-five.
- No food is called good or bad; the payoff is a choice.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Grapes vs raisins repeats english-08, and its water-leaving mechanism repeats english-10 and english-17. It was replaced by chicken skin on vs off, after a history search found no chicken, poultry or turkey in any earlier delivery.
2. **Voice.** "Half a breast, with skin:" was transcribed as "Half abreast" by both base.en and small.en. Four variants were tested; "A half breast, with skin:" is heard correctly by both.
3. **Character design.** In the first draft, the breast read as a bread bun: a round cap over a striped base. It was redrawn:
   - a teardrop fillet with scattered fibre strokes;
   - a bumpy, glossy roast skin with a pale fat layer under it;
   - a hen's-head pick flag, and a rosemary-and-lemon garnish in the hero shot.

   The left arm that holds the skin edge now bends outward instead of reading as a stick.
4. **Hook overlap.** The lifted skin first rose to y ≈ 690 and touched the headline. The lift was reduced from 250 to 165 px, and the hero breast was moved down 35 px.
5. **Truthfulness of readouts.**
   - The skin's scale read "0 g" with the skin on it before its weight was spoken. It is now blank until "twelve grams".
   - The flames briefly showed "0" when popping in. Their counts now start on the first visible frame.
6. **Bounds.** The first full render had 156 label runs outside the zone:
   - "OVER 2× FAT" and "OVER HALF THE FAT" reached x 949–956 during the pop overshoot plus camera kick.
   - Scale readouts reached y 1452–1454 under the end-of-scene zoom.

   Fixes: the kinetic widths were capped at 680 px ("OVER HALF THE FAT" became "OVER ½ THE FAT"), and scales and characters were raised 30–40 px. A second render showed "PROTEIN / 100 g" and "≈ SAME" just outside on the "same" kick, and those were tightened too. Final: 0 runs outside.
7. **Caption sync.** "the fat." started 0.26 s after the spoken "the". It was moved 5 frames earlier (now +0.09 s).
8. **Thumbnail headline.** The big "SKIN ON" started at y 447, above the 480 line. It was lowered and slightly reduced: ink now spans y 482–814, with no overlap with the lifted skin.
9. **QA tooling.** `qa_thumbs.py` now excludes this episode's own exported thumbnail from the feed neighbours.

## Remaining limits (honest)
- The values are USDA averages for roasted broiler breast. Birds, seasoning and cooking methods vary; fried or battered chicken is different.
- Energy values are calculated by USDA (n = 0).
- "About one ninety / one forty / fifty" round 193 / 142 / 51 kcal.
- "Almost the same" protein is per 100 g (29.8 vs 31.0 g, as labelled). Per half breast it is 29.2 vs 26.7 g.
- The 12 g skin weight comes from USDA's two half-breast weights (98 − 86 g). It is not a separate weighing, but the refuse data and skin-only values cross-check it.
- Some drawings are illustrations: the hook's fat drips, the fat layer under the skin, the pick flag and the garnish.
- The video and thumbnail were rendered from the same `render.mjs`. The final big-headline adjustment (issue 8) changed only the `--thumb` path, and frame 0 still matches below the headline.
- base.en mishears the brand name; small.en is correct.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 35 s)
5. `./master.sh`
6. `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
7. `python3 qa_sync.py > ../qa/sync.txt`
8. `python qa_stem.py "Gram for gram,=3.6" "Protein?=19.0" "Track your nutrition=26.0" > ../qa/sync-stem.txt`
9. `python qa_audio.py > ../qa/audio-balance.txt`
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py`
