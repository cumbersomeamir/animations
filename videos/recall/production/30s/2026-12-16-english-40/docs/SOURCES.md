# Sources and claim check — Recall english-40 "Why does it slow at the end?" (why a door closer slows a door just before it shuts)

A research sub-agent read these on 2026-12-16 using WebSearch and WebFetch.

**Marks:**
- **[full]**: the document's full text was downloaded and the quote was found by text search.
- **[verbatim]**: the quote was re-checked word for word in a second, separate download.
- **[fetch]**: the text came through a summariser and is used as support only.

Every narrated claim has at least one [full] or [verbatim] source.

## Topic check → kept
**Door closers** (the hydraulic overhead closer, its spring, piston, oil, valves or latch speed) appear nowhere in F01–E39. This was checked in `context/05-progress.md`, `context/11-production-format.md`, the episode records and a `git grep` of the branch for "closer" and "door closer".

The nearest episodes are different questions:
- E37 shows how a lift finds its floor; it reuses the café back-wall door opening, not a closer.
- E38 is about a light switch snapping.

The requested topic is therefore new and is kept as asked: why a door closer slows a door just before it shuts, with the hydraulic passage shown in an animated cut-away.

## One mechanism (what the cut-away shows)
The cut-away follows the generic rack-and-pinion closer in Schlage US 4,378,612 and US 10,858,872.

**Parts:** a sealed cylinder of oil. Inside it, a piston with rack teeth meshes with the pinion, the spindle that the arm turns, and a coil spring sits at one end.

**Opening the door:**
- The arm turns the pinion.
- The rack drives the piston, which squeezes the spring.
- A check valve in the piston head opens, so the oil crosses freely.

**Closing:**
- The spring pushes the piston back and the check valve seats.
- The oil must leave through ports in the cylinder wall, run through passages in the body past screw-in needle valves (main/sweep and latch), and return behind the piston.

**The last few degrees:** the piston head passes the main port and covers it. Only the latch valve is left, so its setting now meters the speed.

The narration says the second valve is "set to ease the door in". That is how the brief's slowing closer is set up, but the latch valve can also be set faster (see "What varies").

## Sources read
| # | source | read as | used for |
|---|---|---|---|
| P1 | US 4,378,612 A (Schlage, 1983-04-05), https://patents.google.com/patent/US4378612A/en | [full][verbatim] | the piston head passes the fluid passage; then oil reaches only the latch speed valve and is metered at the latch rate; threaded metering screws |
| P2 | US 10,858,872 B2 (Schlage, 2020-12-08), https://patents.google.com/patent/US10858872B2/en | [full][verbatim] | rack and pinion, check valve; the spring drives the door while the fluid resists and slows it; screws change the passage area; viscosity varies with temperature |
| P3 | US 5,502,874 A (Schlage, 1996-04-02), https://patents.google.com/patent/US5502874A/en | [full][verbatim] | latch zone "about the last 10 to 15 degrees"; this design latches *faster* (counter-example) |
| P4 | US 4,793,023 A (Yale Security, 1988-12-27), https://patents.google.com/patent/US4793023A/en | [full] (re-confirmed via a summariser) | wall passages "obscured or opened by a portion of the piston"; latch can be fast or slow, "adaptable to either alternative" |
| P5 | US 3,220,047 A (Schlage, 1965-11-30), https://patents.google.com/patent/US3220047A/en | [full] (OCR text) | the piston blocks the passageway and the latching stage begins; braking and a "quick release" final push both described |
| P6 | US 4,019,220 A (Reading Door Closer, 1977), https://patents.google.com/patent/US4019220A/en | [full] | a ball check valve lets oil flow freely while the door opens |
| ADA | 2010 ADA Standards §404.2.8.1, https://www.access-board.gov/ada/ ; https://www.ada.gov/law-and-regs/design-standards/2010-stds/ | [full][verbatim] | context only: 90° → 12° from the latch in at least 5 s (not narrated) |
| LCN1 | LCN 4050A EDA/HEDA installation instructions (Allegion, 2019), https://us.allegion.com/content/dam/allegion-us-2/web-documents-2/InstallInstructions/LCN_4050A_Series_EDA_HEDA_Installation_Instructions_013435.pdf | [full] | latch speed controls the last few degrees; closing time evenly divided between main and latch speed; two separate adjustments |
| LCN2 | LCN 4040XP brochure (Rev. 04/26), https://us.allegion.com/content/dam/allegion-us-2/web-files/lcn/information-documents/LCN_4040XP_Brochure_015520.pdf | [full] | support: separate sweep and latch valves |
| DK1 | dormakaba 7300 series sheet (Rev 06/07), https://dhwsupport.dormakaba.com/hc/article_attachments/360068213833 | [full] | latch valve adjustment; "Door should not slam in order to close." |
| DK2 | dormakaba TS93 T/TH sheet (08-2019); TS Compakt brochure (2023): manufacturer PDFs, URLs not recorded | [full] | the latch zone varies: 7° (TS93); 180–15° / 15–0° ranges (TS Compakt) |
| N | Norton 7500 data sheet: manufacturer PDF, URL not recorded | [full] | sweep range, then latch range at 10° |
| G | GEZE TS 3000 V / TS 5000 brochure (2011), https://construnews.com/archivos/124703/ts_3000_v_ts_5000_product_brochure.pdf | [full] | counter-example: "accelerated in the last degrees" (latching action) |
| H/S | Hager 5200 sheet (Rev 5); Safelincs glossary (retailer, secondary) | [full] | support: separate latch speed that can be increased or reduced |

## Key quotes
- P1 [verbatim]: "The door continues to close under control of the main speed regulating valve 20 until the piston head 61 passes fluid passage 25. At this point, fluid enters the speed control system only through area 16 and into the latch speed valve port 34 and passes the latch speed regulating valve 10, where it is metered at the latch speed rate."
- P2 [verbatim]:
  - "When the door 80 is released from the fully open position 83, the spring of the closer 100 drives the door 80 in a closing direction, while the hydraulic fluid resists such movement and slows the door speed."
  - "advancing the screw of the main speed adjustment valve 264 may reduce the effective cross-sectional area of the proximal passage 251 at the branch 254, thereby reducing … the closing speed of the door 80 in the main swing zone."
  - "the viscosity of the hydraulic fluid may vary with the environmental temperature"
- P4 [full]:
  - "passageways are disposed in the wall of the closer and are occasionally obscured or opened by a portion of the piston as it moves in closing the door."
  - "It may be that the latch speed will be selected as relatively fast compared to a slow sweep speed … On the other hand, the sweep could be fast as in the event of a fire and the latching be relatively slow and quiet. The present arrangement is adaptable to either alternative."
- P3 [verbatim]: "For control of latching speed, which occurs during about the last 10 to 15 degrees of closing, … provides the higher latching speed required."
- LCN1 [full]:
  - "Latch Speed (L)- this controls door speed during the last few degrees of door closing."
  - "Closing time should be 5 to 7 seconds, evenly divided between main speed and latch speed."
- DK1 [full]: "Adjust latch valve counterclockwise to increase latch speed… Door should not slam in order to close."
- G [full]: "The door movement is accelerated in the last degrees of closing in order to overcome closing resistance, e.g. air resistance"
- ADA [verbatim]: "from an open position of 90 degrees, the time required to move the door to a position of 12 degrees from the latch is 5 seconds minimum."

## Claim map (narration → source)
| line | claim | source |
|---|---|---|
| l02 | fast at first, then it creeps the last few inches | P1, LCN1 (main vs latch speed; with the latch set slow) |
| l03 | the closer hides a spring and a piston in oil | P2, P1 |
| l04 | opening the door squeezes the spring | P2 (rack and pinion; spring compressed on opening) |
| l05 | the spring pushes back; the oil must squeeze out through narrow valves | P2 ("the hydraulic fluid resists … and slows the door speed"; screw valves set the passage area), P1 |
| l06 | near the end the piston covers the main port, so oil leaves through a second valve, set to ease the door in | P1 (verbatim), P4 (wall passages covered by the piston), LCN1, DK1 ("should not slam") |
| l07 | two screws, two speeds: one for the swing, one for the last few degrees | LCN1, P1, P2, DK1 |

## Facts, what varies, and illustration
- **Facts (sourced):**
  - The spring closes the door and the oil resists it.
  - The check valve lets oil cross freely while the door opens and seats while it closes.
  - The piston covers ports in the cylinder wall.
  - Screw (needle) valves set the passage size.
  - Sweep and latch speeds are adjusted separately.
  - The latch speed governs the last few degrees.
- **What varies (not claimed either way):**
  - The latch zone is about 7° (TS93), 10° (Norton 7500), 15° (TS Compakt) or "about 10 to 15" (P3). The narration says "the last few degrees".
  - Latching can be set slower (ease in, as shown) or faster (a final push to latch, as in P3 and GEZE).
  - Designs may use ports in the wall, a tube valve or a plunger.
  - Closers may be rack-and-pinion or cam-action (TS93, GEZE).
  - Recommended closing times are about 3–7 s, depending on the brand.
- **Illustrative (not claims):**
  - One generic, unbranded rack-and-pinion closer is drawn, cut along its centre line.
  - Ports, passages, valves and oil-flow dots are drawn several times larger than real.
  - The giant door takes about 11 s to close, slower than a real 3–7 s close, so the hand-over can be seen.
  - Flow-dot speeds and glows are drawings, not measurements.
  - The café door's fast-then-creep motion is exaggerated.
- **Not claimed:**
  - That every closer slows at the end.
  - That the ADA rule covers the last 12°.
  - Any oil type or brand.
  - Any brand's internals.
  - That latch speed adds closing force; LCN says to adjust the spring if a door will not latch.
