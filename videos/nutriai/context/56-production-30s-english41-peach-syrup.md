# 56 — Production 30 s, english-41 (batch 41, 2026-12-18): canned peach halves, water pack vs heavy syrup; one half with its liquid is about 24 vs about 73 kcal; draining pours off about 20 kcal but the drained half is still about 53, "SAME PEACH / 3× kcal?" (English)

Output: `videos/nutriai/production/30s/2026-12-18-english-41/nutriai-30s-english41-01.mp4` and thumbnail `.../nutriai-30s-english41-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-18, summarised)
- Topic: how water changes the weight of cooked rice using equivalent dry portions, with playful food characters and the CalMeter CTA.
- Guard against repeated topics using the actual episode history. Keep the approved app-specific format and feedback.
- Compare two truthful thumbnails at 160 px and use the best as frame zero: strong focal point, sparse text. Immediate hook, animated proof, payoff and a short app CTA; English narration and upper safe-area English captions only; original or licensed music.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Push the MP4 and first-frame thumbnail to `claude-video/nutriai`, preserving earlier outputs.

## Pre-check
- Batch 40 was complete and pushed (`62dd6ecc`).
- No `2026-12-18*` or english-41 folder existed.

## Topic decision
- **The rice request was replaced as an exact repeat.**
  - english-13 (`27`) was rice by dry-equivalent portion: 365 kcal/100 g dry vs 130 cooked; 50 g dry soaks up about 90 g of water and weighs about 140 g; "dry with dry, cooked with cooked".
  - Requests of this type were already replaced in batch 27 (lentils), batch 36 (pasta → broccoli vitamin C), batch 38 (oats → kidney beans sodium) and batch 39 (lentils → ground beef).
  - The "water changes the weight" angle is used up: english-08 (raisins, water removed), english-13 (rice, water added), english-39 (beef, water and fat cooked off), english-36 (broccoli, nutrients into the water), english-38 (canned beans, liquid drained), english-35 and english-40 (volume, not weight), english-07 (oil added).
  - Rejected alternatives: juice from concentrate (the same dilution lesson, and orange overlaps Hindi #03); bread → toast (calculated rows, slice weights that do not follow one slice, bread was english-27); baked sweet potato (imputed maltose, about 4 g carbohydrate unaccounted); frying (english-07).
- **Replacement:** canned peach halves, water pack vs heavy syrup (same genre: a liquid, not the food, changes the number you log).
  - USDA gives one household measure for every pack, "1 half, with liquid = 98 g", so the same portion compares across water, juice, light syrup and heavy syrup.
  - A separate row for drained heavy-syrup fruit ("1 half = 73 g") shows that draining removes the syrup but not the sugar that has soaked into the fruit.
  - Payoff: "So check the pack on the label, water, juice or syrup, and log the one that matches."
- History check: `git grep -i "peach\|syrup"` finds no peach or syrup episode, only "peach kitchen" / "peach counter" background colours in the english-35/38 QA notes and an FAO reference table. Partial overlaps are disclosed in `SOURCES.md`:
  - english-38 (`53`): canned beans, draining the can liquid, a strainer.
  - english-13 (`27`): water changes the number.
  - english-08: sugar concentrated in fruit.
  - The new part: what is in the can's liquid (water vs sugar syrup), and that draining does not undo it.

## Thumbnail / frame zero
- **A (winner):** a large, worried, syrup-coated peach-half character lifting out of an open red can of golden syrup, with four syrup threads running back into the can; "SAME PEACH / 3× kcal?" on a new lime stage.
- **B (rejected):** two glass bowls, a peach half in water and one in heavy syrup; "WATER / OR SYRUP?".
- Why A won:
  - The 160 px measures were nearly equal (mean 0.467 vs 0.484, hook background 0.256 vs 0.256, spread 0.283 vs 0.299, subject band 0.242 vs 0.249).
  - A has one focal point with a face, the syrup visibly on the fruit, and a number in the hook. B splits the eye between two bowls low in the frame, and the water/syrup difference is small at 130 px.
- Both headlines are two short lines.
- Lime is new to the feed (english-33..40: navy, burgundy, amber, raspberry, leaf green, cobalt, ember, turquoise). A periwinkle first draft read as blue next to english-32/33/38 and was dropped after a feed test (lime vs orchid).
- Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 mean difference 0.000; only rows 508–854 differ).

## Final script (Kokoro blend af_bella 0.7 + am_puck 0.3, speed 0.98; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Same peach half. Three times the calories? |
| T1 | 2.95 s | It's the liquid. |
| T2 | 4.25 s | USDA: one canned half with its liquid. Packed in water, about twenty-four calories. In heavy syrup, about seventy-three. |
| T3 | 12.95 s | Drain the syrup, and you pour off about twenty. |
| T4 | 15.80 s | But the fruit has soaked up sugar, so it's still about fifty-three. |
| T5 | 20.10 s | So check the pack on the label, water, juice or syrup, and log the one that matches. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Rows (USDA SR Legacy, per 100 g; "solids and liquids" = fruit plus packing liquid):**
  - FDC 169929 / NDB 09237, water pack: 24 kcal (calculated), water 93.13 g (n 60), sugars 4.81 g.
  - FDC 169930 / NDB 09238, juice pack: 44 kcal, sugars 10.27 g.
  - FDC 169111 / NDB 09240, light syrup pack: 54 kcal, sugars 13.25 g.
  - FDC 169112 / NDB 09241, heavy syrup pack: 74 kcal, water 79.28 g (n 529), sugars 18.64 g.
  - FDC 168181 / NDB 09370, heavy syrup, drained: 72 kcal, sugars 14.66 g; measure "1 half" = 73 g.
  - FDC 169928 / NDB 09236, yellow peaches, raw: 39 kcal, sugars 8.39 g.
  - Every pack row: "1 half, with liquid" = 98 g (no data-point counts).
- **Regulation:** 21 CFR 145.170(a)(3)(ii): light sirup 14–18 °Brix, heavy sirup 18–22 °Brix. 145.3(m): the syrup alone is measured only 15 days or more after packing (earlier, the blended contents); the sugar-movement inference is our reading.
- **Calculations:**
  - Per half with liquid: water 23.52, juice 43.12, light 52.92, heavy 72.52 kcal; heavy / water = 3.08.
  - Drained half: 73 g × 0.72 = 52.56 kcal; poured off 25 g = 19.96 kcal (80 kcal/100 g, about 20 % sugar, inside the heavy-sirup range).
  - Sugars per 100 g: drained heavy-syrup fruit 14.66 g vs fresh 8.39 g (+75 %, indicative).
  - Atwater checks within 3 kcal of each listed energy.
- **Cross-check:** SR28 ASCII and FDC SR Legacy JSON give the same rows and measures.
- **Not claimed:** health effects; how much sugar leaves the fruit in a water pack; vitamin, fibre, glycaemic or satiety differences; that rinsing removes absorbed sugar; that every can, brand or half matches.

## Engine notes
New pieces on top of the english-22..40 engine (`parts.part.mjs`):
- Characters: a peach half seen cut side up (pit hollow, dome below, a face, arms, gloss drips and a "soak" glow), with a squish and idle breathing.
- Props:
  - Syrup threads with a thin neck profile, sway and a sliding bead; syrup drops.
  - Cans: closed (label band, optional text lines and a peach icon) and open (back / front layers with a syrup surface).
  - Glass bowls in back / liquid / front layers with water or syrup colours; a strainer in back / front layers; a glass tumbler that fills.
  - A ladder row (can badge, name, right-aligned value, proportional bar, highlight and ✓).
- Scenes:
  - Hook: the syrupy peach lifts out of the can, the syrup glows on "liquid", push-in, "THE LIQUID".
  - USDA (props ×1.4 about the counter line): two bowls drop onto scales counting to 98 g; "WATER ≈ 24 kcal", "HEAVY SYRUP ≈ 73 kcal", "×3".
  - Drain (props ×1.2): the half in a strainer, syrup pours into a glass ("POURED OFF ≈ 20 kcal"); the half hops onto a scale (73 g); sugar cubes fly in ("SOAKED UP SUGAR"); "STILL ≈ 53 kcal".
  - Payoff: a generic can lands, its label is ringed ("CHECK THE PACK"); a four-row ladder fills on the spoken words; "LOG THE MATCH" with ✓ on heavy syrup.
  - CTA: a water-pack half and a syrup-pack half high-five.
  - Joined by whip, zoom-dive into the syrup bowl, vertical whip, then the square wipe.
- Audio: the english-40 bed (normalised crossfades, 0.3 s duck hold), transposed down a minor third; foley seed 41; the foley synth is unchanged from english-40.
- QA tools: `qa_finescan.py` (fine stem cut scans for lines with no pause before them) and `qa_numbers.py` (spoken-number windows from stem cuts and RMS, with foley overlap) are new.

Lessons:
- Put the fine-scan logic in a script, not by hand: skip empty transcripts and stop at the first cut that starts with the line's own words, or later words reset the scan.
- A number's start can sit after silence at the end of a cut window; take the RMS onset after the pause.
- Check every whoosh against the end of the previous spoken number, not only against the next line's start (the drain whoosh first clipped "seventy-three").
- Test a new stage colour in the feed before building scenes on it: periwinkle looked new alone but read as blue among the recent covers.
- Thin syrup threads under a round character read as legs unless they are very thin and lightly outlined.
