# 41 — Production 30 s, english-26 (batch 26, 2026-11-29): mushrooms and UV light, "MUSHROOMS SUNBATHE?" (English)

Output: `videos/nutriai/production/30s/2026-11-29-english-26/nutriai-30s-english26-01.mp4` and thumbnail `.../nutriai-30s-english26-thumbnail.png`. QA + hashes: `.../QA.md`. Sources: `.../SOURCES.md` (+ `research/`). Publishing caption: `.../publishing-caption.txt`. Rules: `25-feedback-rules-2026-11-11.md` (incl. the 2026-11-19 addendum) + `34-continuation-2026-11-18.md`.

## Brief (as received 2026-11-29, summarised)
Topic "Why a handful of raisins packs more sugar than the same weight of grapes": playful tactile fruit characters, water leaving during drying, verified per-100 g figures, concentration vs added sugar, CalMeter branding and CTA. Produce one new episode in the batch 26 directory; preserve all earlier work incl. batch 25; verify no batch 26 duplicate exists. Read the actual delivered history and current notes first; if covered, choose a substantially different question in the genre and record why. Latest visual style, branding and feedback; primary sources; strong truthful first frame; one question and a tangible mechanism; minimal large text; upper safe-zone English captions; English voice over original music; hook 0–3 s, proof through 21 s, payoff by 27 s, brief CTA; real 30.000 s 1080×1920 H.264/yuv420p + AAC; thumbnail and source/QA notes; check disk early; push; no Blender, paid APIs or social publishing.

## Pre-check
Remote `claude-video/nutriai` at `1ab1cc4` (english-25 complete and pushed; nothing unfinished in the tree); no `2026-11-29*` / `english-26` folder locally or on the remote; disk 22 GB free (no cleanup needed).

## Topic decision
- Raisins vs grapes is english-08 exactly (same 30 g, drying concentrates sugar); raisins returned in english-17; water-loss concentration also carried english-10 and english-13.
- Batch 25's actual subject: apple peel fibre (barbershop, kitchen; peeling removes a fibre-rich layer).
- Chosen: **mushrooms and UV light → vitamin D** — never covered. New core question (why would a mushroom sunbathe?), new mechanism (light changes a food's vitamin content; equal-weight comparison of regular vs UV-exposed portabella), new setting (beach → UV studio → gut wall → picnic).

## Design
1. Hook (frame 0 = thumbnail): a beach; a portabella in sunglasses relaxes on a towel, a pale friend hides under a parasol; "MUSHROOMS SUNBATHE?". "It's not for the tan." → the shades go up, a head shake.
2. "UV light boosts its vitamin D" → violet UV beams hit the cap; golden vitamin-D tokens burst out.
3. Whip to a UV studio: two portabellas on "100 g" plates; regular = a 0.3-token sliver under a magnifier ("0.3 µg"); the UV lamp flickers on, 28 tokens stack into a tower ("28 µg"); "≈100×".
4. Dive into the tower: tokens dock above gates in the gut wall, spin, the gates open, calcium crystals pass into the blood ("ABSORB CALCIUM").
5. Sunburst wipe to a picnic: one portabella with an "84 g" flag inside a sun ring that fills a lap and 19 % more ("OVER 100% OF A DAY").
6. CTA: a sun rises and floods the frame; the mascot waves in shades; CalMeter seal + white wordmark.

## Final script (Kokoro Meshline blend; CTA = cached english-22/24/25 take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Why would a mushroom sunbathe? It's not for the tan. |
| T1 | 3.35 s | UV light boosts its vitamin D. |
| T2 | 5.80 s | A hundred grams of regular portabella has almost none. (one-word phoneme fix: pˌɔːɹtəbˈɛlə) |
| T3 | 9.70 s | After UV light, the same hundred grams has about twenty-eight micrograms. |
| T4 | 14.75 s | That's nearly a hundred times more. |
| T5 | 16.85 s | And vitamin D helps your body absorb calcium. |
| T6 | 20.50 s | So one UV-exposed portabella cap gives more than a day's vitamin D. (same phoneme fix) |
| T9 | 27.10 s | Track your nutrition with CalMeter. |

## Facts
USDA SR Legacy FDC 169255 portabella raw: vitamin D 0.3 µg / 100 g; FDC 170143 portabella exposed to UV light, raw: 28.4 µg (n = 13; wide range); ratio 94.7; one cap 84 g → 23.9 µg = 119 % of the 20 µg US DV (21 CFR 101.9, eCFR 2026-11-25). Cross-checks: white 0.2 → 26.2 µg, crimini 0.1 → 31.9 µg. MedlinePlus Vitamin D (review 1/21/2025): "Vitamin D helps the body absorb calcium"; "Some mushrooms you buy in the store have higher vitamin D content because they have been exposed to ultraviolet light." NIH ODS pages were blocked to automated requests and are not used.

## Engine notes
Same engine as english-22..25 plus: the portabella mascot (domed cap with gills, face on the stem, sunglasses that lift, relax pose, UV rim light, golden glow), a drawn "D" glyph (not logged text), vitamin-D tokens (stack view with fractional wedges; face-on spinning coins), violet zig-zag UV beams, a UV lamp with a light cone, a magnifier, a gut wall with sliding gates and calcium crystals, a sun-ring meter, and a sunburst (star) wipe; sunrise CTA. New synthesized foley `buzz` (UV lamp). Bed transposed up a tritone. Lessons: sunglasses slid down a face read as a moustache — lift them instead; an unusual food name may need a one-word phoneme override; check line-2 caption starts inside continuous speech on the voice energy, not take-level ASR.
