# 55 — Production 30 s, english-40 (batch 40, 2026-12-16): banana, sliced vs mashed; one medium banana is about 105 kcal either way, mashing changes the texture, not the sugar, fibre or potassium; but a cup of mash holds 225 g vs 150 g for a cup of slices (about 200 vs 135 kcal), "MASHING / ADDS kcal?" (English)

Output: `videos/nutriai/production/30s/2026-12-16-english-40/nutriai-30s-english40-01.mp4` and thumbnail `.../nutriai-30s-english40-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-16, summarised)
- Topic: plain mashed and whole chickpeas from the same batch by equal weight. Separate texture from nutrition, with tactile food characters and the CalMeter CTA.
- Check actual delivered history and substitute a verified same-genre topic if repeated. Preserve the approved app-specific format and feedback.
- Compare two truthful thumbnails at 160 px and use the stronger as frame zero: strong focal point, sparse large text. Hook, animated proof, payoff and relevant CTA; English narration and upper safe-area English captions only; original or licensed music below speech.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, captions and audio. Commit and push the MP4 and frame-zero thumbnail on `claude-video/nutriai`, preserving prior outputs.

## Pre-check
- Batch 39 was complete and pushed (`1e39252e`).
- No `2026-12-16*` or english-40 folder existed.

## Topic decision
- **The chickpeas request was replaced as a repeat.**
  - Chickpeas were english-10 (`23`, cooked vs roasted) and Hindi #04 (`17`, cooked chana, cup vs grams). A chickpeas request was already replaced in batch 21 (`36`).
  - Whole vs ground at equal weight was english-06 (`19`, peanuts vs peanut butter, the same 30 g, "Almost a tie"). Mashed vs whole by equal weight is the same comparison: equal weight, so equal numbers.
  - The same food in two forms with the same nutrition was english-37 (`52`, rolled vs instant oats) and english-29 (`44`, frozen vs fresh peas).
- **Replacement:** banana, sliced vs mashed, from one USDA row (SR28 09040, FDC 173944, "Bananas, raw").
  - Equal amount first: one medium banana (118 g) is ≈ 105 kcal sliced or mashed, with the same sugar (14 g), fibre (3.1 g) and potassium (422 mg). This keeps the brief's "separate texture from nutrition".
  - Then the one place texture matters: the same row's household measures are 1 cup mashed = 225 g and 1 cup sliced = 150 g. A cup of mash is 1.5× the banana (≈ 1.9 vs ≈ 1.3 medium bananas), ≈ 200 vs ≈ 135 kcal.
  - Payoff: "So weigh it, or log the cup that matches the texture."
- Same genre: form or texture changes, nutrition per gram does not, and the logging trap is the measure.
- History check: `git grep -i banana` finds only `08-educational-strategy.md` idea 2 (an unproduced "100 g of raw banana" idea). Partial overlaps are disclosed in `SOURCES.md`:
  - english-06 (whole vs ground at equal weight).
  - english-35 (`50`, spinach "6 CUPS = 1 CUP?"), english-12 (`26`, popcorn) and Hindi #04 (cup vs grams).
  - english-37 (same food, two forms).
  - The new part is the combination: equal per banana, but 1.5× per cup because mashing removes the air gaps.

## Thumbnail / frame zero
- **A (winner):** a large, worried banana-slice character in a coral bowl with a fork hovering over it; "MASHING / ADDS kcal?" on a new turquoise lagoon stage.
- **B (rejected):** two bowls on two scales at 118 g, slices and mash; "SLICED OR / MASHED?".
- Why A won:
  - The 160 px measures were nearly equal (mean 0.409 vs 0.411, hook background 0.189 vs 0.188, spread 0.272 vs 0.276, subject band 0.223 vs 0.231).
  - A has one focal point with a face and a threat (the fork). B splits the eye between two small bowls, and its readouts are small at 130 px.
- Both headlines are two short lines at the same size (batch 39 lesson).
- Turquoise is new to the feed (english-32..39: violet, navy, burgundy, amber, raspberry, leaf green, cobalt, ember).
- Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 mean difference 0.000; only rows 486–842 differ).

## Final script (Kokoro blend af_bella 0.7 + am_puck 0.3, speed 0.98; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Does mashing a banana change its calories? |
| T1 | 2.70 s | Gram for gram, no. |
| T2 | 4.30 s | USDA: one medium banana, sliced or mashed, is about a hundred five calories. |
| T3 | 10.35 s | Mashing changes the texture, not the sugar, fibre or potassium. |
| T4 | 15.05 s | But a cup of mash packs about half again as much banana: |
| T5 | 18.30 s | about two hundred calories, versus one thirty-five for a cup of slices. |
| T6 | 23.25 s | So weigh it, or log the cup that matches the texture. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Row:** USDA SR Legacy FDC 173944 / NDB 09040, "Bananas, raw".
  - Per 100 g: 89 kcal (calculated, n 0), sugars 12.23 g (n 8, range 7.51–16.21), fibre 2.6 g (n 13), potassium 358 mg (n 45), protein 1.09 g, fat 0.33 g, carbohydrate 22.84 g, water 74.91 g.
  - Measures: medium (7″ to 7-7/8″) 118 g; 1 cup sliced 150 g; 1 cup mashed 225 g (no data-point counts).
- **Calculations:**
  - Medium banana: 105.0 kcal, sugar 14.4 g, fibre 3.07 g, potassium 422 mg.
  - Cup sliced: 133.5 kcal (1.27 bananas). Cup mashed: 200.25 kcal (1.91 bananas). Ratio 1.50.
  - Energy check: 1.09 × 3.36 + 0.33 × 8.37 + 22.84 × 3.60 = 88.65 kcal.
- **Cross-check:** SR28 ASCII and FDC SR Legacy JSON give the same row.
- **Not claimed:** health effects or a better texture; glycaemic, digestion or satiety differences; ripeness or browning changes; vitamin C (notes only); that every banana, cup or packing matches.

## Engine notes
New pieces on top of the english-22..39 engine (`parts.part.mjs`):
- Characters:
  - A 3/4-view banana slice ("coin"): a cream top with a seed star, a golden band, a face, arms and squish.
  - A mash blob: a lumpy mound with fork grooves and flecks, a face, arms and wobble.
  - Crescent bananas, with optional faces.
- Props:
  - A coral bowl in two layers. The back half of the rim is stroked in `dishBack` and the front half in `dishFront`; stroking the full ellipse in front drew a line across the contents.
  - A fork, slice piles, glass measuring cups in back / clip / front layers with a "1 CUP" mark.
  - Cup fillings: slices with air gaps, or a mash level with a face.
  - Banana-count chips and splats.
- Scenes:
  - Hook: a fork presses the slice twice and it morphs into mash, then a push-in.
  - USDA: bowls drop onto counting scales; one banana pops into slices and the other is squashed into mash, both 118 g.
  - Texture: the fork squishes slices into mash; "SAME INSIDE" chips.
  - Cups: slices with air gaps vs mash, 150 g vs 225 g, ×1.5, banana chips, kcal chips.
  - Payoff: a cup of mash on a scale, "WEIGH IT", then "OR LOG THE CUP" cards with ✓.
  - CTA: slice and mash high-five.
  - Joined by whip, zoom-dive into the mashed bowl, vertical whip, whip, then the square wipe.
- Audio:
  - The bed is transposed down a whole tone, foley seed 40, with a new `squish` foley kind.
  - **Chord crossfades are now normalised by the sum of the envelopes.** The old bed swelled to about double level at each chord change, and that swell made a tight window under a trailing "s".
  - The duck envelope gets a 0.3 s hold.

Lessons:
- **Do not trust base.en word timestamps for caption timing, on takes or on the full mix.** Here they were compressed for whole takes (T4, T5), and four cup-scene lines were up to 0.67 s early while the base.en table showed them in sync.
  - Time and verify every line on the voice stem: pause boundaries from 10 ms RMS, plus small.en on stem cuts (`source/qa_cuts.py`: gap onset plus a ±0.25 s bracket test).
  - For lines with no pause before them, use fine cut scans: the onset is where the previous word stops appearing.
- Measure spoken-number windows the same way before placing foley. A chime placed after "a hundred five" by take timestamps actually sat on "five".
- A bowl or cup drawn in front of its contents must stroke only its front rim half.
- Two labels that swap in the same headline slot need non-overlapping fade windows. Scan headline-zone label pairs for overlap automatically.
- Text on a prop that falls into frame must stay hidden until the prop lands, or the text log shows it far outside the safe zone.
