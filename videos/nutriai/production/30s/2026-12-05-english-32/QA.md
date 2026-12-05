# QA: CalMeter English 30 s english-32, soybeans → tofu, "WHERE'S THE FIBRE?" (batch 32, 2026-12-05)

**Final output:** `videos/nutriai/production/30s/2026-12-05-english-32/nutriai-30s-english32-01.mp4`
sha256 `b63d188ddca87a3a9d01ef833a30507510d5196ddd3b393075872f3474314932` · 15583887 bytes · status: final.

**Thumbnail:** `nutriai-30s-english32-thumbnail.png`. This is the first-frame composition of the winning candidate: 1080×1920 RGB, sha256 `028d3261e5e2259a91478e71257c7e42c3fa03fa45470a20442e95f32c9acdee`. Text bounds (`qa/text-bounds-thumbnail.txt`):
- "WHERE'S THE" in white, cap height 111 px.
- "FIBRE?" in yellow, cap height 193 px.
- Text ink spans x 140–938, y 462–804.

**Exported first frame:** `qa/first-frame.png`. It has the same composition with the in-video headline size. Below the headline (rows 900–1920), frame 0 of the MP4 differs from the thumbnail by a mean of 1.45/255, which is encoder noise.

**Pre-check:**
- Batch 31 was complete and pushed (`d0e2b13`).
- No `2026-12-05*` or `english-32` folder existed before this batch.
- Topic: the request was kept. Tofu, okara and soy milk were never delivered. Partial overlaps are disclosed in `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct frame-zero candidates were rendered (`node render.mjs --thumb` and `--thumb --candB`). They were compared at 160 px wide and as the centre tile of a 3-column phone grid (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`).

**A (winner):** one dominant subject with built-in tension.
- A big white tofu block shrugs on a dark indigo stage. It holds one short green fibre rope, a "?" sits beside it, and a soybean next to it proudly holds three ropes. "WHERE'S THE FIBRE?" sits above.
- At 160 px the background behind the headline has luminance 0.128 (vs 0.150 for B), and the subject band has a wider tonal spread (0.314 vs 0.283).
- The 3-vs-1 rope comparison reads at a glance and is truthful (computed 3.44 : 1.13 g).

**B (rejected):** a cheesecloth bundle of okara being wrung over a steel pot of soy milk on a warm dark-brown stage.
- It shows the process, not the result.
- At phone-grid size the round white bundle reads as an onion or garlic bulb, a problem that two redraws did not fix.

Only A was exported. The opening pays it off from that exact frame:
- Small soybeans hop into the tofu, which pops at 1.5 s.
- The tofu looks over at the bean's ropes on "where does the fibre go?" (2.3 s).
- The bean's ropes fan out at 2.5 s.

| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 2.2 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Story timing | Hook 0–3.3 s: frame-zero composition; beans hop into the tofu, pop at 1.5 s; "WHERE'S THE FIBRE?".<br>Proof 3.3–15.1 s: whip to two measuring cups, "1/3 CUP" soybeans and "1/2 CUP" firm tofu. Flame badges count to 99 and 98, "100 kcal EACH" at 7.5 s. Protein towers rise (1 block = 1 g), "10 g" at 10.2 s and "11 g" at 11.1 s. The towers fall away and fibre ropes rise (1 rope = 1 g), "3.5 g" at 13.2 s and "1 g" at 14.5 s.<br>Mechanism 15.1–23.5 s: zoom-dive to a jug pouring slurry into a cloth-lined strainer while soy milk drains into a glass bowl. "OKARA" at 16.8 s, glowing fibre ropes in the pulp, "FIBRE-RICH PULP" at 17.7 s. The camera pans down to the bowl and coagulant drips in at 19.7 s. Protein blocks clump into white curds, "PROTEIN CURDS" at 21.4 s. A mould and press drop, "PRESSED" at 22.7 s, and the tofu block pops out at 23.1 s.<br>Payoff 23.5–27.1 s: vertical whip. The tofu rises on 11 protein blocks, "TOFU: PROTEIN" at 24.3 s. The bean appears on 10 blocks with three ropes and the tofu keeps one, "BEAN: FIBRE" at 25.9 s.<br>CTA 27.1–30 s: rotating square wipe to indigo; tofu and soybean high-five; CalMeter seal and white wordmark; narration 27.3–28.9 s. |
| Brief / feedback | One question (where does the fibre go?) answered with accurate equal-calorie portions and one tangible mechanism (okara is strained out; the protein curds are pressed). One headline at a time plus the current caption. Captions 80 px (auto-fit ≥ 60); headlines 110–150 px. Four scenes joined by a whip, a zoom-dive and a vertical whip, then a wipe to the CTA. Depth comes from the sunbursts, stage floors, glass and parallax bokeh. Motion: hopping beans, a squash-pop, cups dropping in, counting badges, flying and falling blocks, rising ropes, pouring and draining, a camera pan, clumping curds, a bouncing press, block pedestals and a high-five. CTA "Track your nutrition with CalMeter." |
| Captions (`qa/text-bounds.txt`) | 1 284 caption runs, **0** outside x 100–900 / y 280–460 (ink x 128–872, y 291–459); ≤ 2 lines |
| Headlines / CTA | 1 220 label runs and 106 CTA runs, 0 outside x 100–940 / y 480–1450 (labels x 147–933, y 487–1340); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 27 of 28 caption lines within ±0.25 s by base.en word timestamps. The other line ("Track your nutrition") was off because base.en stretched "Track" back over the pause before the CTA. On the voice stem (`source/qa_stem.py`) it starts 0.04 s after the caption, so **28 of 28** are within ±0.25 s. "about 100 calories" is −0.08 s on the stem after its caption moved 0.17 s later. |
| Intelligibility | small.en on the MP4's first 29.2 s (`qa/asr-tail-check.txt`): "Soybeans become tofu, so where does the fiber go? A third cup of cooked soybeans and half a cup of firm tofu. About a hundred calories each. Protein, about 10 grams versus 11. But fiber, about three and a half grams versus one. Making tofu strains out okara, the fiber-rich bean pulp. Then the soy milk is curdled. Its protein forms curds that are pressed. Tofu keeps the protein. The whole bean keeps the fiber. Track your nutrition with calmeter." This is verbatim apart from US spelling and the brand's spacing.<br>small.en on the full MP4 (`qa/asr-final-small.txt`) adds a sentence ("Tofu keeps the protein from curdling.") over the music-only tail. The voice stem is silent there: −68 dBFS from 28.94 to 29.2 s, then digital silence. So that sentence is a Whisper hallucination, not narration.<br>base.en with VAD (`qa/asr-final-mp4.txt`): the same words, ending at "calmetre." (28.78 s).<br>Take pass: `qa/asr-takes.txt`. Every take was verbatim on both models after one phoneme fix ("okara") and one rewording of T5. |
| Audio balance (`qa/audio-balance.txt`, `qa/spectrogram.png`) | Median voice-to-background 18.7 dB while speaking. One isolated 50 ms word-edge window is under 6 dB: 23.75 s, the /t/ of "Tofu", at 4.9 dB. Background between lines has a median of −38.5 dBFS. No clipping. No foley sits on a spoken number: the ticks follow "calories" on "each", the clack ends before "ten", and the tick and rope swish land between lines. |
| Visual review | Every 6th frame of the whole video (150 frames) was inspected on sheets. The badge span (frames 204–290) was checked again on the final encode after a fix (issue 6 below). Also: `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png` (frames 0, 40, 46, 76, 100, 104, 110, 164, 216, 250, 284, 336, 370, 400, 436, 452, 458, 464, 506, 531, 590, 612, 642, 684, 696, 706, 712, 780, 818, 899). |
| Facts | USDA SR Legacy FDC 174271 and 172448 (cross-checks 172475, 172446, 172452, 174270), SR28 household weights, Joo et al. 2023 (*Foods* 12:3004), IFT *Food Technology* "How Tofu Is Processed" (2016). See `SOURCES.md`. |

## Issues found and fixed
1. **Topic.** The requested topic was kept: tofu, okara and soy milk were never delivered, and no episode covered how processing keeps or removes nutrients. The angle is equal-calorie household portions plus the straining mechanism. Partial overlaps are disclosed (english-14 edamame, the pomegranate juice line, feedback-05 paneer, english-28's rejected tofu-calcium idea).
2. **Data.** The extractor overwrote kcal with kJ because both share the "Energy" key. Fixed by keying on name plus unit, and the values were re-checked against the SR28 rows. Firm tofu FDC 172448 was used rather than 172475 because its fibre is measured (n = 5) and 172475's is calculated (n = 0). 172475 is kept as a cross-check.
3. **Voice.**
   - Kokoro said "okara" as "a kara". Fixed with a one-word phoneme override.
   - base.en heard "soy milk's" as "Cymilk's". T5 was reworded to "Then the soy milk is curdled: its protein forms curds that are pressed." It is verbatim on both models.
4. **Thumbnail.**
   - The okara bundle read as an onion or garlic bulb in both candidates. In A it was replaced by a soybean holding three fibre ropes in one hand. The first version, with ropes rising from behind the bean's head, also read as an onion top.
   - The tofu holds one rope, which keeps the frame truthful (tofu has about 1 g).
   - A beat B.
5. **Layout.**
   - The payoff ropes from the two characters merged into one bunch. The payoff was rebuilt to mirror the hook: bean on the left with three ropes in its inner hand, tofu on the right with one rope, both on protein-block pedestals of 10 and 11.
   - The strainer-scene jug was drawn blue. It is now a glass jug of cream slurry.
   - The strainer now lifts out of frame during the pan instead of vanishing.
   - The pressed tofu and the press handle overlapped "PRESSED". The tofu was lowered, the handle shortened and the pan reduced from 640 to 600 px.
6. **Accuracy (found while writing the calculations).** The flame badges counted to 98 for soybeans and 99 for tofu, but the computed values are 98.6 and 98.3 kcal. They now count to 99 and 98. Re-rendered, and the span was re-checked frame by frame.
7. **Bounds.** 151 label runs left the safe zone on the first full render.
   - 146 headline runs ("PROTEIN", "FIBRE", "OKARA", "PRESSED") started above y 480 during their pop. The cups and strain-scene headlines moved down 25–30 px.
   - The "1/2 CUP" chip reached x 943 on camera kicks (5 runs). The cups moved inward (300 / 780).
   - Protein towers were restacked into three columns so they stay clear of the headline.
   - Final: 0 runs outside the zones.
8. **Audio.**
   - Five word-edge windows were under 6 dB. The bed was lowered 1.3 dB, the dive and whip whooshes and the pour, creak and CTA swish were shortened or lowered, and the whip and CTA effects moved to their own earlier events. One window is left.
   - The hook's foley was re-planned for the new frame zero: bean landings ("patter") and the pop, with no squeeze or pour.

## Remaining limits (honest)
- Values are USDA averages. The boiled-soybean protein and fibre list 0 analytical data points (derived) and the energy is calculated. Tofu varies by brand, coagulant and firmness.
- "About three and a half" rounds 3.44 g. "About a hundred" covers 98.3–98.6 kcal.
- SR Legacy has no fibre value for okara, so the okara's fibre-richness comes from Joo et al. (dry mass), not USDA.
- Some drawings are illustrations: the strainer, curds, mould and press show the filtration route (factories may centrifuge), and the curds are shown only as protein (coagulation also traps oil).
- The blocks and ropes in the cups scene are to scale. The payoff pedestals and the hook's ropes are rounded to whole units.
- Machine checks only: ASR, voice-stem onsets and energy, audio-level analysis, spectrogram, frame sheets and the thumbnail grid comparison. No human watched or listened to the video.
