# QA — `recall-30s-english41-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-18-english-41/recall-30s-english41-01.mp4`
- **sha256:** `980eea16e7d31dbd62aa454e3810ba816059b2039ae460fd61832665a4823dae`
- **Size:** 19,495,702 bytes (~5.0 Mb/s video, x264 CRF 17 as in earlier episodes; large, finely detailed moving gears and plate graining)
- **Thumbnail:** `recall-30s-english41-01-thumbnail.png`, 1080x1920 PNG, sha256 `4f038eac9f158b87b3c7550ecfc97eced2a3289d72c5108996ca36c18d690ef1`

**Topic note:** kept. Watches, rotors, oscillating weights and self-winding appear nowhere in F01–E40 (checked in
`context/05-progress.md`, `context/11-production-format.md` and a `git grep` of the branch; the only "watch" hit is an unrelated on-screen
"WATCH!" in `context/12-production-30s-01.md`). The requested subject was made as asked: how a self-winding watch's rotor moves when you
move, in one clear cut-away. The narration says "In many watches" for the reversing wheels, because some automatics wind one way only.

**How it was checked:**
- `qa/qa.py`, `qa/narration_sync.py` and `qa/caption_sync.py`.
- Decoded-frame reviews of the contact sheet (1/s) and the boundary sheet (`qa/boundaries.png`: first/last frame of every cut and every caption start).
- Targeted preview stills, pixel comparisons of the re-rendered frames, and two phone-grid thumbnail checks.

Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`, `frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`.

Layout limits checked: caption ink inside x 100–900, y 230–1500, with nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync.** This needed two label fixes, described below.

## Thumbnail / frame 0 (brief: two truthful 160 px concepts; the stronger used as frame zero)
| check | result |
|---|---|
| candidates | A: the cut-away watch big in frame, the half-moon rotor caught mid-swing with a lime motion trail, title on the dark field. B: the café performer mid-stride with the watch on the swinging arm. Both use the same hook, "WHO WINDS / THIS WATCH?" |
| comparison | both at 160 px beside E38–E40 (`frame0_candidates_phone_grid.png`) |
| winner | **A.** One strong focal point (the opened watch and its rotor) with visual tension (the rotor mid-swing, the trail showing its path); clean title field. In B the watch is a few pixels on a wrist and the frame reads as "a person walking". Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the title (as E29–E40); re-checked at 160 px beside E40/E39 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.53/255 (p99 7). This is compression only |
| title | "WHO WINDS / THIS WATCH?" (= the spoken l01), Fredoka, lime second line; shown 0–1.5 s |
| opening | starts on exactly that frame; the case rocks as on a swinging arm and the rotor swings inside, its trail following it |

## Render history (honest)
| step | result | fix |
|---|---|---|
| research → script | some automatics wind one way only (ETA 7750; Swatch US 10,338,527); gravity gives no torque when the watch lies flat; inertia also makes the rotor lag | "In many watches, reversing wheels make both directions wind."; the gravity shot shows the case upright; inertia is mentioned in the post copy, not narrated |
| narration | early l07 "…the spring slowly unwinds…" heard as "springs slowly" | l07 → "…the wound spring gently unwinds…"; per-line ASR clean |
| preview passes (stills) | café performer seen from behind; lifted wrist read as pointing; caseback lifted toward the camera; turn arc in the top band; gear train swinging around the frame in close-ups; close-ups small and shadowed; rotor still swinging at the gravity line; hook trail hidden in the bottom UI zone | performer turned and walking; lift toward the chest with forearm roll; caseback lifts up and fades; close-up cameras ride with the case; closer cameras, frontal key, lighter ghosted rotor without shadow; more bearing damping; hook camera re-aimed and the trail drawn at 72 % of the rotor radius |
| full render 1 (3 workers) | 24/25: `labels_in_central_region` failed: the gravity arrow reached past y 1460 while the rotor swung low (frames 244–267) | arrow clamped above y 1415 in screen space; its tag moved to the arrow's left (it had been pushed onto the arrowhead by the right margin) |
| partial re-render 1 (frames 243–399) | 4 frames pixel-identical to render 1 (no arrow change), the rest differ only around the arrow/tag. Merged; QA then showed the turn arc outside x 900 (frames 358–399; the report lists only the first 20 violations, so it had been hidden) | the turn arc moved from the case's right side to over the top of the case (inside the label region) |
| partial re-render 2 (frames 357–399) | no label violations in the new layout log. Frames and layout log merged, re-muxed | — |
| final | 25/25, narration sync and caption sync pass; WER 0.025 (only "mainspring" transcribed as "main spring") | (all QA below is from this file) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 47.2/98.6/158.0); longest static run 16 frames (0.53 s); mean frame diff 2.44 |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.025**. "who winds this watch. You do just by moving your arm. Inside, a heavy half moon rotor turns freely on a center pivot. Gravity pulls its heavy edge down. So when you swing your arm, the watch turns around it. That motion drives tiny gears that wind the main spring tighter. In many watches, reversing wheels make both directions wind. Off your wrist, the wound spring gently unwinds, keeping it ticking overnight. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.6 dBTP**, LRA 2.6 LU, **0 clipped samples** |
| voice over bed | +16.6 … +20.6 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |

**Foley** (event log `audio_report.json`, 28 named events plus unnamed repeats), timed from the renderer's events in `build/physics.json`:
- Throughout the giant shots: a rotor-bearing whirr whose level follows the simulated rotor speed; a pawl tick each time the drawn ratchet wheel passes a tooth (31 ticks); balance ticks (slowed as drawn, louder off the wrist).
- Café: footsteps, a whoosh as the wrist is lifted.
- Parts: caseback tink, flick whoosh on "turns freely", tag tick and ping.
- Gravity: falling tone with the arrow; swing whooshes; turn-arc tick.
- Wind / both: spring creak, tag pings, a chime on "both directions wind".
- Rest: settle thunk, a faint falling unwind tone.
- CTA: pop and dings.

**Score:** original and synthesised, with a chord per story beat and no loop.

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail; rotor swinging, trail) |
| l02 | 1.60 | 1.600 | 0.0 ms | cafe_react (walk, arm swing, wrist lift) |
| l03 | 4.00 | 4.000 | 0.0 ms | giant_parts (caseback lifts; "rotor"; flicked round; "pivot") |
| l04 | 8.20 | 8.200 | 0.0 ms | giant_gravity ("gravity" arrow; case rocks around the hanging rotor; turn arc) |
| l05 | 13.45 | 13.450 | 0.0 ms | giant_wind (rotor ghosted; wheels turn; "gears", "mainspring") |
| l06 | 17.10 | 17.100 | 0.0 ms | giant_both ("reversing wheels" glow in turn; "always one way") |
| l07 | 21.20 | 21.200 | 0.0 ms | giant_rest (case still; "unwinds"; balance "ticking") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- **Timing:** all 14 caption groups start 0.00–0.06 s before their first spoken word and stay until their last.
- **Content:** ≤ 2 lines; one headline (the frame-0 title) plus the current caption; English only.
- **Position:** caption ink x 211–869, y 342–572 (title included); y 0–230 clear.
- **Labels:** inside the central region (no violations after the fixes); no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
Contact and boundary sheets show one idea per cut, and the colour code holds: lime = section outline, rotor rim and bearing, trails,
arrows, clutch glows and tags; brass rotor and balance; steel wheels.

Shot by shot:
- Hook: the rotor swings inside the rocking case, its trail behind it.
- Café: the performer walks with the arm swinging (wrist trail), smiles on "You do", stops and looks at the watch.
- The caseback lifts away; "rotor"; the rotor is flicked round once on "turns freely"; "pivot".
- Front-on: the rotor settles hanging down ("gravity" arrow); the arm swings and the case turns around the hanging rotor (turn arc).
- Close-ups riding with the case: the rotor fades to see-through; the wheels turn; the ratchet ticks round and the mainspring coils tighter.
- The two reversing wheels glow in turn; arrows on the ratchet: "always one way".
- Off the wrist: the case stops, the rotor fades back in, the spring lets down ("unwinds") while the balance keeps swinging ("ticking").
- The CTA plays in the café.

Minor, accepted: the first 0.5 s of the wind close-up shows the rotor fading from solid to see-through (a deliberate "look through it" transition).

## Not verified / limits
- **Audio:** I cannot listen, so audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- **Motion:** I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- **One design:** one generic bidirectional reversing-wheel automatic is drawn. One-way, Magic Lever and Pellaton designs exist and are not claimed absent ("in many watches").
- **Physics simplified:** the narration names gravity only; inertia also makes the rotor lag. Gravity gives no torque when the watch lies flat; the gravity shot shows it upright.
- **Exaggeration / slowing:**
  - The drawn gear ratio is about 4.5:1 (real trains reduce about 100:1), so the spring winds and unwinds far faster than real.
  - The rotor's motion and the balance (three ticks a second; a 2824-2 beats eight times a second) are slowed.
  - "Overnight" assumes a wound spring (reserves are about 38–54 h depending on the calibre; see `docs/SOURCES.md`).
