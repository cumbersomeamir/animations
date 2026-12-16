# QA: CalMeter English 30 s english-40, banana sliced vs mashed: one medium banana is about 105 kcal either way (mashing changes the texture, not the sugar, fibre or potassium), but a cup of mash holds 225 g vs 150 g for a cup of slices (about 200 vs 135 kcal), "MASHING / ADDS kcal?" (batch 40, 2026-12-16)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-16-english-40/nutriai-30s-english40-01.mp4`
sha256 `c8b9eaf9617d2c775e3dff64b6d056dd1b681656c9f543dff600954c24d57d61` · 16451749 bytes · status: final.

**Thumbnail:** `nutriai-30s-english40-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, 1808531 bytes, sha256 `c1147f6d59fb4735b31bcf61c1941818954fdebbddfc77c66d10bc7a58c6202b`.
- It was exported (rgb24) from `node render.mjs --thumb` of the committed sources. It was re-rendered after the last timing fix and is byte-identical.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "MASHING" in white and "ADDS kcal?" in yellow; ink spans x 135–922, y 502–836, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline: rows 900–1920 have a mean difference of 0.000, and the only differing rows are 486–842, the headline (`qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.58/255, which is encoder noise.

## Pre-check
- Batch 39 was complete and pushed (`1e39252e`). No `2026-12-16*` or `english-40` folder existed before this batch.
- Topic: the requested "plain mashed and whole chickpeas from the same batch by equal weight" repeats delivered work:
  - Chickpeas were english-10 (cooked vs roasted) and Hindi #04 (cooked chana, cup vs grams), and a chickpeas request was already replaced in batch 21.
  - Whole vs ground at equal weight (equal weight, so equal numbers) was english-06, peanuts vs peanut butter.
  - Same food in another form with the same nutrition was english-37 (rolled vs instant oats) and english-29 (frozen vs fresh peas).
- The replacement is banana, sliced vs mashed, from one USDA row (SR28 09040). `git grep -i banana` finds only an unproduced idea in `context/08-educational-strategy.md`. Partial overlaps (english-06, english-35, english-12, Hindi #04, english-37) are listed in `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared:
- at 160 px wide;
- as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-32 to english-39, at 130 px cells.

Files: `qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt` and `candidate-B.png`; A is the exported thumbnail. Script: `source/qa_thumbs.py`.

**A (winner):** a large, worried banana-slice character sits in a coral bowl with a fork hovering over it. Headline: "MASHING / ADDS kcal?".
- One strong focal point with a face and a clear threat (the fork). At 130–160 px the slice, the fork and the two short headline lines still read.
- It asks the question the video answers. The narration answers it: "Gram for gram, no."
- The turquoise lagoon stage is new to the covers (english-32..39: violet, navy, burgundy, amber, raspberry, leaf green, cobalt, ember).

**B (rejected):** two bowls on two scales at 118 g, one with slices and one with mash; "SLICED OR / MASHED?".
- At 160 px the two measure almost the same: mean luminance 0.411 vs 0.409, hook background 0.188 vs 0.189, tonal spread 0.276 vs 0.272, subject-band spread 0.231 vs 0.223.
- But B splits the eye between two small bowls, and at 130 px the slices, the mash and the 118 g readouts are small. The equal-scale comparison works better as the animated proof than as the cover.
- Both headlines are two short lines at the same size, after the batch 39 lesson.

Only A was exported. The opening pays it off from that exact frame:
- The fork presses the slice on "mashing" (0.27 s) and again (0.87 s), and the slice squashes into a mash character (1.0–1.23 s). The headline fades at 1.83–2.1 s.
- The camera pushes in. "GRAM FOR GRAM" pops at 2.7 s and "NO CHANGE" at 3.53 s.

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames** (900 decoded), 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 3.1 LU, true peak **−1.4 dBFS**. The master target is −1.5 dBTP; the measured peak is 0.1 dB above that target and below −1.0 dBTP, as in english-39. |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 093 caption runs, **0** outside x 100–900 / y 280–460 (ink x 112–888, y 291–458); ≤ 2 lines |
| Headlines / CTA | 3 994 label runs and 91 CTA runs, **0** outside x 100–940 / y 480–1450, camera zoom included (labels x 126–939, y 489–1432); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync-cuts.txt`, `qa/sync.txt`) | **22 of 22** caption lines are within ±0.25 s of the spoken word, measured on the isolated voice stem (see below). The full-mix base.en table (`qa/sync.txt`, 18 of 22) is kept for reference only: in this video it misplaced word starts by up to 0.6 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spoken-numbers-balance.txt`, `qa/spectrogram.png`) | See below. |
| Facts | USDA SR Legacy FDC 173944 (SR28 09040, "Bananas, raw"), from both the SR28 ASCII and FDC JSON extracts. Every on-screen number matches `research/banana-calculations.txt`. See `SOURCES.md`. |

**Sync method.** `source/qa_cuts.py` checks each caption line start t on `build/voice.wav` (the voice stem before the music and foley are mixed in):
- the gap onset, i.e. the end of the nearest pause (≥ 60 ms below −45 dBFS);
- a bracket test: small.en on the stem cut from t − 0.25 s must start with the line's first word, and the cut from t + 0.25 s must not.

Results:
- 18 lines pass one of the two tests. Where a pause was found, the gap onsets are −0.12 to +0.01 s from the captions, apart from "as much banana:".
- "as much banana:" passes the bracket test. Its gap finder caught the "b" closure of "banana". End-cuts show "packs about half again." up to 17.11 s, with "as" added by 17.21 s.
- The four lines with no pause before them were placed by fine scans (cuts every 0.04 s, onset where the previous word stops appearing):
  - "change its calories?" +0.07 s.
  - "sliced or mashed," +0.04 s (−62 dBFS dip at 6.64–6.68 s).
  - "the texture," −0.07 s.
  - "with CalMeter." +0.02 s.

**Intelligibility.**
- small.en on the full MP4 (`qa/asr-final-small.txt`) is verbatim apart from "fiber" and the brand spelling: "Does mashing a banana change its calories? Gram for gram, no. USDA, one medium banana, sliced or mashed, is about 105 calories. Mashing changes the texture, not the sugar, fiber or potassium. But a cup of mash packs about half again as much banana, about 200 calories versus 135 for a cup of slices. So weigh it or log the cup that matches the texture. Track your nutrition with Calmetre." No sentence was invented over the music tail.
- base.en with VAD on the full MP4 (`qa/asr-final-mp4.txt`) gives the same words, with punctuation differences and "calmetre".
- small.en on the first 29.2 s (`qa/asr-tail-check.txt`) is verbatim ("calmeter"). The 2.4 s hook line on its own is "Does mashing a banana change its calories?".
- Take pass (`qa/asr-takes.txt`): every take is verbatim on small.en and base.en, apart from punctuation, digits vs words, "fiber" and the brand spelling, with one exception. small.en hears take T1 as "Graham for Graham, no." (a homophone); base.en hears "Gram for Gram, no." on the same take, and small.en hears "Gram for gram, no." on the final mix.
- The CTA is the same cached take as english-22..39 (`cmp`: byte-identical to english-39's T9).

**Audio balance.**
- The median voice-to-background ratio while speaking is 22.7 dB. **No** 50 ms window has the voice above −32 dBFS with the ratio under 6 dB.
- Background between lines has a median of −42.5 dBFS (max −35.6). The pre-master sample peak is −3.0 dBFS, with no clipping.
- Spoken numbers (`qa/spoken-numbers-balance.txt`), voice vs background RMS over each word window. The windows come from stem cuts and the RMS profile, not from full-mix timestamps.
  - "a hundred five" (8.35–9.12 s): 24.6 dB.
  - "half again" (16.46–17.11 s): 24.2.
  - "two hundred" (18.60–18.95 s): 28.3.
  - "one thirty-five" (20.45–21.36 s): 27.2.
- No foley sits on a spoken number:
  - The chime planned for "105" landed on "five" (8.8 s) and was removed; the number's pop and camera kick carry that moment silently.
  - The squish (15.6–16.0 s) ends before "half", and the boing (18.0–18.45 s) ends before "two hundred".
  - Every number is transcribed correctly by both models.
- The bed is the accepted original chord bed, transposed down a whole tone for this episode (`audio/mix.py`, foley seed 40). Two changes to the bed this episode:
  - The chord envelopes are now normalised by their sum, so a chord change no longer swells to double level. The steady level is the same as english-32..39.
  - The ducking envelope gets a 0.3 s hold.
- New foley this episode is a soft squish (the fork pressing). The others are whoosh, thud, chime, tick, patter, boing and swish, all at least a few dB under the speech.
- Each whoosh ends before the next line starts (4.23 < 4.30 s, 10.03 < 10.35, 15.01 < 15.05, 23.18 < 23.25; CTA swish 27.03 < 27.30).

**Visual review.**
- Every 6th frame (150 frames on five numbered sheets) was inspected on an encode made before the last two fixes (issues 7 and 9).
- After those fixes, from the final MP4:
  - `qa/label-handoffs.png`: frames 544–560 ("×1.5" → "PER CUP") and 714–730 ("WEIGH IT" → "OR LOG THE CUP"). In both, one label fades out before the next fades in.
  - `qa/retimed-frames.png`: every 6th frame of 474–540 and 594–648, the stretches whose captions and pops were retimed.
  - An automated overlap scan found 0 overlapping headline-zone labels, and the bounds check passed.
- Also from the final encode:
  - `qa/contact-sheet.png` (one frame per second).
  - `qa/transitions.png`: five-frame strips across the whip (4.07 s), the zoom-dive into the mashed bowl (9.87 s), the vertical whip (14.87 s), the whip (23.0 s) and the CTA wipe (26.4 s).

## Story timing
- **Hook 0–4.07 s:** frame 0 is the thumbnail composition: a worried banana slice in a coral bowl under a fork, "MASHING / ADDS kcal?".
  - The fork presses on "mashing" (0.27 s) and again (0.87 s). The slice squashes into a mash character (1.0–1.23 s).
  - The headline fades (1.83–2.1 s) and the camera pushes in. "GRAM FOR GRAM" (2.7 s), then "NO CHANGE" (3.53 s) with a camera kick.
- **USDA 4.07–9.87 s:** a whip to a pale lagoon kitchen.
  - "USDA" (4.3 s). Two bowls drop onto two scales (4.6 and 4.93 s).
  - Two bananas drop in (~5.3 s) and "1 MEDIUM BANANA" pops (5.5 s).
  - On "sliced" (6.73 s) the left banana pops into slices and its scale counts to 118 g. On "mashed" (~7.2–7.37 s) the right one is squashed into mash, also 118 g. "SLICED" and "MASHED" chips.
  - "≈ 105 kcal" (8.3 s), with "EITHER WAY" and "=".
- **Texture 9.87–14.87 s:** a zoom-dive into the mashed bowl, out onto the turquoise stage.
  - A fork presses a bowl of slices (10.33 and 10.8 s), "SQUISH!" (10.4 s), and the slices become mash. "TEXTURE" (11.3 s).
  - "SAME INSIDE" (12.27 s) with chips "SUGAR 14 g" (12.5 s), "FIBRE 3.1 g" (13.13 s) and "POTASSIUM 422 mg" (13.57 s), and "=" between the bowls.
- **Cups 14.87–23.0 s:** a vertical whip to a sky-blue kitchen.
  - "1 CUP EACH" (15.2 s): slices drop into one glass measuring cup, leaving air gaps (scale 150 g); mash fills the other (225 g).
  - "×1.5" (16.43 s, on "half"). "MORE BANANA" with "≈ 1.3" and "≈ 1.9" banana chips (17.13–17.4 s), just before "banana" (17.53 s).
  - "PER CUP" and "≈ 200 kcal" (18.5 s). "≈ 135 kcal" (20.47 s, on "one thirty-five").
- **Payoff 23.0–26.4 s:** a whip back to the turquoise stage.
  - A cup of mash lands on a scale on "weigh" (23.4 s): 225 g. "WEIGH IT".
  - "OR LOG THE CUP" (24.03 s), with cards "1 CUP SLICED = 150 g" (24.03 s) and "1 CUP MASHED = 225 g" (24.5 s), and a ✓ on the mashed one on "texture" (25.4 s).
- **CTA 26.4–30 s:** a turquoise square wipe, then the slice and the mash characters, and the CalMeter seal and white wordmark (28.2 s). The two high-five (28.4 s). Narration runs 27.3–28.7 s.

## Brief and feedback
- The request's own criteria are kept on the replacement topic:
  - Mashed vs whole pieces of the same food, compared first by equal amount (one medium banana, 118 g each), from one USDA row.
  - Texture separated from nutrition: "Mashing changes the texture, not the sugar, fibre or potassium."
  - Tactile food characters: a banana slice and a mash blob with faces and arms that worry, squish, wobble, hop, wave and high-five, plus a fork that presses.
  - The CalMeter CTA.
- One question (does mashing change the calories?) is answered with USDA values, then the one place texture does matter (a cup) is shown, with a logging payoff.
- One headline at a time, plus the current caption.
  - Captions are 80 px (auto-fit ≥ 60). Headlines are capped at 720 px wide or less.
  - The main numbers are 118 g, ≈ 105 kcal, sugar 14 g, fibre 3.1 g, potassium 422 mg, 150 g vs 225 g per cup, ×1.5, ≈ 1.3 vs ≈ 1.9 bananas, ≈ 135 vs ≈ 200 kcal per cup.
- Six scenes are joined by a whip, a zoom-dive, a vertical whip and a whip, then a wipe to the CTA.
- Depth comes from sunbursts, a lagoon glow, a dark top vignette, the stage floor, counters, glass cups, soft shadows, glows and drifting light bubbles.
- Motion: fork presses, morphs from slices into mash, dropping bowls and bananas, counting scales, filling cups, camera kicks and shakes, hopping characters and a high-five. Characters keep idle motion on holds (0 freeze events).
- No food is called good or bad, and no health effect is claimed. The payoff is a logging step (weigh it, or pick the cup entry that matches the texture), with its limits stated in `SOURCES.md` and the caption.
- English narration and upper safe-area English captions only. No brand names on screen apart from CalMeter.
- The music is the original synthesized chord bed below the speech.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Mashed vs whole chickpeas by equal weight repeats english-10 and Hindi #04 (chickpeas), batch 21 (a refused chickpeas request) and english-06 (whole vs ground at equal weight). It was replaced by banana, sliced vs mashed, after a history search.
2. **Stray line across the hero slice.** The front of the bowl stroked the whole rim ellipse, so the back rim crossed the slice. The back half of the rim is now drawn behind the contents and only the front half in front.
3. **Fork crowding the headline.** The fork handle touched the "?" of "ADDS kcal?". The fork moved to (680, 1040) at 0.95 rad, with a thicker handle.
4. **Texture rows.** The sugar / fibre / potassium rows were small and crowded at phone size. They became centred chips at 60 px, the bowls were enlarged and "=" moved to y 1225.
5. **Bounds.** The first full render had 402 label runs outside the 100–940 / 480–1450 zone:
   - The "MASHED" chip reached x 977 and "SQUISH!" x 981.
   - "1 MEDIUM BANANA" and "≈ 105 kcal" widened past the edge under the camera kick.
   - The cups' "1 CUP" mark reached x 946.
   - The falling payoff cup showed its "225 g" and "1 CUP" text at y −877 / −508, and the payoff readout sat at y 1480.
   Fixes: chips moved inward and capped narrower; "SQUISH!" moved; the cups scene moved to x 310 / 770 with the mark at 0.18 × width; text on the falling cup is hidden until it lands; the payoff stage moved up (top 1230, scale 1.1). Final: 0 runs outside.
6. **Audio.** One tight window at 22.5 s: the trailing "s" of "slices" sat on a swell where two chords crossfaded. A ducking hold alone did not fix it. Normalising the chord crossfade did: 0 tight windows after (median ratio 22.7 dB).
7. **Label hand-offs.** "×1.5" overlapped "PER CUP" (~frame 552) and "WEIGH IT" overlapped "OR LOG THE CUP" (~frame 722). Their fade windows were retimed. An automated overlap scan then found 0 overlaps, confirmed on the final MP4 (`qa/label-handoffs.png`).
8. **The first sync table was wrong.** The captions had been timed from base.en word timestamps on the takes. The first QA pass accepted base.en on the full mix plus one take-level timestamp. While writing these notes I checked the "versus" line on the voice stem: it is a 0.3 s pause followed by "versus" at 20.0 s, not 19.32 s. A stem check of every line (`source/qa_cuts.py`) then found four early lines in the cups scene:
   - "packs about half again" was 0.34 s early.
   - "as much banana:" was 0.18 s early (it showed during "-gain").
   - "versus 135" was 0.67 s early.
   - "for a cup of slices." was 0.51 s early.

   The T4 and T5 takes' word timestamps were compressed. These four lines, the "packs", "banana" and "versus" events and the "≈ 135 kcal" pop were retimed to the measured onsets. Now 22 of 22 lines are within ±0.25 s.
9. **Chime on a number.** With the corrected word windows, "a hundred five" runs 8.35–9.12 s, and the chime at 8.8 s sat on "five". The chime was removed, and the spoken-number windows were remeasured.

## Remaining limits (honest)
- The cup weights are USDA household measures with no data-point count; how tightly a cup is packed changes its weight, and so the ×1.5.
- "One thirty-five" rounds 133.5 kcal to the nearest 5 (the caption text says "about 135").
- Energy is calculated by USDA (n = 0), and sugars vary between bananas (7.51–16.21 g per 100 g).
- The bowls, cups, the number and size of slices, the mash and the characters are illustrative; the scale readouts and numbers are exact.
- The true peak is −1.4 dBFS, 0.1 dB above the −1.5 dBTP master target.
- small.en hears take T1 as "Graham for Graham"; the final mix transcribes as "Gram for gram". The brand is spelled "Calmetre", "calmetre" or "calmeter" by the models.
- Four caption onsets (lines with no pause before them) rest on fine transcription scans, not a pause boundary, so they are accurate to about ±0.05 s.
- The bed's crossfade normalisation is new this episode. It keeps the steady level and removes swells at chord changes, and was checked only by measurement (balance windows and the spectrogram), not by a human listen.
- The every-6th-frame sheets were reviewed on an encode made before the last two fixes. The retimed and re-handed-off frames were checked on the final MP4 (`qa/retimed-frames.png`, `qa/label-handoffs.png`), and the contact sheet and transition strip come from the final encode.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 40 s)
5. `./master.sh`
6. `PY=<venv python>; ASR=<asr_takes.py>; export PY ASR; ./qa_run.sh` (set both as shell variables)
7. `python3 qa_sync.py > ../qa/sync.txt` (full-mix base.en reference table)
8. `python qa_cuts.py > ../qa/sync-cuts.txt` (voice-stem sync check; the fine-scan notes for the four no-pause lines are appended to that file)
9. `python qa_audio.py > ../qa/audio-balance.txt` (plus the spoken-number windows in `../qa/spoken-numbers-balance.txt`)
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py` (the feed check and decision are appended to `measures.txt` afterwards)
12. `node render.mjs --still 0` and the frame-0 comparison (`../qa/frame0-vs-thumbnail.txt`)
