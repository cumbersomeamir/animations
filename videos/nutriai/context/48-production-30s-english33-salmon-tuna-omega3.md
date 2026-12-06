# 48 — Production 30 s, english-33 (batch 33, 2026-12-06): canned pink salmon vs light tuna, omega-3s, "WHICH CAN?" (English)

Output: `videos/nutriai/production/30s/2026-12-06-english-33/nutriai-30s-english33-01.mp4` and thumbnail `.../nutriai-30s-english33-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-06, summarised)
- Topic: plain yogurt versus strained yogurt, showing what drains with the whey and comparing verified protein per 100 g. Tactile playful food characters, large labels, CTA "Track your nutrition with CalMeter."
- Verify against the actual delivery history; replace a repeat with a substantially different verified topic in the same genre. Keep the approved format and feedback.
- Compare two truthful frame-zero thumbnail concepts at 160 px (one focal point, immediate tension, spare large text) and open on the winner. Then hook, build and visual proof, practical payoff, short CTA.
- English voiceover and upper safe-area captions only; original or licensed music below the narration; purposeful motion.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Check decode, frames, audio and captions. Commit and push the MP4 and first-frame thumbnail without overwriting earlier work.

## Pre-check
- Batch 32 was complete and pushed (`71de0d90`).
- No batch-33 folder existed.

## Topic decision
- **The yogurt request was replaced as a repeat.**
  - english-28 (`43`) had already rejected "Greek yogurt can have more protein per spoon" (whey draining). Its reason: straining off whey concentrates protein, which is the liquid-removal concentration of english-08/10/17 and the curd-and-whey protein of feedback-05 paneer.
  - Batch 32 (`47`) showed the same straining mechanism: okara strained out, curds pressed.
- **Replacement:** canned pink salmon vs light tuna canned in water, omega-3s (EPA + DHA) in the same 3 oz (85 g) serving. Same genre (two foods, same portion, one nutrient), with a new food group (fish), a new nutrient (marine omega-3 fats) and a new mechanism (oily vs lean fish).
- A word-boundary search of every context note and production folder found no earlier fish, salmon, tuna or omega-3 content.

## Thumbnail / frame zero
- **A (winner):** nine glowing golden omega-3 drops over a coral "SALMON" can and two over a blue "TUNA" can on a deep-ocean stage; "WHICH CAN?".
- **B (rejected):** the same cans under glass gauge tubes filled to scale; "SAME 3 OZ?". It reads as a bar chart, and the drops can't be counted at feed size.
- Why A won: one focal point (the drop cluster) and an instant, truthful 9-vs-2 tension (computed 9.15 : 1.90). At 160 px its subject band has a wider spread (0.230 vs 0.218); the hook background is equal (0.191 vs 0.190).
- Evidence: `qa/thumbnail-candidates/`. The comparison script is now committed: `source/qa_thumbs.py`.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Two cans of fish, same serving. Which has more omega-threes? |
| T1 | 4.55 s | Canned pink salmon: about nine hundred milligrams. |
| T2 | 7.95 s | Light tuna, in water: about two hundred. (The comma fixed an ASR "tune/tuner".) |
| T3 | 11.30 s | Why? Omega-threes are a type of fat, and salmon is an oily fish. |
| T4 | 15.75 s | This tuna has under a gram of fat. |
| T5 | 18.20 s | Your body needs them from food, to build brain cells. |
| T6 | 21.80 s | For more omega-threes, pick salmon: forty-four more calories. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Canned pink salmon:** USDA SR Legacy FDC 175175 / NDB 15260, drained solids. Per 100 g: EPA 0.334 g and DHA 0.743 g (n 17), fat 5.02 g, 138 kcal. Per 85 g: EPA + DHA 915 mg, fat 4.27 g, 117 kcal.
- **Light tuna, canned in water:** FDC 173709 / NDB 15121, drained solids. Per 100 g: EPA 0.028 g and DHA 0.196 g (n 12), fat 0.96 g, 86 kcal. Per 85 g: 190 mg, 0.82 g, 73 kcal.
- **Comparison:** ratio 4.8 ("NEARLY 5×"); difference +44 kcal.
- **MedlinePlus** "Omega-3 fats - Good for your heart" (reviewed 4/30/2026):
  - Omega-3s are a type of polyunsaturated fat, needed to build brain cells.
  - The body does not make them, so they come from the diet.
  - Salmon is listed among oily fish. The list names albacore, not light tuna, so the video says only "this tuna" is lean.
- The NIH ODS fact sheet blocked automated access (Cloudflare / 403) and is not cited.

## Engine notes
New pieces on top of the english-22..32 engine:
- Characters: a can character (steel body, wrap-around label with the fish name and a face, open top of flaked fish; coral for salmon, blue for tuna).
- Units: a golden omega-3 drop (1 drop = 100 mg EPA + DHA, clipped fractions); a fat box (1 cube = 1 g fat, partial cubes drawn as shorter boxes).
- Props:
  - Wide glass gauge tubes with two drops a row.
  - A salmon piece (white fat lines, glowing oil drops) and a lean light-tuna piece on a cutting board.
  - A brain character with folds and a hungry mouth; golden brain cells; a fork with a salmon flake; flame badges.
- Scenes: five, joined by a whip, a zoom-dive into the salmon can, a whip and a vertical whip.
- `render.mjs` is assembled from `render.head.mjs` + `parts.part.mjs` + `scenes.part.mjs` by `assemble.py`.
- The bed is transposed down a semitone at the same level as english-32 (0.06), with foley seed 33.

Lessons:
- In the SR Legacy bulk JSON, EPA is named "PUFA 2:5 n-3 (EPA)". Search by nutrient number (629), not by name.
- Anchor idle motion to frame 0 (`sin(f·k + φ) − sin(φ)`), or frame 0 drifts off the thumbnail.
- A still beat right after a dive trips the strict freeze scan. Give characters a breathing bob and blinks.
- Gauge drops need about 20 px or more of radius to read on a phone: use two per row in a wider tube.
- When a headline names a sub-type of a nutrient ("EPA + DHA"), say so in SOURCES and keep the broader total as a cross-check.
