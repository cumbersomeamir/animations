# 51 — English-38 (2026-12-14 batch 38): "Why won't it stay halfway?" (why a light switch snaps between on and off)

**Output:** `videos/recall/production/30s/2026-12-14-english-38/recall-30s-english38-01.mp4` + separate vertical thumbnail
`recall-30s-english38-01-thumbnail.png` (= frame 0 + Recall pill above the title, as E29–E37).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 38 • 2026-12-14-english-38 • recall. Produce one fresh 30-second English app video. How a retractable ballpoint pen clicks
  between positions. Show the internal cam in the approved format. Check delivered topic history and substitute a verified new
  same-genre subject if this repeats."
- Keep the approved format and feedback; two truthful 160 px thumbnail concepts, the strongest as frame zero (one striking focal point,
  sparse large text); immediate hook, animated proof, payoff, short relevant CTA; English narration and upper safe-area English captions
  only; original or licensed music below speech; 30.000 s 1080x1920 H.264/yuv420p + AAC; verify full decode, frames, audio and
  captions; commit and push the MP4 and first-frame thumbnail without overwriting prior work; report commit and QA.

## Topic check → replaced (why)
The click pen with its rotating cam **repeats E26** (2026-11-29, "One click out. Next click in.": spring, rotating cam, ridges, slanted
teeth, ledge vs long channel). Replaced by a substantially different, verified subject in the same genre (an everyday object that
clicks between two positions, shown in a cut-away): **why a wall light switch snaps and won't stay halfway** — an over-centre spring
on a rocking contact bar, not a cam. Nothing in F01–E37 covers switches, snap action or over-centre springs (E29 pencil clutch, E30
torque-wrench trip, E33 pin-tumbler lock are different mechanisms).

## Order of work (facts)
- No prior work active (E37 complete and pushed, a24ecab). Folder scaffolded from E37 (elevator code removed, lift opening in the café
  back wall removed); sources gathered by a research sub-agent and re-checked by a separate web-fetch pass while the narration and
  timeline were made.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why won't it stay halfway? | 1.21 |
| l02 | 2.15 | Press a light switch slowly, and it still jumps with a click. | 3.19 |
| l03 | 5.60 | Under the button, a spring presses down on a rocking metal bar. | 3.46 |
| l04 | 9.30 | Press, and the spring tilts toward the middle and squeezes tighter. | 3.28 |
| l05 | 12.85 | Beyond the middle, the spring snaps the bar over. The contacts touch, and the light comes on. | 5.26 |
| l06 | 18.40 | So the middle is a tipping point, and the switch won't rest there. | 3.20 |
| l07 | 21.90 | And a fast snap keeps the spark short, so the contacts wear less. | 3.76 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(ASR heard "Past the middle" as "Pass the middle" → "Beyond the middle"; l02/l05 trimmed for timing; final ASR clean.)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-14)
- **US 5,207,317** (Lutron, 1993) [full]: wall-switch spring snaps the paddle and brush over "without further effort by the user once the
  rocker paddle is moved to just past its midpoint"; "in widespread use in electrical wall switches"; the spring resists first.
- **US 3,770,920** (Leviton, 1973) [full]: rocker wall switch; a compressed coil spring between rocker and pivoted brush tilts with the
  rocker; "stalling of the switch in an open position is minimized".
- **US 7,468,492 B2** (Defond, 2008) [verbatim]: the drawn design — spring-biased plunger bearing on a contact lever "supported at its
  vertex upon … the middle fixed contact (acting as a fulcrum)", which slides "across the apex … to thereby flick the contact lever …
  to the opposite side". **US 4,383,149 A** (Eaton) [verbatim] as background.
- **Omron** basic-switch FAQ (via DigiKey forum) [full]: snap action moves the contact quickly regardless of operating speed; fast
  switching shortens the arc and reduces contact wear. **Carling** [full]: arcing burns contacts; AC switches may be slow or quick break.
- Counter-evidence: US 4,221,941 (GTE Sylvania) [full] and Westinghouse/Pass & Seymour patents — many AC wall switches break slowly on
  purpose → payoff phrased generally. Context only: BYU US 6,215,081 B1 (bistable, household switch), OSHA 1910.399 / UL 20 ("snap
  switch" is an installation category).
- **Facts vs assumptions:** one rocker design drawn (plunger on a bar with a middle fulcrum; Leviton-type brushes, cam actuators, leaf
  springs, electronic switches exist, not claimed absent); angles and squeeze exaggerated (~19° rocker, ~11° bar); bar drawn straight on
  a V seat; spark ~0.3 s on screen vs milliseconds; lamp wired below the switch, press arrow and dashed middle line are drawings.

## CTA
Same verified wording as E13–E37: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A close cut-away, squeezed lime-glowing spring with the plunger tip a hair short of the dashed
  middle line over the fulcrum, copper bar tipped OFF; B the café switch held halfway by the performer's hand) compared at 160 px beside
  E35–E37 (`qa/frame0_candidates_phone_grid.png`); **A** chosen (one focal point with tension — the tip about to cross the middle — and
  it answers the title; B's switch is tiny and "halfway" is invisible).
- **Colour code:** lime = cut edges, spring glow when squeezed, dashed middle line and press arrow; copper bar with a highlight when it
  moves; warm lamp glow; orange spark.
- **Proof:** hook tip crosses the middle and snaps → café slow press still jumps, lamp on → wide cut-away with "spring", "rocking bar",
  "pivot" → press: spring tilts toward the middle and squeezes ("middle", "squeezed") → "snap!", "contacts touch", wide "light on" →
  held on the middle ("tipping point"), released, "falls back" → firm press: snap off, "short spark", lamp dark, "less wear". Plunger
  length is solved from rocker and bar angles (spring length follows); the bar flips with the sign of the rocker angle; foley is timed
  from the renderer's snap events in `physics.json`.
- **Preview fixes:** finger read as a club (lime press arrow, shortened, hidden in the hook); bulb halo grey disc (radial glow sprites);
  spark too faint (bigger, longer); café head-yaw sign and lamp placement; arrow in the caption band (shorter, camera targets raised).

## Skill adjustments learned this round
- For glows (bulbs, sparks) use additive radial-gradient sprites, not translucent spheres, which render as grey discs on dark sets.
- Keep tag sizes a few px under the label-region limit when a tag rides near y 560; a partial re-render of the affected frames is safe
  when the renderer is deterministic (verify boundary frames pixel-identical before merging).

## Progress
- 2026-12-14: topic replaced (E26 repeat); sources verified; narration reworded once for ASR; switch cut-away + café switch/lamp; two
  frame-0 candidates (A chosen); preview passes; foley + mix; full render 1 24/25 (snap tag 1 px into the label margin) → tag 60 → 56,
  partial re-render of frames 410–466 (determinism verified), re-mux; final QA 25/25; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- MP4 sha256 `00722f853e00c0f5a628086fe750ff7892aed873b6c9a27f035b904b2da5d05c`, 6,795,619 bytes; thumbnail sha256
  `3341379b1cdf5aca69d2c205a4d0d6ce779f1cfa165dc50adb6376a52fc6635e`.
- 25/25 automated checks; H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s; AAC-LC 48 kHz
  stereo; full decode with empty stderr; −14.6 LUFS, −1.5 dBTP, LRA 2.1, 0 clipped samples; voice over bed +15.8…+17.7 dB.
- ASR WER 0.0; narration sync within 0.2 ms on all 8 lines; 14 caption groups lead by 0.00–0.06 s, ≤ 2 lines, y 0–230 clear.
- Frame 0 = thumbnail (mean abs. diff 1.53/255 outside the pill rows); longest static run 58 frames (1.93 s); luma 39.7/74.9/171.6.
- Limits: audio not heard by ear; motion judged from decoded frames; one rocker design shown; angles, squeeze and spark exaggerated.
