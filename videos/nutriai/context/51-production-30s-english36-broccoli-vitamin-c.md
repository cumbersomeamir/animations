# 51 — Production 30 s, english-36 (batch 36, 2026-12-12): broccoli boiled vs steamed, vitamin C seeping into the cooking water, "LOST IN / THE POT?" (English)

Output: `videos/nutriai/production/30s/2026-12-12-english-36/nutriai-30s-english36-01.mp4` and thumbnail `.../nutriai-30s-english36-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-12, summarised)
- Topic: dry pasta vs cooked pasta, showing water uptake and how the same portion changes in weight, with playful tactile characters, vivid large labels and the CTA "Track your nutrition with CalMeter."
- Check the actual delivered history for repeats; replace with a substantially different, verified same-genre subject if needed. Keep the approved format and app feedback.
- Compare two truthful 160 px thumbnail concepts and use the stronger as frame zero (striking focal point, sparse large text). Clear hook, animated visual proof, useful payoff, short relevant CTA; English narration and upper safe-area captions; licensed or original music below speech.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, audio, captions and representative frames. Push the MP4 and first-frame thumbnail, keeping all old outputs.

## Pre-check
- Batch 35 was complete and pushed (`53f2008d`); the working tree was clean.
- No `2026-12-12*` or english-36 folder existed.

## Topic decision
- **The pasta request was replaced as a repeat.**
  - english-13 (`27`) was rice dry vs cooked: 50 g dry soaks up about 90 g of water and weighs about 140 g, with the lesson "match the label to the rice on your scale".
  - Batch 27 (`05` section 34) had already refused dry vs cooked lentils for the same reason.
  - Pasta, spaghetti, macaroni and noodles never appear as a subject in the workspace (one FAO research page only).
- **Replacement:** broccoli, boiled vs steamed. Vitamin C dissolves in water and seeps into the cooking water: USDA 89 mg raw vs 65 mg boiled per 100 g (about a quarter lower), calories about the same. In one lab test, boiling cut vitamin C by a third and steaming showed no significant loss.
- Same genre (how kitchen preparation changes what a food gives you), with a new food, a new question (what the water takes out, not what it adds) and a new mechanism (a water-soluble vitamin leaching out).
- Broccoli appeared only as a word inside saved MedlinePlus pages and an english-24 excerpt. Vitamin C was only ever a per-serving number before; cooking losses were never covered.
- Partial overlaps disclosed: english-13 (cooking in water), english-30 (a vitamin in green vegetables), english-35 (pot and burner, raw vs boiled USDA rows).

## Thumbnail / frame zero
- **A (winner):** a broccoli with a face in a glass pot of boiling water on a raspberry stage; orange vitamin C beads in its crown and three loose in the water; "LOST IN / THE POT?".
- **B (rejected):** a steamer next to a boiling pot, two smaller broccoli; "STEAM / OR BOIL?". Two half-size subjects compete in the feed.
- Why A won: one dominant focal point and an open, truthful question. B measured slightly higher at 160 px (tonal spread 0.256 vs 0.245; subject band 0.249 vs 0.232); the background behind the headline was equal (0.166). The choice is recorded in `qa/thumbnail-candidates/measures.txt`.
- The first A was violet "WHERE'S / THE C?"; it echoed english-32's violet "WHERE'S THE FIBRE?" in the same feed, so the stage became raspberry and the headline changed.
- Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 mean difference 0.000).

## Final script (Kokoro Meshline blend; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Boil broccoli, and about a quarter of its vitamin C is gone. |
| T1 | 4.15 s | Where does it go? |
| T2 | 5.40 s | Vitamin C dissolves in water. In the pot, it seeps out of the florets. ("leaches" was heard as "leeches" by both ASR models.) |
| T3 | 10.35 s | Per hundred grams, USDA lists eighty-nine milligrams raw, sixty-five boiled. |
| T4 | 16.20 s | Calories? Still about thirty-five. |
| T5 | 18.65 s | In one lab test, boiling cut it by a third. Steaming? No significant loss. |
| T6 | 24.20 s | So steam it, and keep more vitamin C. ("keep more of the C" was heard as "the sea".) |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Broccoli, raw:** USDA SR Legacy FDC 170379 / NDB 11090. Per 100 g: vitamin C 89.2 mg (n = 19), water 89.30 g, 34 kcal (calculated).
- **Broccoli, cooked, boiled, drained, without salt:** FDC 169967 / NDB 11091. Per 100 g: vitamin C 64.9 mg (n = 2), water 89.25 g, 35 kcal (calculated).
- **Difference:** 24.3 mg, 27.2 % lower; water is almost the same, so the comparison is not distorted by water gain or loss.
- **Lab test:** Yuan et al. 2009, J Zhejiang Univ Sci B 10(8):580–588 (PMC2722699). 200 g broccoli, 5 min. Boiling in 400 ml: −33 % vitamin C; steaming above 200 ml, lidded: no significant loss vs raw. The authors attribute boiling losses to leaching into the surrounding water.
- **Mechanism:** MedlinePlus, Vitamin C (Review Date 1/21/2025): water-soluble vitamins dissolve in water, and cooking can reduce vitamin C. The page also says steaming may reduce it, so the steaming claim is limited to "in one lab test".
- Not used: NIH ODS (403); the USDA retention-factor table (columns did not extract).
- Not claimed: health effects, daily-value percentages, other vegetables or methods, that steaming keeps all of it, that drinking the cooking water recovers it.

## Engine notes
New pieces on top of the english-22..35 engine:
- Characters: a broccoli (stalk plus 12 crown bumps with bud dots, raw or boiled palette, optional sag, arms and face) and a vitamin C bead (an orange orb with a hand-drawn "C" arc, optional face, halo and wobble).
- Props: a glass pot with a water veil, bubbles and handles; a burner; a perforated steamer basket; steam puffs; a test tube on a 0–100 mg scale with a dashed "ghost" level and a red gap bracket; the calorie flame from english-35.
- Scenes: hook (pot), underwater close-up (dissolve and seep), USDA (scales, tubes, flames), lab test (boiling pot vs steamer, camera lean), payoff (big steamer, hug), CTA (broccoli and bead high-five). Joined by zoom-dive, whip, vertical whip and whip, then the square wipe.
- `render.mjs` is assembled from `render.head.mjs` + `parts.part.mjs` + `scenes.part.mjs` by `assemble.py`, with the english-31 tail.
- The bed is transposed up a semitone, foley seed 36. New foley kinds are 'bubbles' and 'hiss'.

Lessons:
- After `g.clip()` and any drawing that calls `beginPath()`, a later `stroke()` draws the last path, not the shape. Rebuild the shape's path before the final outline stroke.
- A still (thumbnail) pose must use the same idle offsets as frame 0, or the "frame 0 = thumbnail" check fails by a few pixels.
- Check the cover against the feed's headlines, not only its colours: a similar question on the same colour reads as a repeat.
- Words that ASR turns into homophones ("leaches"/"leeches", "the C"/"the sea") also confuse viewers; pick an unambiguous word.
- Labels that sit on a leaning camera must follow the camera's x, or they leave the safe zone.
