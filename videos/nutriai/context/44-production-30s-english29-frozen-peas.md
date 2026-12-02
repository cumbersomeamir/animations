# 44 — Production 30 s, english-29 (batch 29, 2026-12-02): why frozen peas can stay sweet, "FROZEN BUT SWEET?" (English)

Output: `videos/nutriai/production/30s/2026-12-02-english-29/nutriai-30s-english29-01.mp4` and thumbnail `.../nutriai-30s-english29-thumbnail.png`. QA + hashes + thumbnail selection: `.../QA.md` (+ `qa/thumbnail-candidates/`). Sources: `.../SOURCES.md` (+ `research/`). Publishing caption: `.../publishing-caption.txt`. Rules: `25-feedback-rules-2026-11-11.md` (incl. the 2026-11-19 addendum) + `34-continuation-2026-11-18.md`.

## Brief (as received 2026-12-02, summarised)
Topic "Why frozen peas can stay sweet": verified evidence on freezing and quality; distinguish nutrition from taste; tactile characters; CalMeter branding. Thumbnail and frame zero: two vivid pea pods, one in a crystal of ice, "FROZEN BUT SWEET?"; deliberate art direction (one dominant subject, bold silhouette, tonal separation, strong depth, restrained palette, a very large 2–5 word hook readable at 160 px); make two frame-zero candidates, compare at phone-grid size, export only the winner; the opening must pay off the thumbnail. If repeated, choose a materially different subject with a fresh thumbnail. Existing style, branding, sparse upper safe-zone English captions, English VO, original music, app CTA; one visual idea per shot; hook 0–3 s, proof by 21 s, payoff by 27 s; primary sources; real 30.000 s 1080×1920 H.264/yuv420p + AAC; full decode; check captions, cuts, thumbnail and audio; push MP4 + thumbnail; no paid APIs, Blender or social publishing.

## Pre-check
No active render; batch 28 complete and pushed (`6bd11b0`); no batch-29 folder; disk 21 GB free (no cleanup needed).

## Topic decision
Peas appeared only in english-14 (edamame vs peas: protein/fat per 100 g). Sugar-to-starch after picking, blanching, freezing and taste vs nutrition were never covered; different from batch 28 (egg protein). **Requested topic kept.**

## Thumbnail / frame zero
Candidate A (winner): one dominant iced pod on deep navy, warm blurred fresh pod in the lower-left foreground, white/yellow hook. Candidate B (rejected): warm|cold split, two equal pods — competing subjects and a light field behind the white headline at 160 px. Comparison sheet and luminance/subject measures in `qa/thumbnail-candidates/`.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Frozen peas, but still sweet? How? |
| T1 | 2.75 s | It's a race against the clock. |
| T2 | 4.60 s | Once picked, the sugar in a pea starts turning into starch. |
| T3 | 8.30 s | Up to forty percent can change in a few hours, even in the fridge. |
| T4 | 12.60 s | A quick blanch stops the enzymes that steal flavour, and freezing pauses the change. |
| T5 | 18.15 s | Nutrition barely changes: about eighty calories per hundred grams, frozen or fresh. |
| T6 | 24.00 s | Sweetness is about timing. |
| T9 | 26.60 s | Track your nutrition with CalMeter. |

## Facts
Illinois Extension (Peas): sweetness deteriorates rapidly; sugar turns to starch even under refrigeration, as much as 40 % in a few hours. NCHFP (Blanching Vegetables): blanching stops enzyme actions that cause loss of flavour, colour and texture; green peas 1 1/2 min. Rickman, Barrett & Bruhn 2007 (UC Davis): processing arrests respiration. USDA SR Legacy FDC 170419 raw peas 81 kcal / 100 g; FDC 170016 frozen 77 kcal.

## Engine notes
Same engine as english-22..28 plus: pea and pod characters, a faceted ice crystal (tint control, soft sheen), sugar cubes → starch grains, stopwatch, sweetness meter, enzyme "scissor bugs" with a knocked-out state, blanching pot with steam, frost-field particles, frost wipe; `--thumb --candB` renders the second frame-zero candidate. Bed transposed down a semitone. Lessons: compare thumbnail candidates at grid size with neutral neighbours, not full size; a dark field behind white/yellow type wins at 160 px; a hard glint bar reads as a crack — use a soft gradient sheen; canvas blur makes full renders ~4 min.
