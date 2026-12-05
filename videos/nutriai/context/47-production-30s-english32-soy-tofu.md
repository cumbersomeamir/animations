# 47 — Production 30 s, english-32 (batch 32, 2026-12-05): soybeans → tofu, "WHERE'S THE FIBRE?" (English)

Output: `videos/nutriai/production/30s/2026-12-05-english-32/nutriai-30s-english32-01.mp4` and thumbnail `.../nutriai-30s-english32-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-05, summarised)
- Topic: "What happens to protein and fiber when soybeans become tofu", with playful tactile food characters, large labels, accurate portions and the CTA "Track your nutrition with CalMeter."
- Check actual past deliveries and use a materially different verified angle if the topic repeats one.
- Keep the established format and feedback.
- Make two truthful frame-zero thumbnail candidates, compare them at 160 px and pick the clearest (one focal point, visual tension, spare large text). Open the video on that exact frame, then hook, visual proof, payoff and a short CTA.
- English voiceover and captions only, in safe positions; original or licensed music below the narration; purposeful motion.
- Deliverable: 30.000 s, 1080×1920, H.264/yuv420p with AAC. Verify decode, frames, audio and captions. Commit and push the MP4 and first-frame thumbnail at the given path without overwriting earlier outputs.

## Pre-check
- Batch 31 was complete and pushed (`d0e2b13`).
- No batch-32 folder existed.

## Topic decision
- Tofu, okara and soy milk were never delivered, and no episode covered how processing keeps or removes nutrients, so **the requested topic was kept**.
- Angle: equal-calorie household portions (1/3 cup boiled soybeans vs 1/2 cup firm tofu, about 100 kcal each), plus the mechanism (straining out okara removes most of the fibre; curdling and pressing keep the protein).
- Disclosed partial overlaps:
  - english-14 edamame vs peas (`28`): soybeans as a protein source; no processing, no fibre.
  - Pomegranate juice-fibre line (`14`): one line, a different food.
  - feedback-05 paneer (`18`): a dairy curd food.
  - english-28 (`43`): considered tofu calcium and rejected it; calcium is not used here.

## Thumbnail / frame zero
- **A (winner):** a big white tofu block shrugging on a dark indigo stage, holding one short fibre rope with a "?" beside it, next to a soybean proudly holding three ropes; "WHERE'S THE FIBRE?".
- **B (rejected):** an okara cheesecloth bundle wrung over a pot of soy milk on dark brown.
- Why A won: a darker field behind the hook (0.128 vs 0.150 luminance at 160 px), a wider tonal spread in the subject band (0.314 vs 0.283) and an instant truthful 3-vs-1 tension. B's round bundle read as an onion at grid size.
- Evidence: `qa/thumbnail-candidates/`.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Soybeans become tofu. So where does the fibre go? |
| T1 | 3.60 s | A third cup of cooked soybeans and half a cup of firm tofu: about a hundred calories each. |
| T2 | 9.35 s | Protein: about ten grams versus eleven. |
| T3 | 12.15 s | But fibre: about three and a half grams versus one. |
| T4 | 15.45 s | Making tofu strains out okara, the fibre-rich bean pulp. (phoneme override for "okara") |
| T5 | 19.40 s | Then the soy milk is curdled: its protein forms curds that are pressed. |
| T6 | 23.75 s | Tofu keeps the protein. The whole bean keeps the fibre. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Soybeans:** USDA SR Legacy FDC 174271, mature, boiled. Per 100 g: 172 kcal, 18.21 g protein, 6.0 g fibre (both n 0, derived). 1 cup = 172 g, so 1/3 cup = 57.3 g gives 98.6 kcal, 10.4 g protein and 3.44 g fibre.
- **Tofu:** FDC 172448, firm, nigari. Per 100 g: 78 kcal, 9.04 g protein (n 4), 0.9 g fibre (n 5). 1/2 cup = 126 g gives 98.3 kcal, 11.4 g protein and 1.13 g fibre.
- **Process:** Joo, Kerr & Cavender 2023 (*Foods* 12:3004): the slurry is "separated into the okara (residue) and the soymilk (filtrate) by filtration"; okara is "rich in fiber" (52.8–58.1 % of dry mass); tofu is about 53.9 % protein and 5.4 % fibre of dry mass. IFT *Food Technology* (McHugh, 2016): okara is separated by "centrifugation and/or filtration"; coagulation's "purpose is to coagulate the protein and oil in the soy milk"; "the soy curd is pressed".

## Engine notes
New pieces on top of the english-22..31 engine:
- Characters: a soybean (with an `o.reach` option for arm span) and a firm-tofu cube.
- Fibre and protein units: braided fibre ropes (1 rope = 1 g) and violet protein blocks (1 block = 1 g).
- Props and scenes:
  - Glass measuring cups with fill marks, and counting flame badges.
  - A strainer scene: a glass jug of slurry, a cloth-lined strainer with an okara heap, and soy milk draining into a glass bowl.
  - A camera pan, during which the strainer lifts out of frame.
  - Coagulant drops, curds clumping, and a mould and press with whey droplets.
  - A payoff with block pedestals, and a tofu/soybean high-five in the CTA.
- `render.mjs` is assembled from `render.head.mjs` + `parts.part.mjs` + `scenes.part.mjs` by `assemble.py`.
- The bed is transposed down a whole tone and sits 1.3 dB under english-31.

Lessons:
- Check every on-screen number against the calculation file before the final render. The badges first counted to 98/99, the wrong way round.
- A round white cloth bundle with green sticks reads as an onion at phone size, and so do ropes rising behind a round character's head. Put held items in a hand, off the silhouette.
- Mirror the hook's character layout in the payoff.
- Keep pop-in headlines at least 25 px below y 480 because of back-ease overshoot.
- small.en can hallucinate a sentence over a music-only tail. Confirm on the voice stem or on audio cut to the narration's end.
