# 50 — English-37 (2026-12-13 batch 37): "How does it know it's here?" (how an elevator knows it has reached the floor)

**Output:** `videos/recall/production/30s/2026-12-13-english-37/recall-30s-english37-01.mp4` + separate vertical thumbnail
`recall-30s-english37-01-thumbnail.png` (= frame 0 + Recall pill above the title, as E29–E36).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 37 • 2026-12-13-english-37 • recall. Produce one fresh English 30-second app video. How an elevator knows it has reached the
  right floor. Focus on one verified position-sensing mechanism in a cutaway, with the approved Recall style. Check delivered episode
  history and substitute a substantially different verified same-genre subject if this repeats one."
- Keep the approved format and feedback; two truthful 160 px thumbnail options, the clearer as frame zero (one strong focal point, visual
  tension, minimal large text); hook, animated proof, useful payoff, short app CTA; English narration and upper-safe-area English captions
  only; original or licensed music below speech; 30.000 s 1080x1920 H.264/yuv420p + AAC; verify full decode, frames, audio and captions;
  commit and push the MP4 and frame-zero thumbnail; preserve previous outputs; report commit and QA.

## Topic check → kept (why)
The only elevator episode, **E13** (2026-11-13, "Why an elevator feels heavier as it starts rising"), is about apparent weight (the
normal force while accelerating), filmed inside the car. No episode in F01–E36 covers how a car senses its position, landing vanes,
leveling sensors or re-leveling. Same object, different question → kept (precedent: E32 fridge gasket after E14 fridge heat pump). New
visuals (dark cut-away shaft, car-top sensor); E13's in-car set is not reused as a shot.

## Order of work (facts)
- No prior work active (E36 complete and pushed, 853cd77). Folder scaffolded from E36 (trap code removed); sources gathered by two
  research sub-agents while the narration and timeline were made; key patent quotes re-checked verbatim by a separate web-fetch pass.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | How does it know it's here? | 1.02 |
| l02 | 2.25 | The doors open, and the floors line up. The secret is in the shaft. | 3.79 |
| l03 | 6.35 | Each floor has a metal strip fixed in the shaft. | 2.48 |
| l04 | 9.15 | On the car, a sensor shines two beams, one above the other. | 3.37 |
| l05 | 12.85 | Near the floor, the car slows, and the strip cuts the top beam. | 3.62 |
| l06 | 16.80 | When both beams are cut, the car is level, so it stops. | 3.09 |
| l07 | 20.30 | If people step in, the car sinks a little. Only the top beam stays cut, so it nudges back up. | 5.69 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(ASR clean on every line first time; no rewording.)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-13)
- **US 4,750,592 A** (U.S. Elevator Corp., 1988) [verbatim]: "metal vanes which are attached to the elevator shaft wall adjacent of each
  landing"; "The elevator is level at a floor when all three sensors are on the vane"; "the slower speed approaching a landing is called
  the leveling speed".
- **US 4,245,721 A** (Otis, 1981) [verbatim]: a "U-shaped column or channel piece … mounted on a wall … of the elevator car"; "the vane
  passes between the walls so as to turn the receivers off in succession"; lamp → photocell.
- **MCE/Nidec VVMC-1000 manual** [full PDF]: Level Up "Comes on normally when the car is just below a floor", Level Down "just above";
  constant leveling speed before the dead zone; makers differ on whether "level" is both sensors on or both off the vane.
- **ASME A17.1-2004** §1.3 [full]: leveling aligns the car sill with the landing sill; a two-way maintaining leveling device "maintains the
  level during loading and unloading". **US 4,337,846 A** (Mitsubishi): rope stretch varies with load; relevelling with the doors open.
- Support: Monarch NICE3000 manual (a leveling plate at each floor; switches on the car top), US 5,509,505 A, US 4,976,338 A, Cal. Code
  Regs. T8 §3009, 2010 ADA §407.4.4 (13 mm, not narrated).
- **Facts vs assumptions:** one design shown (other real designs listed, not claimed absent); sensor ~2× size, beams visible red (often
  infrared); sink exaggerated (~12 cm drawn vs mm–1 cm); speeds and re-level pause stretched; rails on the back wall so they don't hide
  the sensor; floor plates are viewer labels; floor-number sensing not narrated.

## CTA
Same verified wording as E13–E36: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A close 3/4 view of the lime U sensor, two red beams, the floor-3 strip a hair above the slot,
  "3" plate; B wide view of the lit car arriving below landing 3) compared at 160 px beside E34–E36 (`qa/frame0_candidates_phone_grid.png`);
  **A** chosen (one focal point with tension — the strip about to cut the beam — and it is what the title asks; B's sensor is a speck).
- **Colour code:** beams red with a hit spot where the strip stops them; lime = cut edges, sensor caps and the vane outline; dashed lime
  landing line, coral car-floor line with a bracket when off level.
- **Proof:** café lift opens and lines up → wide shaft (strips at every landing; landing 2's strip passes through) → sensor close-up (two
  beams) → slowing, top beam cut → both cut, stop at the landing line → step in, sink, bottom beam clears, "top beam only: go up" → nudge,
  "level again". The beam logic is a deterministic function of car height (both cut within ±15 mm scene tolerance); foley is timed from
  the renderer's beam-edge events.
- **Preview fixes:** rails and the next slab hid the sensor (rails to the back wall, slabs on floors 1–3 only); closed sensor side faced
  the camera (camera-side prong and bridge made clear, sensor raised, gap widened, thicker beams + hit spots); solid vane highlight
  (outline frame); number plate hidden/over the title (moved beside the vane); café face under the caption (lower camera, higher target);
  foley 8 dB under voice at l03–l05 (motor and beam hum lowered, now ≥ 14.8 dB); sink deepened 0.09 → 0.12 so it reads.

## Skill adjustments learned this round
- For a sensor that must be read through its housing, cut away the camera-side wall and bridge (translucent) and keep the far side opaque
  so the beams have a dark backdrop.
- Drive SFX and tags from the same deterministic beam-state function the renderer uses, logged as edge events in `physics.json`.

## Progress
- 2026-12-13: topic kept (E13 different question); sources verified (patent quotes re-checked verbatim); narration clean first time;
  shaft cut-away + vane/two-beam sensor + café lift; two frame-0 candidates (A chosen); preview passes; foley + mix; full render 1 (final)
  passed all checks first time; final QA passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- MP4 sha256 `05ca03cca561a9182560ef39ed0f5c1e44618857d1904db6662fb192c089d905`, 9,764,544 bytes; thumbnail sha256
  `5c0cc8b8bb7d119093d271bc76ad6fbd5a632f3226331838304730dda05a091f`.
- 25/25 automated checks; H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s; AAC-LC 48 kHz
  stereo; full decode with empty stderr; −14.6 LUFS, −1.5 dBTP, LRA 1.9, 0 clipped samples; voice over bed +14.8…+17.7 dB.
- ASR WER 0.0; narration sync within 0.1 ms on all 8 lines; 14 caption groups lead by 0.00–0.06 s, ≤ 2 lines, y 0–230 clear.
- Frame 0 = thumbnail (mean abs. diff 1.40/255 outside the pill rows); longest static run 36 frames (1.2 s); luma 53.2/79.0/114.4.
- Limits: audio not heard by ear; motion judged from decoded frames; one design shown; sizes and sink exaggerated.
