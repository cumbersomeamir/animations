# 43 — english-30 (2026-12-03, batch 30) 30 s #01 — English: "Is cloth enough?" — winter smog: cloth and scarves are not effective; choose well-fitted N95 masks; outdoor workers

**Status: DONE.** `videos/help/production/30s/2026-12-03-english-30/help-30s-english30-01.mp4` · SHA-256 `ec505db6ae3c70f92ea5bac553f452ff95c1c8f61b304d772fe7293fb12a3a3c`.
Thumbnail `help-30s-english30-thumbnail.png` (frame 0 + "IS CLOTH / ENOUGH?") · SHA-256 `0f7efdb7b43bd3ba4dc87f683a6971604a7dc9f5a911b7939899c9ce76dd9a1c`.
Checks before starting (brief): no render, ffmpeg or voice process active ("let any active prior render finish" — none was); batch 29 complete and
pushed (HEAD = origin `4556886`; MP4 SHA prefix 9274f92a, untouched); no `2026-12-03-english-30` folder locally or on `origin/claude-video/help`;
disk 59 GB free; toolchain present (same container as batch 29).

## Brief (2026-12-03, kept for future iterations)
Proposed topic "Why a donated pair of shoes needs the right size and condition": a documented charity sorting process and one verified
contribution; thumbnail "two mismatched shoes above a fitting outline, WILL THEY FIT?". **Verify actual topic history and primary sources; if
repeated, choose a substantially different subject within the approved genre and design a fresh truthful cover.** Two distinct frame-zero thumbnail
candidates compared at 160 px; one dominant subject, bold silhouette, high contrast, very large 2–5 word hook, immediate payoff in the opening
scene. Approved visuals, branding and feedback; English VO and captions; licensed/original music; safe text placement; purposeful motion; brief app
CTA; 30.000 s 1080×1920 H.264/yuv420p AAC; full decode and QA; first-frame thumbnail and source notes; exact output
`videos/help/production/30s/2026-12-03-english-30/help-30s-english30-01.mp4`. No paid APIs, Blender or social publishing.

## Topic check (records 12–42) → proposal REPLACED
- **Covered:** record 22 (**english-09**, 2026-11-08) — why "brand new" shoes can still be unusable: a fictional shoe collection sorts donations and
  checks pair, sole and size; that is the proposal's question (size and condition), object (a pair of shoes), mechanism (sorting) and cover idea
  (will they fit?). Record 12 (production-01) also taught "what size fits?" for donated clothes; english-23 (record 36) covered fit for a wheelchair.
- **Replacement (substantially different subject, same genre):** *Is a cloth over your face enough in winter smog — and what should a donor give?*
  Broad (winter air in north India is often poor to severe), informative (India's health ministry: cloth and scarves are not effective; well-fitted
  N95/N99 on badly polluted days; outdoor workers at higher risk), tied to donating essentials (if you donate masks, choose N95, not cloth). No
  record, script or caption mentions smog, AQI, air pollution, N95 or face masks (grep of context and every `src/script.json`). Different from
  english-24 (indoor carbon monoxide from fires), english-18 (heat and roofs) and english-27 (dengue) in question, object, setting and mechanism.

## LIVE feedback applied (verbatim in 11)
Style kept (stage, palette, narrator, soundtrack, caption look, CTA; new choreography: a large masked profile with smog particles passing through a
cloth, an advisory card crossing out cloth, scarf, handkerchief and paper mask, particles stopping at a sealed N95, an AQI bar marked at 200,
outdoor workers in drifting smog, a clock running, a box of N95 masks handed over with a close-up inset). Smog is drawn with props (drifting puffs,
particles) and a dark backdrop behind the hero object, not a palette wash (batch-24 rule). Icon re-taken from Google Play on 2026-12-03 before QA.

## Store / icon check (2026-12-03)
Play listing downloaded directly: "Updated on Sep 15, 2026". The og:image at =s512 is **byte-identical** to `assets/icon.png` (SHA-256
0646d82d…eebd4); the CTA draws that file. No App Store link on the listing.

## Frame zero and thumbnail: two candidates at 160 px
- **A — profile with a cloth over the face:** a big puppet profile (head ×2.6) in a light head wrap, a red check cloth over nose and mouth, bright
  particles streaming in from the right against a dark backdrop.
- **B — magnified weave:** a lens over the cloth's weave (red/cream threads with gaps) with particles slipping through.
- Both tiled at 160 px wide (3:4 centre crop as in Reels/TikTok grids and full 9:16) beside the english-27/28/29 thumbnails. Round 1: A's face was
  muddy (dark slate wrap, the shade over the face) → light wrap, shoulders lifted, dark backdrop moved in front of the face. Round 2: **A wins** — one
  dominant subject that reads instantly as "a person with cloth over the face", bold profile silhouette, high contrast (red cloth and bright particles
  on dark smog); B reads as a striped disc at 160 px. Hooks equally legible. Only A exported; B's code and props deleted. Comparison image kept outside
  the repo (session scratchpad `phone_grid30b.png`).
- **Immediate payoff:** particles pass through the cloth from the first frames; red ✗ at 2.6–2.9 s on "Is it enough?".

## Story (Theory of Marketing) and final script (English; 68 words; 24.5 s of speech)
| Beat | Start–end (s) | Line |
|---|---|---|
| Hook | 0.10–2.92 | Winter smog. A cloth over your face. Is it enough? |
| Superhook (answer) | 3.56–7.20 | India's health ministry says cloth and scarves are not effective. |
| Proof 1 | 7.80–12.23 | It advises well-fitted N95 masks on badly polluted days. |
| Open question | 12.86–14.00 | So who needs them most? |
| Proof 2 | 14.60–18.87 | Outdoor workers, like street vendors, rickshaw pullers and traffic police. |
| Proof 3 | 19.47–21.15 | They breathe polluted air for hours. |
| Payoff | 21.80–25.77 | So if you donate masks, choose the N95 type, not cloth. |
| CTA | 27.10–29.67 | To donate essentials in Lucknow, download Help. |

## Source (accessed 2026-12-03) and claim status
- **M1** Ministry of Health and Family Welfare, Government of India — D.O. letter from the Secretary (Health & Family Welfare), 18 November 2024,
  with the DGHS letter of 19 October 2024 and the enclosed Health Advisory on Air Pollution (NPCCHH); scanned PDF, 29 pages,
  https://ncdc.mohfw.gov.in/uploads/pdf/Air%20Pollution%20advisory%20and%20letter%20by%20Sec%20Health-2024.pdf (local SHA-256 prefix cc031079…;
  quotes corrected from OCR):
  - PDF p. 1: "The Air Quality Index (AQI) often reports levels ranging from poor to severe, particularly during the winter months."
  - PDF p. 12: "Outdoor working groups: Those with possibility of prolonged exposures such as traffic policemen, traffic volunteers, construction
    workers, road sweepers, rickshaw pullers, auto-rickshaw drivers, roadside vendors, and others working outdoors in air polluted settings … are at
    higher risk."
  - PDF p. 20 (Optional choices): "If you choose to use face mask, the disposable N95 or N99 is useful provided user instructions are followed.
    These masks may help provided the period of exposure is short. Masks should have proper fitting over users' mouth and nose. Ensure to replace the
    masks after usage as instructed. Paper masks, handkerchiefs, scarves and cloth are not effective."
  - PDF p. 21: "On days of poor to severe plus air pollution (AQI>200) consider use of close fitted N95 or N99 masks to reduce exposure to air
    pollution."
- Not used: NCDC's 2025 advisory update and other NCDC flipcharts/handbooks (links returned 404); press reports quoting doctors (not primary).

| Claim (spoken) | Status | Support |
|---|---|---|
| Winter smog. A cloth over your face. Is it enough? | question (premise: winter AQI poor to severe) | M1 p. 1 |
| India's health ministry says cloth and scarves are not effective | documented | M1 p. 20 |
| It advises well-fitted N95 masks on badly polluted days | documented (condensed: "consider use of close fitted N95 or N99" when AQI>200) | M1 p. 21, p. 20 |
| So who needs them most? | question (editorial framing) | — |
| Outdoor workers, like street vendors, rickshaw pullers and traffic police | documented (higher-risk group) | M1 p. 12 |
| They breathe polluted air for hours | documented (paraphrase of "prolonged exposures") | M1 p. 12 |
| So if you donate masks, choose the N95 type, not cloth | editorial takeaway | M1 p. 20–21 |
| To donate essentials in Lucknow, download Help | verified capability | Play listing |
On screen: CLOTH / SCARF / HANDKERCHIEF / PAPER MASK crossed (M1 p. 20); "N95 / N99"; "AQI > 200" (M1 p. 21); source lines naming M1.
Not claimed: that a mask makes outdoor work in smog safe; any Lucknow AQI figure, dose or health outcome; that Help distributes masks; medical advice.

## Storyboard (8 scenes; cues in output `src/cues.json`)
| Scene | Time | Action |
|---|---|---|
| A Hook | 0–3.26 | Frame 0 (candidate A): masked profile, particles streaming through the cloth; red ✗ on "enough" ("IS CLOTH ENOUGH?"). |
| B Ministry | 3.26–7.5 | HEALTH ADVISORY card (MoHFW, Nov 2024); CLOTH, SCARF crossed on their words, HANDKERCHIEF and PAPER MASK on "effective" ("HEALTH MINISTRY" → "NOT EFFECTIVE"). |
| C N95 | 7.5–12.56 | The profile with an N95: nose clip pressed and a green seal on "well-fitted"; particles stop at the mask; "N95 / N99"; AQI bar with a marker at 200 on "badly polluted days" ("WELL-FITTED N95" → "ON BAD AIR DAYS"). |
| D Question | 12.56–14.3 | A smoggy street with a lamp post and drifting particles; "?" ("WHO NEEDS THEM MOST?"). |
| E Workers | 14.3–19.17 | A vendor with a cart, a rickshaw puller, a traffic police officer in smog — present dim from the slide-in, each brightening on its word ("OUTDOOR WORKERS"). |
| F Hours | 19.17–21.5 | A clock running beside the vendor in smog ("HOURS IN SMOG"). |
| G Payoff | 21.5–26.9 | A helper hands a box of N95 masks to the vendor; inset close-up of the vendor in a sealed N95; a cloth crossed out; ✓ ("DONATING MASKS?" → "CHOOSE N95, / NOT CLOTH"). |
| I CTA | 26.9–30 | Helper + neighbour with the essentials sack; real Help icon + name; "LUCKNOW". |

## Captions (English; zone x 100..900, y 280..460)
| Time (s) | Card |
|---|---|
| 0.07–2.09 | Winter smog. A cloth over your face. |
| 2.16–3.27 | Is it enough? |
| 3.42–5.03 | India's health ministry says |
| 5.10–7.55 | cloth and scarves are not effective. |
| 7.68–10.58 | It advises well-fitted N95 masks |
| 10.65–12.58 | on badly polluted days. |
| 12.72–14.35 | So who needs them most? |
| 14.49–16.76 | Outdoor workers, like street vendors, |
| 16.83–19.22 | rickshaw pullers and traffic police. |
| 19.32–21.50 | They breathe polluted air for hours. |
| 21.66–23.15 | So if you donate masks, |
| 23.22–26.12 | choose the N95 type, not cloth. |
| 26.97–28.67 | To donate essentials in Lucknow, |
| 28.74–29.70 | download Help. |

## QA summary
30.000000 s · H.264 High 1080×1920 yuv420p 30/1 · 900 frames · full decode clean · AAC-LC 48 kHz stereo · −15.0 LUFS / LRA 3.2 / −1.6 dBTP ·
captions x 201–799, y 316–435, 0 violations (28 frames, rule y 280–460) · frame 0 = winning candidate A (no fade, no caption) · thumbnail readable
at 160 px · every cut inspected on the final file · ASR recognises the script (the letter N of "N95" heard as "and") · **not listened to / not watched
in real time** (ASR + frame sheets). Details: output `QA.md`.
