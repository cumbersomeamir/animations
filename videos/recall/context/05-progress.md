# Progress (30 s production video)

## Verified facts
- App Recall, package com.recallmobile, branch claude-video/recall, workspace videos/recall/.
- assets/listing.json sha256 1f92917f…f039 and assets/icon.png sha256 c059d0e0…2962 match 03-assets.json.
- Only product claim used: "Turn your study material into lessons, practice and spaced reviews." (EDUCATION, 12+, Tensorblue AI, Android).
- Icon colours sampled: lime #C7F36B, ink #20251B, page #F8FAF3.
- Unknowns kept unknown: no pricing, metrics, outcome guarantees, endorsements or UI screens.

## Creative decisions
- Stickman story with cause and effect (see project/STORYBOARD.md); tile = stylised icon prop; real icon PNG on the end card.
- Palette: paper #F4F2E9, ink #20251B, lime #C7F36B (icon); lavender #B597E7 (earlier brief reference) for "escaping" cards.
- pycairo vector renderer → FFmpeg; Kokoro af_heart narration; numpy/scipy synthesised music + 142 event-locked SFX.

## Completed
- [M1] Context read; toolchain; narration.
- [M2] Renderer, audio, QA scripts; full renders; fixes (see qa/QA.md); final render verified.
- Output: videos/recall/output/recall-30s.mp4 (30.000 s, 1080x1920, 30 fps, H.264/AAC, -16.2 LUFS).

## Exact commands
```
cd videos/recall/project
./build.sh                 # venv, audio.py, render.py, mux, qa.py
TTS=1 ./build.sh           # also regenerate narration (needs ./fetch_models.sh)
```

## Verification
qa/QA.md, qa/qa_report.json, qa/ffprobe.json, qa/contact_sheet.png, qa/boundaries.png.

## Unresolved
- Audio judged by measurement + ASR only (cannot listen).

## Next
30 s complete. Separate 15 s style test tracked in 06-style-test.md / 07-test-progress.md.

## Update 2026-11-02: educational direction (newer brief)
- Active direction moved to educational pilots: see 08 (strategy), 09 (pilot 01 brief/storyboard), 10 (progress).
- Pilot 01 delivered: `videos/recall/education/pilot-01/recall-education-pilot-01.mp4` (15.000 s, verified; QA in
  `education/pilot-01/qa/QA.md`). The 30 s ad above is untouched. The 06 15 s style test is not started (07).
- Production round 2026-11-02: `videos/recall/production/30s/2026-11-02/recall-30s-production-01.mp4` (30.000 s knowledge
  challenge; format in 11, record + QA in 12).
- Production batch-02 2026-11-02: `videos/recall/production/30s/2026-11-02-batch-02/recall-30s-production-02.mp4`
  (30.000 s knowledge challenge "kilo of steel vs feathers"; record + QA in 13).
- Feedback round 2026-11-02 (quiz direction retired; new durable format 11 + style recipe 15 "Low-poly Everyday
  Discovery"): `videos/recall/production/30s/2026-11-02-feedback-round/recall-30s-feedback-01.mp4` (30.000 s, QR code
  with a logo; record, sources + QA in 14).
- Round 02 2026-11-03 (same F01 performer/set/caption/voice; CTA corrected to "Download Recall for learning any new
  subject with AI."): `videos/recall/production/30s/2026-11-03-round-02/recall-30s-round02-01.mp4` (30.000 s, microwave
  cold patches; record, sources, product-fact check + QA in 16).
- Hindi 03 2026-11-03 (latest user correction: Hindi narration + Devanagari captions; same performer/set/phone; Kokoro
  official Hindi voices): `videos/recall/production/30s/2026-11-03-hindi-03/recall-30s-hindi03-01.mp4` (30.000 s, wet
  touchscreen; record, Hindi voice/ASR checks, sources + QA in 17).
- Hindi 04 2026-11-04 (requested microwave-turntable topic already covered by R02 → distinct topic per user rule):
  `videos/recall/production/30s/2026-11-04-hindi-04/recall-30s-hindi04-01.mp4` (30.000 s, induction cooktop; Hindi;
  record, topic-change reason, sources, Hindi checks + QA in 18).
- Feedback-05 2026-11-05 (Hindi; controlled topic/opening test, same style): `videos/recall/production/30s/2026-11-05-feedback-05/recall-30s-feedback05-01.mp4`
  (30.000 s, noise-cancelling headphones; record, sources, Hindi checks + QA in 19).
- English-06 2026-11-06 batch (English narration + captions; language override): `videos/recall/production/30s/2026-11-06-english-06/recall-30s-english06-01.mp4`
  (30.000 s, phone compass vs magnets/steel; record, sources + QA in 20).
- English-07 2026-11-06 (English; suggested microwave topic already R02 → battery charging): `videos/recall/production/30s/2026-11-06-english-07/recall-30s-english07-01.mp4`
  (30.000 s, why charging slows after 80%; record, topic-change reason, sources + QA in 21).
- English-08 2026-11-07 batch (English; suggested ANC topic already F05 → infrared remote): `videos/recall/production/30s/2026-11-07-english-08/recall-30s-english08-01.mp4`
  (30.000 s, why a phone camera sees a remote's infrared + remote test; record, topic-change reason, sources + QA in 22).
- English-09 2026-11-08 batch (English; touchscreens and gloves, capacitive vs resistive): `videos/recall/production/30s/2026-11-08-english-09/recall-30s-english09-01.mp4`
  (30.000 s; record, topic check vs H03, sources + QA in 23).
- English-10 2026-11-09 batch (English; suggested QR topic already F01 → polarized sunglasses vs phone screens): `videos/recall/production/30s/2026-11-09-english-10/recall-30s-english10-01.mp4`
  (30.000 s, why a screen goes black through polarized sunglasses + rotate test; record, topic-change reason, sources + QA in 24).
- English-11 2026-11-09 batch (English; microwave food vs plate, kept as distinct from R02's cold patches): `videos/recall/production/30s/2026-11-09-english-11/recall-30s-english11-01.mp4`
  (30.000 s, dielectric heating vs conduction into the plate, pottery that heats itself, dish test; record, topic check, sources + QA in 25).
- English-13 2026-11-13 batch (English; one authorised video after a hold; elevator apparent weight): `videos/recall/production/30s/2026-11-13-english-13/recall-30s-english13-01.mp4`
  + `recall-30s-english13-01-thumbnail.png` (30.000 s; normal force vs mass; CTA from the verified listing; record, sources + QA in 26).
- English-14 2026-11-14 batch (English; suggested ANC topic already F05 → open fridge warms the kitchen): `videos/recall/production/30s/2026-11-14-english-14/recall-30s-english14-01.mp4`
  + `recall-30s-english14-01-thumbnail.png` (30.000 s; heat pump, Q_h = Q_c + W, AC hot side outdoors; record, topic-change reason, sources + QA in 27).
- English-15 2026-11-15 batch (English; suggested microwave plate topic already E11 → why a cold drink sweats; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-15-english-15/recall-30s-english15-01.mp4`
  + `recall-30s-english15-01-thumbnail.png` (30.000 s; condensation below the dew point, humidity, insulated cup; record, topic-change reason, sources + QA in 28).
- English-16 2026-11-15 batch 16 (English; topic kept, not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-15-english-16/recall-30s-english16-01.mp4`
  + `recall-30s-english16-01-thumbnail.png` (30.000 s; air vs bone conduction, recordings lack the bone part, occlusion test; record, sources + QA in 29).
- English-17 2026-11-15 batch 17 (English; topic kept, not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-15-english-17/recall-30s-english17-01.mp4`
  + `recall-30s-english17-01-thumbnail.png` (30.000 s; airliner window layers, breather hole, fail-safe middle layer, fog; record, sources + QA in 30).
- English-18 2026-11-15 batch 18 (English; topic kept, not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-15-english-18/recall-30s-english18-01.mp4`
  + `recall-30s-english18-01-thumbnail.png` (30.000 s; vacuum flask: conduction/convection vs vacuum, infrared vs silver walls, lid; record, sources + QA in 31).
- English-19 2026-11-17 batch 19 (English; suggested induction topic already H04 → pressure cooker; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-17-english-19/recall-30s-english19-01.mp4`
  + `recall-30s-english19-01-thumbnail.png` (30.000 s; boiling point vs pressure, ~120 °C in a cooker, altitude; record, topic-change reason, sources + QA in 32).
- English-20 2026-11-17 batch 20 (English; suggested noise-cancelling topic already F05 → why a straw looks broken in water; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-17-english-20/recall-30s-english20-01.mp4`
  + `recall-30s-english20-01-thumbnail.png` (30.000 s; refraction, mower picture, straight-back trace, pool ~3/4 depth; record, topic-change reason, sources + QA in 33).
- English-21 2026-11-18 batch 21 (English; suggested microwave topic already R02 → why a water drop skates on a very hot pan; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-18-english-21/recall-30s-english21-01.mp4`
  + `recall-30s-english21-01-thumbnail.png` (30.000 s; Leidenfrost steam cushion, slows heat, empty-pan water test; record, topic-change reason, sources + QA in 34).
- English-22 2026-11-19 batch 22 (English; suggested QR topic already F01 → how a phone knows which way is down; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-19-english-22/recall-30s-english22-01.mp4`
  + `recall-30s-english22-01-thumbnail.png` (30.000 s; MEMS accelerometer springs, capacitive fingers, auto-rotate, rotation lock; record, topic-change reason, sources + QA in 35).
- English-23 2026-11-21 batch 23 (English; suggested induction topic already H04 → how a smoke alarm sees smoke; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-21-english-23/recall-30s-english23-01.mp4`
  + `recall-30s-english23-01-thumbnail.png` (30.000 s; photoelectric chamber, light aimed away from the sensor, smoke scatters light onto it, steam can trigger it, monthly test button; record, topic-change reason, sources + QA in 36). Made by the recovered session after integrating the remote (E22 left untouched as a separate workflow); the unfinished local 15 s style test was committed as found with an honest status (07 addendum).
- English-24 2026-11-23 batch 24 (English; topic kept — not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-23-english-24/recall-30s-english24-01.mp4`
  + `recall-30s-english24-01-thumbnail.png` (30.000 s; door screen holes ~1 mm vs ~12 cm microwaves → acts like solid metal and reflects them; light ~2000× smaller than the holes passes; bent door / not closing firmly → stop using it; record, sources + QA in 37). Finished on resume 2026-11-25 (checker fix + 18-frame partial re-render).
- English-25 2026-11-27 batch 25 (English; topic kept — not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-27-english-25/recall-30s-english25-01.mp4`
  + `recall-30s-english25-01-thumbnail.png` (30.000 s; slider Y channel, slanted walls squeeze staggered rows so bumps nest in hollows, nested teeth hardly separate sideways, wedge splits them, auto-lock sliders hold until the tab is pulled; record, sources + QA in 38). Two framing fixes after review (partial re-render of frames 60–172 and 720–793).
- English-26 2026-11-29 batch 26 (English; topic kept — not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-29-english-26/recall-30s-english26-01.mp4`
  + `recall-30s-english26-01-thumbnail.png` (30.000 s; click-pen rotating cam: spring pushes the ink tube up, a click drives the cam past the ridges, slanted teeth turn it, it catches on a ledge (tip out) or rises up a long channel (tip in), alternating; record, sources + QA in 39). Rendered from the checkpoint on 2026-11-30 after a pause; one framing fix (partial re-render of frames 712–822).
- English-27 2026-11-30 batch 27 (English; topic kept — not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-11-30-english-27/recall-30s-english27-01.mp4`
  + `recall-30s-english27-01-thumbnail.png` (30.000 s; float-arm cistern valve: the float rides up, the arm pivoted at the valve presses a plunger + washer onto the inlet, leverage vs supply pressure, flush → float drops → refill, a lower float setting fills less; record, sources + QA in 40). Finished 2026-12-01 after a container reset (environment rebuilt and verified; scene re-created; caption-split fix via partial re-render of frames 356–371).
- English-28 2026-12-01 batch 28 (English; topic kept — not covered before; frame 0 = thumbnail): `videos/recall/production/30s/2026-12-01-english-28/recall-30s-english28-01.mp4`
  + `recall-30s-english28-01-thumbnail.png` (30.000 s; tape measure: tape wound on a reel, spring between the reel and a fixed post, pulling tensions it, the lock presses a shoe that pinches the tape so friction holds it, unlocking lets the spring spin the reel and wind the tape back; record, sources + QA in 41). E27 was finished first, per the brief; one visual fix (partial re-render of frames 252–329).
- English-29 2026-12-02 batch 29 (English; topic kept — not covered before; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-02-english-29/recall-30s-english29-01.mp4`
  + `recall-30s-english29-01-thumbnail.png` (30.000 s; mechanical pencil clutch: spring holds the jaws shut in the clamp ring, a click moves jaws, ring and lead until the ring stops, the jaws spring open, a rubber grip holds the lead while the jaws return, the lead advances by the ring's travel; record, sources + QA in 42). One motion fix (partial re-render of frames 730–793).
- English-30 2026-12-03 batch 30 (English; topic kept — not covered before; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-03-english-30/recall-30s-english30-01.mp4`
  + `recall-30s-english30-01-thumbnail.png` (30.000 s; click torque wrench: a spring-driven plunger traps a trip block against the head's pivot arm, holding it in line; above the setting the arm tips the block, pivots and strikes the tube — the click; the handle sets the spring's squeeze; the spring resets it; record, sources + QA in 43). One motion fix (partial re-render of frames 360–440).
- English-31 2026-12-04 batch 31 (English; topic kept — not covered before; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-04-english-31/recall-30s-english31-01.mp4`
  + `recall-30s-english31-01-thumbnail.png` (30.000 s; seat-belt emergency-locking retractor: spool + rewind spring; a toothed sensor wheel lags on a fast tug (belt-sensitive) or is caught by a rolling steel ball's arm in hard braking or tilt (vehicle-sensitive); the lag swings the pawl into the spool's teeth; easing off releases it; record, sources + QA in 44). Passed all checks on the first render.
- English-32 2026-12-05 batch 32 (English; topic kept — not covered before; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-05-english-32/recall-30s-english32-01.mp4`
  + `recall-30s-english32-01-thumbnail.png` (30.000 s; fridge door gasket: a flexible magnet strip in the hollow rubber holds the door with no latch; poles alternate in stripes so it grips only up close; it reaches out and clamps just before the door shuts; the bellows flexes to seal; the law says fridges must open from inside, so a push pops it open; record, sources + QA in 45). Passed all checks on the first render.
- English-33 2026-12-06 batch 33 (English; requested thermos/vacuum-gap topic repeats E18 → replaced by the pin-tumbler lock; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-06-english-33/recall-30s-english33-01.mp4`
  + `recall-30s-english33-01-thumbnail.png` (30.000 s; springs push split pin stacks across the plug–shell gap; the bottom pins differ in length; the right key lifts every split to the shear line and the plug turns; a copy with one bad cut leaves a pin across and jams; record, topic-change reason, sources + QA in 46). One framing fix (partial re-render of frames 65–148).
- English-34 2026-12-09 batch 34 (English; topic kept — not covered before (E14 only mentions a compressor); frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-09-english-34/recall-30s-english34-01.mp4`
  + `recall-30s-english34-01-thumbnail.png` (30.000 s; bike pump: air is countless molecules bouncing off the walls; each one that hits the moving piston bounces back faster; faster molecules mean hotter air, so the push becomes heat; pumped fast, the heat can't escape in time; diesel engines light fuel with this heat, no spark plug; record, sources + QA in 47). One visual fix (partial re-render of frames 622–793).
- English-35 2026-12-11 batch 35 (English; requested zipper-slider topic repeats E25 → replaced by the hook-and-loop fastener; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-11-english-35/recall-30s-english35-01.mp4`
  + `recall-30s-english35-01-thumbnail.png` (30.000 s; tough hooks on one strip, soft loops on the other; pressed together the hooks catch the loops; pulled hard, a hook bends open until its loop slips off; pulled sideways every hook shares the pull at once, so it holds; peeled, only the front row takes the pull and they let go row by row; record, topic-change reason, sources + QA in 48). One visual fix (partial re-render of frames 602–793).
- English-36 2026-12-12 batch 36 (English; requested toilet-cistern-float topic repeats E27 → replaced by the sink U-bend (trap) water seal; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-12-english-36/recall-30s-english36-01.mp4`
  + `recall-30s-english36-01-thumbnail.png` (30.000 s; the bend under a sink holds water; pouring pushes the old water out over the weir and the dip stays full; sewer gas comes up but can't get past the water, so the water itself is the seal — no valve, no moving parts; left unused it can dry out and let the smell in; running the tap refills it; record, topic-change reason, sources + QA in 49). One visual fix before the final render (smell path kept below the caption band; full re-render).
- English-37 2026-12-13 batch 37 (English; topic kept — E13 covered elevator apparent weight, a different question; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-13-english-37/recall-30s-english37-01.mp4`
  + `recall-30s-english37-01-thumbnail.png` (30.000 s; how an elevator knows it has reached the floor: a metal strip (vane) at every landing in the shaft; a U-shaped sensor on the car shines two beams one above the other; near the floor the car slows and the strip cuts the top beam; both cut = level, so it stops; loading sinks the car a little, only the top beam stays cut, so it nudges back up; record, topic-kept reason, sources + QA in 50). Passed all checks on the first full render.
- English-38 2026-12-14 batch 38 (English; requested retractable-ballpoint click cam repeats E26 → replaced by why a wall light switch snaps (over-centre spring); frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-14-english-38/recall-30s-english38-01.mp4`
  + `recall-30s-english38-01-thumbnail.png` (30.000 s; under the button a spring presses down on a rocking metal bar; pressing tilts it toward the middle and squeezes it; beyond the middle it snaps the bar over, the contacts touch and the light comes on; the middle is a tipping point, so the switch won't rest there; a fast snap keeps the spark short, so the contacts wear less; record, topic-change reason, sources + QA in 51). Full render 1 failed one check (snap tag 1 px into the label margin) → tag shrunk, frames 410–466 re-rendered (determinism verified), 25/25.
- English-39 2026-12-15 batch 39 (English; requested tape-measure lock + spring retraction repeats E28 → replaced by why the tape's end hook is loose (true zero); frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-15-english-39/recall-30s-english39-01.mp4`
  + `recall-30s-english39-01-thumbnail.png` (30.000 s; the hook wiggles on purpose: it is riveted through slots and slides as far as it is thick; hooked over an edge and pulled it slides out, so you measure from its inside face; pushed against a wall it slides in, so you measure from its outside face; either way the reading starts at true zero; the wiggle is fine, a bent hook isn't; record, topic-change reason, sources + QA in 52). Full render 1 failed one check (café arrow box past the label margin) → box clamped, frames 58–126 re-rendered (determinism verified), 25/25.
- English-40 2026-12-16 batch 40 (English; topic kept — door closers are new in F01–E39; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-16-english-40/recall-30s-english40-01.mp4`
  + `recall-30s-english40-01-thumbnail.png` (30.000 s; why a door closer slows a door just before it shuts: a spring and a piston in oil; opening squeezes the spring; letting go, the spring pushes back but oil must squeeze out through narrow valves; near the end the piston covers the main port, so oil leaves through a second valve, set to ease the door in; two screws, two speeds; hydraulic passage in an animated cut-away; record, topic-kept reason, sources + QA in 53). Full render 1 failed one check (café door trail outside the label region) → trail filtered, frames 44–134 re-rendered; full-mix ASR misheard l03 → reworded, frames 128–242 re-rendered (determinism verified both times), 25/25.
- English-41 2026-12-18 batch 41 (English; topic kept — watches / self-winding rotors are new in F01–E40; frame 0 = thumbnail chosen from two candidates): `videos/recall/production/30s/2026-12-18-english-41/recall-30s-english41-01.mp4`
  + `recall-30s-english41-01-thumbnail.png` (30.000 s; who winds a self-winding watch: you do, just by moving your arm; a heavy half-moon rotor turns freely on a centre pivot; gravity pulls its heavy edge down, so when you swing your arm the watch turns around it; that motion drives tiny gears that wind the mainspring; in many watches reversing wheels make both directions wind; off the wrist the wound spring gently unwinds, keeping it ticking overnight; one cut-away; record, topic-kept reason, sources + QA in 54). Full render 1 failed one check (gravity arrow past the label region) → arrow clamped, frames 243–399 re-rendered; the turn arc was then found outside x 900 → moved over the case top, frames 357–399 re-rendered (determinism verified), 25/25.
