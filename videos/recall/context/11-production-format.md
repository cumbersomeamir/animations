# 11 — Production format: Recall (durable; current direction for every new Recall video)

**Current direction set 2026-11-02 by the user's feedback round (`2026-11-02-feedback-round`). It supersedes all earlier
format directions.** No automation has been created.

## Genre (locked)
**Useful educational stories about technology or how the world works.** Each video follows an everyday problem to the
mechanism behind it and ends with a clear, practical takeaway a general viewer can use. It is a story, not a quiz.

**Retired, do not use again:** the quiz/game-show direction (rounds 01 and 02) — no GUESS/REPLAY/command slams, no
answer chips, countdowns or fuses, no "grade-N" tests, no lives/stamps game UI, and no Microgame Frenzy home stage. The
Microgame Frenzy module and its rules in `production/30s/2026-11-02*/docs/STYLE-ADAPTATION.md` are historical only.

## Style
**Low-poly Everyday Discovery**: the full recipe is in `context/15-style-low-poly-everyday-discovery.md` (the style,
not a rendering library). In short: a cinematic, flat-shaded low-poly real-world set with warm directional light and real
depth; one original everyday human, only when the story needs one, acting through reactions (no talking head); hard cuts
between the person's problem, a readable physical screen and an oversized 3D "mechanism" object; comedic timing; Recall
lime/off-white accents.

## Every episode (30.000 s)
| beat | time | rule |
|---|---|---|
| strong opening | 0–3 s | the everyday problem plus the question in one line; something visibly happens |
| mechanism | 3–14 s | distinct scenes that show the mechanism as it is narrated; a mechanism diagram in 3D |
| limit / failure | 14–23 s | what breaks it, shown physically, with a reaction beat |
| takeaway | 23–26 s | the practical rule, shown (not a text slide) |
| CTA | final 3–4 s | spoken + visible: **"Download Recall for learning any new subject with AI."** (user's sheet feedback, 2026-11-03; replaces "Follow Recall for …"), with the small Recall mark; no learning guarantee or outcome claim |
- Narration 55–75 words, concise, no filler or empty motivational claims. Material qualifications go briefly inside the
  relevant sentence ("some", "may"). No long disclaimers, no fixed percentages unless a source states them exactly,
  and no universal-behaviour claims.
- Claims are researched from reliable original sources (inventor, standards body, institutional or textbook pages),
  recorded in `docs/SOURCES.md` and the publishing copy. Demonstrations that viewers could test (codes, numbers) must
  be real and verified (e.g. decode a generated QR code with a real decoder). No invented machine-readable result.
- No invented app capability, guarantee, statistic, income or testimonial.

## Delivery spec
1080×1920, 30 fps, exactly 30.000 s / 900 frames, H.264 yuv420p + AAC 48 kHz stereo.
Output path: `videos/recall/production/30s/<date-or-round>/recall-30s-<name>.mp4`. Source, notes and QA stay in the repo;
only finished MP4s go to a local review folder. Re-render if text is small, obstructed or a scene is static. A contact
sheet, a static page or a page with camera bobbing is never the deliverable.

## Safe areas (1080×1920)
| zone | rule |
|---|---|
| y < 300 | no meaningful text (platform account overlays) |
| captions | text ink about y 340–520, x 90–990, max 2 readable lines (Fredoka 600 ≥ 46 px), no overlaps |
| diagrams / screens | crucial diagrams and screen text in the central region (x ≈ 120–960, y ≈ 560–1450), away from side/bottom UI |
| y > 1500 | nothing essential |

## Audio
- Narration: Kokoro-82M v1.0 ONNX (Apache-2.0) via kokoro-onnx 0.6.1, the established "Meshline"/Recall voice:
  **af_bella 0.7 + am_puck 0.3, en-us, speed 0.98**. The cached model is reused (model.onnx sha256 8fbea51e…34cb).
- Music: subtle, original, no repetitive or distracting loops (evolving pads with sparse, varied notes). Voice is
  clearly on top. Foley follows the on-screen action.
- Loudness −14 to −16 LUFS, true peak ≤ −1 dBTP. One ASR + timing pass.

**Batch note (2026-11-13, E13):** captions and labels within x 100–900 (y 230–1500 allowed; captions stay at y 340–520);
a separate vertical thumbnail with 2–4 large words; marketing structure thumbnail → hook → super hook → build-up + proof →
payoff → CTA; CTA wording from the verified listing ("Download Recall to turn your study material into lessons."). See 26.

**Batch note (2026-11-15, E15):** FIRST FRAME IS CRITICAL — no logo intro, fade from black or empty setup; frame 0 is a
composed, surprising subject readable on a phone with at most 2–5 truthful curiosity words, and it doubles as the thumbnail;
hook audio starts immediately. The y 0–230 band stays clear and caption ink stays inside y 230–1500 (QA checks both). See 28.

**Renderer note (2026-11-08, E09):** the overlay 2D canvas must be a software canvas (`willReadFrequently`) flushed before
each capture, and frames are written from an explicit in-page composite of the 3D and overlay canvases; see context 23.

## Palette and brand
Recall accents from `assets/icon.png`: lime `#C7F36B`, paper `#F8FAF3`, ink `#20251B`. The environment uses warm real-world
neutrals; lime marks the mechanism and the brand. The Recall icon may appear in-world (e.g. as a logo) and in the CTA.

## Pipeline (implementation, not style)
Three.js (npm, pinned) flat-shaded meshes in preinstalled Playwright/Chromium (SwiftShader), 3 workers; PNG frames → x264
CRF 17 + AAC 192k with exact `-t`. Per-frame overlay boxes and safe anchors are logged; QA checks ffprobe, frames, full
decode, loudness, ASR, caption bounds and representative/transition frames.

## History
- 2026-11-02 round 01 (12) and batch 02 (13): quiz/game-show direction with Microgame Frenzy; retired by this file.
- 2026-11-02 feedback round 01 (14): first Low-poly Everyday Discovery episode (QR codes and logos).
- 2026-11-03 round 02 (16): second Low-poly Everyday Discovery episode (microwave cold patches); same performer/set/caption/voice;
  CTA corrected to the user's wording ("with AI" is the user's statement; not found in the saved listing or public site text, see 16).
- 2026-11-03 Hindi 03 (17): **language correction (user)**: when a round asks for Hindi, ALL narration and captions are natural
  Hindi in Devanagari, spoken by a genuinely Hindi-capable local voice (Kokoro v1.0 official Hindi voices hf_beta 0.7 +
  hm_omega 0.3, lang hi, speed 0.98; never the English blend), checked with multilingual ASR; captions use Baloo 2 (OFL,
  Devanagari) in the same pill treatment; CTA in Hindi ("कोई भी नया विषय एआई से सीखने के लिए रिकॉल डाउनलोड करें।").

- 2026-11-06 english-06 (20): **language override (user)**: when a round asks for English, ALL narration and captions are English
  (the accepted English blend af_bella 0.7 + am_puck 0.3, en-us, 0.98; Fredoka captions); never Hindi, and Hindi audio is never recycled.

## Episodes produced (do not repeat topics)
| # | topic | output | context |
|---|---|---|---|
| 01 | Steel ball sinks, steel ship floats (quiz format, retired) | `production/30s/2026-11-02/recall-30s-production-01.mp4` | 12 |
| 02 | A kilo of steel vs feathers (quiz format, retired) | `production/30s/2026-11-02-batch-02/recall-30s-production-02.mp4` | 13 |
| F01 | Why QR codes can still scan with a logo in the middle | `production/30s/2026-11-02-feedback-round/recall-30s-feedback-01.mp4` | 14 |
| R02 | Why a microwave leaves cold patches in food | `production/30s/2026-11-03-round-02/recall-30s-round02-01.mp4` | 16 |
| H03 | गीली स्क्रीन अजीब क्यों चलती है? (wet touchscreen; Hindi) | `production/30s/2026-11-03-hindi-03/recall-30s-hindi03-01.mp4` | 17 |
| H04 | इंडक्शन पर बर्तन गर्म कैसे होता है? (induction cooktop; Hindi) — requested microwave-turntable topic was already R02 | `production/30s/2026-11-04-hindi-04/recall-30s-hindi04-01.mp4` | 18 |
| F05 | हेडफ़ोन ने एसी की गूंज दबा दी, पर दोस्त की आवाज़ क्यों सुनाई दी? (noise-cancelling headphones; Hindi) | `production/30s/2026-11-05-feedback-05/recall-30s-feedback05-01.mp4` | 19 |
| E06 | Why your phone compass points the wrong way near a speaker or a steel desk (English; magnetic interference vs GPS location) | `production/30s/2026-11-06-english-06/recall-30s-english06-01.mp4` | 20 |
| E07 | Why does your phone rush to 80% then crawl to 100%? (English; constant current → constant voltage, heat pause) — the suggested microwave topic was already R02 | `production/30s/2026-11-06-english-07/recall-30s-english07-01.mp4` | 21 |
| E08 | Your eyes can't see this remote's light. So why can your phone camera? (English; infrared remote + camera test) — the suggested ANC topic was already F05 | `production/30s/2026-11-07-english-08/recall-30s-english08-01.mp4` | 22 |
| E09 | Why does your phone ignore you once you put on gloves? (English; capacitive vs knit vs conductive-thread gloves; resistive screens) — distinct from H03 (wet screens) | `production/30s/2026-11-08-english-09/recall-30s-english09-01.mp4` | 23 |
| E10 | Sunglasses on, and your phone goes black. Turn it, and it's back. Why? (English; screen filter vs polarized lenses, glare, rotate test) — the suggested QR topic was already F01 | `production/30s/2026-11-09-english-10/recall-30s-english10-01.mp4` | 24 |
| E11 | Why is the food steaming but the plate still cool? (English; dielectric heating of water vs conduction into the plate; pottery that heats itself; dish test) — distinct from R02 (cold patches) | `production/30s/2026-11-09-english-11/recall-30s-english11-01.mp4` | 25 |
| E13 | Why an elevator feels heavier as it starts rising (English; normal force vs mass; scale readings; separate thumbnail; CTA from the verified listing) | `production/30s/2026-11-13-english-13/recall-30s-english13-01.mp4` | 26 |
| E14 | Why an open fridge makes the kitchen warmer (English; a fridge pumps heat, Q_h = Q_c + W; AC hot side outdoors; thumbnail) — the suggested ANC topic was already F05 | `production/30s/2026-11-14-english-14/recall-30s-english14-01.mp4` | 27 |
| E15 | Where's this water from? Why a cold drink "sweats" (English; condensation below the dew point, humidity, insulated cup stays dry; frame 0 = thumbnail) — the suggested microwave plate topic was already E11 | `production/30s/2026-11-15-english-15/recall-30s-english15-01.mp4` | 28 |
| E16 | That is my voice? Why your voice sounds different in a recording (English; air vs bone conduction, recordings lack the bone part, plug-your-ears test; frame 0 = thumbnail) | `production/30s/2026-11-15-english-16/recall-30s-english16-01.mp4` | 29 |
| E17 | That hole is on purpose: why a tiny hole in an airplane window matters (English; outer layer carries the load, the hole equalises the gap so the middle layer is the unloaded backup, fog from moist cabin air; frame 0 = thumbnail) | `production/30s/2026-11-15-english-17/recall-30s-english17-01.mp4` | 30 |
| E18 | A mirror for heat: why a thermos has shiny walls inside (English; three heat routes, vacuum gap stops conduction/convection, silver walls bounce infrared, the top is the weak spot; frame 0 = thumbnail) | `production/30s/2026-11-15-english-18/recall-30s-english18-01.mp4` | 31 |
| E19 | Hotter than boiling water: why a pressure cooker cooks faster (English; boiling when vapor pressure matches the pressure on the water, trapped steam → ~120 °C, mountain boils cooler; frame 0 = thumbnail) — the suggested induction topic was already H04 | `production/30s/2026-11-17-english-19/recall-30s-english19-01.mp4` | 32 |
| E20 | This straw isn't broken: why a straw looks broken in water (English; light speeds up leaving water and changes direction, mower picture, the brain traces it back in a straight line, pool looks ~3/4 deep from above; frame 0 = thumbnail) — the suggested noise-cancelling topic was already F05 | `production/30s/2026-11-17-english-20/recall-30s-english20-01.mp4` | 33 |
| E21 | This drop is floating: why a water drop skates on a very hot pan (English; warm pan → sizzles away, very hot pan → underside flashes to steam, the cushion holds it up and slows heat, the drop skates; empty-pan water test; frame 0 = thumbnail) — the suggested microwave topic was already R02 | `production/30s/2026-11-18-english-21/recall-30s-english21-01.mp4` | 34 |
| E22 | Your phone has springs: how a phone knows which way is down (English; MEMS proof mass on springs, gravity sags it, fingers vs plates measure the change, turning shifts it → screen turns; in bed on your side lock rotation; frame 0 = thumbnail) — the suggested QR topic was already F01 | `production/30s/2026-11-19-english-22/recall-30s-english22-01.mp4` | 35 |
| E23 | How does it see smoke? How a smoke alarm detects smoke (English; photoelectric chamber, light aimed away from the sensor, smoke particles scatter light onto it, steam can set it off, test monthly with the test button; frame 0 = thumbnail) — the suggested induction topic was already H04 | `production/30s/2026-11-21-english-23/recall-30s-english23-01.mp4` | 36 |
| E24 | This window is a metal net: why a microwave door has a metal mesh you can see through (English; ~1 mm holes vs ~12 cm microwaves, the net acts like solid metal and reflects them, light ~2000× smaller than the holes passes, bent door → stop using it; frame 0 = thumbnail) — kept: microwave heating topics (R02, E11) are a different mechanism | `production/30s/2026-11-23-english-24/recall-30s-english24-01.mp4` | 37 |
| E25 | Same slider, opposite jobs: why a zipper locks one way and opens the other (English; slider's Y channel, slanted walls press the staggered rows together so each tooth's bump nests in the next hollow, nested teeth hardly separate sideways, the wedge splits them, many sliders lock until the tab is pulled; frame 0 = thumbnail) — kept: not covered before | `production/30s/2026-11-27-english-25/recall-30s-english25-01.mp4` | 38 |
| E26 | One click out. Next click in.: why a click pen stays out after one click and goes in on the next (English; a spring pushes the ink tube up, a click drives a rotating cam past the ridges, slanted teeth turn it a step, it catches on a ledge (tip out) or rises up a long channel (tip in), ledges and channels alternate; frame 0 = thumbnail) — kept: not covered before | `production/30s/2026-11-29-english-26/recall-30s-english26-01.mp4` | 39 |
| E27 | Who turns the water off?: how a toilet cistern knows when to stop filling (English; a hollow float rides up with the water, its arm pivoted at the valve presses a plunger and washer onto the inlet, the long arm gives leverage against the supply pressure, flushing drops the float and reopens the valve, a lower setting fills less; frame 0 = thumbnail) — kept: not covered before (production-01's buoyancy is a different question) | `production/30s/2026-11-30-english-27/recall-30s-english27-01.mp4` | 40 |
| E28 | What pulls it back in?: how a tape measure locks extended and rewinds when released (English; the tape is wound on a reel, a coiled spring links the reel to a fixed post, pulling tensions it, the lock presses a shoe that pinches the tape against the case so friction holds it, unlocking lets the spring spin the reel and wind the tape back; frame 0 = thumbnail) — kept: not covered before | `production/30s/2026-12-01-english-28/recall-30s-english28-01.mp4` | 41 |
| E29 | One click. How?: how a mechanical pencil advances just a sliver of lead (English; a spring holds the clutch's jaws shut inside a clamp ring, a click carries jaws, ring and lead forward until the ring hits a stop, the jaws spring open and let go, a rubber grip holds the lead while the jaws return, so each click feeds the ring's short travel; frame 0 = thumbnail chosen from two candidates at phone-grid size) — kept: not covered before (E26's click pen is a different mechanism) | `production/30s/2026-12-02-english-29/recall-30s-english29-01.mp4` | 42 |
| E30 | Why the click?: how a click torque wrench tells your hand to stop (English; a spring pushes a plunger that traps a small trip block against the end of the head's pivot arm, holding the head in line; above the setting the arm tips the block, pivots and strikes the tube — the click; turning the handle squeezes the spring so it takes more torque; letting go resets it; frame 0 = thumbnail chosen from two candidates at 160 px) — kept: not covered before | `production/30s/2026-12-03-english-30/recall-30s-english30-01.mp4` | 43 |
| E31 | Why it locks!: why a retractable seat belt moves freely until you tug it (English; the belt wraps around a spool kept snug by a spring; a toothed wheel turns with it; belt-sensitive: on a fast tug it lags; vehicle-sensitive: in hard braking or tilt a steel ball rolls and its arm catches the wheel; either lag swings a big pawl into the spool's teeth; easing off lets go; frame 0 = thumbnail chosen from two candidates at 160 px) — kept: not covered before | `production/30s/2026-12-04-english-31/recall-30s-english31-01.mp4` | 44 |
| E32 | A magnet in the seal.: how a refrigerator door gasket grips with a flexible magnet (English; a flexible magnet strip in the hollow gasket holds the door with no latch; its poles alternate in stripes, so it grips only up close; it reaches out and clamps just before the door shuts; the bellows flexes to seal in the cold; US law says fridges must open from the inside, so a push pops it open; frame 0 = thumbnail chosen from two candidates at 160 px) — kept: not covered before (E14's fridge heat pump is a different question) | `production/30s/2026-12-05-english-32/recall-30s-english32-01.mp4` | 45 |
| E33 | Why only this key?: why only the right key turns a pin-tumbler lock (English; a plug sits in a fixed shell; springs push split pin stacks across the gap; the bottom pins differ in length; the right key lifts every split exactly to the shear line, so the plug can turn; a copy with one bad cut leaves a pin across and jams; frame 0 = thumbnail chosen from two candidates at 160 px) — the requested thermos/vacuum-gap topic was already E18 | `production/30s/2026-12-06-english-33/recall-30s-english33-01.mp4` | 46 |
| E34 | Why so hot?: why a bike pump warms up during compression (English; air is countless molecules bouncing off the walls; each molecule that hits the moving piston bounces back faster; faster molecules mean hotter air, so your push turns into heat; pumped fast, the heat can't escape in time; diesel engines squeeze air hot enough to light fuel with no spark plug; frame 0 = thumbnail chosen from two candidates at 160 px) | `production/30s/2026-12-09-english-34/recall-30s-english34-01.mp4` | 47 |
| E35 | Why does this peel?: why a hook-and-loop fastener holds sideways but peels open (English; tough hooks on one strip, soft loops on the other; pressed together the hooks catch the loops; pulled hard, a hook bends open until its loop slips off; tugged sideways every hook shares the pull at once, so it holds; peeled, only the front row takes the pull, so they let go row by row; frame 0 = thumbnail chosen from two candidates at 160 px) — the requested zipper-slider topic was already E25 | `production/30s/2026-12-11-english-35/recall-30s-english35-01.mp4` | 48 |
| E36 | Why is this pipe bent?: how the U-bend (trap) under a sink keeps sewer gas out (English; the sink drains to the sewer but doesn't stink because of the bend; pouring water pushes the old water out and the dip stays full; sewer gas comes up but can't get past the water, so the water is the seal — no valve, no moving parts; left unused it can dry out and let the smell in; run the tap to refill it; frame 0 = thumbnail chosen from two candidates at 160 px) — the requested toilet-cistern-float topic was already E27 | `production/30s/2026-12-12-english-36/recall-30s-english36-01.mp4` | 49 |
| E37 | How does it know it's here?: how an elevator knows it has reached the floor (English; a metal strip (vane) fixed in the shaft at every landing; a U-shaped sensor on the car shines two beams one above the other; near the floor the car slows and the strip cuts the top beam; both beams cut = level, so it stops; people step in, the car sinks a little, only the top beam stays cut, so it nudges back up; frame 0 = thumbnail chosen from two candidates at 160 px) — topic kept: E13 was elevator apparent weight, a different question | `production/30s/2026-12-13-english-37/recall-30s-english37-01.mp4` | 50 |
| E38 | Why won't it stay halfway?: why a wall light switch snaps between on and off (English; under the button a spring presses down on a rocking metal bar; pressing tilts the spring toward the middle and squeezes it; beyond the middle the spring snaps the bar over, the contacts touch and the light comes on; the middle is a tipping point, so the switch won't rest there; a fast snap keeps the spark short, so the contacts wear less; frame 0 = thumbnail chosen from two candidates at 160 px) — topic replaced: the requested click-pen cam repeats E26 | `production/30s/2026-12-14-english-38/recall-30s-english38-01.mp4` | 51 |
| E39 | Why is the hook loose?: why a tape measure's end hook slides (English; the hook wiggles on purpose: it is riveted through slots and slides as far as it is thick; hooked over an edge and pulled it slides out, so you measure from its inside face; pushed against a wall it slides in, so you measure from its outside face; either way the reading starts at true zero; the wiggle is fine, a bent hook isn't; frame 0 = thumbnail chosen from two candidates at 160 px) — topic replaced: the requested lock + spring retraction repeats E28 | `production/30s/2026-12-15-english-39/recall-30s-english39-01.mp4` | 52 |
| E40 | Why does it slow at the end?: why a door closer slows a door just before it shuts (English; fast at first, then it creeps; up top the closer hides a spring and a piston in oil; opening squeezes the spring; let go, the spring pushes back but the oil must squeeze out through narrow valves; near the end the piston covers the main port, so oil leaves through a second valve set to ease the door in; two screws, two speeds; hydraulic passage in an animated cut-away; frame 0 = thumbnail chosen from two candidates at 160 px) — topic kept: door closers are new in F01–E39 | `production/30s/2026-12-16-english-40/recall-30s-english40-01.mp4` | 53 |
| E41 | Who winds this watch?: how a self-winding watch's rotor moves when you move (English; you do, just by moving your arm; a heavy half-moon rotor turns freely on a centre pivot; gravity pulls its heavy edge down, so when you swing your arm the watch turns around it; that motion drives tiny gears that wind the mainspring; in many watches reversing wheels make both directions wind; off the wrist the wound spring gently unwinds, keeping it ticking overnight; one animated cut-away; frame 0 = thumbnail chosen from two candidates at 160 px) — topic kept: watches and self-winding are new in F01–E40 | `production/30s/2026-12-18-english-41/recall-30s-english41-01.mp4` | 54 |
