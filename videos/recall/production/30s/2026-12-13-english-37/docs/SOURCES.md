# Sources and claim check — Recall english-37 "How does it know it's here?" (how an elevator knows it has reached the floor)

Read on 2026-12-13 by two research sub-agents (WebSearch/WebFetch). Marks: **[full]** the document's full text was read and the quote
found by text search; **[verbatim]** the quote was re-checked word for word in a second fetch of the page; **[summary]** the wording came
through a page summariser and is used only as a guide, not quoted as fact. Every narrated claim has at least one [full] or [verbatim] source.

## Topic check → kept (why)
The requested subject is not a repeat. The only elevator episode, **E13** (2026-11-13, "Why an elevator feels heavier as it starts
rising"), is about apparent weight (the normal force while accelerating), filmed inside the car. Nothing in F01–E36 covers how a car
senses its position, landing vanes, leveling sensors or re-leveling (checked in `context/05-progress.md`, `context/11-production-format.md`
and the episode records). Same object, different question: kept, as with E32 (fridge gasket) after E14 (fridge heat pump). The visuals
are new (dark cut-away shaft, car-top sensor) and do not reuse E13's in-car set.

## One mechanism (as the brief asks)
Shown: **a metal vane (strip) fixed in the shaft at every landing, read by a U-shaped photoelectric sensor on the car with two beams one
above the other** (level-up / level-down). Other real designs exist and are not shown: magnets with Hall-effect or magnetic sensors, a
third door-zone sensor, a perforated steel tape with an encoder, coded vanes for the floor number, and makers that call the car level when
both sensors are *off* the vane (A) or only a middle sensor is on (F). The narration describes this one design only.

## Sources read
| # | source | read as | used for |
|---|---|---|---|
| A | MCE (now Nidec), *VVMC-1000 Series Turbo DF with SCR Drive* installation manual, 42-02-7001 Rev F.1 (Feb 1999), https://acim.nidec.com/elevators/-/media/elevators/mce/pdfs/legacy-control-manuals/vvmc-scr-turbo-df-rev-f1.ashx | [full] PDF | landing system on the car top; LU = car just below a floor, LD = just above; leveling speed before the dead zone; absolute floor encoding; makers' level convention differs |
| B | MCE/Nidec, *LS-EDGE Installation*, 42-IS-0214 Rev B1 (©2021), https://acim.nidec.com/elevators/-/media/elevators/mce/pdfs/ls-edge-rev-b1.ashx | [full] PDF | another design (Hall sensors + perforated tape, door-zone magnets) — context only |
| C | Monarch NICE3000 user manual §3.4.1 "Leveling Signals" (manufacturer manual on manualslib), https://manualslib.com/manual/1226949/Monarch-Nice3000.html?page=60 | page fetched | a leveling plate at each floor on the guide rail; leveling switches on the car top |
| D | US 4,750,592 A (U.S. Elevator Corp., granted 1988-06-14), https://patents.google.com/patent/US4750592A/en | first ~40 k chars [verbatim]; rest [summary] | metal vanes at each landing; level when all sensors are on the vane; leveling speed; floor-number code vanes |
| E | US 4,245,721 A (Otis, 1981-01-20), https://patents.google.com/patent/US4245721A/en | [verbatim] full text | the U-shaped channel on the car; the vane passes between its walls and turns the receivers off in succession; photocells |
| F | US 5,509,505 A (Otis, 1996-04-23), https://patents.google.com/patent/US5509505A/en | page fetched | earlier systems: opaque vanes with opto-interrupters, or magnets with Hall sensors; a different level convention |
| G | US 4,976,338 A (1990-12-11), https://patents.google.com/patent/US4976338A/en | page fetched | level-up sensors blocked in sequence as the car moves below floor level; oil leakage can sink a hydraulic car |
| H | US 4,337,846 A (Mitsubishi Electric, 1982-07-06), https://patents.google.com/patent/US4337846A/en | page fetched | rope stretch varies with the load; relevelling with the doors open |
| I | ASME A17.1-2004 *Safety Code for Elevators and Escalators* (Public.Resource.Org copy), https://archive.org/details/gov.law.asme.a17.1.2004 | [full] OCR text | §1.3 definitions of leveling, leveling zone, two-way automatic maintaining leveling device; §2.26.1.6 |
| J | California Code of Regulations, Title 8 §3009 Definitions, https://www.dir.ca.gov/title8/3009.html | page fetched | same maintaining-leveling definition (support) |
| K | U.S. Access Board, 2010 ADA Standards §407.4.4, https://www.access-board.gov/ada/chapter/ch04/ | page fetched | self-leveling within 1/2 in (13 mm) from rated to zero load (context; not narrated) |

## Key quotes
- D [verbatim]: "Conventional elevator position sensing systems employ metal vanes which are attached to the elevator shaft wall adjacent of each
  landing to indicate the approach and location of each landing." · "The elevator is level at a floor when all three sensors are on the
  vane" · "the slower speed approaching a landing is called the leveling speed" · "floor number code vanes are provided at each floor to
  produce an output binary code representing the floor number" · [summary only] "If the door zone signal is high while only one of the
  other door zone sensors is low, the controller will operate the elevator motor to level the elevator up or down, depending on which of
  the two sensors LU and LD is detecting the vane."
- E [verbatim]: "a rigid, preferably metal, U-shaped column or channel piece 10 is mounted on a wall 12 of the elevator car" · "As the car
  approaches a floor the vane passes between the walls so as to turn the receivers off in succession." · "The photocell 30 in each unit
  will turn OFF when more than 50% of the light from the lamp 28 is blocked by the vane."
- A [full]: Level Up input "Comes on normally when the car is just below a floor."; Level Down input "Comes on normally when the car is just
  above a floor."; "Be sure the LU sensor is as far up in its slot as the LD sensor is down in its slot"; final approach with "constant
  leveling speed just before the car reaches the dead zone"; "the car can be stopped by having LU and LD both de-energized or both
  energized, but adjust the sensors to have both de-energized when stopped at the floor."
- C: "A leveling plate needs to be installed at each floor." · "The leveling switches are generally installed on the top of the car."
- G: level-up sensors are "blocked in sequence by the vane as the car moves below floor level."
- H: "the amount of stretching of the main rope varies considerably, according to the load in the car"; "relevelling is carried out with
  both the car and the landing doors open".
- I [full], §1.3: leveling — "controlled car movement toward the landing, within the leveling zone, by means of a leveling device, which
  vertically aligns the car platform sill relative to the hoistway landing sill to attain a predetermined accuracy."; two-way automatic
  maintaining leveling device — "corrects the car level on both under-run and over-run, and maintains the level during loading and
  unloading."
- K: "automatically bring and maintain the car at floor landings within a tolerance of 1/2 inch (13 mm) under rated loading to zero
  loading conditions."

## Claim map (narration → support)
| line | claim | support |
|---|---|---|
| l01 | How does it know it's here? | question |
| l02 | The doors open, and the floors line up. The secret is in the shaft. | I (leveling aligns the car sill with the landing sill), K; the vanes are in the shaft (C, D) |
| l03 | Each floor has a metal strip fixed in the shaft. | D (metal vanes attached to the shaft wall at each landing), C (a leveling plate at each floor on the guide rail) |
| l04 | On the car, a sensor shines two beams, one above the other. | E (U-shaped channel on the car with light units; lamp → photocell), A (LU sensor up in its slot, LD down), F (opto-interrupt devices), C (switches on the car top) |
| l05 | Near the floor, the car slows, and the strip cuts the top beam. | D (slower leveling speed approaching a landing), A (leveling speed before the dead zone); E (the vane turns the receivers off in succession), G (level-up sensors blocked in sequence as the car moves below floor level), A (LU on when the car is just below a floor) |
| l06 | When both beams are cut, the car is level, so it stops. | D ("level at a floor when all three sensors are on the vane"; here the two leveling beams of that scheme); I (leveling to a predetermined accuracy) |
| l07 | If people step in, the car sinks a little. Only the top beam stays cut, so it nudges back up. | H (rope stretch varies with the load; relevelling with doors open), I (maintains the level during loading and unloading), K (13 mm tolerance under load); A (LU = car below the floor → level up), D [summary] |
| l08 | Download Recall to turn your study material into lessons. | app CTA (verified wording, E13–E36) |

## Facts vs assumptions / illustration
- **Facts (sourced):** vanes or plates mark each landing in the shaft; a sensor on the car top detects them; in the photoelectric version the
  vane passes through a U-shaped sensor and blocks its beams in turn; the car approaches at a slower leveling speed; in the design shown,
  both leveling sensors on the vane = level, only the upper one = car low → level up; loading stretches the ropes and the controller
  re-levels with the doors open.
- **Illustrative (not claims):** the sensor and vane are drawn about twice real size with a clear "cut-away" housing; the beams are drawn as
  visible red light (real sensors often use infrared); the car's speeds and the pause before the re-level are stretched for clarity; the
  sink is drawn ~12 cm (the real change is millimetres to about a centimetre); the rails are drawn on the back wall (a cantilevered car)
  so they do not hide the sensor; the floor plates by the vanes are labels for the viewer; the café lift is generic.
- **Not claimed:** that every elevator works this way (magnets, tapes, encoders and other conventions exist — see above); how the
  controller knows *which* floor number it is at (coded vanes, encoders and terminal correction exist — D, A — but are not narrated); no
  speeds, accuracies or standards figures are narrated.
