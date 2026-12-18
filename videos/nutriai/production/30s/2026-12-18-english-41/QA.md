# QA: CalMeter English 30 s english-41, canned peach halves, water pack vs heavy syrup: one half with its liquid (USDA 98 g) is about 24 kcal packed in water and about 73 kcal in heavy syrup; draining pours off about 20 kcal, but the drained half has soaked up sugar and is still about 53 kcal, "SAME PEACH / 3× kcal?" (batch 41, 2026-12-18)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-18-english-41/nutriai-30s-english41-01.mp4`
sha256 `45db795a4390a1b8fe2aabf912e29d8c3f2cb24ffa564cb0bcb9fe2dd4062dd1` · 15710206 bytes · status: final.

**Thumbnail:** `nutriai-30s-english41-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, 2007546 bytes, sha256 `23fc1864d846eac98979250bb4d11ece02a46aea0903134d91a0fd9357094dd4`.
- It was exported (rgb24) from `node render.mjs --thumb` of the committed sources.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "SAME PEACH" in white and "3× kcal?" in yellow; ink spans x 127–930, y 490–836, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline: rows 900–1920 have a mean difference of 0.000, and the only differing rows are 508–854, the headline (`qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.595/255, which is encoder noise.

## Pre-check
- Batch 40 was complete and pushed (`62dd6ecc`). No `2026-12-18*` or `english-41` folder existed before this batch.
- Topic: the requested "how water changes the weight of cooked rice using equivalent dry portions" repeats delivered work exactly:
  - english-13 (`context/27-production-30s-english13-rice.md`) was rice by dry-equivalent portion: 50 g dry soaks up about 90 g of water and weighs about 140 g cooked, "dry with dry, cooked with cooked".
  - Requests of this type were already replaced in batches 27, 36, 38 and 39.
  - The "water changes the weight" angle is used up: english-08 (raisins), 13 (rice), 39 (beef patty), 36 (broccoli), 38 (canned beans), 35 (spinach), 40 (banana), 07 (egg).
- The replacement, in the same genre (a liquid, not the food, changes the number you log), is canned peach halves, water pack vs heavy syrup, from USDA SR Legacy rows 09237, 09238, 09240, 09241 and 09370 (and 09236 for fresh peaches). `git grep -i "peach\|syrup"` finds no peach or syrup episode, only background-colour names in the english-35/38 QA notes and an FAO reference table. Partial overlaps (english-38, english-13, english-08) are listed in `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared:
- at 160 px wide;
- as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-33 to english-40, at 130 px cells.

Files: `qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt` and `candidate-B.png`; A is the exported thumbnail. Script: `source/qa_thumbs.py`.

**A (winner):** a large, worried peach-half character coated in syrup lifts out of an open red can of golden syrup, with four threads of syrup running back into the can and sugar cubes on the floor. Headline: "SAME PEACH / 3× kcal?".
- One strong focal point with a face; the syrup is visibly on the fruit, and the hook carries a number. At 130–160 px the peach, the can and the two short headline lines still read.
- It asks the question the video answers. The narration answers it: "It's the liquid."
- The lime stage is new to the covers (english-33..40: navy, burgundy, amber, raspberry, leaf green, cobalt, ember, turquoise). A periwinkle first draft read as blue next to english-32/33/38 and was dropped.

**B (rejected):** two glass bowls, a peach half in water and one in heavy syrup; "WATER / OR SYRUP?".
- At 160 px the two measure almost the same: mean luminance 0.467 (A) vs 0.484 (B), hook background 0.256 vs 0.256, tonal spread 0.283 vs 0.299, subject-band spread 0.242 vs 0.249.
- But B splits the eye between two bowls low in the frame, and at 130 px the water/syrup difference and the faces are small. The side-by-side works better as the animated proof (scene 2) than as the cover.
- Both headlines are two short lines.

Only A was exported. The opening pays it off from that exact frame:
- The peach looks around and blinks (from 0 s), and drops of syrup slide down its threads into the can.
- The headline fades at 2.07–2.33 s. On "It's" (2.97 s) the peach lifts and looks down into the can; on "liquid" (3.2 s) the syrup glows with a ring pulse and "THE LIQUID" pops, while the camera pushes in.

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames** (900 decoded), 30.000000 s · AAC LC 48 kHz stereo 30.000000 s (1407 frames decoded) · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 3.0 LU, true peak **−1.5 dBFS** (the −1.5 dBTP master target) |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 157 caption runs, **0** outside x 100–900 / y 280–460 (ink x 130–870, y 291–459); ≤ 2 lines |
| Headlines / CTA | 4 077 label runs and 91 CTA runs, **0** outside x 100–940 / y 480–1450, camera zoom included (labels x 136–926, y 498–1434); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync-cuts.txt`, `qa/sync.txt`) | **26 of 26** caption lines are within ±0.25 s of the spoken word, measured on the isolated voice stem (see below). The full-mix base.en table (`qa/sync.txt`, 24 of 26) is kept for reference only. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spoken-numbers-balance.txt`, `qa/spectrogram.png`) | See below. |
| Facts | USDA SR Legacy FDC 169929 / 169930 / 169111 / 169112 / 168181 / 169928 (SR28 09237 / 09238 / 09240 / 09241 / 09370 / 09236), from both the SR28 ASCII and FDC JSON extracts, plus 21 CFR 145.170 and 145.3(m). Every on-screen number matches `research/peach-calculations.txt`. See `SOURCES.md`. |

**Sync method.** `source/qa_cuts.py` checks each caption line start t on `build/voice.wav` (the voice stem before the music and foley are mixed in):
- the gap onset, i.e. the end of the nearest pause (≥ 60 ms below −45 dBFS);
- a bracket test: small.en on the stem cut from t − 0.25 s must start with the line's first word, and the cut from t + 0.25 s must not.

Results:
- 15 lines pass one of the two tests. Where a pause was found, the gap onsets are −0.03 to +0.10 s from the captions.
- 11 lines have no pause before them (they continue a sentence: "the calories?", "one canned half", "with its liquid.", "about 24 calories.", "about 73.", "about 20.", "soaked up sugar,", "about 53.", "or syrup,", "that matches.", "with CalMeter."). For some of these, the gap finder caught a pause inside or before the previous phrase (for example, 6.71 s for "with its liquid." is the pause after it), so the table marks them CHECK.
- These 11 were placed by fine scans (`source/qa_finescan.py`): small.en on 1.0 s stem cuts every 0.04 s; the onset is the midpoint between the last cut that still starts with the previous word and the first cut that starts with the line's own words. All 11 are within −0.02 to +0.04 s of the captions.

The full-mix base.en table (`qa/sync.txt`) has two lines outside ±0.25 s: "So check the pack" (+0.39 s) and "Track your nutrition" (+0.44 s). In both, base.en starts the first word early, over the preceding silence ("So" 19.74–20.22 s, "Track" 26.86–27.44 s). On the stem, the gap onsets are 20.13 s (caption 20.13 s) and 27.33 s (caption 27.30 s).

**Intelligibility.**
- small.en on the full MP4 (`qa/asr-final-small.txt`) is verbatim apart from punctuation, digits and the brand spelling: "Same peach half, three times the calories, it's the liquid. USDA one canned half with its liquid, packed in water about 24 calories, in heavy syrup about 73. Drain the syrup, and you pour off about 20. But the fruit has soaked up sugar, so it's still about 53. So check the pack on the label, water, juice, or syrup, and log the one that matches. Track your nutrition with Cal Meter." No sentence was invented over the music tail.
- base.en with VAD on the full MP4 (`qa/asr-final-mp4.txt`) gives the same words, with punctuation differences and "calmetre".
- small.en on the first 29.2 s (`qa/asr-tail-check.txt`) is verbatim apart from the CTA's first word, heard as "Check your nutrition with Cal Meter" (it follows "So check the pack" in that cut). The full-MP4 runs of both models, and both models on take T9, hear "Track". The 2.7 s hook on its own is "Same peach half, 3 times the calories."
- Take pass (`qa/asr-takes.txt`): small.en hears every take verbatim (apart from punctuation, digits and the brand spelling). base.en hears T2's "In heavy syrup" as "and heavy syrup" and T3's "syrup" as "sear up"; small.en hears both takes correctly, and both models hear both phrases correctly on the final mix.
- The CTA is the same cached take as english-22..40 (`cmp`: byte-identical to english-40's T9).

**Audio balance.**
- The median voice-to-background ratio while speaking is 23.1 dB. **No** 50 ms window has the voice above −32 dBFS with the ratio under 6 dB.
- Background between lines has a median of −42.8 dBFS (max −36.3). The pre-master sample peak is −3.0 dBFS, with no clipping.
- Spoken numbers (`qa/spoken-numbers-balance.txt`, `source/qa_numbers.py`), voice vs background RMS over each word window. The windows come from small.en stem cuts every 0.02 s and the RMS profile, not from full-mix timestamps.
  - "three times" (1.40–2.59 s): 23.1 dB.
  - "one" (4.76–5.06 s): 26.3.
  - "twenty-four" (8.52–9.85 s): 22.9.
  - "seventy-three" (11.26–12.24 s): 18.5.
  - "twenty" (14.83–15.35 s): 20.6.
  - "fifty-three" (18.31–19.04 s): 19.0.
- No foley sits on a spoken number:
  - The whoosh into the drain scene first started at 12.20 s, on the tail of "seventy-three"; it was moved to 12.30 s, after the word ends (12.24 s).
  - The pour (13.13–13.93 s) ends before "and you pour off", and the sprinkle (16.43–17.03 s) sits on "soaked up sugar", not on a number.
  - Every number is transcribed correctly by both models.
- The bed is the accepted original chord bed (english-40 version, with its crossfade normalisation and 0.3 s ducking hold), transposed down a minor third for this episode (`audio/mix.py`, foley seed 41).
- Foley: syrup drips, whoosh, thud, pour, sprinkle, tick, chime, swish and boing, all at least a few dB under the speech. The pour and the sprinkle are reused from the accepted set; nothing new was synthesised.
- Each whoosh ends before the next line starts (3.90 < 4.25 s, 12.60 < 12.95, 19.41 < 20.10; CTA swish 27.03 < 27.30).
- `qa/spectrogram.png` (whole mix): the speech harmonics dominate every line, and the bed and foley stay low between them.

**Visual review.**
- Every 6th frame (150 frames on five numbered sheets) was inspected on the final render; the last change after that (the whoosh at 12.30 s) was audio only, so the video stream is the same.
- From the final MP4:
  - `qa/label-handoffs.png`: frames 136–146 ("USDA" → "1 HALF + ITS LIQUID"), 413–423 ("DRAIN" → "POURED OFF"), 460–472 ("POURED OFF ≈ 20 kcal" out before the half lands), 537–548 ("SOAKED UP SUGAR" → "STILL ≈ 53 kcal") and 700–711 ("CHECK THE PACK" → "LOG THE MATCH"). In each, one label fades out before the next fades in.
  - `qa/contact-sheet.png` (one frame per second).
  - `qa/transitions.png`: five-frame strips across the whip (3.77 s), the zoom-dive into the syrup bowl (12.37 s), the vertical whip (19.27 s) and the CTA wipe (26.4 s).

## Story timing
- **Hook 0–3.77 s:** frame 0 is the thumbnail composition: a worried, syrup-coated peach half lifting out of an open red can of golden syrup, "SAME PEACH / 3× kcal?".
  - Syrup drops slide down the threads into the can; the peach looks around and blinks.
  - The headline fades (2.07–2.33 s) and the camera pushes in. On "It's" (2.97 s) the peach lifts and looks down; on "liquid" (3.2 s) the syrup glows and "THE LIQUID" pops.
- **USDA 3.77–12.37 s:** a whip to a pale lime kitchen.
  - "USDA" (4.27 s), then "1 HALF + ITS LIQUID" (4.8 s). Two glass bowls, one of water and one of heavy syrup, each holding a peach half, drop onto two scales (5.33 and 5.67 s), and both scales count to 98 g.
  - "WATER" chip (7.43 s) and "≈ 24 kcal" (8.4 s); the water peach cheers.
  - "HEAVY SYRUP" chip (10.23 s) and "≈ 73 kcal" (11.07 s); the syrup peach throws up its arms. "×3" (11.67 s).
- **Drain 12.37–19.27 s:** a zoom-dive into the syrup bowl, out to a cream-and-lime kitchen.
  - "DRAIN" (12.97 s): the syrupy half sits in a strainer with "≈ 73 kcal" over it. Syrup pours from 13.13 s into a glass.
  - "POURED OFF" (14.03 s) and "≈ 20 kcal" (14.7 s), as the glass fills.
  - The strainer fades and shrinks in place; the half hops onto a scale (15.93 s) that counts to 73 g, and the glass slides aside, keeping a "≈ 20 kcal" tag.
  - "SOAKED UP SUGAR" (16.33 s): sugar cubes fly into the half and dissolve with sparkles.
  - "STILL" and "≈ 53 kcal" (18.2 s); the half breathes and waves on the hold.
- **Payoff 19.27–26.4 s:** a vertical whip back to the lime stage.
  - "CHECK THE PACK" (20.13 s). A generic green can, "PEACH HALVES / IN HEAVY SYRUP", lands (20.33 s); its label glows and is ringed on "label" (20.7 s).
  - The can shrinks away and a ladder, "kcal PER HALF + LIQUID", fills on the spoken words: WATER ≈ 24 (21.73 s), JUICE ≈ 43 (21.93 s), LIGHT SYRUP ≈ 53 (22.53 s), HEAVY SYRUP ≈ 73 (22.87 s).
  - "LOG THE MATCH" (23.6 s): the heavy-syrup row is highlighted, and a ✓ lands on it on "matches" (24.43 s). Two peach halves cheer at the bottom.
- **CTA 26.4–30 s:** a lime square wipe, then a water-pack half and a syrup-pack half, and the CalMeter seal and white wordmark (types in from 26.93 s; shine at 28.2 s). The two high-five (28.4 s). Narration runs 27.3–28.7 s.

## Brief and feedback
- The request's own criteria are kept on the replacement topic:
  - A liquid changes the number you log (the packing liquid instead of cooking water).
  - Equivalent portions: one half with its liquid, the same 98 g in every pack, from USDA's household measure; and the drained half (73 g).
  - Playful food characters: peach halves with faces and arms that worry, lift, cheer, hop, breathe, wave and high-five, dripping syrup.
  - The CalMeter CTA.
- One question (why does the same peach half have three times the calories?) is answered with USDA values, then the catch (draining does not undo it), then a logging payoff.
- One headline at a time, plus the current caption.
  - Captions are 80 px (auto-fit ≥ 60). Headlines are capped at 720 px wide or less.
  - The main numbers are 98 g, ≈ 24 vs ≈ 73 kcal, ×3, ≈ 20 kcal poured off, 73 g and ≈ 53 kcal for the drained half, and the ladder ≈ 24 / 43 / 53 / 73.
- Five scenes are joined by a whip, a zoom-dive and a vertical whip, then a wipe to the CTA.
- Depth comes from sunbursts, a lime glow, a dark top vignette, the stage floor, counters, glass bowls and a glass, soft shadows, glows and drifting light bubbles.
- Motion: syrup threads and drops, dropping bowls, counting scales, a pour, a hop onto a scale, flying sugar cubes, a landing can, a filling ladder, camera kicks and shakes, and a high-five. Characters keep idle motion on holds (0 freeze events).
- No food is called good or bad, and no health effect is claimed. The payoff is a logging step (read the packing medium on the label and log the entry that matches), with its limits stated in `SOURCES.md` and the caption.
- English narration and upper safe-area English captions only. No brand names on screen apart from CalMeter; the payoff can is generic.
- The music is the original synthesized chord bed below the speech.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Rice by dry-equivalent portion repeats english-13 exactly, and this request type had already been replaced four times. It was replaced by canned peaches, water pack vs heavy syrup, after a history search.
2. **Caption width.** "Three times the calories?" overflowed the caption box even at 60 px. It was split at the measured onset of "the" (1.77 s).
3. **Syrup threads read as legs.** The first hero had thick threads under the peach. They became four thin threads with a narrow neck profile and a lighter outline, and the dome drips were shortened.
4. **Props too small and bottom-heavy.** The USDA scene was scaled ×1.4 and the drain scene ×1.2 about the counter line; the payoff ladder and can were enlarged, and candidate B's bowls were made bigger.
5. **Stage colour.** A periwinkle stage read as blue/violet next to english-32/33/38 in the feed. Lime and orchid were tested in the feed and lime was chosen; every scene background and the CTA were changed to it.
6. **Peach hop overlapping a label.** The drained half's hop onto the scale crossed "≈ 20 kcal". The lift was lowered (160 → 40 px) and the "POURED OFF ≈ 20 kcal" labels now fade out before the hop (frames 462–468).
7. **Bounds.** The first full render had 820 label runs outside the 100–940 / 480–1450 zone: the "HEAVY SYRUP" chip, "×3", "SOAKED UP SUGAR", the falling payoff can's label text, the ladder values and "LOG THE MATCH". Fixes: chips and kinetics repositioned with smaller width caps, ladder values right-aligned at x 895, and text on the falling can hidden until it lands. Final: 0 runs outside.
8. **Strict freeze.** The strict scan found a 0.63 s freeze at 18.47 s (the drained half's hold). Idle breathing and arm motion were added. Final: 0.
9. **Whoosh on a number.** The whoosh into the drain scene (12.20 s) overlapped the tail of "seventy-three". It was moved to 12.30 s; the spoken-number check now shows no foley on any number.
10. **Sync tools.** The first fine-scan script found no boundaries (empty transcripts and later words reset it). It now skips empty cuts and stops at the first cut that starts with the line's own words. The spoken-number start for "three" was 1.20 s (silence before the word); it now uses the RMS onset after a pause (1.40 s).
11. **Sources wording.** A first draft of `SOURCES.md` said the regulation describes the syrup and fruit "equilibrating". It now quotes 145.3(m) accurately (when the syrup alone is measured) and labels the sugar-movement inference as our reading.

## Remaining limits (honest)
- "Same peach half" means the same fruit and portion; USDA's pack rows are separate sample sets, not one peach measured four ways.
- The 98 g and 73 g household measures have no data-point count, and energy is calculated by USDA (n = 0). Brands and can sizes vary.
- "Three times" is 3.08; "about twenty-four" is 23.5, "about seventy-three" 72.5, "about twenty" 19.96 and "about fifty-three" 52.6 kcal.
- "Soaked up sugar" rests on comparing drained heavy-syrup fruit with fresh yellow peaches (14.66 vs 8.39 g sugars per 100 g); canning varieties and table peaches differ, so the size of the difference is indicative.
- The cans, bowls, strainer, glass, liquid levels, sugar cubes and characters are illustrative; the scale readouts, numbers and ladder bar lengths are exact.
- The spoken-number ratios (18.5–26.3 dB) are lower than english-40's (24–28 dB) because the bed is louder under "seventy-three" and "fifty-three"; no window is tight, and both models transcribe every number.
- The bowls pass briefly behind the caption box as they drop (~frame 162), as in english-40. There is a short stretch (frames 588–600) where the payoff stage shows only the two small peaches before the can drops.
- small.en hears the CTA's first word as "Check" in the 29.2 s cut; the full-MP4 runs hear "Track". The brand is spelled "Cal Meter", "calmetre" or "calmeter" by the models.
- Eleven caption onsets (lines with no pause before them) rest on fine transcription scans, not a pause boundary, so they are accurate to about ±0.05 s.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 30–36 s)
5. `./master.sh`
6. `PY=<venv python>; ASR=<asr_takes.py>; export PY ASR; ./qa_run.sh` (set both as shell variables)
7. `python3 qa_sync.py > ../qa/sync.txt` (full-mix base.en reference table)
8. `python qa_cuts.py > ../qa/sync-cuts.txt`, then `python qa_finescan.py` (its fine-scan lines and the Result line are appended to that file)
9. `python qa_audio.py > ../qa/audio-balance.txt` and `python qa_numbers.py > ../qa/spoken-numbers-balance.txt`
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py` (the feed check and decision are appended to `measures.txt` afterwards)
12. `node render.mjs --still 0` and the frame-0 comparison (`../qa/frame0-vs-thumbnail.txt`)
