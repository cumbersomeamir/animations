# 52 — Production 30 s, english-37 (batch 37, 2026-12-13): oats, rolled vs plain instant, about the same protein and fibre per 40 g dry; the sugar in a flavoured packet, "SAME / OAT?" (English)

Output: `videos/nutriai/production/30s/2026-12-13-english-37/nutriai-30s-english37-01.mp4` and thumbnail `.../nutriai-30s-english37-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-13, summarised)
- Topic: why frozen peas and fresh peas can have similar protein and fibre, using comparable plain portions, verified data and tactile food characters. CTA "Track your nutrition with CalMeter."
- Check the delivered episode history and substitute a substantially different, verified same-genre subject if it repeats one. Keep the approved creative format and feedback.
- Compare two truthful thumbnail options at 160 px and use the clearer as frame zero: one strong focal point, visual tension, minimal large text. Hook, animated proof, useful payoff, short app CTA; English narration and upper safe-area English captions; original or licensed music below speech.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the MP4 and frame-zero thumbnail on `claude-video/nutriai`, keeping previous outputs.

## Pre-check
- Batch 36 was complete and pushed (`3064e8e0`); the working tree was clean.
- No `2026-12-13*` or english-37 folder existed.

## Topic decision
- **The peas request was replaced as a repeat.**
  - english-29 (`44`) was frozen vs fresh peas, "FROZEN BUT SWEET?". Its narration already said "Nutrition barely changes: about eighty calories per hundred grams, frozen or fresh."
  - english-14 (`28`) was green peas vs edamame, with protein per 100 g as a central number.
- **Replacement:** oats, rolled vs plain instant.
  - Per 40 g dry, USDA lists about 5 g of protein (5.26 vs 4.77) and 4 g of fibre (4.04 vs 4.00) in each.
  - Instant is the same oat, steamed longer and rolled thinner, so it cooks in 1–2 minutes.
  - The catch is flavoured packets: a 43 g maple and brown sugar packet has about 13 g of sugar (12.9), while plain oats have under 1 g.
- Same genre (two forms of one food compared per comparable plain portion), with a new food, a new mechanism (processing) and a new payoff (added sugar, not protein or fibre, is the real difference).
- Oats were never delivered. They appear only as idea 6 in `08-educational-strategy.md` and as the cancelled 2026-11-02 oats round, which was never published; nothing from it is used.

## Thumbnail / frame zero
- **A (winner):** one oat flake with a worried face, pressed flat under a big steel roller on a leaf-green stage; "SAME / OAT?".
- **B (rejected):** a thick and a thin flake flexing across a lightning bolt; "THICK / OR THIN?". The thickness difference does not read at 160 px, and two subjects split the focus.
- Why A won: one strong focal point with tension, plus a truthful open question. B measured slightly higher at 160 px (spread 0.285 vs 0.269; subject band 0.286 vs 0.258) because it has two subjects; the background behind the headline was equal (0.243). The choice is recorded in `qa/thumbnail-candidates/measures.txt`.
- Leaf green is new to the feed (english-29..36: navy, navy, teal, violet, navy, burgundy, amber, raspberry).
- Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 mean difference 0.000).

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Rolled oats or instant: which packs more protein and fibre? |
| T1 | 4.15 s | It's nearly a tie. |
| T2 | 5.65 s | Per forty grams dry, USDA lists about five grams of protein and four of fibre in each. |
| T3 | 12.55 s | Same oat. Instant is steamed longer and rolled thinner, so it cooks in a minute or two. |
| T4 | 18.20 s | The catch: flavoured packets. A maple one has about thirteen grams of sugar. |
| T5 | 23.45 s | Plain oats? Under one. |
| T6 | 25.30 s | Pick your speed, and keep it plain. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Rolled oats:** USDA SR Legacy FDC 173904 / NDB 08120, "Cereals, oats, regular and quick, not fortified, dry" (common name "oatmeal, old-fashioned oats, rolled oats"). Per 100 g: protein 13.15 g, fibre 10.1 g, sugars 0.99 g, sodium 6 mg; 1 cup = 81 g.
- **Plain instant:** FDC 171661 / NDB 08122, "Cereals, oats, instant, fortified, plain, dry". Per 100 g: protein 11.92 g, fibre 10.0 g, sugars 1.50 g, sodium 220 mg; 1 packet = 28 g.
- **Flavoured packet:** FDC 173907 / NDB 08130, a branded instant oatmeal, maple and brown sugar, dry. Sugars 30.02 g per 100 g; 1 packet = 43 g → 12.9 g. No brand is named on screen or in the caption.
- **Per 40 g dry:** protein 5.26 vs 4.77 g, fibre 4.04 vs 4.00 g, sugars 0.40 vs 0.60 g; a plain 28 g packet has 0.42 g of sugar.
- **Processing and cook time:** Harvard Nutrition Source, "Oats" (sha256 of the fetched page recorded). Rolled: steamed, rolled and flattened, dried. Quick or instant: steamed longer and rolled thinner, absorbs water easily. Instant takes 1–2 minutes. Many instant brands come sweetened or flavoured.
- Not used: a Whole Grains Council page (404).
- Not claimed:
  - That the two are identical (fortification, sodium, blood-sugar effects).
  - Any health or glycemic effect.
  - Brands, or that every flavoured packet has 13 g.
  - Steel-cut oats, cooked weights, calories.

## Engine notes
New pieces on top of the english-22..36 engine:
- Characters:
  - An oat flake: a lumpy oval with a stacked rim for thickness (rolled 0.15, instant 0.03 of its size), rolling ridges, bran specks, face and arms, and a squish for being pressed.
  - Mini flakes for bowl mounds.
  - A groat (whole kernel) with a crease and face.
- Props:
  - A horizontal press roller with yoke.
  - End-on roller pairs with an adjustable nip.
  - Ceramic bowls with a blue band and an `inner` callback for a character seated inside.
  - Gram blocks (1 block = 1 g, with protein and fibre glyphs).
  - A kraft packet with a maple-leaf mark and a tear strip; a sugar heap and stream.
  - A stopwatch; steam clouds.
  - `scaleText` for decimal scale readouts.
- Scenes: hook (press roller), USDA (bowls on scales, gram blocks), mill (steam, timer rings, roller pairs), catch (packet pours sugar), payoff (two bowls, stopwatch), CTA (thick and thin flakes high-five). Joined by whip, zoom-dive, vertical whip and whip, then the square wipe.
- `render.mjs` is assembled from `render.head.mjs` + `parts.part.mjs` + `scenes.part.mjs` by `assemble.py`, with the english-31 tail.
- The bed is transposed down a major third, foley seed 37. No new foley kinds.

Lessons:
- `pileSpots` stacks leftover items into single-file towers once its rows shrink to one. For mounds, scatter items under a parabolic dome.
- Keep name labels and chips at x ≤ 760 (right column) and cap wide headlines at 720 px, or the kinetic overshoot leaves the 100–940 zone. Keep readouts above y 1450.
- Start the landing curve 12 frames before the sound event so the impact lands on the thud.
- Check every foley event against the take word timestamps, not only the numbers. Short weak words ("or") are the easiest to lose.
- small.en can hallucinate a closing sentence over a music-only tail. Keep the 29.2 s cut check, and test a disputed word on a short excerpt before blaming the mix.
