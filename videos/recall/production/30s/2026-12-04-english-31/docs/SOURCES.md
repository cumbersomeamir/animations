# Sources and claim check — Recall english-31 "Why it locks!" (why a retractable seat belt moves freely until you tug it)

Read on 2026-12-04 through a research sub-agent's fetches: eCFR (FMVSS No. 209), the Federal Register (govinfo), legislation.gov.uk (EU
Directive 2000/3/EC Annex I), the UN digital library (GRSP document) and Google Patents raw text. unece.org, EUR-Lex and NHTSA's web pages
refused automated access; no Autoliv/ZF/Joyson technical page was found (their patents are cited instead).

## Topic check → topic kept (why)
No delivered episode covers seat belts, retractors or inertia locking (F01–E30; the only "pawl" hit is E30's torque-wrench "trip block or
pawl"). E28 (tape measure) also has a spring that rewinds a reel, but its question was the friction lock and rewind; this episode's
question is how a belt locks itself by inertia, with two sensing designs — a different mechanism and visual.

## Sources read
| # | source | used for |
|---|---|---|
| A | 49 CFR 571.209, FMVSS No. 209 (eCFR, current), https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.209 | definition of an emergency-locking retractor (locking activated by vehicle acceleration, webbing movement or other automatic action); lock by 0.7 g within 25 mm; webbing-sensitive must not lock at ≤ 0.3 g; vehicle-sensitive: may meet the 45° tilt lock; no lock at ≤ 15° |
| B | NHTSA, 71 FR 51522 (30 Aug 2006), https://www.govinfo.gov/content/pkg/FR-2006-08-30/pdf/E6-14479.pdf | "dual-sensing" ELRs use both vehicle-sensitive and webbing-sensitive designs |
| C | EU Directive 2000/3/EC, Annex I (R16-aligned), https://www.legislation.gov.uk/eudr/2000/3/annex/data.htm | type 4 ELR: free movement in normal driving; actuated by vehicle deceleration (single sensitivity) or a combination incl. webbing movement (multiple sensitivity); 0.45 g; strap 0.8 g no-lock / 2.0 g lock; tilt 12° / 27° |
| D | UNECE GRSP/2009/6 (CLEPA), https://digitallibrary.un.org/record/668233/files/%5BE_%5DECE_TRANS_WP.29_GRSP_2009_6-EN.pdf | confirms the R16 webbing-sensitive range 0.8–2.0 g |
| F | NSK Autoliv (Ichikawa, Matsuki), US 6,726,141 B1 (2004), https://patents.google.com/patent/US6726141B1/en | **the mechanism drawn**: webbing plays out freely; on a fast pay-out the ratchet wheel's inertia delays it relative to the winding shaft; the ball weight rolls and the sensor arm meshes with the same ratchet wheel's teeth; the pawl engages the latch plate teeth; a slight take-up rotation clears the pawl and releases the lock |
| E | TRW Vehicle Safety Systems, US 5,014,926 A "Web sensitive and vehicle sensitive retractor" (1991), https://patents.google.com/patent/US5014926A/en | rewind spring biases the spool to retract; a heavy flyweight lags the spool; a steel-ball inertia weight pivots a sensor lever; a lock bar is cammed into the spool's ratchet teeth; "both web sensitive and vehicle sensitive" |
| H | Key Safety Systems (now Joyson), US 7,384,014 B2 (2008), https://patents.google.com/patent/US7384014B2/en | "The typical ELR seat belt retractor includes both a vehicle sensitive locking mechanism and a web sensitive locking mechanism"; ball or "standing man" inertial mass |
| G | Key Safety Systems, EP 1714843 A1 (2006), https://patents.google.com/patent/EP1714843A1/en | the inertia wheel "will tend to stay in its pre-crash orientation" |
| I | Katsuyama Kinzoku Kogyo, US 4,485,986 A (1984), https://patents.google.com/patent/US4485986A/en | spiral spring biases the reel to retract the webbing; ≤ 0.3 G it extends and retracts freely; self-unlocking |

## Verbatim quotes
- **A:** "Emergency-locking retractor means a retractor incorporating adjustment hardware by means of a locking mechanism that is activated by
  vehicle acceleration, webbing movement relative to the vehicle, or other automatic action during an emergency…"; "Shall lock before the
  webbing payout exceeds the maximum limit of 25 mm when the retractor is subjected to an acceleration of 0.7 g…"; "For a retractor
  sensitive to webbing withdrawal, shall not lock before the webbing payout extends to the minimum limit of 51 mm when the retractor is
  subjected to an acceleration no greater than 0.3 g"; "For a retractor sensitive to vehicle acceleration, lock when tilted at any angle
  greater than 45 degrees … or meet the requirements of S4.3(j)(2)(ii)."
- **B:** "'dual-sensing' ELRs… (i.e., ones utilizing both vehicle-sensitive and webbing-sensitive designs)".
- **C:** "'emergency locking retractor (type 4)' means a retractor which, in normal driving conditions, does not restrict the freedom of
  movement of the wearer… a locking mechanism actuated in an emergency by: 1.8.4.1. deceleration of the vehicle (single sensitivity);
  1.8.4.2. a combination of the deceleration of the vehicle, movement of the webbing or any other automatic means (multiple sensitivity)".
- **F:** "whereby the webbing can be played out freely"; "the ratchet wheel 19 receives the force of inertia so that the rotation of the
  ratchet wheel 19 is delayed with respect to the webbing-pay-out-direction rotation of the winding shaft 4"; "the ball weight 29 is caused
  to roll to thereby oscillate the sensor arm 28… meshingly engaged with the one of the teeth 19 a of the ratchet wheel 19"; "due to the
  slight rotation shift of the winding shaft 4 in the take-up direction, there is caused a clearance between the tooth of the latch plate
  4 a and the engaging portion 11 a of the pawl 11 , thereby removing the locked state of the webbing."
- **E:** "The rewind spring 80… biases the spool 50 to rotate in the belt retraction direction 75."; "The flyweight 174 lags behind rotation
  of the spool 50, because it is relatively heavy"; "a vehicle deceleration sensing inertia weight 192, which may be, for example, a steel
  ball."; "The retractor is thus both web sensitive and vehicle sensitive."
- **H:** "The typical ELR seat belt retractor includes both a vehicle sensitive locking mechanism and a web sensitive locking mechanism."
- **I:** "not more than 0.3 G, the emergency locking retractor should allow the webbing or strap to be extended and retracted freely"; "The
  retractor is self-unlocking."

## Claim map (narration → source)
| line | claim | source |
|---|---|---|
| l01 | "Why it locks!" | hook (no claim) |
| l02 | pull slowly, it glides; tug, and it stops dead | F ("played out freely"), I (≤ 0.3 G free), A (webbing-sensitive: no lock ≤ 0.3 g; lock by 0.7 g) |
| l03 | the belt wraps around a spool, kept snug by a spring | E (rewind spring biases the spool to retract), I (spiral spring), A (retractor stores webbing) |
| l04 | a toothed wheel turns with it | F (ratchet wheel turns with the winding shaft; delayed only on fast pay-out) |
| l05 | belt-sensitive: tug fast, and that wheel lags behind | F ("receives the force of inertia … delayed"), E ("lags behind"), A/C (webbing-sensitive) |
| l06 | the lag swings a big pawl into the spool's teeth | F (pawl engages the latch plate teeth), E (lock bar cammed into ratchet teeth) |
| l07 | vehicle-sensitive: brake hard or tilt, a steel ball rolls; its arm catches the wheel | F (ball rolls, sensor arm meshes with the ratchet wheel), E (steel ball, sensor lever), A (vehicle acceleration; tilt), C (deceleration; tilt) |
| l08 | same lag, same lock; ease off, and it lets go | F (both paths stop the wheel relative to the shaft; slight take-up rotation clears the pawl), I (self-unlocking) |
| l09 | CTA "Download Recall to turn your study material into lessons." | app listing, as E13–E30 |

## Facts vs assumptions (illustrative choices, not claims)
- One mechanism is drawn, simplified after F (one toothed sensor wheel shared by both sensing paths). Many designs use a two-stage chain
  (a small sensor pawl latches a lock ring/cup, which then cams the main pawl or lock bar — E, H); the main pawl here is driven by a drawn
  cam link, which is illustrative. Not every retractor has both sensors (B, C: single or multiple sensitivity); H calls both "typical".
- Thresholds differ by regulation (US: lock by 0.7 g within 25 mm, webbing-sensitive no lock ≤ 0.3 g, optional 45° tilt; UN/EU: 0.45 g,
  strap 0.8–2.0 g, tilt 12°/27°); none are narrated. The lag angle, tilt angle and speeds are exaggerated; the frame's front plate is cut
  away; the rewind spring is drawn on the outside of the far plate; above the guide slot the belt is drawn turned flat to the viewer.
- The café desk demo retractor is illustrative.
