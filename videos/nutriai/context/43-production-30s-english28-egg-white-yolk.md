# 43 — Production 30 s, english-28 (batch 28, 2026-12-01): egg white vs yolk protein, "WHITE OR YOLK?" (English)

Output: `videos/nutriai/production/30s/2026-12-01-english-28/nutriai-30s-english28-01.mp4` and thumbnail `.../nutriai-30s-english28-thumbnail.png`. QA + hashes: `.../QA.md`. Sources: `.../SOURCES.md` (+ `research/`). Publishing caption: `.../publishing-caption.txt`. Rules: `25-feedback-rules-2026-11-11.md` (incl. the 2026-11-19 addendum) + `34-continuation-2026-11-18.md`.

## Brief (as received 2026-12-01, summarised)
Topic "Why Greek yogurt can have more protein per spoon": playful yogurt characters, whey draining away, actual equal-weight figures, variation by brand and method, CalMeter branding. Exactly one new episode; preserve earlier work; finish any active render first and keep batches separate. If repeated, use a substantially different verified topic in the same genre. Approved visual format, latest branding and feedback; truthful striking first frame; immediate hook; one tangible visual mechanism; sparse large text; depth and motion; upper safe-zone English captions; English narration; original music; brief supported CTA; real 30.000 s 1080×1920 H.264/yuv420p + AAC; thumbnail and source notes; check disk early; full-decode the final file; push the exact output path; no Blender, paid APIs or social publishing.

## Pre-check
No render/FFmpeg/TTS/ASR process running; batch 27 complete and pushed (`1a5fd90`); no batch-28 folder; disk 21–22 GB free (no cleanup needed).

## Topic decision
- Greek yogurt = straining off whey concentrates protein per gram: the liquid-removal concentration of english-08 (raisins), english-10 (roasted chickpeas) and english-17, and the curd-and-whey protein of feedback-05 (paneer).
- Batch 27's actual subject: bread vs chips sodium.
- Also considered and rejected: red vs green bell pepper (USDA red-pepper vitamin C has n = 4 with a 1–210 mg range), tofu calcium by coagulant (key values calculated, n = 0, and confounded by firmness).
- Chosen: **egg white vs yolk protein** — keeps the brief's protein and per-spoon vs portion idea with a new mechanism (one food, two parts of different size and density: per gram the yolk wins, per egg the white wins). Egg appeared only in english-07 (frying oil), never the white/yolk split.

## Design
1. Hook (frame 0 = thumbnail): a breakfast nook; a cracked-hairline egg in an egg cup between two bowls; "WHITE OR YOLK?". The egg rocks and glances at each bowl.
2. "Let's split one" → a spoon taps; the shell cracks, Yolk drops into the left bowl, White slides into the right.
3. Whip to a protein race per 100 g (1 block = 1 g): Yolk crowned; 16 blocks vs 11 ("16 g", "11 g").
4. Vertical whip to a halved egg (twice as much white), then a balance: White 33 g outweighs Yolk 17 g ("2× THE WHITE").
5. Whip to the race per egg: 3.6 vs 2.7 blocks ("3.6 g", "2.7 g"); the crown jumps to White.
6. Vertical whip to two answers (PER GRAM: Yolk / PER EGG: White), then a log notebook: a pencil ticks the whole egg ("LOG WHAT YOU EAT").
7. CTA: sunny circle wipe; Yolk and White high-five; CalMeter seal + white wordmark.

## Final script (Kokoro Meshline blend; CTA = cached english-22/24–27 take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Egg white or yolk: which one has more protein? |
| T1 | 3.35 s | Let's split one. |
| T2 | 5.00 s | Gram for gram, the yolk wins: about sixteen grams per hundred, versus eleven. |
| T3 | 11.00 s | But a large egg holds about twice as much white as yolk. |
| T4 | 15.00 s | So per egg, the white gives about three and a half grams, the yolk under three. |
| T5 | 20.30 s | Same egg, two answers. Log the part you actually eat. |
| T9 | 26.00 s | Track your nutrition with CalMeter. |

## Facts
USDA SR Legacy FDC 172184 egg yolk raw: 15.86 g protein / 100 g (n = 12); FDC 172183 egg white raw: 10.90 g (n = 12); large egg = 33 g white + 17 g yolk → 3.60 g vs 2.70 g (sum 6.3 g = FDC 171287 whole egg 50 g × 12.56 %).

## Engine notes
Same engine as english-22..27 plus: whole-egg mascot (crack line, top half lifting), Yolk (glossy sphere) and White (wobbling translucent blob) characters with crowns, to-scale protein blocks with part-blocks, glass cups, an egg cutaway, the balance (from english-27), a log notebook with a pencil tick; whips alternating horizontal and vertical; sunny circle-wipe CTA. CTA voice moved to 26.0 s (narration ends 23.5 s). Bed transposed down a tritone and 1 dB quieter. Lesson: a decorative highlight drawn after a character can land on it when the character is enlarged; check frame 0 at full size.
