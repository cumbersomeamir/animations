# 46 — Production 30 s, english-31 (batch 31, 2026-12-04): lentils + lemon, "ADD A SQUEEZE?" (English)

Output: `videos/nutriai/production/30s/2026-12-04-english-31/nutriai-30s-english31-01.mp4` and thumbnail `.../nutriai-30s-english31-thumbnail.png`. QA + hashes + thumbnail selection: `.../QA.md` (+ `qa/thumbnail-candidates/`). Sources: `.../SOURCES.md` (+ `research/`). Publishing caption: `.../publishing-caption.txt`. Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-04, summarised)
Topic "Why a whole orange and its juice feel different to eat": compare verified portions and fibre with playful tactile citrus characters; cover: an orange split between segments and a glass, "SAME ORANGE?". Check the actual delivered topic history; if repeated, choose an unrelated verified subject in the established app genre. Approved app-specific visuals, current brand, latest feedback, supported CTA; verify all claims. Two visually distinct frame-zero thumbnail candidates chosen at 160 px (immediate legibility, one striking subject, bold contrast, 2–5 word truthful hook), paid off in the opening shot. English narration/captions, safe upper captions, sparse type, meaningful motion, original/licensed music; real 30.000 s 1080×1920 H.264/yuv420p + AAC with first-frame thumbnail, sources and QA; full decode, captions and audio checked; push the exact path; no paid APIs, Blender or social publishing.

## Pre-check
No active render; batch 30 complete and pushed (`d523969`); no batch-31 folder; disk 21 GB free (no cleanup needed).

## Topic decision
- The orange was Hindi-03 (100 g segments: energy, fibre, vitamin C) and whole fruit vs juice fibre was production #03 pomegranate (T4 "Bottled juice is different: it has almost no fibre.") → repeated.
- Batch 30's actual subject: iceberg vs romaine folate.
- Chosen: **lentils + lemon: lentils are full of iron, plant iron is harder to absorb, vitamin C foods increase iron absorption** — iron never a subject; lentils never delivered (requested in batch 27 and replaced); fresh cover (a lemon half squeezing over a lentil bowl, "ADD A SQUEEZE?"). Disclosed overlap: the vitamin-C/iron link was a one-line aside in papaya (`15`, T3) and pineapple (`37`, T4).

## Thumbnail / frame zero
A (winner): lemon half squeezing drops over a lentil bowl on a dark teal sunburst, "ADD A SQUEEZE?"; B (rejected): a lentil lifting an iron barbell on warm orange, "PLANT IRON?". A has the darker field behind the hook (0.39 vs 0.57 luminance at 160 px), wider tonal spread (0.25 vs 0.16) and an action question. Evidence in `qa/thumbnail-candidates/`.

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Lentils are full of iron. So why add a squeeze of lemon? |
| T1 | 3.80 s | One cup of cooked lentils has about six and a half milligrams of iron. |
| T2 | 8.45 s | That's over a third of a day's iron. |
| T5 | 10.55 s | Your body uses iron to make hemoglobin, which carries oxygen in your blood. |
| T3 | 15.60 s | But iron from plants is harder for your body to absorb. |
| T4 | 19.45 s | Foods rich in vitamin C, like lemon or tomatoes, increase iron absorption. |
| T6 | 25.40 s | So give your lentils a squeeze. |
| T9 | 27.20 s | Track your nutrition with CalMeter. |

## Facts
USDA SR Legacy FDC 172421 lentils, cooked, boiled: 3.33 mg iron / 100 g (n 20); 1 cup = 198 g → 6.59 mg ("about six and a half"); US DV 18 mg (eCFR 2026-11-30) → 36.6 % ("over a third"). MedlinePlus Iron: "Your body uses iron to make hemoglobin, a protein in red blood cells. Hemoglobin carries oxygen…"; lentils listed among foods high in iron. MedlinePlus Iron in diet: "Iron from vegetables, fruits, grains, and supplements is harder for the body to absorb." "Foods rich in vitamin C (such as citrus, strawberries, tomatoes, and potatoes) also increase iron absorption."

## Engine notes
Same engine as english-22..30 plus: lentil, lemon-half, lemon and tomato characters; iron nuggets (1 nugget = 1 mg) flying into an 18-socket day card; a blood vessel with red blood cells and docking oxygen bubbles; an absorption wall (nuggets slide back until the vitamin-C partners arrive); a juice-splash blob wipe; a teal circle-wipe CTA with a lentil/lemon high-five; `--thumb --candB` renders the second candidate. Bed transposed up a semitone. Lessons: paint the incoming scene's background under a zoom-dive (a scaled-in scene otherwise leaves stale pixels in the margins); keep CTA foley clear of the brand name; narrow wide kinetic headlines (max 680 px) so camera kicks stay inside x 940.
