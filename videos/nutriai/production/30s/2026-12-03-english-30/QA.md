# QA: CalMeter English 30 s english-30, iceberg vs romaine, "JUST WATER?" (batch 30, 2026-12-03)

**Final output:** `videos/nutriai/production/30s/2026-12-03-english-30/nutriai-30s-english30-01.mp4`
sha256 `0ea119034181e101e537290afc46e0f5e7e3c9df4566de94c7db1cfcab51723a` · 15395383 bytes · status: final.
**Thumbnail (first-frame composition, the winning candidate):** `nutriai-30s-english30-thumbnail.png` (1080×1920 RGB, sha256 `91482a3fb01f49746708326474ab527bf515c241fdd7da3ab34cbfcff9f73be0`): "JUST" (white, cap height 174 px) / "WATER?" (yellow, cap height 171 px); text ink x 129–947, y 397–784 (`qa/text-bounds-thumbnail.txt`). **Exported first frame:** `qa/first-frame.png` (same composition, in-video headline size).
Pre-check: no render/FFmpeg/TTS/ASR process running; batch 29 complete and pushed (`a0c2ae4`); no `2026-12-03*` / `english-30` folder existed. Topic: toasted bread repeats the water-loss mechanism (english-08/10/13/17) and bread was english-27 → iceberg vs romaine folate, with a fresh cover (see `SOURCES.md`, `context/45`).

## Thumbnail and frame-zero selection
Two distinct frame-zero candidates were rendered (`node render.mjs --thumb`, `--thumb --candB`) and compared at 160 px wide and as the centre tile of a 3-column phone grid (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`).
- **A (winner):** one dominant subject: an iceberg lettuce floating like an iceberg, its crisp tip above the waterline and its bulk below, outlined in a cold rim light on a deep navy field; "JUST WATER?" over the dark sky. At 160 px the hook's background luminance is 0.40 (vs 0.60 for B) and the frame's tonal spread is wider (0.24 vs 0.20); the above/below-water split gives depth and the pun reads instantly.
- **B (rejected):** a lettuce inside a giant water drop on teal. The subject is bright, but the white/yellow hook sits on a mid-light teal field and the drop outline adds a second shape competing with the head.
- First pass of A had a dim submerged bulk → brightened (lighter sea overlay, glow and white rim on the head, larger head, waterline raised) before the final comparison. Only A was exported. The opening pays it off: the floating lettuce holds through the question, then on "It's 96 % water" the water rises inside the head until only a thin cap stays dry.

| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 2.8 LU, true peak −1.2 dBFS (two-pass loudnorm target −1.5 dBTP; ebur128 reads the AAC encode 0.3 dB higher) |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Story timing | Hook 0–2.5 s (the floating iceberg lettuce, "JUST WATER?"); payoff of the cover 2.7–5.0 s (water rises inside the head, "96% WATER"); proof 5.0–17.6 s (whip to twin gauges: iceberg 96 %, romaine pops in and fills to 95 %, "WATER"; dive into the dry caps: "THE LAST FEW %", folate gems fall, 3 vs 14, "≈5× FOLATE" at 11.6 s; whip to a cell taking in gems and dividing, "B VITAMIN", "NEW CELLS"); payoff 18.2–26 s (vertical whip to day rings: 100 g romaine fills to 34 %, iceberg to 7 %, "A DAY'S FOLATE"; then both heads fill with water, "SAME WATER, DIFFERENT LEAF"); CTA 26.1–30 s (the sea rises over the frame; both lettuces bob up waving; CalMeter seal + white wordmark; narration 26.6–28.2 s) |
| Brief / feedback | one question and one tangible mechanism (equal water, unequal folate in the last few percent); one headline at a time plus the current caption; captions 80 px (fit ≥ 60); headlines 110–160 px; five scenes joined by a whip, a zoom-dive, a whip and a vertical whip, plus a rising-sea CTA; depth from the above/below-water split, light rays, bubbles, parallax bokeh; water filling, falling gems, cell division, filling rings, bobbing characters, kinetic numbers; CTA "Track your nutrition with CalMeter." |
| Captions (`qa/text-bounds.txt`) | 1 195 caption runs, **0** outside x 100–900 / y 280–460 (ink x 128–872, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 382 label runs and 134 CTA runs, 0 outside x 100–940 / y 480–1450 (labels x 136–932, y 491–1430); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`) | 15 of 22 caption lines within ±0.25 s by base.en word timestamps; the other 7 start within ±0.07 s of the voice-stem onset (`source/qa_stem.py`): base.en stretched "is", "almost", "it's", "that" and "Track" back over the preceding pauses, matched the T4 "Folate" to the earlier "folate." and "100 g" to the spoken "A hundred" → **22 of 22** within ±0.25 s |
| Intelligibility | small.en (`qa/asr-final-small.txt`): "Iceberg Lettuce, is it just water? Almost, it's 96% water, but romaine is 95% water too. The difference hides in the last few percent. Romaine has almost five times the folate. Folate is a B-vitamin that helps your body make new cells. A hundred grams of romaine gives about a third of a day's folate. Iceberg, under a tenth. Same water, very different leaf. Track your nutrition with Calmeter." (verbatim). base.en (`qa/asr-final-mp4.txt`): same words. Take pass (`qa/asr-takes.txt`): verbatim on both models after the "folate" fix; base.en spells the same-sounding "Romain" in two takes |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | median voice-to-background 19.4 dB while speaking; 2 isolated 50 ms word-edge windows under 6 dB (both ≥ 5 dB); background between lines median −39.1 dBFS; no clipping; no foley on a spoken number |
| Visual review | every 6th frame of the whole video (150 frames) inspected on sheets, then the changed spans again on the final encode; `qa/contact-sheet.png`, `qa/transitions.png` (frames 0, 37, 70, 84, 103, 120, 150, 160, 178, 240, 250, 262, 300, 347, 410, 421, 478, 500, 536, 560, 600, 660, 690, 726, 752, 784, 790, 800, 830, 899) |
| Facts | USDA SR Legacy FDC 169247 / 169248 (cross-checks 169249, 168431), MedlinePlus Folic Acid, 21 CFR 101.9; see `SOURCES.md` |

## Issues found and fixed
1. Topic: toasted bread repeated the water-loss concentration mechanism (english-08/10/13/17) and the bread subject (english-27) → iceberg vs romaine folate, with a fresh cover (different from batch 29's frozen peas in question, setting and mechanism).
2. Voice: Kokoro said "FAH-late"; both ASR models misheard it at sentence edges ("fallout", "Fall 8") → one-word phoneme override (fˈoʊlˌeɪt) in T3, T4 and T5 so it sounds the same everywhere; all takes then verbatim.
3. Thumbnail: candidate A's submerged bulk read dim at 160 px → brighter sea overlay, rim light and glow, larger head; A won the comparison.
4. Bounds: "JUST" sat 10 px above the safe zone, and "96% WATER", "95%", "A DAY'S FOLATE", "SAME WATER," / "DIFFERENT LEAF" grazed x 940 at their pops → moved and narrowed; final 0 outside.
5. Dense review: the tiny characters above the dry caps were tinted by their gauge water → plain; the caps scene and the day rings held still for ~2 s → moving waves, bobbing and blinking characters, pulsing ring glow and sparkles; day-scene characters enlarged.
6. Sync: the 7 ASR-flagged lines were checked on the voice stem; none needed retiming.

## Remaining limits (honest)
- Values are USDA averages for raw lettuce; folate samples are small or spread (iceberg n = 23, range 2–63 µg; romaine n = 7, std error 32.7 µg), so "almost five times", "about a third" and "under a tenth" describe the averages per 100 g.
- The iceberg-at-sea image is a visual pun; the dry caps are the 4–5 % solids scaled up for visibility; gems and rings are to scale; the cell is an illustration.
- Machine checks only: ASR, voice-stem onsets and energy, audio-level analysis, spectrogram, frame sheets and the thumbnail grid comparison. No human watched or listened to the video.
