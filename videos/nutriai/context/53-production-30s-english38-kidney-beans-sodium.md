# 53 — Production 30 s, english-38 (batch 38, 2026-12-14): canned red kidney beans, whole can vs drained vs rinsed; nearly half the sodium pours away with the liquid, rinsing trims a little more, most protein stays, "DRAIN / THE SALT?" (English)

Output: `videos/nutriai/production/30s/2026-12-14-english-38/nutriai-30s-english38-01.mp4` and thumbnail `.../nutriai-30s-english38-thumbnail.png`.

Related files:
- QA, hashes and thumbnail selection: `.../QA.md` (plus `qa/thumbnail-candidates/`).
- Sources: `.../SOURCES.md` (plus `research/`).
- Publishing caption: `.../publishing-caption.txt`.
- Format: `11-production-format.md` (unchanged apart from the episode list line).

## Brief (as received 2026-12-14, summarised)
- Topic: whole oats versus cooked oatmeal by dry-equivalent portion, showing water uptake with playful tactile characters and the CalMeter CTA.
- Check the delivered topic history and substitute a verified new same-genre subject if it repeats. Keep the approved app format and feedback.
- Compare two truthful 160 px thumbnail concepts and use the strongest as frame zero: one striking focal point, sparse large text. Immediate hook, animated proof, payoff and short relevant CTA; English narration and upper safe-area English captions only; original or licensed music below speech.
- Deliverable: exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the MP4 and first-frame thumbnail on `claude-video/nutriai` without overwriting prior work.

## Pre-check
- Batch 37 was complete and pushed (`a4baf145`).
- No `2026-12-14*` or english-38 folder existed.

## Topic decision
- **The oats request was replaced as a repeat.**
  - english-13 (`27`) was dry vs cooked rice by the same original portion: "water changed the number". Oats dry vs cooked is the same water-uptake mechanism with another grain.
  - The same request type was already replaced twice: batch 27 (lentils, `42`) and batch 36 (pasta, `51`).
  - Oats were english-37 (`52`), the day before.
- **Replacement:** canned red kidney beans, whole can vs drained vs rinsed.
  - USDA lists a whole can, liquid included (436 g), at about 1,100 mg of sodium (1116).
  - The drained beans (266 g) hold about 600 (614), so nearly half (45 %) pours away with the liquid.
  - Rinsing: 231 → 208 mg per 100 g, a small dip within the rows' standard errors, so it is spoken as "a little more" with no percentage.
  - Most of the protein stays: 22.8 g in the whole can vs 21.2 g in the drained beans (93 %).
- Same genre: water in the kitchen changes the number you log, compared on a fair portion. The food (kidney beans), the nutrient (sodium leaving with the liquid) and the action (drain and rinse) are new.
- History check: `git grep` finds no kidney-bean, pinto-bean or rinsing topic. Partial overlaps are disclosed in `SOURCES.md`: english-27 (sodium, bread vs chips), english-33 (canned fish), english-10 and Hindi #04 (chickpeas), english-13 (water and portion), and english-35/36 (boiled, drained foods).

## Thumbnail / frame zero
- **A (winner):** a tipped can pours salty brine through a yellow colander on a cobalt stage, with salt cubes riding the stream and three kidney beans clinging to the rim; "DRAIN / THE SALT?".
- **B (rejected):** beans in a colander under a running tap, salt cubes washing out; "RINSE / IT OFF?".
- Why A won: the measures were nearly equal (spread 0.259 vs 0.263; subject band 0.228 vs 0.227; hook background 0.176 vs 0.177). A previews the main finding (the liquid); B would lead with the small rinse effect and overstate it.
- The feed check changed A: "WHERE'S / THE SALT?" echoed english-32's "WHERE'S THE FIBRE?", and english-33 already shows two upright cans. A now leads with "DRAIN" and a single tipped can with a colander.
- Cobalt is new to the feed (english-30..37: navy, teal, violet, navy, burgundy, amber, raspberry, leaf green).
- Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 mean difference 0.000).

## Final script (Kokoro blend af_bella 0.7 + am_puck 0.3; CTA = cached take)
| Take | Start | Text |
|---|---|---|
| T0 | 0.15 s | Canned beans: where's the salt hiding? |
| T1 | 2.60 s | A lot of it is in the liquid. |
| T2 | 4.50 s | USDA lists a whole can of kidney beans, liquid included, at about eleven hundred milligrams of sodium. |
| T3 | 12.20 s | Drained, the beans hold about six hundred. Nearly half pours away. |
| T4 | 16.90 s | Rinse them, and USDA's number dips a little more. |
| T5 | 20.20 s | And most of the protein stays in the beans. |
| T6 | 22.90 s | So drain and rinse: same beans, less salt. |
| T9 | 27.30 s | Track your nutrition with CalMeter. |

## Facts
- **Whole can:** USDA SR Legacy FDC 175195 / NDB 16034, "Beans, kidney, red, mature seeds, canned, solids and liquids". Per 100 g: sodium 256 mg (n 5, SE 27.1), protein 5.22 g, water 77.96 g; 1 can = 436 g.
- **Drained:** FDC 174285 / NDB 16145, "… canned, drained solids". Per 100 g: sodium 231 mg (n 4, SE 28.3), protein 7.98 g; 1 can drained solids = 266 g.
- **Rinsed:** FDC 175243 / NDB 16335, "… canned, drained solids, rinsed in tap water". Per 100 g: sodium 208 mg (n 4, SE 26.5), protein 8.12 g; no can weight is listed.
- **Advice:**
  - AHA "How to Reduce Sodium": "Drain and rinse canned beans and vegetables. This can help cut the sodium by up to 40%." (sha256 of the fetched page recorded).
  - FDA "Sodium in Your Diet": "Rinse sodium-containing canned foods, such as beans, tuna, and vegetables before eating. This removes some of the sodium."
  - Both are used as cross-checks; AHA's 40 % is not quoted.
- Not used: Taylor & Francis and CDC pages (HTTP 403), MyPlate (no connection).
- Not claimed: an exact rinse percentage, all brands (low-sodium cans: 117 mg / 100 g with liquid), health effects or daily limits, fibre (calculated values), that the liquid is useless, other beans (pinto rows show the same pattern and are kept in the research notes only), calories.

## Engine notes
New pieces on top of the english-22..37 engine (`parts.part.mjs`):
- Characters: a kidney bean (arched outline with a hilum notch, gloss, optional wet sheen), with a light mouth for the dark-red skin, arms and squish.
- Props:
  - A salt cube with an optional glow.
  - A tin can with a plain bean-icon label, a peeled lid, and an `inner` callback clipped to the mouth plane, so characters sit inside the can at any rotation. `canLip` finds the pour point.
  - A brine stream along an arc (`arcPts`, `brine`, `along`) carrying items.
  - A yellow colander (back and front layers) with holes and drips, and a bean dome.
  - A catch bowl with a liquid level and cubes.
  - A tap with running water and bubbles.
  - A protein bar with a dumbbell glyph.
- Scenes:
  - Hook: a can pours through a colander, with a slow push-in.
  - USDA: the can on a counting scale; 11 cubes stack 4-4-3.
  - Drain: the cubes split 6 on the beans and 5 into the bowl; the bowl slides away.
  - Rinse and protein: tap, countdown, bars.
  - Payoff: a big bowl; two leftover cubes pop.
  - CTA: two beans high-five.
  - Joined by whip, vertical whip, zoom-dive and whip, then the square wipe.
- The bed is transposed up a major third, foley seed 38. Foley: pour, chime, whoosh, thud, clack, patter, hiss, tick, creak, boing, swish.

Lessons:
- Whisper take timestamps can put a word inside the preceding pause ("nearly" by 0.37 s, "less" by 0.28 s). Check caption onsets against the voice stem, and use short-excerpt ASR, before trusting them.
- A hook camera push-in moves labels too: re-run the bounds check after adding camera motion, and draw hook labels lower.
- Check a cover headline's phrasing, not only its colour, against the feed ("WHERE'S THE …?" was already used).
- When one effect is small (rinse), keep it off the cover and out of percentages; say "a little".
- Set the ASR and Python paths as shell variables before `qa_run.sh`, or the take and tail passes come out empty.
