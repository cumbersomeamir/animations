# QA — `recall-30s-english37-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-13-english-37/recall-30s-english37-01.mp4`
- **sha256:** `05ca03cca561a9182560ef39ed0f5c1e44618857d1904db6662fb192c089d905`
- **Size:** 9,764,544 bytes (~2.6 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english37-01-thumbnail.png`, 1080x1920 PNG, sha256 `5c0cc8b8bb7d119093d271bc76ad6fbd5a632f3226331838304730dda05a091f`

**Topic note:** kept. The only earlier elevator episode, E13 (2026-11-13), is about apparent weight inside an accelerating car — a
different question. Nothing in F01–E36 covers how a car senses its floor (see `docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted preview stills, and two phone-grid thumbnail
checks. Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (first full render; no re-render needed).

## Thumbnail / frame 0 (brief: two truthful 160 px options; the clearer used as frame zero)
| check | result |
|---|---|
| candidates | A — close 3/4 view of the lime U sensor on the car top, two glowing red beams, the floor-3 steel strip (lime outline) just above the slot, "3" plate beside it; B — wide view of the whole lit car arriving just below landing 3, sensor small on its top. Same hook "HOW DOES IT / KNOW IT'S HERE?" |
| comparison | both at 160 px beside E34–E36 (`frame0_candidates_phone_grid.png`) |
| winner | **A**: one strong focal point; the strip a hair above the top beam gives visual tension, and it is exactly what the title asks about. B reads as "an elevator" but its sensor is a speck at 160 px and the title sits over clutter. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (as E29–E36); re-checked at 160 px beside E36/E35 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.40/255 (p99 6) — compression only |
| title | "HOW DOES IT / KNOW IT'S HERE?" (= the spoken l01), Fredoka, lime second line; shown 0–2.0 s |
| opening | starts on exactly that frame; the car creeps up so the strip edges toward the top beam |

## Render history (honest)
| step | result | fix |
|---|---|---|
| preview passes (stills) | rails and the next landing's slab hid the sensor; the camera saw the closed side of the sensor; vane highlight read as a solid box; number plate hidden / over the title; café face under the caption; foley 8 dB under the voice at l03–l05 | rails moved to the back wall; camera-side prong + bridge made clear (cut-away), sensor raised, gap widened, beams thickened, hit spots; outline highlight; plate moved beside the vane; café camera lowered with a higher target; motor and beam-hum beds lowered (≥ 14.8 dB under voice); sink drawn 12 cm |
| full render 1 (final, 3 workers) | 25/25 checks, narration sync and caption sync passed; WER 0.0 | — (all QA below is from this render) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 53.2/79.0/114.4); longest static run 36 frames (1.2 s, under the 2 s limit) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "How does it know it's here? The doors open and the floors line up. The secret is in the shaft. Each floor has a metal strip fixed in the shaft. On the car, a sensor shines two beams, one above the other. Near the floor, the car slows. And the strip cuts the top beam. When both beams are cut, the car is level so it stops. If people step in, the car sinks a little. Only the top beam stays cut so it nudges back up. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 1.9 LU, **0 clipped samples** |
| voice over bed | +14.8 … +17.7 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `audio_report.json`, 39 events) | hook machine hum, beam hum and tension tone; café lift chime and door slide; ride motor whose pitch follows the car's speed; blips as landing 2's strip cuts and clears each beam (timed from the renderer's beam-edge events in `build/physics.json`); sensor pings; slowing tone; cut blips; brake clunk and level chime; footsteps, rope creak, sink thud, "bottom beam clear" blip; re-level hum, click and "level again" chime; CTA pop/dings; original synthesised score (chord per story beat, no loop) |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 = thumbnail) |
| l02 | 2.25 | 2.250 | 0.0 ms | cafe_react (chime, doors open, floors line up) |
| l03 | 6.35 | 6.350 | 0.0 ms | shaft_wide (car passes landing 2; "metal strip") |
| l04 | 9.15 | 9.150 | 0.0 ms | shaft_sensor ("sensor", "top beam", "bottom beam") |
| l05 | 12.85 | 12.850 | 0.0 ms | shaft_slow ("slowing…", "top beam cut") |
| l06 | 16.80 | 16.800 | −0.1 ms | shaft_level ("both cut", "level: stop" with level lines) |
| l07 | 20.30 | 20.300 | 0.0 ms | shaft_relevel (step in, "sinks", "top beam only: go up", "level again") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 14 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 206–874, y 342–549 (title included); y 0–230 clear; labels inside
  the central region; no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; colour code holds (beams red, lime = cut edges, sensor caps and the vane outline,
  coral = car floor when off level); the café lift opens and its floor lines up; the wide shot shows the strips at every landing and
  landing 2's strip passing through the sensor; the sensor close-up shows two beams one above the other through the clear housing; the
  strip enters the slot, the top beam stops at it with a hit spot ("top beam cut"), then both ("both cut") and the car stops at the
  dashed landing line; the performer steps in, the car-floor line drops below the landing line ("sinks"), the bottom beam clears ("top
  beam only: go up") and the car nudges back ("level again"); the café face stays below the caption.
- Minor, accepted: in the mid shaft shots a small "2"/"3" floor plate sits near the car-top crosshead (a label for the viewer, partly
  hidden); in the CTA the Recall pill sits just above the performer's head (same camera and layout as E35/E36).

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- One sensing design is shown (vane + two-beam photoelectric sensor, "both on the vane = level"); magnets/Hall sensors, tapes, encoders
  and other level conventions exist and are not claimed absent. The sensor is drawn about twice real size with visible red beams (real
  ones are often infrared); the sink is exaggerated (~12 cm drawn; really millimetres to about a centimetre); speeds and the re-level
  pause are stretched for clarity; how the car knows the floor *number* is not narrated (see `docs/SOURCES.md`).
