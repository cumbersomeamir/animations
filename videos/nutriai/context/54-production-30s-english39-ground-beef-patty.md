# 54 — Production 30 s, english-39 (batch 39, 2026-12-15): ground beef 85/15, a quarter pound raw cooks into an 83 g patty; water cooks off, about a third of the fat drips out; per 100 g the calories rise, per patty they fall; nearly all protein stays, "BURGER / SHRANK?" (English)

Output: `videos/nutriai/production/30s/2026-12-15-english-39/nutriai-30s-english39-01.mp4` and thumbnail `.../nutriai-30s-english39-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-15, summarised)
- Topic: how lentils change in weight as they absorb water during cooking, comparing dry-equivalent portions, with fun tactile characters and the CalMeter CTA.
- Check actual prior deliveries and substitute a verified fresh same-genre angle if needed. Preserve the approved format and feedback.
- Compare two truthful thumbnails at 160 px and use the stronger as frame zero: strong focal point, little text. Immediate hook, animated proof, payoff and relevant app CTA; English voiceover and upper safe-area English captions only; original or licensed music below narration.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the MP4 and first-frame thumbnail on `claude-video/nutriai`, keeping prior deliveries.

## Pre-check
- Batch 38 was complete and pushed (`2e707a23`).
- No `2026-12-15*` or english-39 folder existed.

## Topic decision
- **The lentils request was replaced as a repeat.**
  - english-13 (`27`) was dry vs cooked rice by the same original portion: "water changed the number". Lentils absorbing water is the same mechanism.
  - The same lentils request was already replaced in batch 27 (`42`). The same request type was replaced for pasta (batch 36, `51`) and oats (batch 38, `53`).
  - Lentils were english-31 (`46`, lentils with lemon, iron).
  - The reverse mechanism (water leaving) is grapes vs raisins, english-08 (refused again in batches 26 and 34).
- **Replacement:** ground beef, 85 % lean / 15 % fat, a quarter pound raw (113 g) vs the pan-broiled patty it becomes (83 g, USDA's "yield from 1/4 lb raw meat"). That portion is the raw-weight analogue of a dry-equivalent portion.
  - Water cooks off (74.2 → 50.3 g), and about a third of the fat drips out (16.9 → 11.6 g, 31 %).
  - Per 100 g: 215 → 232 kcal (more). Per patty: ≈ 243 → ≈ 193 kcal (less). Nearly all protein stays (21.0 → 20.4 g, 97 %).
  - Payoff: "Count the raw package, and you also count the fat left in the pan." The ≈ 50 kcal difference is the dripped fat (5.3 g × 9.02) plus a little protein.
- Same genre: cooking changes weight, so the number you log depends on which state you weighed, compared on the same starting portion. The food (beef), the direction (per 100 g up, per portion down) and the payoff are new.
- History check: `git grep` finds no beef, burger, patty, pork, lamb or drippings topic. Partial overlaps are disclosed in `SOURCES.md`: english-34 (chicken skin, another meat and fat) and english-13 (raw vs cooked weight).
- Rejected alternatives: ground turkey (generic cooked portion, almost no fat loss), lamb (rows with n = 0), chicken (english-34). SR28 "yield from" portions exist only for meats.
- **Audience caveat:** the context states no audience or dietary restriction, but the app has Hindi episodes and beef can be sensitive for some viewers. Flagged in the delivery report.

## Thumbnail / frame zero
- **A (winner):** a browned patty character with a worried face sizzling in a cast-iron skillet inside a dashed outline of its raw size, steam rising, fat drops with faces sliding into the drippings; "BURGER / SHRANK?" on a new ember-charcoal stage.
- **B (rejected):** two scales, the raw patty on a tray at 113 g and the cooked patty on a plate at 83 g; "¼ lb IN / 83 g OUT?".
- Why A won: one focal point and about 15 % larger type. B measured higher on tonal spread (0.256 vs 0.223) and subject band (0.244 vs 0.147), but splits the eye between two small scales, and its readouts are barely legible at 130 px.
- The feed check changed A: "WHO SHRANK / MY BURGER?" was the smallest headline in the feed, so it became "BURGER / SHRANK?".
- Ember charcoal is new to the feed (english-31..38: teal, violet, navy, burgundy, amber, raspberry, leaf green, cobalt). Its orange core is nearest english-35's amber, which is not adjacent.
- Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 mean difference 0.000; only rows 478–844 differ).

## Final script (Kokoro blend af_bella 0.7 + am_puck 0.3, speed 0.98; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Where does a quarter of this burger go? |
| T1 | 2.30 s | Into the pan. |
| T2 | 3.80 s | USDA: a quarter pound of raw beef cooks down to about eighty-three grams. |
| T3 | 9.30 s | Water cooks off, and about a third of the fat drips out. |
| T4 | 12.90 s | So per hundred grams, cooked beef lists more calories, |
| T5 | 16.25 s | but the whole patty drops from about two forty to about one ninety. |
| T6 | 20.45 s | Nearly all the protein stays. |
| T7 | 22.65 s | Count the raw package, and you also count the fat left in the pan. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Raw:** USDA SR Legacy FDC 171796 / NDB 23567, "Beef, ground, 85% lean meat / 15% fat, raw". Per 100 g: 215 kcal (calculated), fat 15.00 g (n 72), protein 18.59 g (n 72), water 65.66 g (n 107); 4 oz = 113 g.
- **Pan-broiled patty:** FDC 174033 / NDB 23569. Per 100 g: 232 kcal, fat 14.02 g (n 36), protein 24.62 g (n 36), water 60.61 g; 1 patty (yield from 1/4 lb raw meat) = 83 g (n 18, SD 4.3).
- **Cross-checks:**
  - Broiled patty FDC 174032 / NDB 23568: 77 g, 192.5 kcal.
  - USDA ARS cooking-yields table (2012), medium-fat (12–22 %) pan-broiled patty: yield 73 % (n 4, range 71–76), moisture −20.8 %, fat −6.2 % of raw weight. PDF sha256 saved.
  - SR28 documentation: the study's 112 g patties cooked to 160 °F, no fat added.
- Energy factors (FDC): protein 4.27, fat 9.02 kcal/g.
- Not claimed: all pans, cooking times or brands; drippings being only fat (mostly water); health effects; food-safety temperatures; saturated fat (6.5 → 4.4 g, notes only); other lean ratios (80/20 rows point the same way, notes only).

## Engine notes
New pieces on top of the english-22..38 engine (`parts.part.mjs`):
- Characters:
  - A ground-beef patty, 3/4 view. Raw pink → browned colours via `cook`, a crumbly band, meat strands and fat flecks, a seared rim and sizzle bubbles.
  - A face that straddles the front edge (eye radius 0.05 × width), arms and squish.
  - Fat drops with tiny faces.
- Props:
  - A cast-iron skillet (back and front layers) with a drippings pool and level.
  - A foam meat tray with film and a plain "¼ lb" sticker (no brand).
  - A plate, a dashed size outline of the raw patty, steam puffs, kcal blocks (1 block = 10 kcal) and a curved arrow.
- Scenes:
  - Hook: a patty in a skillet inside its raw outline, with a push-in.
  - USDA: a tray on a counting scale; the patty hops to a second scale, cooking and shrinking mid-air.
  - Pan: steam, and 5 fat drops slide into the drippings.
  - Calories: per 100 g on two scales, then per patty with a block tower; 5 blocks fall into a pan.
  - Protein: bars.
  - Payoff: tray → pan arrow, "≈ 50 kcal / LEFT IN THE PAN".
  - CTA: two patties high-five.
  - Joined by whip, zoom-dive into the patty, vertical whip, whip, whip, then the square wipe.
- Audio: the bed is transposed up a whole tone, foley seed 39. A new `sizzle` foley kind (dense crackle over a soft high hiss with tiny fat pops). Also drips, whoosh, thud, chime, hiss, tick, clack, patter, boing, swish.

Lessons:
- A character helper that sets `globalAlpha` to an absolute value leaves pieces floating when a scene fades. Scale from the inherited alpha (`GA = g.globalAlpha` after the save).
- Exits that slide a panel below the frame put its text outside the safe zone in the text log. Fade and shrink in place instead.
- A prop dropping from above must start fully off-screen after any group scale (here 1.22×), or it hangs visibly during the incoming transition.
- Keep cover-only and frame-0 prop positions identical (use the f = 0 positions for the cover), or the frame-0 check fails.
- Strict freeze scans catch half-second holds; give held characters an idle bob, glance and arm sway.
- base.en can end a word early (it ended "USDA" at 0.3 s, but RMS shows 0.86 s) and can put line starts inside pauses. Time captions from RMS gaps and verify on the voice stem.
