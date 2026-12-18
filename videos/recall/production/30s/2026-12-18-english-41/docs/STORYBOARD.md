# Storyboard — Recall english-41 "Who winds this watch?"

**Format and style:** Format 11, style 15 (Low-poly Everyday Discovery).
- Café + the same performer (E13 legs), now with a small wrist watch.
- Fredoka caption pill in the upper safe area.
- Palette: lime #C7F36B / paper #F8FAF3 / ink #20251B.
- Voice: Kokoro af_bella 0.7 + am_puck 0.3 (en-us, 0.98).
- Original synthesised score.
- CTA "Download Recall to turn your study material into lessons." at 26.45 s.

**Giant set:**
- Dark night-blue field.
- One generic automatic watch, seen from the back, its case cut away in a wedge (light section face, lime outline); the caseback lifts away.
- Brass half-moon rotor with a lime rim and lime bearing; steel wheels; the barrel cover cut away to show the mainspring; balance in brass.

| # | shot | time (s) | picture | narration / captions | sound |
|---|---|---|---|---|---|
| 1 | hook_giant | 0.00–1.50 | **Frame 0 = thumbnail (candidate A):** the cut-away watch big in the frame, the case rocking as on a swinging arm, the rotor swinging inside with a lime motion trail. Title: "WHO WINDS / THIS WATCH?" | l01 "Who winds this watch?" (title = speech) | rotor whirr, pawl ticks, balance ticks |
| 2 | cafe_react | 1.50–3.95 | café: the performer walks toward us, the watch arm swinging (lime wrist trail); smiles at us on "You do", then stops and lifts the wrist to look | l02 "You do," / "just by moving your arm." | footsteps, wrist-lift whoosh |
| 3 | giant_parts | 3.95–8.10 | wide → mid: the caseback lifts away; tag "rotor"; on "turns freely" the rotor is flicked round once on its bearing; tag "pivot" | l03 "Inside, a heavy / half-moon rotor" / "turns freely / on a center pivot." | caseback tink, flick whoosh, whirr, tag tick, ping |
| 4 | giant_gravity | 8.10–13.30 | front-on: the rotor settles hanging down; lime "gravity" arrow from its centre of mass; the arm starts swinging: the case rocks while the rotor stays down (lime turn arc on the case edge) | l04 "Gravity pulls its / heavy edge down," / "so when you swing your arm," / "the watch turns around it." | falling tone, swing whooshes, pawl ticks |
| 5 | giant_wind | 13.30–16.95 | close-up riding with the case: the rotor ghosted; the wheels turn and the ratchet wheel ticks round; the mainspring coils tighter; tags "gears", "mainspring" | l05 "That motion drives / tiny gears" / "that wind the mainspring / tighter." | pawl ticks, spring creak, ping |
| 6 | giant_both | 16.95–21.10 | closer: the two reversing wheels, each lighting (lime clutch glow) as it takes the drive in its direction; lime arrows on the ratchet "always one way" | l06 "In many watches," / "reversing wheels / make both directions wind." | pawl ticks, ping, chime |
| 7 | giant_rest | 21.10–26.45 | off the wrist: the case comes to rest; the rotor fades back in, still; the mainspring slowly lets down ("unwinds") while the balance keeps swinging ("ticking") | l07 "Off your wrist," / "the wound spring / gently unwinds," / "keeping it ticking / overnight." | settle thunk, unwind tone, louder balance ticks |
| 8 | cafe_cta | 26.45–30.00 | café: performer smiles; Recall pill | l08 "Download Recall to turn your study material into lessons." | pop, dings |

## Thumbnail / frame-0 art direction
Two truthful candidates were compared at 160 px beside the E38–E40 thumbnails (`qa/frame0_candidates_phone_grid.png`). Both use the same hook, "WHO WINDS / THIS WATCH?".
- **A:** the cut-away watch, big, the rotor swinging inside with a lime motion trail; the title on the dark field above.
- **B:** the café performer mid-stride with the watch on the swinging arm.

**A won.** One strong focal point (the opened watch with its half-moon rotor) and visible tension (the rotor caught mid-swing, the trail showing its path). In B the watch is a few pixels on a wrist and the frame reads as "a person walking". Only A was exported, with the Recall pill above the title as in E29–E40. The opening shot starts on exactly that frame.

## Preview fixes (before the full render)
- **Café performer seen from behind / behind the counter:** moved in front of the counter, turned toward us (yaw 0.4), walking; new follow camera.
- **Lifted wrist read as pointing:** the lift target moved toward the chest; elbow pole changed; a forearm roll turns the watch face up.
- **Caseback came toward the camera:** it now lifts up and fades.
- **Turn arc in the top unsafe band:** moved to the case's right side.
- **Gear train swung around the frame in close-ups:** the close-up cameras now ride with the case, so the rocking shows as the wheels turning.
- **Close-ups small and shadowed:** cameras closer; frontal key light; the ghosted rotor fades further (hub, cap and engraving too) and casts no shadow.
- **Rotor still swinging at the gravity line:** more bearing damping.
- **Hook watch cropped / trail hidden under the bottom UI zone:** the hook camera was re-aimed so the whole watch sits above it; the trail follows a point at 72 % of the rotor radius and is longer and bolder.
- **Narration:** ASR heard "springs slowly" in an early l07; it became "…the wound spring gently unwinds…". Earlier wording ("spins freely", "Gravity keeps it hanging down", "Turn either way…") was tightened for accuracy (the rotor turns freely; gravity pulls the heavy edge down; "in many watches" because some wind one way only).
