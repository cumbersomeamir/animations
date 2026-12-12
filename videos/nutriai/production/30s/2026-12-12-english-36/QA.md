# QA: CalMeter English 30 s english-36, broccoli boiled vs steamed (vitamin C seeping into the cooking water), "LOST IN / THE POT?" (batch 36, 2026-12-12)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-12-english-36/nutriai-30s-english36-01.mp4`
sha256 `7a0d92c130f86186ac5af68150ad47a052f38e42d4465017fd039b7d0cbd0648` · 19701904 bytes · status: final.

**Thumbnail:** `nutriai-30s-english36-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, 1814403 bytes, sha256 `577f1d244930c3c4bcf69e2c1bae449cd7e59a41c621867fe6a030bf7896c2da`.
- It matches a fresh `node render.mjs --thumb` from the committed sources byte for byte in its pixels.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "LOST IN" in white and "THE POT?" in yellow; ink spans x 141–935, y 484–796, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline (rows 900–1920, mean difference 0.000; `qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.56/255, which is encoder noise.

## Pre-check
- Batch 35 was complete and pushed (`53f2008d`). The working tree was clean.
- No `2026-12-12*` or `english-36` folder existed before this batch.
- Topic: the requested dry vs cooked pasta (water uptake, portion weight) was replaced as a repeat of english-13 (rice, dry vs cooked: 50 g dry soaks up about 90 g of water and weighs about 140 g). Batch 27 had already refused dry vs cooked lentils for the same reason. The replacement is broccoli, boiled vs steamed: vitamin C seeping into the cooking water. See `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared at 160 px wide and as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-28 to english-35, at 130 px cells (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`, `candidate-B.png`; A is the exported thumbnail; script `source/qa_thumbs.py`).

**A (winner):** a broccoli with a face sits in a glass pot of boiling water on a raspberry stage. Orange vitamin C beads stud its crown, and three of them are already loose, swimming in the water. Headline: "LOST IN / THE POT?".
- One dominant focal subject fills the middle of the frame. At 130–160 px the pot, the green crown and the orange beads still read.
- The question is truthful and open: about a quarter of the vitamin C is lost to the water.
- The raspberry field stands apart from its neighbours (cream, navy, teal, violet, amber and burgundy).

**B (rejected):** a steamer next to a boiling pot, each with a small broccoli; "STEAM / OR BOIL?".
- Two half-size subjects compete, and at feed size neither reads as strongly.
- B measured slightly higher at 160 px: tonal spread 0.256 vs 0.245, subject-band spread 0.249 vs 0.232. Background around the headline was equal (0.166). The single focal point and the open question were judged more important than that margin.

**Change before the final choice:** the first version of A was violet with "WHERE'S / THE C?". In the feed it sat beside english-32, which already shows "WHERE'S THE FIBRE?" on violet. The stage became raspberry and the headline "LOST IN / THE POT?" (issue 14).

Only A was exported. The opening pays it off from that exact frame: ring pulses mark the three loose beads (1.7 s), then "VITAMIN C" and "¼ GONE!" pop while the loose beads hop (3.0 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 3.1 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 205 caption runs, **0** outside x 100–900 / y 280–460 (ink x 127–873, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 742 label runs and 106 CTA runs, **0** outside x 100–940 / y 480–1450 (labels x 129–937, y 484–1439); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 22 of 28 caption lines are within ±0.25 s by base.en word timestamps. For the other six, base.en either misplaced the first word or misheard it ("florets" as "florids", "Per" as "For"). On the voice stem they are in range: "and about a quarter" −0.00 s, "Per 100 grams," −0.04 s, "Calories?" +0.00 s, "and keep more" +0.02 s, "Track your nutrition" −0.04 s, "florets." +0.05 to +0.07 s. **28 of 28** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | Every 6th frame of the whole final encode (150 frames) was inspected on numbered sheets, then the USDA scene (frames 306–552) again after the last fix. Also `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png`: frames 142–160 zoom-dive, 296–308 whip, 547–559 vertical whip, 710–722 whip, 810–834 CTA wipe. |
| Facts | USDA SR Legacy FDC 170379 and 169967 (SR28 rows), Yuan et al. 2009 and MedlinePlus. Every on-screen number matches `research/broccoli-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- small.en on the full MP4 (`qa/asr-final-small.txt`) is verbatim, including the brand: "Boil broccoli, and about a quarter of its vitamin C is gone. Where does it go? Vitamin C dissolves in water. In the pot, it seeps out of the florets. Per 100 grams, USDA lists 89 milligrams raw, 65 boiled. Calories, still about 35. In one lab test, boiling cut it by a third. Steaming, no significant loss. So steam it and keep more vitamin C. Track your nutrition with CalMeter." No phrase is invented over the silent tail.
- small.en on the first 29.2 s (`qa/asr-tail-check.txt`) gives the same words, with the brand as "calmeter".
- base.en with VAD (`qa/asr-final-mp4.txt`) gives the same words, except "florids" for "florets", "For" for "Per" and "cow meter" for the brand. The CTA is the same cached take as english-22..35 (sha256 identical to english-35's T9).
- Take pass (`qa/asr-takes.txt`): every take is verbatim on small.en and on base.en, apart from punctuation and the brand spelling ("Calmetre", "calmeter"), after two wording fixes (issue 2).

**Audio balance.**
- Median voice-to-background ratio while speaking is 19.2 dB.
- One 50 ms window has the voice above −32 dBFS and the ratio under 6 dB: at 22.35 s, the onset of "no" in "no significant loss" (voice −30.9, background −36.4 dBFS, ratio 5.5 dB). It is the chord bed in the short gap after "Steaming?", not foley (the steam hiss was shortened so it ends before the word; issue 17). Both models transcribe the word correctly.
- Background between lines has a median of −39.5 dBFS (max −34.8). Pre-master sample peak is −3.0 dBFS; no clipping.
- Spoken numbers, minimum / median voice-to-background in 50 ms windows: "quarter" 20.3 / 24.2 dB, "100" 17.2 / 22.9, "89" 11.8 / 17.6, "65" 8.6 / 15.2, "35" 21.0 / 22.3, "a third" 14.7 / 17.8. The tube tick-and-pour foley sits under "89" and "65" (gains −34 and −38 dB), and every number is transcribed correctly by both models.
- The bed is the accepted original chord bed, transposed up one semitone for this episode (`audio/mix.py`, foley seed 36). The new foley sounds are bubbles (sine chirps) and a steam hiss (band-passed noise).

## Story timing
- **Hook 0–5.0 s:** the frame-zero composition. The headline fades at 1.5–1.7 s; ring pulses mark the three loose beads at 1.7 s. "VITAMIN C" at 2.1 s; "¼ GONE!" at 3.0 s, and the loose beads hop while the broccoli looks worried. A big "?" on "Where does it go?" (4.2 s) as the broccoli looks around. The camera dives into the water (4.9 s).
- **Underwater 5.2–10.1 s (illustrative close-up):** the broccoli in moving water, flow streaks and rising bubbles. On "dissolves" (6.2 s) the beads glow with halos and "DISSOLVES" pops. On "seeps out" (8.6 s) four beads swim out of the crown to the sides; "SEEPS OUT!" (8.7 s).
- **USDA 10.1–18.4 s:** a whip to an amber kitchen. A raw (bright) and a boiled (darker) broccoli drop onto two scales, which count to 100 g (10.4–11.2 s). "PER 100 g" (10.4 s), "USDA" (11.7 s). The raw tube fills to 89 with an "89 mg" chip (12.5 s), the boiled tube to 65 with "65 mg" (14.4 s). A dashed line at the raw level and a red gap bracket show the difference, and "≈ −¼" pops (15.1 s). "CALORIES?" with two "?" flames (16.2 s); the flames read 34 and 35 and "≈ SAME" pops (17.4 s).
- **Lab test 18.4–23.9 s:** a vertical whip to a mint lab counter. A boiling pot and a steamer land (18.7–18.9 s); "LAB TEST". On "cut it" (20.0 s) three beads leave the boiled crown and "−33%" pops. "STEAM?" (21.6 s); "KEPT ✓" and "STEAM WINS" (22.5 s) while the steamed broccoli, beads still in its crown, raises its arms. The camera leans gently between the two pots.
- **Payoff 24.0–27.0 s:** a whip back to the raspberry stage: a big steamer, steam rising. "STEAM IT!" (24.4 s); the broccoli hugs its beads and "KEEP MORE C" pops (25.3 s).
- **CTA 27.0–30 s:** a rotating square wipe; the broccoli and a big vitamin C bead high-five (28.6 s), then the CalMeter seal and white wordmark. Narration runs 27.3–28.9 s.

## Brief and feedback
- One question (where does the vitamin C go when you boil broccoli?) is answered with USDA values per 100 g, a published mechanism (water-soluble, leaching into the cooking water) and one lab test comparing boiling and steaming.
- One headline at a time, plus the current caption. Captions are 80 px (auto-fit ≥ 60); headlines are 116–170 px, and the single "?" is 220 px. The main numbers are 89 vs 65 mg, 34 vs 35 kcal and −33 %.
- Six scenes are joined by a zoom-dive, whip, vertical whip and whip, then a wipe to the CTA.
- Depth comes from sunbursts, a top vignette, the stage floor, counters, glass pots with a water veil, soft shadows and glows.
- Motion: bubbling water, swimming and hopping beads, ring pulses, a dive into the pot, glowing beads that swim out, broccoli dropping onto scales with squash, filling tubes with rising bubbles, a gap bracket, popping flames, landing pots, rising steam, a camera lean, raised arms, a hug and a high-five.
- No food is called good or bad; the payoff is a cooking choice, with its limit stated in `SOURCES.md`.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Dry vs cooked pasta repeats english-13 (rice), and batch 27 had already refused dry vs cooked lentils on the same grounds. It was replaced by broccoli vitamin C, after a history search found broccoli only as a word inside saved source pages.
2. **Voice.** "leaches" was written "leeches" by both ASR models, so it became "seeps". "keep more of the C" was heard as "the sea", so it became "keep more vitamin C". T2 and T5 were shortened so the payoff ends before the CTA.
3. **Sources.** The NIH ODS fact sheet returned 403 and was dropped; the USDA retention table's columns did not extract, so no factor was used. MedlinePlus's note that steaming may reduce vitamin C led to the narrower wording "In one lab test".
4. **Render crash.** `flame()` was missing from the new parts file; it was added from english-35.
5. **Underwater beads.** They looked muddy under the water veil. They are now drawn after the veil, clipped to the water, with a light tint.
6. **Dissolve wobble.** It flattened the beads; the amplitude was reduced to 0.1.
7. **Seeping beads.** They flew into the label band; their targets moved to the sides.
8. **Candidate B.** Its steamer broccoli floated above the basket; it was lowered.
9. **USDA scene.** It was too small at phone size; the broccoli, scales and tubes were enlarged and the chips moved to y 652.
10. **Hero.** The hook group was scaled up 10 %.
11. **Lab pots.** The water veil hid the beads in the pots; they are now drawn over the veil.
12. **Static stretches.** Added steam, bead swimming and hops, flow streaks, "?" flames, hops on landing and a gentle camera lean in the lab scene.
13. **Bounds.**
    - "KEPT ✓" reached x 955, so it moved inward.
    - The camera lean pushed labels out of the zone, so labels now follow the camera's x and the lean is ±45 px.
    - "STEAM?" reached y 479 and was set to 150 px.
    - The lab pots overhung the frame edges; the group was scaled to 0.86 and raised to a counter at y 1362.
    - The thumbnail's big first line had its top at y 472, so both big lines moved down 10 px.
    - Final: 0 runs outside.
14. **Thumbnail clash.** The violet "WHERE'S / THE C?" cover echoed english-32's violet "WHERE'S THE FIBRE?" in the same feed; the stage became raspberry and the headline "LOST IN / THE POT?".
15. **Frame 0 vs thumbnail.** The crown beads' idle bob was zero in the still and non-zero at frame 0, a 2 px shift (rows 900+ mean difference 0.33). The still now uses the frame-0 bob; the difference is 0.000.
16. **Test tubes.** Once a tube held liquid, its dark outline vanished and a black dot appeared inside it: the outline stroke was drawing the last bubble's path instead of the tube's. The tube path is now rebuilt before the stroke. Found in the dense review of the final encode; the video was re-rendered.
17. **Steam hiss.** It ran up to the onset of "no" at 22.3 s; it was shortened from 0.8 to 0.55 s.

## Remaining limits (honest)
- The USDA values come from separate raw and boiled samples (the boiled row has n = 2) with no stated cooking time. "About a quarter" rounds 27.2 %.
- The lab test is one study: one cultivar, 5 minutes, three replicates. "No significant loss" for steaming is that study's statistical finding. MedlinePlus notes that steaming may reduce vitamin C, so steaming is not claimed to keep all of it.
- Energy values are calculated by USDA (n = 0).
- The beads are a picture of vitamin C. Their number per crown, how many leave, the underwater close-up and the raw vs boiled colours are illustrative, not to scale. The tube levels, chips, scale readouts, flames and "−33%" are exact.
- One 50 ms window at 22.35 s has the bed within 5.5 dB of the voice at a word onset.
- base.en mishears "florets", "Per" and the brand name; small.en is verbatim.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take; T2, T5 and T6 are the tested variants)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 40 s)
5. `./master.sh`
6. `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
7. `python3 qa_sync.py > ../qa/sync.txt`
8. `python qa_stem.py "and about a quarter=1.1" "Per 100 grams,=10.2" "Calories?=16.1" "and keep more=24.9" "Track your nutrition=27.0"` (plus the RMS-profile note for "florets." in `../qa/sync-stem.txt`)
9. `python qa_audio.py > ../qa/audio-balance.txt`
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py`
12. `node render.mjs --still 0` and the frame-0 comparison (`../qa/frame0-vs-thumbnail.txt`)
