# QA — `recall-30s-english40-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-16-english-40/recall-30s-english40-01.mp4`
- **sha256:** `cf4d2237c3a9471e8f709d7d7c0d3172f806b3bfe5c3165148e3fb3236b40028`
- **Size:** 10,360,711 bytes (~2.76 Mb/s, x264 CRF 17 as in earlier episodes; busier, moving flow dots and gear)
- **Thumbnail:** `recall-30s-english40-01-thumbnail.png`, 1080x1920 PNG, sha256 `263478a61fba0cb742f94a592bbf91ed37723f632d578ae9ad6a3418a0ac879b`

**Topic note:** kept. Door closers (spring, piston, oil, valves, latch speed) appear nowhere in F01–E39 (checked in
`context/05-progress.md`, `context/11-production-format.md` and a `git grep` of the branch). The requested subject was made as asked:
why a door closer slows a door just before it shuts, with the hydraulic passage in an animated cut-away. The narration says the second
valve is "set to ease the door in", because the latch valve can also be set faster (see `docs/SOURCES.md`).

**How it was checked:**
- `qa/qa.py`, `qa/narration_sync.py` and `qa/caption_sync.py`.
- Decoded-frame reviews of the contact sheet (1/s) and the boundary sheet (`qa/boundaries.png`: first/last frame of every cut and every caption start).
- Targeted preview stills, decoded checks of the re-rendered frames, and two phone-grid thumbnail checks.

Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`, `frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`.

Layout limits checked: caption ink inside x 100–900, y 230–1500, with nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync.** This needed one label fix and one narration reword, both described below.

## Thumbnail / frame 0 (brief: two truthful 160 px concepts; the clearer used as frame zero)
| check | result |
|---|---|
| candidates | A: 3/4 view onto the cut-away closer in the lower two-thirds (oil, piston, pinion, spring, two needle valves), ports glowing, a lime "push" arrow. B: the café back-room door mid-swing with its small closer and the performer watching. Both use the same hook, "WHY DOES IT / SLOW AT THE END?" |
| comparison | both at 160 px beside E37–E39 (`frame0_candidates_phone_grid.png`) |
| winner | **A.** It has one strong focal point (the opened mechanism) with visual tension (oil being pushed through glowing ports), and the title has a clean dark field. In B the closer is a small dark box and the frame reads as "a person and a door". A's first framing was too busy at 160 px, so the camera was moved to put the title on the plain wall. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the title (as E29–E39); re-checked at 160 px beside E39/E38 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.45/255 (p99 9). This is compression only |
| title | "WHY DOES IT / SLOW AT THE END?" (= the spoken l01), Fredoka, lime second line; shown 0–1.5 s |
| opening | starts on exactly that frame; the closing run replays from 16.5°: the piston covers the main port and the flow narrows to one valve |

## Render history (honest)
| step | result | fix |
|---|---|---|
| research → script | latch speed can be set slower **or** faster (Yale US 4,793,023; Schlage US 5,502,874 latches faster; GEZE accelerates); the latch zone varies (about 7–15°) | narration says "a second valve, set to ease the door in" and "the last few degrees"; no degree figure |
| narration | ASR heard "Its swings" in the first l02 | l02 → "Fast at first, then it creeps the last few inches."; l05/l06 joined with commas to trim pauses |
| preview passes (stills) | cover state reversed (the grey box filled the giant shots); the long body did not fit portrait side-on; arm hinge/normal signs wrong; port hand-over unclear; café closer under the caption; performer not watching the door; frame 0 A too busy at 160 px | cover = amount removed; diagonal 3/4 cameras; pivot on the door's back face, normal fixed; smaller glows, blue-grey piston, thinner port band, steep latch close-up; camera raised; body/head yaw increased; frame-0 camera moved (title on the plain wall) |
| full render 1 (3 workers) | 24/25: `labels_in_central_region` failed for the café door trail in frames 45–54 | trail points filtered to x 124–876, y 584–1436 |
| partial re-render 1 (frames 44–134) | frames 90 and 133 pixel-identical to render 1; frames 45/50 differ only in the trail area. Merged | — |
| full-mix ASR | heard "…hides a spring. A piston in oil." for "…a spring, a piston and oil." (WER 0.011); moving the tag ticks off the words and an Oxford-comma take did not help | l03 → "Up top, the closer hides a spring and a piston in oil." (start 4.5 s); other WAVs byte-identical; physics + mix re-run; full-mix ASR clean |
| partial re-render 2 (frames 128–242) | frames 128, 130, 133, 238, 240, 242 pixel-identical; frames from 134 differ as expected (new l03 timing: spring/piston/oil tags, caption). Frames and layout log merged, re-muxed | — |
| final | 25/25, narration sync and caption sync pass; WER 0.0 | (all QA below is from this file) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 61.5/95.2/145.5); longest static run 29 frames (0.97 s); mean frame diff 1.73 |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why does it slow at the end? Fast at first, then it creeps the last few inches. Up top, the closer hides a spring and a piston in oil. Opening the door squeezes the spring. Let go and the spring pushes back. But the oil must squeeze out through narrow valves. Near the end, the piston covers the main port. So oil leaves through a second valve, set to ease the door in. Two screws, two speeds. One for the swing, one for the last few degrees. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 1.8 LU, **0 clipped samples** |
| voice over bed | +16.4 … +19.4 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |

**Foley** (event log `audio_report.json`, 33 events), timed from the renderer's events in `build/physics.json`:
- Hook: oil hiss through two valves, then a port tick and a thinner hush.
- Café: swing whoosh, faint creep hush and latch click.
- Parts: cover lift, tag ticks and ping.
- Opening: push and check-valve ticks.
- Sweep: let-go and oil hiss.
- Latch: port tick, thinner hush, tags and latch click.
- Screws: sweep and latch screw turns, chime.
- CTA: pop and dings.

**Score:** original and synthesised, with a chord per story beat and no loop.

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail; port covered, flow narrows) |
| l02 | 1.60 | 1.600 | 0.0 ms | cafe_react (door fast, then creeping; trail) |
| l03 | 4.50 | 4.500 | 0.0 ms | giant_parts (cover lifts; "spring", "piston", "oil") |
| l04 | 8.00 | 8.000 | 0.0 ms | giant_open (pinion turns, spring "squeezed", check ball open) |
| l05 | 10.00 | 10.000 | 0.0 ms | giant_sweep (check ball seats, flow through both valves, "valves") |
| l06 | 15.30 | 15.300 | 0.0 ms | giant_latch ("main port" covered, "second valve", "eases in") |
| l07 | 21.90 | 21.900 | 0.0 ms | giant_screws ("swing", "last few degrees") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- **Timing:** all 15 caption groups start 0.00–0.06 s before their first spoken word and stay until their last.
- **Content:** ≤ 2 lines; one headline (the frame-0 title) plus the current caption; English only.
- **Position:** caption ink x 200–880, y 342–542 (title included); y 0–230 clear.
- **Labels:** inside the central region (no violations after the fix); no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
Contact and boundary sheets show one idea per cut, and the colour code holds:
- lime = section outlines, flow dots, port glows, arrows and the café trail;
- amber oil, blue-grey piston, sage spring;
- coral only for the "main port" tag.

Shot by shot:
- The café door swings fast, then creeps (trail), while the performer watches.
- The cover lifts, then the "spring", "piston" and "oil" tags appear.
- Opening turns the pinion and shortens the spring ("squeezed").
- Letting go seats the check ball, and oil leaves through both valves ("valves").
- In the latch close-up, the piston head slides over the main port ("main port"), flow continues only through the second valve ("second valve"), and the door "eases in".
- Two screws turn: "swing", then "last few degrees".
- The CTA plays in the café.

Minor, accepted: in the CTA the Recall pill sits just above the performer's head (same camera and layout as E35–E39).

## Not verified / limits
- **Audio:** I cannot listen, so audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- **Motion:** I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- **One design:** one generic rack-and-pinion closer with wall ports is drawn (per Schlage US 4,378,612). Cam-action, tube-valve and plunger designs exist and are not claimed absent.
- **Latch setting:** many closers are set to latch faster, not slower; the narration says "set to ease the door in", not "always".
- **Exaggeration:**
  - The giant door takes about 11 s to close (real: about 3–7 s).
  - Ports, valves and flow dots are drawn several times larger than real.
  - The café creep is exaggerated (see `docs/SOURCES.md`).
