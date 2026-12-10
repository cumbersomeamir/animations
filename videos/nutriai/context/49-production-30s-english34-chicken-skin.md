# 49 — Production 30 s, english-34 (batch 34, 2026-12-09): roasted chicken breast, skin on vs skin off, "SKIN ON / OR OFF?" (English)

Output: `videos/nutriai/production/30s/2026-12-09-english-34/nutriai-30s-english34-01.mp4` and thumbnail `.../nutriai-30s-english34-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-09, summarised)
- Topic: fresh grapes versus raisins by equal weight and typical portions, animating the water leaving, with playful food characters and the CTA "Track your nutrition with CalMeter."
- Check the branch history for repeats; keep the approved app-specific format and feedback.
- Compare two truthful thumbnails at 160 px and use the winner as frame zero. Then a striking hook, visual proof, payoff and a short, accurate app CTA.
- English narration and upper captions; original or licensed music.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, audio, captions and representative frames. Commit and push the MP4 and thumbnail, preserving earlier outputs.

## Pre-check
- Batch 33 was complete and pushed (`0e556fc3`); the working tree was clean.
- No `2026-12-09*` or english-34 folder existed.

## Topic decision
- **The grapes vs raisins request was replaced as a repeat.**
  - english-08 (`21`) was raisins vs grapes at the same 30 g, with a grape cutaway losing its water as it dries.
  - The same water-leaving concentration mechanism drove english-10 (roasted chickpeas) and english-17 (`31`, watermelon vs raisins).
  - english-26 had already replaced an earlier raisins-vs-grapes request; english-28 and english-33 replaced strained-yogurt requests for the same water-removal reason.
- **Replacement:** roasted chicken breast, skin on vs skin off, fat and calories per 100 g and per USDA half breast. Same genre and brief structure (equal weight, then a typical portion, then something leaving), with a new food group (poultry) and a new mechanism (the fat sits in the skin; no water loss).
- A search of every context note and production folder found no earlier chicken, poultry or turkey.
- Partial overlap disclosed: english-25 also removed an outer layer (apple peel), but for fibre, in a fruit.

## Thumbnail / frame zero
- **A (winner):** one big roast breast on a burgundy roast-house stage, lifting the corner of its golden skin, with fat drips under it; "SKIN ON / OR OFF?".
- **B (rejected):** a skin-on and a skinless breast side by side under fat-cube stacks to scale (7.8 vs 3.6 g per 100 g); "WHICH / BREAST?". Two small subjects; the cubes read as a small bar chart at feed size, and the headline needs the narration.
- Why A won: one focal point (the half-lifted skin) and an immediate on/off tension. At 160 px its overall tonal spread is 0.303 vs 0.289, the subject fills about half the frame, and the burgundy stands apart from the navy/indigo neighbours (english-29..33). B has more local contrast in the subject band (0.330 vs 0.308).
- Evidence: `qa/thumbnail-candidates/` (`phone-grid-compare.png`, `measures.txt`, `candidate-B.png`). `source/qa_thumbs.py` now excludes the current episode from the feed neighbours.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Same chicken breast. Skin on, or skin off? |
| T1 | 4.20 s | Gram for gram, skin on has more than twice the fat. |
| T2 | 8.30 s | A half breast, with skin: about one hundred ninety calories. ("Half a breast" was heard as "abreast" by both ASR models.) |
| T3 | 12.40 s | Skin off: about one hundred forty. |
| T4 | 15.20 s | The skin is just twelve grams, but carries over half the fat. |
| T5 | 19.30 s | Protein? Almost the same. |
| T6 | 21.70 s | Keep it for flavour, or peel it and save about fifty calories. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Meat and skin, roasted:** USDA SR Legacy FDC 171075 / NDB 05060. Per 100 g: fat 7.78 g, protein 29.80 g (n 16), 197 kcal (calculated). ½ breast, bone removed = 98 g → 193.1 kcal, 7.62 g fat.
- **Meat only, roasted:** FDC 171477 / NDB 05064. Per 100 g: fat 3.57 g, protein 31.02 g (n 16), 165 kcal. ½ breast, bone and skin removed = 86 g → 141.9 kcal, 3.07 g fat. Refuse 19 % bone, 9 % skin.
- **Comparison:** fat ratio per 100 g 2.18× ("OVER 2×"); skin = 98 − 86 = 12 g (12.2 % of the half breast) carrying 4.55 of 7.62 g fat (59.7 %, "OVER ½"); saving 51.2 kcal ("≈ 50").
- **Cross-checks:** skin only, roasted (FDC 171055: 454 kcal, 40.68 g fat) gives 54.5 kcal / 4.88 g for 12 g; recombination gives 197.1 kcal / 7.69 g fat; the refuse-based fat share is 58.1 %.
- **MedlinePlus** "Facts about saturated fats" (000838, reviewed 4/30/2026) lists chicken with skin among fatty meats and suggests skinless chicken: context only, nothing spoken. No health claim is made.
- Protein "almost the same" is per 100 g (29.8 vs 31.0 g); per half breast it is 29.2 vs 26.7 g.

## Engine notes
New pieces on top of the english-22..33 engine:
- Characters: a roast chicken-breast fillet (teardrop shape with fibre strokes) with a separate scalloped skin cap (bumps, gloss, a pale fat layer underneath). The skin can be lifted, peeled about a right-hand pivot, held by an outward-bent arm, tossed, and becomes its own small character on a scale.
- Props: a hen's-head pick flag, rosemary and lemon garnish, plates, flame calorie badges, fat boxes (1 cube = 1 g, two per row, the last clipped), protein bars (11.5 px per g).
- Scenes: hook, gram for gram, half breast (peel), the skin, protein, payoff, CTA (two breasts high-five). Joined by whip, vertical whip, whip, vertical whip, whip, then the rotating square wipe.
- `render.mjs` is assembled from `render.head.mjs` + `parts.part.mjs` + `scenes.part.mjs` by `assemble.py`, with the english-31 tail.
- The bed is transposed up a whole tone, foley seed 34.

Lessons:
- "Half a breast" is transcribed as "abreast"; "A half breast" is safe. Test numeric and food phrases on both ASR models before rendering.
- A round cap over a striped base reads as a bread bun. A food that is mostly a shape needs a defining silhouette plus small identifying props (flag, garnish).
- Pop overshoot plus a camera kick pushes wide kinetic labels past x 940: cap kinetic label widths (maxW 680) and leave 30–40 px above the 1450 line for scale readouts under end-of-scene zooms.
- Keep a scale or counter blank until its value is spoken; never show "0 g" for an object sitting on a scale.
- Exclude the current episode from the thumbnail feed comparison.
