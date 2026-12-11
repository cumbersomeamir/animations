# 50 — Production 30 s, english-35 (batch 35, 2026-12-11): spinach raw vs cooked, volume per gram, "6 CUPS / = 1 CUP?" (English)

Output: `videos/nutriai/production/30s/2026-12-11-english-35/nutriai-30s-english35-01.mp4` and thumbnail `.../nutriai-30s-english35-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-11, summarised)
- Topic: how popping changes popcorn volume per gram, with fun food characters and the CTA "Track your nutrition with CalMeter."
- Check the actual delivered history for repeats; replace with a fresh same-genre angle if needed. Keep the approved format and feedback.
- Compare two truthful 160 px cover candidates and use the stronger as frame zero. Immediate hook, visual proof, payoff, short app CTA; English voiceover and upper-safe-area captions; licensed or original music.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, audio and representative frames. Push the MP4 and first-frame thumbnail, keeping all old outputs.

## Pre-check
- Batch 34 was complete and pushed (`ea685873`); the working tree was clean.
- No `2026-12-11*` or english-35 folder existed.

## Topic decision
- **The popcorn request was replaced as a repeat.** english-12 (`26`) was popcorn: a big bowl from small kernels, steam bursting the hull and puffing the starch into foam, and "count the grams, not the size". Batch 23 (`38`) had already refused a popcorn request for the same reason.
- **Replacement:** spinach, raw vs cooked (boiled, drained): six cups raw weigh the same as one cup cooked; per gram the calories are the same; per cup cooked has six times the spinach. Same genre (how preparation changes volume per gram), with the opposite direction (shrinking, not puffing) and a new mechanism (heat makes the leaf cells lose their turgor pressure and trapped air).
- Spinach appeared only as idea 8 in `08` and in research excerpts of english-24/31; it was never a subject.
- Partial overlaps disclosed: the payoff ("a cup is not a cup") is close to english-12's lesson; english-30 was also a leafy green (water and folate).

## Thumbnail / frame zero
- **A (winner):** a level brass top-pan balance on an amber stage: a 3-2-1 pyramid of six cups of raw leaves vs one packed cup of cooked spinach with a face; "6 CUPS / = 1 CUP?".
- **B (rejected):** two identical cups (loose raw vs packed cooked) under flames 7 and 41; "SAME / CUP?". It gives the answer away, and the flame numbers are small at feed size.
- Why A won: one focal point and a truthful contradiction (six vs one, yet level). At 160 px: tonal spread 0.249 vs 0.242; subject-band spread 0.253 vs 0.241. Amber stands apart from the navy, teal and burgundy neighbours; a dark top vignette took the headline background from 0.444 to 0.268.
- Evidence: `qa/thumbnail-candidates/`.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Six cups of raw spinach weigh the same as one cup cooked. |
| T1 | 3.70 s | How does cooking pack it so tight? |
| T2 | 5.80 s | Heat damages the leaf cells. They lose their firm pressure, trapped air escapes, and the leaves go limp. |
| T3 | 12.20 s | Per gram, the calories don't change: twenty-three per hundred grams, raw or cooked. |
| T4 | 17.50 s | But per cup: raw, about seven calories. Cooked, about forty. |
| T5 | 21.65 s | Six times the spinach in the same cup. |
| T6 | 23.95 s | For leafy greens, a cup is not a cup. ("a cup isn't a cup" was heard as "a cup is in a cup" by both ASR models.) |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Spinach, raw:** USDA SR Legacy FDC 168462 / NDB 11457. Per 100 g: 23 kcal (calculated), water 91.40 g. 1 cup = 30 g.
- **Spinach, cooked, boiled, drained, without salt:** FDC 168463 / NDB 11458. Per 100 g: 23 kcal (calculated), water 91.21 g. 1 cup = 180 g.
- **Comparison:** 6 × 30 g = 180 g = 1 cup cooked; per cup 6.9 vs 41.4 kcal (6.0×); per 100 g 23 = 23.
- **Mechanism:** Gonzalez & Barrett 2010, J Food Sci 75(7):R121–R130 (PMC2995313): heat alters plant cell membranes; turgor pressure gives tissue its firmness; heating softens tissue through loss of turgor pressure and purging of occluded air. General plant tissue; no spinach number taken from it.
- Not claimed: a cooking yield (SR28 gives none), vitamin or mineral changes, health effects.

## Engine notes
New pieces on top of the english-22..34 engine:
- Characters: a spinach leaf grown along a bendable midrib (crisp to limp, green to cooked colour, veins, optional face and arms) and a cooked-spinach clump (dark folded heap, sheen, face, arms).
- Props: a glass measuring cup (handle, marks; loose raw leaves with air gaps or packed cooked spinach), a brass top-pan balance with a needle dial, a cup pyramid (3-2-1) with per-cup pop-in, a stock pot with flames and steam.
- An illustrative leaf cross-section: epidermis, palisade and spongy cells with pressure arrows and air pockets; heat makes cells sag and darken, bubbles rise out and the section flattens.
- Scenes: hook (balance), pot (superhook and heat), cutaway, per gram, per cup, payoff (balance again), CTA (leaf and clump high-five). Joined by whip, a new zoom-dive transition, whip, vertical whip, whip, then the square wipe.
- `render.mjs` is assembled from `render.head.mjs` + `parts.part.mjs` + `scenes.part.mjs` by `assemble.py`, with the english-31 tail.
- The bed is transposed down a whole tone, foley seed 35.

Lessons:
- A contraction next to a repeated word ("a cup isn't a cup") is misheard; test negations on both ASR models.
- Labels popping near y 625 at 150–170 px cross y 480 under camera kicks; put large scene labels at y 650.
- A dive transition needs the incoming scene's colour behind it, and scene labels must fade before the camera zooms.
- Keep the area behind a white/yellow headline dark (a top vignette) on warm, bright stages.
- Whisper small.en can invent a closing phrase over a silent tail; keep the 29.2 s cut check and confirm on the voice stem.
