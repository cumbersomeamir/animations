# 42 — english-29 (2026-12-02, batch 29) 30 s #01 — English: "Can you open it?" — why food banks ask for pull-tab cans: no can opener, or one that is hard to use

**Status: DONE.** `videos/help/production/30s/2026-12-02-english-29/help-30s-english29-01.mp4` · SHA-256 `9274f92a3d9e3beb251eb4cbc72da19de874f33394933357cfcc0b0455306d8d`.
Thumbnail `help-30s-english29-thumbnail.png` (frame 0 + "CAN YOU / OPEN IT?") · SHA-256 `bababd3f783a155d3fa03f2cab03b566bbec0a9592f4a1d5ae8be11bfa12653f`.
Checks before starting (brief): no render, ffmpeg or voice process active ("if prior work is active let it finish first" — none was); batch 28
complete and pushed (HEAD = origin `0c43188`; MP4 SHA prefix 2fc1aef1, untouched); no `2026-12-02-english-29` folder locally or on
`origin/claude-video/help`; disk 59 GB free. Fresh container: the git-ignored Kokoro venv/models (`tests/10s/pre-reset-2026-11-02/.venv`, `models/`)
and the Vosk ASR model were missing and were rebuilt from their documented sources (kokoro-onnx 0.6.1 from PyPI + GitHub release model-files-v1.0;
vosk 0.3.45 + vosk-model-small-en-us-0.15); the repo's `education/pilot-01/tools/asr_check.py` was used for ASR.

## Brief (2026-12-02, kept for future iterations)
Topic "Why a food bank may ask for pull-tab cans": verify a real organisation and its stated accessibility or preparation needs; latest Help icon.
**Thumbnail and truthful frame-zero direction:** a large metal pull-tab beside a bare hand, "CAN YOU OPEN IT?"; deliberate art direction — one
dominant subject, bold silhouette, tonal separation, strong depth, restrained brand palette, a very large 2–5 word hook readable at 160 px; **make
two frame-zero candidates, compare at phone-grid size and export only the winner**; the opening scene must pay off the thumbnail promise. Check
actual prior topics and approved app context; if repeated, choose a materially different verified subject with a fresh thumbnail. Existing visual
style, current branding, sparse upper safe-zone English captions, English VO, licensed/original music, app-relevant CTA; one visual idea per shot,
purposeful motion, hook 0–3 s, proof by 21 s, payoff by 27 s; primary sources; 30.000 s 1080×1920 H.264/yuv420p AAC; full decode; check captions,
cuts, thumbnail and audio; exact output `videos/help/production/30s/2026-12-02-english-29/help-30s-english29-01.mp4`. No paid APIs, Blender or
social publishing.

## Topic check (records 12–41) → proposal KEPT
No record, script or caption mentions pull-tabs, ring-pulls, can openers or easy-open food (grep of context and every `src/script.json`). Nearest
episodes and how this differs: english-10 (record 23, toiletries as well as food), english-13 (record 26, client-choice pantries), english-08
(record 21, date labels; a tin appears only as a prop), english-25 (record 38, kitchen fuel and staples), english-09/23 (an item must fit the
person). The core question here is new — *can the person actually open the food they are given?* — and so is the donor action (check that a can
opens by hand / choose pull-tab lids), the mechanism (a ring that lifts and peels the lid) and the setting (a can close-up, a cupboard with no
opener, a food bank's request).

## LIVE feedback applied (verbatim in 11)
Style kept (stage, palette, narrator, soundtrack, caption look, CTA; new choreography: a three-quarter can close-up whose ring lifts and peels the
lid, a bare puppet hand, an empty cupboard with a dashed missing opener, a slipping opener, a shelf where the pull-tab can rises, a most-needed list,
a can dropping into a donation box). Broad, practical giving advice tied to the app's purpose (donating food essentials) and the CTA.
Icon re-taken from Google Play on 2026-12-02 before QA.

## Store / icon check (2026-12-02)
Play listing downloaded directly: "Updated on Sep 15, 2026". The og:image at =s512 is **byte-identical** to `assets/icon.png` (SHA-256
0646d82d…eebd4); the CTA draws that file. No App Store link on the listing.

## Frame zero and thumbnail: two candidates, phone-grid comparison
- **A — three-quarter lid close-up:** a squat soup can (green/cream label) filling ~60% of the stage width, its large metal ring standing up in
  the middle of the lid against a dark radial backdrop; a bare puppet hand open beside it (right, inside x ≤ 900).
- **B — side-view can:** a taller can in profile, the ring raised above its top edge, the hand larger beside it.
- **Comparison:** both rendered as thumbnails and tiled at 160 px wide in a 3:4 centre crop (Reels/TikTok grid) and full 9:16 (Shorts), next to
  the english-26/27/28 thumbnails. Round 1 showed weak tonal separation in both and A's can running past the floor line → both rebuilt (dark
  backdrop behind the ring, bigger ring, can on the floor). Round 2: hooks equally legible; **A wins** on dominant subject, silhouette of the ring
  against the dark backdrop and depth (three-quarter lid), and because the lid that opens in the first 3 s is in view; B reads as a small object.
  Only A was exported; B's code path was deleted. Comparison image kept outside the repo (session scratchpad `phone_grid2.png`).
- **Payoff of the promise:** 1.2–1.6 s the hand reaches and hooks the ring; 1.6–2.6 s the lid peels back and shows the soup; ✓ at 2.6 s, while the
  narration says "No can opener? This can opens by hand."
- Thumbnail = frame 0 with the plaque hidden + "CAN YOU" (cream) / "OPEN IT?" (yellow) at 150 px on a dark band inside the 3:4 crop + Help badge.

## Story (Theory of Marketing) and final script (English; 73 words; 23.1 s of speech)
| Beat | Start–end (s) | Line |
|---|---|---|
| Hook (answer shown) | 0.10–2.62 | No can opener? This can opens by hand. |
| Superhook 1 | 3.40–7.27 | That matters, because people getting food help may not own a can opener. |
| Superhook 2 | 7.90–9.43 | Others find one hard to use. |
| Open question | 10.05–11.53 | So what do food banks ask for? |
| Proof 1 (named organisation) | 12.15–16.01 | Central Texas Food Bank asks donors to consider pop-top lids. |
| Proof 2 (other food banks) | 16.65–20.59 | Other food banks list pull-tab cans among their most-needed items. |
| Payoff | 21.50–24.86 | So before you donate a can, check that it opens by hand. |
| CTA | 27.10–29.67 | To donate essentials in Lucknow, download Help. |

## Sources (accessed 2026-12-02) and claim status
- **O1** Central Texas Food Bank, "What's the best non-perishable food to donate to your Food Bank?" (news page dated 5 May 2015, live on the food
  bank's own site; https://www.centraltexasfoodbank.org/news/what%E2%80%99s-best-non-perishable-food-donate-your-food-bank; local SHA-256 prefix
  e3bb9b00…): "it's most beneficial for us to provide our clients with food they can use. Consider donating food with pop-top lids for our clients
  who may have difficulty opening cans with a can opener. Many of our clients are children. … easy-to-open packaging and no-cook food items."
- **O2** All Faiths Food Bank (Sarasota, Florida), most-needed items flyer (PDF created 5 Mar 2018;
  https://www.allfaithsfoodbank.org/wp-content/uploads/2018/03/Most-needed-items-flyer.pdf; prefix f262a613…): "Packaged or canned fruit … please
  look for 100% juice and pull-tab tops"; "Canned veggies - please look for pull-tab tops"; "Please select soup, stew and canned goods with pull-tab
  tops and no added salt or sugar".
- **O3** Operation Food Search (St. Louis), "Most Wanted Food Drive Donations" (PDF created 27 Oct 2016;
  https://operationfoodsearch.org/wp-content/uploads/2017/10/Most-Needed-Food-Drive-Donations.pdf; prefix 4fba2a06…): "POP TOP CANS ARE ESPECIALLY
  APPRECIATED"; the list also asks for "Can Openers".
- **N1** CBC News, Kate Bueckert, "Top 3 items needed by Waterloo region's food bank are pull-tab cans, tomato sauce and rice" (8 Dec 2023;
  https://www.cbc.ca/news/canada/kitchener-waterloo/top-three-items-food-bank-needs-waterloo-region-1.7052025, read via the CBC Lite copy; prefix
  87482cc5…): interim CEO Kim Wilhelm — "The great thing about pull tabs is you don't need to have a can opener to open them, which is really
  essential for those who may be on food assistance"; "Typically stews and soups are really great things that come in the pull tab cans."
- Not used: the Food Bank of Waterloo Region's own site and UK food-bank pages (bot check, HTTP 403 — not worked around); Feeding America's
  donation blog (no pull-tab statement); the US ACL food-pantry tip sheet (no relevant statement).

| Claim (spoken) | Status | Support |
|---|---|---|
| No can opener? This can opens by hand. | documented | N1 |
| That matters, because people getting food help may not own a can opener | documented (food bank's stated reason) | N1; O3 asks for can openers |
| Others find one hard to use | documented | O1 ("difficulty opening cans with a can opener") |
| So what do food banks ask for? | question | — |
| Central Texas Food Bank asks donors to consider pop-top lids | documented (near-verbatim) | O1 |
| Other food banks list pull-tab cans among their most-needed items | documented (three examples) | O2, O3, N1 |
| So before you donate a can, check that it opens by hand | editorial takeaway | O1–O3, N1 |
| To donate essentials in Lucknow, download Help | verified capability | Play listing |
On screen: "CONSIDER / POP-TOP LIDS" (O1); list "SOUP & STEW / CANNED FRUIT / PULL-TAB TOPS" (O2); source lines naming O1–O3 and N1.
Not claimed: that every food bank prefers pull-tabs or refuses plain cans; how many clients lack an opener; any Lucknow food bank's needs; that Help
collects or distributes canned food.

## Storyboard (8 scenes; cues in output `src/cues.json`)
| Scene | Time | Action |
|---|---|---|
| A Hook | 0–3.1 | Frame 0 (candidate A): soup can close-up, big ring raised against a dark backdrop, bare hand beside it ("CAN YOU OPEN IT?"). The hand hooks the ring, the lid peels back to show the soup, ✓. |
| B No opener | 3.1–7.6 | A neighbour holds a plain can of beans; the cupboard opens on "people" — empty; a dashed outline of a can opener on "own" and ✗ on "opener" ("NO CAN OPENER"). |
| C Hard to use | 7.6–9.75 | A plain can with a butterfly opener on its rim; a bare hand grips it; the opener jitters and slips ("HARD TO USE"). |
| D Question | 9.75–11.85 | A FOOD BANK bag; "?" badge ("WHAT DO THEY ASK?"). |
| E Organisation | 11.85–16.35 | A shelf of three cans; on "pop-top" the middle can rises, its ring lifts and glints, ✓; source line ("CENTRAL TEXAS / FOOD BANK" → "CONSIDER / POP-TOP LIDS"). |
| F Other food banks | 16.35–21.2 | A MOST NEEDED board: SOUP & STEW, CANNED FRUIT, then PULL-TAB TOPS highlighted and ticked; source lines ("OTHER FOOD BANKS TOO"). |
| G Payoff | 21.2–26.9 | A helper lifts a can to check it; the ring lifts on "opens by hand", ✓; the can drops into a DONATIONS box, ✓ ("BEFORE YOU DONATE" → "OPENS BY HAND?"). |
| I CTA | 26.9–30 | Helper + neighbour with the essentials sack; real Help icon + name; "LUCKNOW". |

## Captions (English; zone x 100..900, y 280..460)
| Time (s) | Card |
|---|---|
| 0.07–1.04 | No can opener? |
| 1.11–2.97 | This can opens by hand. |
| 3.24–5.66 | That matters, because people getting food help |
| 5.73–7.62 | may not own a can opener. |
| 7.80–9.78 | Others find one hard to use. |
| 9.90–11.88 | So what do food banks ask for? |
| 12.00–13.37 | Central Texas Food Bank |
| 13.44–16.36 | asks donors to consider pop-top lids. |
| 16.53–18.65 | Other food banks list pull-tab cans |
| 18.72–20.94 | among their most-needed items. |
| 21.36–22.97 | So before you donate a can, |
| 23.04–25.21 | check that it opens by hand. |
| 26.97–28.67 | To donate essentials in Lucknow, |
| 28.74–29.70 | download Help. |

## QA summary
30.000000 s · H.264 High 1080×1920 yuv420p 30/1 · 900 frames · full decode clean · AAC-LC 48 kHz stereo · −15.1 LUFS / LRA 3.1 / −1.7 dBTP ·
captions x 165–835, y 316–436, 0 violations (28 frames, rule y 280–460) · frame 0 = winning candidate A (no fade, no caption) · thumbnail readable
at 160 px · every cut inspected on the final file (after the 9.75 s arm fix) · ASR recognises every word · **not listened to / not watched in real
time** (ASR + frame sheets). Details: output `QA.md`.
