# 54 — english-41 (2026-12-18, batch 41) 30 s #01 — English: "Donated sofa, will it fit?" — how a verified charity matches donated furniture to households by need and size: Furniture Bank's partner agencies assess needs, families measure rooms, doorways and elevators and pick what fits in the showroom (every item inspected twice); give standard sizes, clean and undamaged

**Status: DONE.** `videos/help/production/30s/2026-12-18-english-41/help-30s-english41-01.mp4` · SHA-256 `fee190a1144e9794fd34d5503c248cce1d1bec22327a25b2a6aab9c79ce1a2c5`.
Thumbnail `help-30s-english41-thumbnail.png` (frame 0 + "DONATED SOFA: / WILL IT FIT?") · SHA-256 `864e1ae23ae33ff559d0cc8da9db30db2992180b1221f8b9f99143bf715b98c4`.
Checks before starting: batch 40 complete and pushed (HEAD = origin `478a5f1`); no `2026-12-18-english-41` folder locally or on the remote; toolchain
(Kokoro venv + models, Vosk, scratchpad tools) present. Before committing: no earlier output changed.

## Brief (2026-12-18, kept for future iterations)
Topic "How a verified charity matches donated furniture to households by dimensions and need", dignified visuals and the current Help icon.
**Guard against repeated topics using the actual episode history.** Keep the approved app-specific format and feedback. Compare two truthful
thumbnails at 160 px and use the best as frame zero. Strong focal point, sparse text, immediate hook, animated proof, payoff and short app CTA.
English narration and upper safe-area English captions only; original or licensed music; exactly 30.000 s vertical 1080×1920 H.264/yuv420p AAC;
verify full decode, frames, audio and captions; push the MP4 + first-frame thumbnail to `claude-video/help`, preserving earlier outputs; exact
output `videos/help/production/30s/2026-12-18-english-41/help-30s-english41-01.mp4`.

## Topic check (records 12–53) → brief KEPT
- No delivered episode is about furniture: 0 matches for furniture / sofa / mattress / wardrobe / furniture bank in every record and
  `src/script.json`.
- Nearest "fit" episodes, and why this is different: record 12 (clothes: what size fits), record 19 (english-06: a school bag's size), record 36
  (english-23: a wheelchair fitted to the person per WHO). Those fit an item to a **body**; this one fits furniture to a **home** (living space,
  doorways, elevators) and to the household's **needs** as assessed by a referral agency, plus a donor rule at the point of giving (standard
  sizes, clean, undamaged).
- Genre fit (LIVE feedback, 11): broad (most households eventually give away furniture), informative (a documented referral, measuring and
  selection process, inspection, a published scale figure and the charity's acceptance rules), related to the app (essentials for a home; donating
  the right item).
- Verified charity: **Furniture Bank** (Toronto, founded 1998): "Founded in 1998, Furniture Bank is a registered charity and social enterprise";
  site footer "Registered Charity | #87253 1843 RR0001". Independent registry pages could not be read: the CRA charity listing loads only with
  JavaScript (empty to a plain download) and CanadaHelps returned HTTP 403; both dropped, not worked around.

## LIVE feedback applied (verbatim in 11)
Style kept (stage, palette, narrator, soundtrack, caption look, CTA). New choreography: an oversized orange donated sofa in front of a narrow open
doorway with a red width arrow over the sofa and a short yellow one across the door, "?"; an empty apartment (window, bare bulb, two cartons) where
a mother and child stand and a dashed outline of a missing bed appears; a caseworker beside a needs clipboard (household of three; bed, table,
sofa, dresser rows ticked one by one); a tape measure running along the room floor, across a doorway and across an elevator, each ticked; a
showroom where a measured-space tape sits over the same orange sofa (✗, dims) and a standard green sofa (✓, comes forward), then a magnifier and
"×2"; a 6×4 grid of small furnished homes; the helper with a clean standard armchair while a ripped, stained sofa gets ✗ and slides away. Icon
re-taken from Google Play on 2026-12-18.

## Store / icon check (2026-12-18)
Play listing downloaded directly: "Updated on Sep 15, 2026". The og:image at =s512 is **byte-identical** to `assets/icon.png` (SHA-256
0646d82d…eebd4); the CTA draws that file. No App Store link on the listing.

## Frame zero and thumbnail: two truthful concepts at 160 px
- **A — sofa and door:** an oversized donated sofa in front of a narrow doorway, "?" badge; "DONATED SOFA: / WILL IT FIT?".
- **B — sofa and door with widths:** the same picture plus a long red double arrow across the sofa and a short yellow one across the door
  opening; same words.
- Round 1 (3:4 centre crop and 9:16, beside the english-39/40 thumbnails): both bottom-heavy (sofa and a 470 px doorway in the lower third, empty
  upper half) and the doorway's dark-olive interior did not read as a door → doorway raised to 600 px with a lit room and an open door leaf, sofa
  enlarged. Round 2: **B wins** — the two arrows make the size question readable at 160 px; A reads only as "a sofa in front of a door". After the
  vote the sofa was reduced from 1.10 to 1.02 so its arms and the red arrow stay inside the frame under the 1.06 hook zoom; the final grid was
  rebuilt with the exported thumbnail and B is still the clearer. A's code deleted. Comparison images kept outside the repo (session scratchpad
  `phone_grid41.png`, `phone_grid41b.png`, `phone_grid41_final.png`).
- **Opening-shot payoff:** the sofa pushes toward the door on "fit" and bumps on "door"; at 13.7 s the same orange sofa stands in the showroom
  under the measured-space tape, gets ✗ and dims while a standard sofa that fits gets ✓.

## Story and final script (English; 65 words; 24.8 s of speech)
| Beat | Start–end (s) | Line |
|---|---|---|
| Hook | 0.10–2.68 | A donated sofa. Will it fit through their door? |
| Need | 3.20–6.60 | Furniture Bank's families often start in an empty apartment. |
| Need assessed | 7.15–10.07 | A partner agency checks each household's needs. |
| Size | 10.60–13.43 | Then they measure their rooms, doorways and elevators. |
| Choose | 13.95–17.31 | They pick what fits in the showroom, each inspected twice. |
| Scale | 17.85–21.48 | It has furnished homes for over 149,000 people. |
| Payoff | 22.05–25.60 | Giving furniture? Standard sizes, clean and undamaged. |
| CTA | 27.10–29.67 | To donate essentials in Lucknow, download Help. |
The number is spoken from a pronunciation-only spelling ("one hundred forty-nine thousand"; `tts` field) and captioned as "149,000". Wording
changed after a Vosk test of the first takes: "rips" was heard as "reps" twice → "clean and undamaged" (the charity's own words); "choose" was
dropped by the recogniser → removed; "At Furniture Bank, families …" was heard as "that furniture bank … starred" → "Furniture Bank's families
often start …". The first script ran 28.6 s and was cut to 24.8 s ("since 1998" moved to the plaque and source line).

## Sources (accessed 2026-12-18) and claim status
- **F1** Furniture Bank, Recipient FAQs (https://www.furniturebank.org/how-it-works/need-furniture/recipient-faqs/; local SHA-256 prefix 4cf363a8…):
  "All clients must be referred by a registered Partner Agency"; eligibility (new housing within 12 months, newcomer or refugee, woman or child
  leaving a shelter, furniture lost to fire, flood or pests, an eligible agency program); "You get to walk through and hand-select the furniture and
  home goods to build your home based on what is available that day"; "Every item is carefully inspected before it is accepted and again before it
  reaches the showroom"; "It is critical that you accurately measure your living space, doorways, and elevators before your showroom appointment.
  We cannot process returns or exchanges on delivery day due to sizing issues"; the furniture is free, delivery costs a $300 fee.
- **F2** Furniture Bank, "How to Get Furniture" (https://www.furniturebank.org/how-it-works/need-furniture/how-to-get-furniture/; prefix e29f5893…):
  "a network of more than 320 partner agencies, shelters, and community organizations (2025) … they can assess your eligibility and submit a direct
  referral on your behalf".
- **F3** Furniture Bank, "Interested in Receiving Furniture From Furniture Bank?" (8 Dec 2015; https://www.furniturebank.org/receiving-furniture-from-furniture-bank/;
  prefix 267e9f68…): "we entrust the assessment of our clients' needs to our Partner Agencies"; "The allotment is based on the number of family
  members in the client's household." (2015 wording; the allotment is not spoken or shown as a rule.)
- **F4** Furniture Bank, "What we love to receive at drop-off" (18 Nov 2026; https://www.furniturebank.org/what-we-love-to-receive-at-drop-off/;
  prefix 8f325b7a…): "The families we furnish homes for are often starting from an empty apartment … The items below go straight from our drop-off
  door to our showroom floor, where a family chooses them for their new home"; "Sofas, loveseats, armchairs, recliners and rocking chairs in standard
  sizes, free of rips and stains"; "Standard-size desks"; "Bookshelves and microwave stands under 6 feet tall and 36 inches wide"; "Everything should
  be clean, undamaged and ready for a family to use"; "No stains, no rips, no damage. Our warehouse team has final say on every item."
- **F5** Furniture Bank, "Our Impact" (https://www.furniturebank.org/our-impact/; prefix d41605fb…): "Since we were founded in 1998 … more than
  149,000 people have started a new life in a home we furnished".
- **F6** Furniture Bank, About (https://www.furniturebank.org/about-furniture-bank/; prefix f13ba311…): "Founded in 1998, Furniture Bank is a
  registered charity and social enterprise"; home page (https://www.furniturebank.org/; prefix 1ace53a9…) footer "Registered Charity | #87253 1843
  RR0001".
- Context only (not used for claims): Furniture Bank "What We Accept" pickup list (prefix 51117d12…), "Furniture Poverty" (prefix ed2ecf50…:
  "Without a bed, children sleep on piles of clothes on the floor"; 2022: 5,558 individuals and 2,588 families), "How drop-off works" (prefix
  9a16bd37…: "All items are inspected when you arrive"); search results: Caritas (Virginia) furniture bank items list, Furniture Bank Network
  directory, NW Furniture Bank, A Wider Circle furniture-poverty brief, British Heart Foundation and Reuse Network fire-label pages (UK), retailer
  measuring guides. Older search snippets quoting a Furniture Bank "no large, bulky furniture" FAQ and 6–7 ft limits were **not** found on the
  current pages and are not used.

| Claim (spoken) | Status | Support |
|---|---|---|
| A donated sofa. Will it fit through their door? | question (premise) | F1 (sizing issues; measure doorways) |
| Furniture Bank's families often start in an empty apartment | documented (charity's own words) | F4 |
| A partner agency checks each household's needs | documented (referral partners assess eligibility; "assessment of our clients' needs", 2015) | F2, F3, F1 |
| Then they measure their rooms, doorways and elevators | documented ("living space, doorways, and elevators") | F1 |
| They pick what fits in the showroom, each inspected twice | documented (hand-select in the showroom; inspected on acceptance and before the showroom); "what fits" follows from the measuring rule | F1, F4 |
| It has furnished homes for over 149,000 people | documented (since 1998) | F5 |
| Giving furniture? Standard sizes, clean and undamaged | documented donation guidance | F4 |
| To donate essentials in Lucknow, download Help | verified capability | Play listing |
Not claimed: that Help collects furniture or works with Furniture Bank; any Indian furniture bank; the household-size allotment as a current rule;
the $300 delivery fee; specific size limits (the plaque says "standard sizes" only).

## Storyboard (8 scenes; cues in output `src/cues.json`)
| Scene | Time | Action |
|---|---|---|
| A Hook | 0–2.95 | Frame 0 (candidate B): an oversized orange sofa in front of a narrow, lit doorway with an open door leaf; long red arrow over the sofa, short yellow arrow across the door; "?" ("WILL IT FIT?"); the sofa pushes toward the door on "fit" and bumps on "door". |
| B Need | 2.95–6.9 | An empty apartment: window, bare bulb, two cartons; a mother and child; a dashed outline of a missing bed on "empty" ("FURNITURE BANK" → "AN EMPTY APARTMENT"). |
| C Agency | 6.9–10.35 | A caseworker beside a needs clipboard (household of three; bed, table, sofa, dresser) whose rows tick on "checks", "each", "household's", "needs" ("PARTNER AGENCY" → "CHECKS EACH / HOUSEHOLD'S NEEDS"). |
| D Measure | 10.35–13.7 | A tape measure runs along the room floor, across a doorway and across an elevator on each word; ✓ each ("MEASURE ROOMS, / DOORS + ELEVATORS"). |
| E Showroom | 13.7–17.6 | The measured-space tape over the same orange sofa (✗, dims) and a standard green sofa (✓, comes forward); a magnifier sweeps over it; "×2" ("PICK WHAT FITS" → "INSPECTED TWICE"). |
| F Scale | 17.6–21.8 | A 6×4 grid of small homes with a sofa, bed or table in the window ("HOMES FURNISHED" → "149,000+ PEOPLE / SINCE 1998"). |
| G Payoff | 21.8–26.9 | The helper brings a clean standard armchair; a tape shows its standard width; a ripped, stained sofa gets ✗ and slides away; sparkles on "clean"; ✓ ("GIVING FURNITURE?" → "STANDARD SIZES, / CLEAN + UNDAMAGED"). |
| I CTA | 26.9–30 | Helper + neighbour with the essentials sack; real Help icon + name; "LUCKNOW". |

## Captions (English; upper safe area x 100..900, y 280..460)
| Time (s) | Card |
|---|---|
| 0.07–1.25 | A donated sofa. |
| 1.32–2.99 | Will it fit through their door? |
| 3.06–4.43 | Furniture Bank's families |
| 4.50–6.95 | often start in an empty apartment. |
| 7.02–10.37 | A partner agency checks each household's needs. |
| 10.44–13.73 | Then they measure their rooms, doorways and elevators. |
| 13.80–15.62 | They pick what fits in the showroom, |
| 15.69–17.66 | each inspected twice. |
| 17.73–21.83 | It has furnished homes for over 149,000 people. |
| 21.90–23.03 | Giving furniture? |
| 23.10–25.95 | Standard sizes, clean and undamaged. |
| 26.97–28.67 | To donate essentials in Lucknow, |
| 28.74–29.70 | download Help. |

## QA summary
30.000000 s · H.264 High 1080×1920 yuv420p 30/1 · 900 frames · full decode clean · AAC-LC 48 kHz stereo · −15.1 LUFS / LRA 2.5 / −1.7 dBTP ·
captions x 121–879, y 316–436, 0 violations (26 frames, rule y 280–460) · frame 0 = winning candidate B (no fade, no caption) · thumbnail readable
at 160 px · every cut inspected on the final file (after one fix: the scale scene's icons now start with the slide-in) · text chips and badges left
of x 900 · ASR: whole-file pass recognises every word in order apart from "it has" → "it is", apostrophes and the number as words; hook, figure,
payoff and CTA windows match · **not listened to / not watched in real time** (ASR + frame sheets). Details: output `QA.md`.
