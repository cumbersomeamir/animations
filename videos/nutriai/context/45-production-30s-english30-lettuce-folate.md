# 45 — Production 30 s, english-30 (batch 30, 2026-12-03): iceberg vs romaine, "JUST WATER?" (English)

Output: `videos/nutriai/production/30s/2026-12-03-english-30/nutriai-30s-english30-01.mp4` and thumbnail `.../nutriai-30s-english30-thumbnail.png`. QA + hashes + thumbnail selection: `.../QA.md` (+ `qa/thumbnail-candidates/`). Sources: `.../SOURCES.md` (+ `research/`). Publishing caption: `.../publishing-caption.txt`. Rules: `25-feedback-rules-2026-11-11.md` (incl. the 2026-11-19 addendum) + `34-continuation-2026-11-18.md`.

## Brief (as received 2026-12-03, summarised)
Topic "Why toasted bread weighs less than the same slice before toasting": track water vs calories with verified numbers and playful bread characters; thumbnail: toast on a giant scale, "WHERE DID IT GO?". Verify actual topic history and primary sources; if repeated, choose a substantially different subject in the approved genre with a fresh truthful cover. Two distinct frame-zero thumbnail candidates compared at 160 px; one dominant subject, bold silhouette, high contrast, very large 2–5 word hook, immediate payoff in the opening scene. Approved visuals, branding, feedback, English VO and captions, original music, safe text placement, purposeful motion, brief CTA; real 30.000 s 1080×1920 H.264/yuv420p + AAC; full decode and QA; thumbnail and source notes; push; no paid APIs, Blender or social publishing.

## Pre-check
No active render; batch 29 complete and pushed (`a0c2ae4`); no batch-30 folder; disk 21 GB free (no cleanup needed).

## Topic decision
- Toasting = water leaving the slice (weight down, energy unchanged, per-100 g up): the mechanism of english-08 (raisins), english-10 (roasted chickpeas), english-13 (rice, same portion before/after) and english-17 (watermelon vs raisins); bread was english-27 (sodium).
- Batch 29's actual subject: frozen peas (sugar → starch, blanching).
- Chosen: **iceberg vs romaine: both ~95–96 % water, romaine has almost 5× the folate** — folate never covered; lettuce never covered; new mechanism (equal water, unequal nutrients in the last few percent); fresh cover (iceberg lettuce floating like an iceberg, "JUST WATER?").

## Thumbnail / frame zero
A (winner): iceberg lettuce floating like an iceberg on deep navy, tip above the waterline, bulk below, rim-lit; B (rejected): lettuce inside a giant water drop on teal. A has the darker field behind the hook (0.40 vs 0.60 luminance at 160 px), wider tonal spread and the stronger concept. Evidence in `qa/thumbnail-candidates/`.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Iceberg lettuce: is it just water? |
| T1 | 2.70 s | Almost. It's ninety-six percent water. |
| T2 | 5.30 s | But romaine is ninety-five percent water too. |
| T3 | 8.30 s | The difference hides in the last few percent: romaine has almost five times the folate. (phoneme fix: fˈoʊlˌeɪt) |
| T4 | 14.00 s | Folate is a B vitamin that helps your body make new cells. (same fix) |
| T5 | 18.20 s | A hundred grams of romaine gives about a third of a day's folate; iceberg, under a tenth. (same fix) |
| T6 | 24.20 s | Same water, very different leaf. |
| T9 | 26.60 s | Track your nutrition with CalMeter. |

## Facts
USDA SR Legacy FDC 169247 romaine raw: 94.61 g water, 136 µg DFE folate / 100 g; FDC 169248 iceberg raw: 95.64 g water, 29 µg DFE; ratio 4.7; US DV 400 µg DFE (eCFR 2026-11-30) → 34 % vs 7 %. MedlinePlus: "Folic acid is a B vitamin. It helps the body make healthy new cells."

## Engine notes
Same engine as english-22..29 plus: iceberg (round crinkly head) and romaine (tall ribbed head) characters, both with a water-gauge fill; a sea with light rays, bubbles and a waterline; folate gems (1 gem = 10 µg); a dividing cell; day ring gauges; a rising-sea CTA; `--thumb --candB` renders the second candidate. Bed transposed up a minor third. Lessons: Kokoro's default "folate" (FAH-late) is misheard; keep a single pronunciation across all lines; check the frame-0 subject at 160 px for a dim submerged mass.
