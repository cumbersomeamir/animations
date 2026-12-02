# QA: CalMeter English 30 s english-29, why frozen peas can stay sweet, "FROZEN BUT SWEET?" (batch 29, 2026-12-02)

**Final output:** `videos/nutriai/production/30s/2026-12-02-english-29/nutriai-30s-english29-01.mp4`
sha256 `94d31568e7d6a4b73856a4d02770d14adcd20668af3042c66bebe2299e5fda9d` · 16586291 bytes · status: final.
**Thumbnail (first-frame composition, the winning candidate):** `nutriai-30s-english29-thumbnail.png` (1080×1920 RGB, sha256 `b0b72d892dfd9aaf8b9c8bbe1888cc56994bc10a4576c5e3ac9dce617ec81b2f`): "FROZEN" (white, cap height 168 px) / "BUT SWEET?" (yellow, cap height 118 px); text ink x 132–946, y 405–763 (`qa/text-bounds-thumbnail.txt`). **Exported first frame:** `qa/first-frame.png` (same composition with the in-video headline size).
Pre-check: no render/FFmpeg/TTS/ASR process running; batch 28 complete and pushed (`6bd11b0`); no `2026-12-02*` / `english-29` folder existed. Topic kept (not covered; see `SOURCES.md`, `context/44`).

## Thumbnail and frame-zero selection
Two frame-zero candidates were built in the renderer (`node render.mjs --thumb` and `--thumb --candB`) and compared at phone-grid size (`qa/thumbnail-candidates/phone-grid-compare.png`: each candidate as the centre tile of a 3-column profile grid at 130 px wide, 3:4 crop, among neutral tiles, and each full 9:16 at 160 px wide; `measures.txt`).
- **A (winner):** one dominant subject, a big vivid pea pod sealed in a faceted ice crystal, centre-low on a deep navy-to-teal field with a cold rim glow; a second, fresh pod sits small, warm-lit and slightly blurred in the lower-left foreground (depth and the "two pods" promise); hook words white/yellow over the dark field. Measures: hook background luminance 0.28 (strong separation for the white/yellow type), mean luminance 0.36, green-subject share 6.1 %.
- **B (rejected):** a warm-amber | icy-blue split with two equal pods. At grid size the two equal subjects compete, the pods read small (3.7 % share), and the white headline sits on a light field (hook background luminance 0.73), so it loses legibility at 160 px.
- Only A was exported (thumbnail + frame 0). The opening scene pays it off: the iced pod holds the frame for 3.2 s while the narration asks "Frozen peas, but still sweet? How?", the stopwatch arrives on "a race against the clock", and the camera dives into one of its peas.

| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines |
| Loudness (`qa/loudness.txt`) | −15.1 LUFS integrated, LRA 2.7 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Story timing | Hook 0–3.0 s (the iced pod, "FROZEN BUT SWEET?"); superhook 2.75–4.3 s ("a race against the clock": a stopwatch pops in); proof 4.3–17.9 s (dive into a pea: sugar crystals turn into starch grains, "SUGAR → STARCH"; whip to a fridge: a sweetness meter drains to 60 % while the clock runs, "UP TO 40%", "IN HOURS"; vertical whip to a blanching pot: the flavour-snipping enzymes are knocked out, "BLANCH 1½ MIN", then an ice crystal grows round the peas, "FREEZE = PAUSE"); payoff 18.2–25.1 s (frost wipe to fresh vs frozen bowls: "NUTRITION ≈ SAME", "81 kcal" / "77 kcal", "PER 100 g"; then "SWEETNESS = TIMING" with the stopwatch); CTA 26.1–30 s (a frosty circle wipe; the pod mascot rises; CalMeter seal + white wordmark; narration 26.6–28.2 s) |
| Brief / feedback | one question and one tangible mechanism (sugar → starch against a clock; blanch + freeze stop it); one headline at a time plus the current caption; nutrition kept separate from taste; captions 80 px (fit ≥ 60); headlines 104–146 px; five scenes joined by a zoom-dive, a whip, a vertical whip and a frost wipe, plus a circle-wipe CTA; depth from the blurred foreground pod, rim glow, frost particles; crystal glint, stopwatch, conversion, draining meter, boiling pot, knocked-out enzymes, growing ice, hopping peas; CTA "Track your nutrition with CalMeter." |
| Captions (`qa/text-bounds.txt`) | 1 157 caption runs, **0** outside x 100–900 / y 280–460 (ink x 106–894, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 262 label runs and 134 CTA runs, 0 outside x 100–940 / y 480–1450 (labels x 135–938, y 483–1417); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`) | 22 of 24 caption lines within ±0.25 s by base.en word timestamps; the other 2 start within ±0.02 s of the voice-stem onset (`source/qa_stem.py`): base.en collapsed "Nutrition" to a zero-length word 0.4 s late, and stretched "Track" back over the pause before the CTA → **24 of 24** within ±0.25 s |
| Intelligibility | small.en (`qa/asr-final-small.txt`): "Frozen peas but still sweet, how? It's a race against the clock. Once picked, the sugar in a pea starts turning into starch. Up to 40% can change in a few hours, even in the fridge. A quick blanch stops the enzymes that steal flavor, and freezing pauses the change. Nutrition barely changes. About 80 calories per hundred grams, frozen or fresh. Sweetness is about timing. Track your nutrition with Cal Meter." (verbatim; US spelling is the ASR's). base.en (`qa/asr-final-mp4.txt`): same words. Take pass: `qa/asr-takes.txt` |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | median voice-to-background 18.3 dB while speaking; 2 isolated 50 ms word-edge windows under 6 dB (both ≥ 5 dB); background between lines median −38.6 dBFS; no clipping; no foley on a spoken number |
| Visual review | every 6th frame of the whole video (150 frames) inspected on sheets, then the changed spans again on the final encode; `qa/contact-sheet.png`, `qa/transitions.png` (frames 0, 46, 92, 98, 110, 128, 137, 146, 168, 194, 240, 246, 258, 300, 372, 378, 384, 410, 450, 473, 500, 536, 544, 552, 610, 700, 721, 784, 790, 800, 840, 899) |
| Facts | Illinois Extension (Peas), NCHFP (Blanching Vegetables), Rickman et al. 2007, USDA SR Legacy FDC 170419 / 170016; see `SOURCES.md` |

## Issues found and fixed
1. Voice: T5 (a 7.5 s nutrition line) pushed the payoff late and lost its ending on small.en → "Nutrition barely changes: about eighty calories per hundred grams, frozen or fresh." (5.4 s); T2 → "the sugar in a pea" (small.en heard "a pea sugar"). All takes then verbatim on both models.
2. Thumbnail: candidate A's pod first read small at grid size → enlarged (green share 4.2 → 6.1 %), fresh pod enlarged; the ice tint was lightened and warm glints added inside so the peas stay vivid through the crystal.
3. Bounds: "STARCH" and "SUGAR" left the safe zone under the camera push → restacked as "SUGAR" / "→ STARCH"; "77 kcal", "NUTRITION ≈ SAME", "FROZEN", "BLANCH" nudged inward; the caption "Sweetness is about timing." overran at its pop → split into two lines; final 0 outside.
4. Dense review: the crystal's glint swept as a hard vertical bar → a soft diagonal sheen; the stopwatch popped over the hook headline → it arrives after the headline exits; the bowls held still ~3 s → peas hop and blink; the pause icon covered the peas → moved beside the crystal; knocked-out enzymes fade as the ice grows.
5. Sync: the 2 ASR-flagged lines were checked on the voice stem; none needed retiming.

## Remaining limits (honest)
- "Up to 40 % in a few hours" is the Extension's upper figure for fresh garden peas; actual loss depends on variety, temperature and time. Commercial processing speed was not quantified and is not claimed.
- "Nutrition barely changes" refers to energy (81 vs 77 kcal / 100 g) and the macronutrients in USDA's two records; vitamin C differs between records with very different sample sizes and is not claimed.
- The sugar cubes, starch grains, enzyme bugs, meter and ice are illustrations.
- The render uses a canvas blur on the foreground pod; a full render takes ~4 minutes.
- Machine checks only: ASR, voice-stem onsets, audio-level analysis, spectrogram, frame sheets and the thumbnail grid comparison. No human watched or listened to the video.
