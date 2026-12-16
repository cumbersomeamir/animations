# Storyboard — Recall english-40 "Why does it slow at the end?"

**Format and style:** Format 11, style 15 (Low-poly Everyday Discovery).
- Café + the same performer (E13 legs).
- Fredoka caption pill in the upper safe area (y 340–545).
- Palette: lime #C7F36B / paper #F8FAF3 / ink #20251B.
- Voice: Kokoro af_bella 0.7 + am_puck 0.3 (en-us, 0.98).
- Original synthesised score.
- CTA "Download Recall to turn your study material into lessons." at 26.45 s.

**Giant set:**
- Dark wall and frame head.
- The closer cut along its centre line: section faces with lime outlines, amber oil, blue-grey piston, sage-green spring.
- Lime flow dots and port glows; coral only for the "main port" tag.

| # | shot | time (s) | picture | narration / captions | sound |
|---|---|---|---|---|---|
| 1 | hook_giant | 0.00–1.50 | **Frame 0 = thumbnail (candidate A):** 3/4 view down onto the cut-away closer in the lower two-thirds (oil, piston, pinion, spring, the two needle valves), with the ports glowing and a lime "push" arrow on the piston. Title on the dark wall: "WHY DOES IT / SLOW AT THE END?". The closing run replays from 16.5°: the piston covers the main port and the flow narrows to one valve | l01 "Why does it slow at the end?" (title = speech) | oil hiss through two valves → thinner hush, port tick |
| 2 | cafe_react | 1.50–4.45 | café back-room door (sage) with a small closer: it swings shut fast from 70°, then creeps the last stretch (lime trail of the door edge); the performer watches, leans in, then turns to us | l02 "Fast at first," / "then it creeps / the last few inches." | swing whoosh, faint hush, latch click |
| 3 | giant_parts | 4.45–7.90 | wide → mid: the giant closer on the door frame; the cover lifts away on "closer"; tags "spring", "piston", "oil" | l03 "Up top, the closer hides" / "a spring and a piston / in oil." | cover lift, tag ticks, ping |
| 4 | giant_open | 7.90–9.90 | the door is pushed open: the pinion turns, the rack drives the piston, the spring shortens ("squeezed"); oil crosses through the open check ball | l04 "Opening the door / squeezes the spring." | push, check-valve ticks |
| 5 | giant_sweep | 9.90–15.20 | let go: the spring pushes back; the check ball seats; oil leaves through both wall ports and needle valves (flow dots), and the door swings; tag "valves" | l05 "Let go, and the spring / pushes back," / "but the oil must squeeze / out through narrow valves." | oil hiss, tick |
| 6 | giant_latch | 15.20–21.75 | latch close-up: the piston head slides over the main port (coral tag "main port"); flow continues only through the second valve ("second valve"); pull back as the door eases shut ("eases in") | l06 "Near the end, the piston / covers the main port," / "so oil leaves through / a second valve," / "set to ease the door in." | port tick, thinner hush, latch click |
| 7 | giant_screws | 21.75–26.45 | the two adjustment screws: the sweep screw turns ("swing"), then the latch screw ("last few degrees") | l07 "Two screws, / two speeds:" / "one for the swing," / "one for the last / few degrees." | two screw turns, chime |
| 8 | cafe_cta | 26.45–30.00 | café: performer smiles; Recall pill | l08 "Download Recall to turn your study material into lessons." | pop, dings |

## Thumbnail / frame-0 art direction
Two truthful candidates were compared at 160 px beside the E37–E39 thumbnails (`qa/frame0_candidates_phone_grid.png`). Both use the same hook, "WHY DOES IT / SLOW AT THE END?".
- **A:** the cut-away closer in a 3/4 view, big in the lower two-thirds: oil, piston, pinion and spring, the ports glowing, and a lime push arrow. The title sits on the dark wall above.
- **B:** the café back-room door mid-swing with its small closer, and the performer watching.

**A won.** It has one strong focal point, the opened mechanism, with built-in tension (oil being pushed through glowing ports), and the title has a clean dark field. In B, the closer is a small dark box at the top of the door and the frame reads as "a person and a door". The first A framing was too busy at 160 px, so the camera was moved to put the title on the plain wall. Only A was exported, with the Recall pill above the title as in E29–E39. The opening shot starts on exactly that frame.

## Preview fixes (before the full render)
- **Cover filled the giant shots:** the cover state was reversed (the grey box filled the shots). Now cover = amount removed, lifted by default after the reveal.
- **Body too long for portrait framing:** the long closer did not fit a portrait frame side-on, so the cameras moved to diagonal 3/4 views (yaw −0.65…−1.0).
- **Arm kinematics wrong:** hinge and door-normal signs were wrong, so the arm bent the wrong way. The pivot moved to the door's back face and the normal was fixed.
- **Port hand-over unclear:** smaller port glows, the piston recoloured blue-grey, a thinner port band, and a steeper close-up for the latch shot.
- **Café closer hidden:** it sat under the caption band, so the camera was raised.
- **Performer not watching:** they did not watch the door, so body and head yaw were increased.
- **Narration:**
  - ASR heard "Its swings" in an early l02, so l02 became "Fast at first, then it creeps the last few inches."
  - The first l03 was "…hides a spring, a piston and oil." The full-mix ASR heard "…a spring. A piston in oil." (WER 0.011), and an Oxford-comma version gave the same result. l03 was reworded to the equally true "…hides a spring and a piston in oil.", and the ASR is now clean.
