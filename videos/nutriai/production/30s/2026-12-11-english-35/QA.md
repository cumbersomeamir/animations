# QA: CalMeter English 30 s english-35, spinach raw vs cooked (volume per gram), "6 CUPS / = 1 CUP?" (batch 35, 2026-12-11)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-11-english-35/nutriai-30s-english35-01.mp4`
sha256 `94794e7479f9ad0ae6f208e4c7e488dab8050b2b24e200b4edf37e027c3dd2c4` · 19904147 bytes · status: final.

**Thumbnail:** `nutriai-30s-english35-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, sha256 `310e3b7bedf8ca9f6700071b6bdf1a1f323b55c42274668360a733f1c5360585`.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "6 CUPS" in white and "= 1 CUP?" in yellow; ink spans x 167–909, y 481–779, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline (rows 900–1920, mean difference 0.0; `qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 2.00/255, which is encoder noise.

## Pre-check
- Batch 34 was complete and pushed (`ea685873`). The working tree was clean.
- No `2026-12-11*` or `english-35` folder existed before this batch.
- Topic: the requested popcorn volume per gram was replaced as a repeat of english-12 (popcorn, kernel to bowl, steam and starch foam), which batch 23 had already refused once. The replacement is spinach, raw vs cooked: equal weight, equal cups and calories per gram. See `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared at 160 px wide and as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-27 to english-34, at 130 px cells (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`, `candidate-B.png`; A is the exported thumbnail; script `source/qa_thumbs.py`).

**A (winner):** a brass top-pan balance on an amber kitchen stage, perfectly level, with a 3-2-1 pyramid of six glass cups of raw leaves on the left and one packed cup of cooked spinach (with a face) on the right; "6 CUPS / = 1 CUP?".
- One focal point (the level balance) and an immediate, truthful contradiction: six cups against one, and the needle says they weigh the same.
- At 160 px: overall tonal spread 0.249 vs B's 0.242; subject-band spread 0.253 vs 0.241.
- The amber field stands apart from the navy, teal and burgundy neighbours. A dark top vignette keeps the headline area at 0.268 luminance (0.444 before the fix, issue 6).

**B (rejected):** two identical glass cups (loose raw leaves vs packed cooked spinach) under calorie flames 7 and 41; "SAME / CUP?".
- It gives the answer away in the frame, and at feed size the flame numbers are small.

Only A was exported. The opening pays it off from that exact frame: the needle wobbles and settles level on "weigh the same", and "180 g" tags pop onto both sides of the base (2.1 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 2.6 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 235 caption runs, **0** outside x 100–900 / y 280–460 (ink x 128–872, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 577 label runs and 106 CTA runs, **0** outside x 100–940 / y 480–1450 (labels x 147–931, y 487–1432); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 25 of 29 caption lines are within ±0.25 s by base.en word timestamps. For the other four, base.en put the first word early. On the voice stem they are in range: "weigh the same as" +0.00 s, "the leaf cells." +0.13 s, "raw or cooked." −0.02 s, "Track your nutrition" −0.04 s. **29 of 29** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | Every 6th frame of the whole video (150 frames) was inspected on numbered sheets, then the changed stretches (the dive and the CTA) again after the last render. Also `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png`: frames 94–106 whip, 198–216 zoom-dive, 350–362 whip, 506–518 vertical whip, 704–716 whip, 812–832 CTA wipe. |
| Facts | USDA SR Legacy FDC 168462 and 168463 (SR28 household weights) and Gonzalez & Barrett 2010 for the mechanism. Every on-screen number matches `research/spinach-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- small.en on the MP4's first 29.2 s (`qa/asr-tail-check.txt`) is verbatim, apart from "cal meter": "Six cups of raw spinach weigh the same as one cup cooked. How does cooking pack it so tight? Heat damages the leaf cells. They lose their firm pressure, trapped air escapes, and the leaves go limp. Per gram, the calories don't change. 23 per 100 grams, raw or cooked. But per cup, raw about 7 calories. Cooked about 40. Six times the spinach in the same cup. For leafy greens, a cup is not a cup. Track your nutrition with cal meter."
- small.en on the full file (`qa/asr-final-small.txt`) gives the same words, then adds "For more information, visit www.calm.com". That is a transcription artefact: from 29.2 s the voice stem is digital silence (−240 dBFS) and the mix is only the fading bed (−46 dBFS RMS). The 29.2 s cut has no such phrase.
- base.en with VAD (`qa/asr-final-mp4.txt`) gives the same words, but writes the brand as "calmetre". The CTA is the same cached take as english-22..34.
- Take pass (`qa/asr-takes.txt`): every take is verbatim on small.en after one fix (issue 2). base.en writes the homophone "way" for "weigh" in T0.

**Audio balance.**
- Median voice-to-background ratio while speaking is 19.7 dB. One 50 ms window has the voice above −32 dBFS and the ratio under 6 dB: at 14.5 s, the onset of "twenty-three" (voice −30.4, bed −35.1 dBFS). No foley plays there; it is the chord bed's crossfade, and the word is transcribed correctly by both models.
- Background between lines has a median of −39.7 dBFS (max −33.1). Pre-master sample peak is −3.0 dBFS; no clipping.
- No foley sits on a spoken number: "six" (f4–12), "one cup" (f71–83), "23" (f437–452), "100" (f453–462), "seven" (f563–573), "forty" (f617–627) and "six times" (f649–667) are clear; the scale and flame counts run silently.
- The bed is the accepted original chord bed, transposed down a whole tone for this episode (`audio/mix.py`, rng seed 35).

## Story timing
- **Hook 0–3.3 s:** the frame-zero composition. The headline fades at 1.6–1.9 s; the needle wobbles and settles level on "weigh the same"; "180 g" tags pop at 2.1 s.
- **Superhook and heat 3.3–6.8 s:** a whip to a peach kitchen. Nine crisp leaves (one with a face) drop onto a steel pot (3.7–4.5 s); a big "?" on "pack it so tight?" (4.9 s). "HEAT" at 5.7 s: flames under the pot, steam, and the leaves curl, darken and sink. The camera dives into the leaves (6.5–7.2 s).
- **Inside the leaf 6.8–11.8 s (illustrative cutaway):** "INSIDE A LEAF": firm palisade and spongy cells with white pressure arrows, air pockets between them, heat waves below. "CELLS SAG" at 8.2 s (the arrows fade, cells shrink and darken); "AIR OUT" at 9.9 s (air bubbles rise out of the leaf); "LIMP!" at 11.1 s (the section flattens to half its thickness).
- **Per gram 11.8–17.0 s:** a whip to blue. A fluffy mound of raw leaves and a small cooked clump drop onto two scales, which count to 100 g. "PER GRAM" at 12.3 s; two flames read 23 at 14.5 s; "= SAME" at 16.1 s, and both characters hop.
- **Per cup 17.0–23.6 s:** a vertical whip to pink. Two identical glass cups land (loose raw leaves vs packed cooked spinach). "PER CUP" at 17.7 s; flame 7 at 18.7 s, flame 41 at 20.5 s; "6× THE SPINACH" at 21.7 s, and the cooked cup glows and cheers.
- **Payoff 23.6–27.1 s:** a whip back to the amber balance. Six loose cups pop onto the left pan one by one (23.8–25.0 s) while the needle swings from right-heavy to level; "A CUP ≠ A CUP" at 25.2 s.
- **CTA 27.1–30 s:** a rotating square wipe; a crisp leaf and a cooked clump high-five, then the CalMeter seal and white wordmark. Narration runs 27.3–28.9 s.

## Brief and feedback
- One question (why does a cup of cooked spinach hold so much more?) is answered with USDA weights and energy at equal weight and per cup, plus a published mechanism (loss of turgor pressure and trapped air).
- One headline at a time, plus the current caption. Captions are 80 px (auto-fit ≥ 60); headlines are 118–170 px, and the single "?" is 220 px. The main numbers are 180 g, 23 per 100 g, and 7 vs 41 per cup.
- Six scenes are joined by whip, zoom-dive, whip, vertical whip and whip, then a wipe to the CTA.
- Depth comes from sunbursts, parallax bokeh, the stage floor, counters and soft shadows.
- Motion: leaves fall and curl, the camera dives into a leaf, cells sag and bubbles escape, scales count, cups land with squash, flames pop, a balance levels, and there is a hop, a cheer and a high-five.
- No food is called good or bad; the payoff is a measuring point.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Popcorn volume per gram repeats english-12, and batch 23 had already refused it once. It was replaced by spinach raw vs cooked, after a history search found spinach only as an unproduced idea and in research excerpts.
2. **Voice.** "a cup isn't a cup" was transcribed as "a cup is in a cup" by both base.en and small.en. Four variants were tested; "a cup is not a cup" is heard correctly by both.
3. **Bounds.** The first full render had 65 label runs outside the zone (the "?" reached y 450). It was moved down and made smaller. The second render had 43 runs ("HEAT", "AIR OUT", "LIMP!" reached y 464–479 during pop overshoot plus camera kicks), so the scene labels moved from y 625 to 650/655. After the hero was enlarged, the right "180 g" tag reached x 957, so both tags moved inward and up. Final: 0 runs outside.
4. **Hook tags.** The "180 g" tags first sat at y 1460, below the vital zone; they now sit on the balance base.
5. **Zoom-dive.** The first dive zoomed into the pot body, not the leaves, and enlarged "HEAT" into the caption zone. Now "HEAT" fades before the dive, the dive is centred on the leaves, and a lilac fill replaces the dark border around the incoming cutaway.
6. **Thumbnail contrast.** The headline sat on bright orange (0.444 at 160 px). A dark top vignette brings it to 0.268; the hero group was enlarged 6 % and the big second line reduced to 178 px to keep a gap above the cups.
7. **Air bubbles.** They were too small to read at phone size; their radius was increased by about a third.
8. **CTA.** The leaf's stem touched the CalMeter seal; the leaf was raised.
9. **Per gram.** The raw mound reached the frame edge; it was made smaller.

## Remaining limits (honest)
- The values are USDA averages. A cup of leaves weighs more or less depending on packing; the cup weights are USDA household measures.
- Energy values are calculated by USDA (n = 0). "About seven / about forty" round 6.9 / 41.4 kcal (the flame shows 41).
- The video compares equal weights and equal cups. It does not say how many raw cups cook down to one, because SR28 gives no cooking yield.
- Only energy is claimed to stay the same per gram; some vitamins and minerals change with boiling.
- The mechanism comes from a review of plant tissue in general, not a spinach-specific study. The leaf cutaway is a simplified illustration: cell shapes and counts, pressure arrows, bubble sizes and the amount of flattening are not to scale.
- One 50 ms window at 14.5 s has the bed within 4.7 dB of the voice at a word onset.
- base.en mishears the brand name, and small.en adds a phrase over the silent last 0.8 s of the full file; the 29.2 s cut is clean.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take; T6 = the tested variant "a cup is not a cup")
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 45 s)
5. `./master.sh`
6. `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
7. `python3 qa_sync.py > ../qa/sync.txt`
8. `python qa_stem.py "weigh the same as=1.6" "raw or cooked.=15.95" "Track your nutrition=27.0"` (plus the RMS-profile note for "the leaf cells." in `../qa/sync-stem.txt`)
9. `python qa_audio.py > ../qa/audio-balance.txt`
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py`
