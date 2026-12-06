# 46 — english-33 (2026-12-06, batch 33) 30 s #01 — English: "Pure or watered?" — FSSAI's home tests for food adulteration; don't donate a failed item, report it

**Status: DONE.** `videos/help/production/30s/2026-12-06-english-33/help-30s-english33-01.mp4` · SHA-256 `dbbda7d7e3a74d4826a90ca69560e8d02f80b9177cdd2c2e02ecabb597d826e2`.
Thumbnail `help-30s-english33-thumbnail.png` (frame 0 + "PURE OR / WATERED?") · SHA-256 `e31ff11a4c890cb49e89c19bc6c44817f4027b95bab564e14e194466f82bd860`.
Checks before starting: no render, ffmpeg or voice process active; batch 32 complete and pushed (HEAD = origin `b6f0932`; MP4 SHA prefix 4140451d,
untouched); no `2026-12-06-english-33` folder locally or on `origin/claude-video/help`; disk 58 GB free; toolchain present.

## Brief (2026-12-06, kept for future iterations)
Topic "How donating through a verified surplus-food rescue gets unsold bread from a bakery to a community program": documented example, dignified
visuals, current official Help icon. **Verify against actual app delivery history and replace a repeat with a substantially different verified
same-genre topic.** Approved creative format and feedback; two truthful first-frame thumbnail concepts compared at 160 px, winner used as frame zero
(one strong focal point, immediate visual tension, spare large text); hook, build and visual proof, practical payoff, short relevant CTA; English
VO and English upper safe-area captions only; original/licensed music below narration; purposeful motion; exactly 30.000 s 1080×1920
H.264/yuv420p AAC; full decode, representative frames, audio and captions checked; commit and push MP4 + first-frame thumbnail without overwriting
past work; exact output `videos/help/production/30s/2026-12-06-english-33/help-30s-english33-01.mp4`.

## Topic check (records 12–45) → proposal REPLACED
- **Covered:** record 15 (**round-02**, "Why good food is wasted while families nearby miss meals") — a shop's surplus crate, the kitchen with no
  cold space and no van, "food-rescue groups can bridge it with timely pickups, safe storage and planned routes", "ask a verified local group what it
  accepts, and when". Record 25 (**community fridge**) — "local businesses and residents share surplus food". Unsold bakery bread through a rescue
  group is the same core question (how surplus reaches people) and mechanism (rescue pickup and redistribution) with a new object.
- **Replacement (substantially different, same genre):** *Is the milk (or sugar) you buy and give pure — and how can you check at home?* Broad
  (milk and sugar are in every kitchen and many donations), informative (FSSAI's DART household quick tests), tied to giving and to Help's food
  essentials (don't donate an item that fails; report it to FSSAI). No record, script or caption mentions adulteration, DART, chalk or a milk test
  (grep). Different from english-08 (date labels), english-26 (iodised salt), english-31 (newspaper packaging) in question, object and mechanism.

## LIVE feedback applied (verbatim in 11)
Style kept (stage, palette, narrator, soundtrack, caption look, CTA; new choreography: a tilted gunmetal steel plate with a milk drop that leaves a
white trail or runs off without a mark, a DART booklet opening at "MILK · TEST 1", kitchen jars, a glass of water where chalk settles out of sugar,
a DONATION bag crossed out, a phone complaint screen tapped from REPORT to SENT). Icon re-taken from Google Play on 2026-12-06 before QA.

## Store / icon check (2026-12-06)
Play listing downloaded directly: "Updated on Sep 15, 2026". The og:image at =s512 is **byte-identical** to `assets/icon.png` (SHA-256
0646d82d…eebd4); the CTA draws that file. No App Store link on the listing.

## Frame zero and thumbnail: two truthful concepts at 160 px
- **A — macro:** a large tilted steel plate on a dark backdrop with one white milk drop poised near its upper edge.
- **B — action:** a bare hand tipping a spoon over the plate, a drop mid-air, a glass of milk beside.
- Round 1 (3:4 centre crop and 9:16, beside the english-31/32 thumbnails): the drop disappeared on the light plate in both → gunmetal plate,
  larger drop. Round 2: **A wins** — one strong focal point with immediate tension and spare composition; B is more literal but split between
  four elements. Hooks equally legible. Only A exported; B's code deleted. Comparison image kept outside the repo (session scratchpad
  `phone_grid33b.png`).
- **Opening-shot payoff:** the drop slides slowly and leaves a white trail; "WHITE TRAIL" at 2.7 s on "Will it leave a trail?".

## Story (Theory of Marketing) and final script (English; 78 words; 23.3 s of speech)
| Beat | Start–end (s) | Line |
|---|---|---|
| Hook | 0.10–3.27 | A drop of milk on a tilted plate. Will it leave a trail? |
| Superhook | 3.90–7.55 | India's food regulator lists this home test for watered milk. |
| Proof 1 | 8.20–10.94 | Pure milk flows slowly and leaves a white trail. |
| Proof 2 | 11.55–13.93 | Watered milk runs straight off, without a mark. |
| Open question | 14.70–16.05 | What else can you check at home? |
| Proof 3 | 16.80–19.74 | Stir sugar into water: chalk settles at the bottom. |
| Payoff | 20.60–25.12 | If a test fails, don't donate it. Report it on the Food Safety Connect app. |
| CTA | 27.10–29.67 | To donate essentials in Lucknow, download Help. |

## Sources (accessed 2026-12-06) and claim status
- **E1** FSSAI / Eat Right India, "DART — Detect Adulteration with Rapid Test" (https://eatrightindia.gov.in/dart/; local SHA-256 prefix 0897765c…):
  "Common quick tests for detection of some food adulterants at household"; "The purpose of this manual is to list out common methodologies available
  for food adulterants generally found in India. The scope of this manual is meant for household"; Milk & Milk Products, Test 1, "Detection of water in
  milk: Put a drop of milk on a polished slanting surface. Pure milk either stays or flows slowly leaving a white trail behind. Milk adulterated with
  water will flow immediately without leaving a mark."; Sugar & Confectionery, Test 2, "Detection of chalk powder in sugar/pithi sugar/jaggery: Take
  a transparent glass of water. Dissolve 10g of sample in water. If sugar/pithi sugar/jaggery is mixed with chalk, the adulterant will settle down at
  the bottom." Corroboration: FSSAI-hosted news clipping (25 Apr 2018) on the DART manual with the same milk test.
- **E2** FSSAI press release, 1 August 2025, "FSSAI Mandates Display of 'Food Safety Connect' App QR Code at Food Premises"
  (https://fssai.gov.in/upload/uploadfiles/files/Press%20Release_Food%20Safety%20Connect%20App%20QR%20Code.pdf; prefix 1515c5d1…): the app "allows
  consumers to lodge complaints regarding food safety and hygiene issues"; "Complaints lodged through the app are automatically routed to the concerned
  jurisdictional authority".
- Not used: FSSAI's grievance-redressal page (proxy 502); secondary articles giving a helpline number (not confirmed on an FSSAI page).

| Claim (spoken) | Status | Support |
|---|---|---|
| A drop of milk on a tilted plate. Will it leave a trail? | question (premise) | E1 |
| India's food regulator lists this home test for watered milk | documented | E1 |
| Pure milk flows slowly and leaves a white trail | documented | E1 |
| Watered milk runs straight off, without a mark | documented | E1 ("flow immediately without leaving a mark") |
| What else can you check at home? | question | — |
| Stir sugar into water: chalk settles at the bottom | documented | E1 |
| If a test fails, don't donate it. Report it on the Food Safety Connect app | editorial advice + documented channel | E2 |
| To donate essentials in Lucknow, download Help | verified capability | Play listing |
Not claimed: that a passed test proves food safe, adulteration rates, any brand or seller, that Help tests food.

## Storyboard (8 scenes; cues in output `src/cues.json`)
| Scene | Time | Action |
|---|---|---|
| A Hook | 0–3.6 | Frame 0 (candidate A): milk drop on a dark tilted steel plate ("PURE OR WATERED?"); the drop slides and leaves a white trail; WHITE TRAIL tag. |
| B Regulator | 3.6–7.9 | A DART booklet (FSSAI, quick tests at home) opens to "MILK · TEST 1" on "test" ("FSSAI HOME TEST"). |
| C Pure | 7.9–11.25 | The drop flows slowly, leaving a thick white trail; SLOW, WHITE TRAIL, ✓ ("PURE MILK"). |
| D Watered | 11.25–14.4 | A thinner drop runs straight off the plate leaving only a faint wet sheen; NO MARK, ✗ ("WATERED MILK"). |
| E Question | 14.4–16.5 | SUGAR, CHILLI, HALDI jars on a shelf; "?" on "check" ("WHAT ELSE?"). |
| F Sugar | 16.5–20.3 | Sugar poured into a glass of water, stirred; white chalk settles in a layer at the bottom; CHALK tag ("SUGAR TEST"). |
| G Payoff | 20.3–26.9 | A DONATION bag crossed out on "don't donate"; a phone complaint screen rises on "report", a finger taps REPORT → SENT; ✓ ("DON'T DONATE IT" → "REPORT IT"). |
| I CTA | 26.9–30 | Helper + neighbour with the essentials sack; real Help icon + name; "LUCKNOW". |

## Captions (English; upper safe area x 100..900, y 280..460)
| Time (s) | Card |
|---|---|
| 0.07–2.03 | A drop of milk on a tilted plate. |
| 2.10–3.62 | Will it leave a trail? |
| 3.78–5.61 | India's food regulator lists |
| 5.68–7.91 | this home test for watered milk. |
| 8.07–11.29 | Pure milk flows slowly and leaves a white trail. |
| 11.43–14.29 | Watered milk runs straight off, without a mark. |
| 14.55–16.40 | What else can you check at home? |
| 16.65–18.17 | Stir sugar into water: |
| 18.24–20.09 | chalk settles at the bottom. |
| 20.46–22.50 | If a test fails, don't donate it. |
| 22.57–25.47 | Report it on the Food Safety Connect app. |
| 26.97–28.67 | To donate essentials in Lucknow, |
| 28.74–29.70 | download Help. |

## QA summary
30.000000 s · H.264 High 1080×1920 yuv420p 30/1 · 900 frames · full decode clean · AAC-LC 48 kHz stereo · −15.0 LUFS / LRA 2.7 / −1.7 dBTP ·
captions x 134–866, y 316–436, 0 violations (26 frames, rule y 280–460) · frame 0 = winning candidate A (no fade, no caption) · thumbnail readable
at 160 px · every cut inspected on the final file · ASR recognises the script word for word except run-together forms · **not listened to / not
watched in real time** (ASR + frame sheets). Details: output `QA.md`.
