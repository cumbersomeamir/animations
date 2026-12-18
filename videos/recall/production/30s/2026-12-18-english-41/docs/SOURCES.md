# Sources and claim check — Recall english-41 "Who winds this watch?" (how a self-winding watch's rotor moves when you move)

A research sub-agent read these on 2026-12-18 using WebSearch and WebFetch; the key quotes were re-checked by text search in the
downloaded copies before writing this file.

**Marks:**
- **[full]**: the document's full text was downloaded and the quote was found by text search.
- **[verbatim]**: the quote was re-checked word for word in a second, separate download.
- **[fetch]**: the text came through a summariser and is used as support only.

Every narrated claim has at least one [full] or [verbatim] source.

## Topic check → kept
**Watches, rotors, oscillating weights and self-winding** appear nowhere in F01–E40. This was checked in `context/05-progress.md`,
`context/11-production-format.md`, the episode records and a `git grep` of the branch ("watch", "rotor", "self-winding",
"automatic", "mainspring"). The only "watch" hit is an unrelated on-screen "WATCH!" in `context/12-production-30s-01.md`.
The nearest episodes are different questions (E38 a light switch snapping, E39 a tape-measure hook, E40 a door closer).
The requested topic is new and is kept as asked: how a mechanical self-winding watch's rotor moves when you move, with one clear cut-away.

## One mechanism (what the cut-away shows)
The cut-away follows a generic bidirectional automatic like the ETA 2824-2 (S1, S2), unbranded and simplified.
- **Rotor** (the "oscillating weight"): a half-disc with a heavy rim, on a central ball bearing, free to turn all the way round (S1, S8, S18).
- **Why it moves:** its heavy side is pulled toward the ground. When the arm swings, the case turns in its own plane; the rotor lags
  (gravity holds its heavy side down, and its inertia resists the change), so the case turns around it (S8, S10, S18).
  When the watch lies flat, gravity gives no torque about the axis (S9, S10).
- **Winding:** the rotor's pinion drives a reversing wheel and an auxiliary reversing wheel (each with a one-way clutch), then a
  reduction wheel, the ratchet-wheel driving wheel and the ratchet wheel on the barrel arbor, which winds the mainspring; a click holds
  the ratchet (S1). In a bidirectional design both rotor directions wind (S2, S11); a slip spring stops over-winding (S12).
- **Off the wrist:** the wound mainspring drives the going train and the balance for a day or more (S1, S8).

## Sources read
| # | source | read as | used for |
|---|---|---|---|
| S1 | ETA 2824-2 Technical Communication, https://shopb2b.eta.ch/technicaldocuments/index/pdf/id/1883 | [full][verbatim] | part names (oscillating weight, ball bearing, reversing wheel, auxiliary reversing wheel, ratchet wheel driving wheel, ratchet wheel); "Minimum power reserve 38 h", "Typical power reserve 42 h" |
| S2 | ETA 2824-2 product page, https://portal.eta.ch/en/2824-2-2824-2-5.html | [full] | "Self-winding mechanism, bidirectional" |
| S3 | ETA 7750 product page, https://portal.eta.ch/en/7750-7750-5.html | [full] | counter-example: "Self-winding mechanism, unidirectional" |
| S4 | ETA 7750 Technical Communication, https://portal.eta.ch/technicaldocuments/index/pdf/id/2080 | [full] | support: power reserve, parts |
| S5 | US 1,576,120 (J. Harwood), https://patents.google.com/patent/US1576120A/en | [full][verbatim] | history only (a swinging weight with bumpers; not narrated) |
| S6, S7 | Science Museum Group: Harwood self-winding wristwatch c.1928; Rolex Oyster Perpetual 1931 | [fetch] | history only (not narrated) |
| S8 | US 6,543,929 B1, https://patents.google.com/patent/US6543929 | [full][verbatim] | the rotor can turn 360° either way; arm movements swing it inertially; 36–48 h reserve "whether worn or not" |
| S9 | US 10,338,527 B2 (Swatch Group), https://patents.google.com/patent/US10338527B2/en | [full][verbatim] | single- or both-direction winding; gravity negligible when flat; 5 barrel turns ≈ 500 rotor turns |
| S10 | EP 4 121 822 A1 (Cartier), https://patents.google.com/patent/EP4121822A1/en | [full][verbatim] | horizontal: the unbalance gives no torque at the axis |
| S11 | US 9,811,053 B2 (Audemars Piguet), https://patents.google.com/patent/US9811053B2/en | [full][verbatim] | the barrel arbor is driven "always in the direction of winding, whatever the direction" of the weight |
| S12 | US 8,573,832 B2 (ETA), https://patents.google.com/patent/US8573832B2/en | [full][verbatim] | slip spring (over-wind protection; not narrated) |
| S13 | US 4,057,885 A (ETA), https://patents.google.com/patent/US4057885A/en | [full][verbatim] | an oscillating weight with a heavy-metal segment at its rim |
| S14 | Seiko Museum, Magic Lever, https://museum.seiko.co.jp/en/knowledge/trivia04/ | [full][verbatim] | "what varies": a pawl lever instead of reversing wheels |
| S15–S17 | Seiko Gyro Marvel; CH 284 841 A (Pellaton); US 2,917,955 A | [full] | "what varies": other conversion systems |
| S18 | Horopedia, "Oscillating weight", https://horopedia.org/oscillating-weight/ (secondary, translated) | [full][verbatim] | half-disc pivoting freely; heavy rim; drawn toward the ground by gravity |
| S19 | Tissot Powermatic 80 page (secondary) | [fetch] | "what varies": reserves up to 80 h |

Not reachable: rolex.com (403), Fondation de la Haute Horlogerie / Berner dictionary (404), Britannica, IWC (403). Nothing narrated depends on them.

## Key quotes
- S18 [verbatim]: "The oscillating weight takes the form of a half-disc (sometimes a little less) pivoting freely around its Axis . On the periphery of the oscillating weight is a segment made of heavy Metal … As the wearer moves, the oscillating weight is drawn toward the ground by the effect of gravity . The axis of the oscillating weight carries a pinion that drives the self-winding mechanism as the oscillating weight moves."
- S8 [verbatim]:
  - "Generally, the rotor can rotate 360° in either direction."
  - "the user's random and often rapid arm movements cause the rotor to swing back and forth inertially in both directions around the rotor axis, thereby winding the watch spring. The watch spring generally stores sufficient energy to keep the watch operating 36-48 hours, whether worn or not."
- S9 [verbatim]:
  - "can wind the spring using the energy the weight produces either in a single direction of rotation only or in both directions of rotation, depending on which mechanism it is connected to."
  - "In the case where the watch is in a horizontal position or lying flat, the effect of gravity is negligible"
  - "five barrel turns are sufficient to wind the spring, which corresponds to five hundred turns of the oscillating weight"
- S10 [verbatim]: "When the watch is in a horizontal position, gravity is parallel to the axis of rotation of the mass. Therefore, the unbalance of the mass does not generate any torque at the axis."
- S11 [verbatim]: "… it drives the barrel arbor of the barrel always in the direction of winding, whatever the direction of movement of the oscillating weight is."
- S2 [full]: "Self-winding mechanism, bidirectional … Typical power reserve: 42 hours"; S3 [full]: "Self-winding mechanism, unidirectional … Typical power reserve: 54 hours".
- S1 [verbatim]: "Minimum power reserve 38 h", "Typical power reserve 42 h"; parts list: "Oscillating weight", "Ball bearing", "Reversing wheel", "Auxiliary reversing wheel", "Ratchet wheel driving wheel", "Ratchet wheel".
- S13 [verbatim]: "an automatic timepiece oscillating weight of the type comprising a heavy-metal segment and a metallic center portion".

## Claim map (narration → source)
| line | claim | source |
|---|---|---|
| l01–l02 | who winds this watch? you do, just by moving your arm | S8 ("arm movements cause the rotor to swing … thereby winding the watch spring"), S18 |
| l03 | inside, a heavy half-moon rotor turns freely on a center pivot | S18 (half-disc, pivoting freely, heavy rim), S8 (360° either way), S1 (ball bearing), S13 |
| l04 | gravity pulls its heavy edge down, so when you swing your arm, the watch turns around it | S18 ("drawn toward the ground by the effect of gravity"), S10 / S9 (gravity acts through the unbalance, except when flat), S8 (the rotor swings relative to the case) |
| l05 | that motion drives tiny gears that wind the mainspring tighter | S1 (winding train to the ratchet wheel on the barrel arbor), S18 (the axis carries a pinion that drives the self-winding mechanism) |
| l06 | in many watches, reversing wheels make both directions wind | S1 + S2 (2824-2: reversing wheels, bidirectional), S11; "many", not all: S3, S9, S14 |
| l07 | off your wrist, the wound spring gently unwinds, keeping it ticking overnight | S8 (36–48 h "whether worn or not"), S1 (38 h minimum for the 2824-2) |

## Facts, what varies, and illustration
- **Facts (sourced):** the rotor is a heavy-rimmed half-disc on a central bearing that can turn all the way round; gravity pulls its
  heavy side down, so when the case turns the rotor moves relative to it; that relative motion drives a gear train to the ratchet wheel
  and mainspring; in bidirectional designs reversing wheels make both directions wind; a wound watch keeps running for well over a night.
- **What varies (not claimed either way):**
  - Some automatics wind in one direction only (ETA 7750, S3; S9); others use pawl levers (Seiko Magic Lever, S14) or Pellaton-type cams (S16).
  - Power reserves differ by calibre: 38–42 h (2824-2), 54 h (7750), up to 80 h (Powermatic 80, S19).
  - Real winding trains reduce far more (about 100:1, S9) than the ~4.5:1 drawn.
- **Illustrative (not claims):**
  - One generic, unbranded bidirectional movement is drawn, cut away; parts are simplified, enlarged and spread out so they read.
  - The rotor's motion is slowed (a real rotor swings faster), the balance is slowed (drawn at three ticks a second; a 2824-2 beats 8 times a second), and the spring winds and unwinds far faster than real so the change can be seen.
  - The pawl ticks and whirr in the sound are illustrative.
  - Inertia also makes the rotor lag; the narration names only gravity, and the gravity shot shows the case upright (gravity gives no torque when the watch is flat).
- **Not claimed:**
  - That every automatic winds both ways; that gravity alone does it; that gravity acts when the watch lies flat.
  - That the rotor spins continuously while worn.
  - Any exact ratio, reserve, brand or calibre in the narration; any inventor or patent priority.
