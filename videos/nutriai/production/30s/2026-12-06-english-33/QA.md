# QA: CalMeter English 30 s english-33, canned pink salmon vs light tuna, omega-3s, "WHICH CAN?" (batch 33, 2026-12-06)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-06-english-33/nutriai-30s-english33-01.mp4`
sha256 `480a40a35a3a33640ad1c7be4dcecc3378e3149f18c2c9a5356fdf868635f74c` · 17005154 bytes · status: final.

**Thumbnail:** `nutriai-30s-english33-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, sha256 `b19a5c883f9f4f889603c362b3bb1f7e452fe21da33dbb883b9fd481e6ee9218`.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "WHICH" in white (ink 146 px tall) and "CAN?" in yellow (200 px). The headline ink spans x 199–876, y 443–803. The can labels "SALMON" and "TUNA" sit at y 1403–1444.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline (rows 900–1920, mean difference 0.0).
- In the MP4, the mean difference is 1.85/255, which is encoder noise.

## Pre-check
- Batch 32 was complete and pushed (`71de0d90`).
- No `2026-12-06*` or `english-33` folder existed before this batch.
- Topic: the requested plain-vs-strained yogurt was replaced as a repeat. english-28 (`context/43`) had already rejected this exact idea as straining-off-whey concentration, and batch 32 showed straining and pressed curds. The replacement is canned pink salmon vs light tuna omega-3s (new food group, nutrient and mechanism). See `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared at 160 px wide and as the centre tile of a 3×3 feed of this app's last eight thumbnails, at 130 px cells (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`, `candidate-B.png`; A is the exported thumbnail; script `source/qa_thumbs.py`).

**A (winner):** two open cans with faces on a deep-ocean stage.
- Nine glowing golden omega-3 drops hover over the coral "SALMON" can and two over the blue "TUNA" can, under "WHICH CAN?".
- One focal point: the glowing drop cluster. The tension is immediate (9 vs 2, truthful to the computed 9.15 : 1.90), and the text is spare.
- At 160 px the subject band has a wider tonal spread than B (0.230 vs 0.218), with the same dark field behind the type (0.191 vs 0.190).

**B (rejected):** the same cans under two glass gauge tubes filled to scale (9.2 vs 1.9 drops), "SAME 3 OZ?".
- It reads as a bar chart. At feed size the tubes are thin bars and the drops are too small to count.
- "SAME 3 OZ?" needs the narration to make sense.

Only A was exported. The opening pays it off from that exact frame:
- Both cans hop on "same serving" (1.0 s).
- The drops flash on "omega-threes?" (2.8 s).
- The tuna glances over and shrugs (3.2–3.7 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 3.2 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 128 caption runs, **0** outside x 100–900 / y 280–460 (ink x 127–873, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 377 label runs and 106 CTA runs, **0** outside x 100–940 / y 480–1450 (labels x 133–937, y 487–1083); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 21 of 24 caption lines are within ±0.25 s by base.en word timestamps. base.en stretched the first word of the other three back into the preceding pause. On the voice stem they are within range: "Why? Omega-3s" −0.03 s, "to build" −0.17 s, "Track your nutrition" −0.04 s. **24 of 24** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | Every 6th frame of the whole video (150 frames) was inspected on numbered sheets after the final render. Also `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png` (frames 122–134 whip, 332–352 dive, 536–550 whip, 638–652 vertical whip, 812–832 CTA wipe). |
| Facts | USDA SR Legacy FDC 175175 and 173709 (cross-checks 173693 and 175168), SR28 household weights, and MedlinePlus "Omega-3 fats - Good for your heart". Every on-screen number matches `research/salmon-tuna-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- small.en on the MP4's first 29.2 s (`qa/asr-tail-check.txt`): "Two cans of fish, same serving, which has more omega-3s. Canned pink salmon, about 900 milligrams. Light tuna in water, about 200. Why? Omega-3s are a type of fat, and salmon is an oily fish. This tuna has under a gram of fat. Your body needs them from food to build brain cells. For more omega-3s, pick salmon. Forty-four more calories. Track your nutrition with CalMeter." This is verbatim.
- small.en on the full file (`qa/asr-final-small.txt`) gives the same words with "Cal Meter". It does not hallucinate over the music-only tail this time.
- base.en with VAD (`qa/asr-final-mp4.txt`) gives the same words, but hears the brand as "cow meter". earlier batches got "calmetre" from the same cached CTA take. small.en hears "CalMeter" correctly on both the full file and the 29.2 s cut.
- Take pass (`qa/asr-takes.txt`): every take is verbatim on both models after two fixes (issue 2 below).

**Audio balance.**
- Median voice-to-background ratio while speaking is 20.8 dB.
- One isolated 50 ms window is under 6 dB: 13.7 s, the soft onset of "and" after the pause, at 5.5 dB.
- Background between lines has a median of −39.6 dBFS. No clipping.
- No foley sits on a spoken number. The drop patter ends before each "about" (f177 / f282), and the badge ticks end at f713, before "forty-four" (f721).

## Story timing
- **Hook 0–4.1 s:** the frame-zero composition, as described above.
- **Proof 4.1–11.1 s:**
  - A whip to a bright counter. The cans drop in, and "3 OZ (85 g) EACH" appears at 4.9 s.
  - Glass gauge tubes rise and drops float up out of the salmon can (5.3–6.5 s). "EPA + DHA" appears at 5.8 s and "900 mg" at 6.1 s.
  - The tuna's drops follow at 9.1–9.6 s, with "200 mg" at 9.6 s.
  - "NEARLY 5×" appears at 10.5 s.
- **Mechanism 11.1–17.9 s:**
  - A zoom-dive into the salmon can lands on a cutting board with a salmon piece and a light-tuna piece; a "?" appears.
  - "A TYPE OF FAT" at 12.4 s, while the oil drops glow inside the salmon.
  - "OILY FISH" at 14.4 s. 4.27 fat cubes rise from the salmon, and "4.3 g" appears at 15.4 s.
  - The tuna hops at 15.7 s. "< 1 g FAT" at 16.5 s, then a 0.82 cube, and "0.8 g" at 17.0 s.
- **Brain 17.9–21.3 s:**
  - A whip to a brain character. A forkful of salmon slides in and the brain opens its mouth.
  - "FROM FOOD" at 19.0 s.
  - Seven drops fly from the fork to the brain and each becomes a golden brain cell. "BRAIN CELLS" at 20.2 s, and the brain cheers.
- **Payoff 21.3–27.1 s:**
  - A vertical whip to the two cans, mirroring the hook. "PICK SALMON" at 23.1 s, with a hop and a glow.
  - Flame badges count to 117 and 73 (23.2–23.9 s). "+44 kcal" at 24.0 s, and the salmon winks at 25.7 s.
- **CTA 27.1–30 s:** a rotating square wipe to deep ocean. The cans high-five, then the CalMeter seal and white wordmark appear. Narration runs 27.3–28.9 s.

## Brief and feedback
- One question (which can has more omega-3s in the same serving?) is answered with USDA figures and one tangible mechanism: omega-3s are fat, so the oily fish carries more of them.
- One headline at a time, plus the current caption. Captions are 80 px (auto-fit ≥ 60); headlines are 104–150 px.
- Five scenes are joined by a whip, a zoom-dive, a whip and a vertical whip, then a wipe to the CTA.
- Depth comes from the sunbursts, the stage floor, glass tubes and parallax bokeh.
- Motion: hopping cans with squash, drops rising into gauges, a flying fat-cube stack, a bouncing "?", a fork swoop, drops turning into brain cells, counting badges, a wink and a high-five.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** The yogurt request repeats english-28's rejected idea and batch 32's straining mechanism. It was replaced by salmon vs light tuna omega-3s, after a history search found no fish, salmon, tuna or omega-3 in any earlier delivery.
2. **Voice.**
   - "Light tuna in water" was heard as "Light tune/tuner in water" by base.en and small.en. Four variants were tested; "Light tuna, in water:" is verbatim on both models.
   - The first T6 said "about forty-five more calories". It was re-voiced as "forty-four more calories" to match the badges (117.3 − 73.1 = 44.2).
3. **Research.** The NIH ODS fact sheet blocked automated access (Cloudflare / HTTP 403), so MedlinePlus (NLM) is the authority instead.
   - The SR Legacy bulk JSON mislabels EPA as "PUFA 2:5 n-3", which is why a "20:5" name search found nothing. EPA was taken from SR28 nutrient 629 and matches the JSON.
   - "Omega-threes" is labelled "EPA + DHA" on screen, because adding DPA and ALA would change salmon's total (to 1.03 g).
4. **Thumbnail.**
   - Both candidates were enlarged after the first phone-grid check (cans 290 → 330 px, drops 28 → 32 px), because the subjects were small next to earlier thumbnails.
   - The big thumbnail headline was lowered 18 px.
   - The hook's idle drop bob was phase-shifted, so frame 0 sat up to 6 px off the thumbnail. The bob is now anchored to frame 0 and the pre-encode match is exact.
5. **Legibility.** The gauge drops were too small, at one per row (r ≈ 15 px). They are now two per row (r ≈ 23 px) in wider tubes with flat-rounded bottoms. The brain-scene fork was enlarged (300 → 430 px) so the salmon flake reads.
6. **Bounds.** The "200 mg" chip reached x 947 on a camera kick (13 runs). The chip moved 24 px left. Final: 0 runs outside the zones.
7. **Motion.** The strict freeze scan found 0.5 s of stillness at 11.9 s, after the dive. The fish pieces now breathe, bob, blink and glance, and the "?" bobs and rocks. Final: 0 freeze events at both thresholds.

## Remaining limits (honest)
- The values are USDA averages for these two canned products. Brands, species and tuna types vary.
- Energy values are calculated by USDA (n = 0).
- "About nine hundred" rounds 915 mg, and "about two hundred" rounds 190 mg.
- "Omega-threes" means EPA + DHA, as labelled.
- MedlinePlus lists albacore, not light tuna, among oily fish. The video calls only "this tuna" lean.
- Some drawings are illustrations: the golden drops inside the salmon piece, and the brain cells built from drops.
- base.en mishears the brand name; small.en is correct.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 28 s)
5. `./master.sh`
6. `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
7. `python3 qa_sync.py`
8. `python qa_stem.py "Why? Omega-3s=10.6" "to build=19.66" "Track your nutrition=26.0"`
9. `python qa_audio.py`
10. `node render.mjs --thumb [--candB]`
11. `python3 qa_thumbs.py`
