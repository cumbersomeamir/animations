# QA — `recall-30s-english39-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-15-english-39/recall-30s-english39-01.mp4`
- **sha256:** `1eb8502fdd9bca09dfc9acdc959297841848a1515339f0c6c6299a3e1ba080ff`
- **Size:** 4,266,161 bytes (~1.1 Mb/s, x264 CRF 17 as in earlier episodes; dark, low-detail cut-away)
- **Thumbnail:** `recall-30s-english39-01-thumbnail.png`, 1080x1920 PNG, sha256 `ae511541686d5bf1f57105670c578a0138c033edc43bd0abf9d7c3a7d0c96b39`

**Topic note:** replaced. The requested tape-measure lock (brake) and spring retraction repeats E28 (2026-12-01, "What pulls it back
in?": reel, coiled spring, lock shoe). Substitute in the same genre (an everyday tool's hidden mechanism, in a cut-away): why the hook
on the end of a tape measure is loose — it is riveted through slots and slides by its own thickness, so pulled (hook-on) and pushed
(butt-on) readings both start at true zero. Nothing in F01–E38 covers the end hook, its slots or true zero (see `docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted preview stills, a decoded check of the
re-rendered frames, and two phone-grid thumbnail checks. Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`,
`caption_sync.json`, `audio_report.json`, `cue_table.json`, `frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`.
Caption area: ink inside x 100–900, y 230–1500, nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (after one label-layout fix, below).

## Thumbnail / frame 0 (brief: two truthful 160 px concepts; the stronger used as frame zero)
| check | result |
|---|---|
| candidates | A — low 3/4 hero view of the cut-away end hook (lip + tab, the rivet in its slot with a lime-glowing free space), a lime ↔ over the hook, the graduated cream blade leading back to the lime case; B — the café performer holding the tape and wiggling the hook. Same hook "WHY IS THE / HOOK LOOSE?" |
| comparison | both at 160 px beside E36–E38 (`frame0_candidates_phone_grid.png`) |
| winner | **A**: one strong focal point (the hook itself, with the slide shown); it reads as a tape measure at 160 px (cream blade, numbers, lime case) and fills the frame under the title. In B the hook is a speck and the title sits on the performer's hair. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (as E29–E38); re-checked at 160 px beside E38/E37 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.46/255 (p99 5) — compression only |
| title | "WHY IS THE / HOOK LOOSE?" (= the spoken l01), Fredoka, lime second line; shown 0–1.95 s |
| opening | starts on exactly that frame; the hook slides in, out, in with a clack at each end of travel |

## Render history (honest)
| step | result | fix |
|---|---|---|
| research → script | slots sit in the hook (Stanley P1, Lufkin P2) or in the blade (Fisco P5); "fix it tight" had no source; no primary source gives a hook-thickness figure | narration says only "riveted through slots"; payoff → "So the wiggle is fine. A bent hook isn't." (Fine Homebuilding); no thickness number |
| narration | final ASR clean (WER 0.0) | — |
| preview passes (stills) | framing too tight and solid-lime cut faces (hook read as a lime block); hook read as an abstract bracket; board and wall hid the lip; café tape vanished when the hand let go; café face under the caption; frame 0 hook too small | light-steel sections with lime outlines; shorter tab, one rivet, numbers on the blade, lime case added; board/wall cut flush with the section plane; tape stays in the hand; camera raised; ~16 frame-0 camera tests → low 3/4 hero view |
| full render 1 (3 workers) | 24/25: `labels_in_central_region` failed — the café "slides" double-arrow box bottom passed y 1460 (frames 65–~120) | arrow lift 46 → 100 |
| partial re-render 1 (frames 58–126) | still failed on frames 110–119 | arrow box y clamped to ≤ 1460, arrow window ends at 3.72 s |
| partial re-render 2 (frames 58–126) | determinism check: frames 58, 63, 64, 90, 125, 126 pixel-identical to render 1; frame 112 differs only in the arrow region. Frames and layout log merged, re-muxed | — |
| final | 25/25, narration sync and caption sync pass; WER 0.0 | (all QA below is from this file) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 37.3/76.8/125.8); longest static run 37 frames (1.23 s); mean frame diff 1.23 |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why is the hook loose? It wiggles, but it isn't broken. It's loose on purpose. The hook is riveted through slots, so it can slide. And it slides as far as the hook is thick. Hook it over an edge and pull. It slides out, so you measure from its inside face. Push it against a wall. It slides in, so you measure from its outside face. Either way, the reading starts at true zero. So the wiggle is fine. A bent hook isn't. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 1.9 LU, **0 clipped samples** |
| voice over bed | +15.7 … +20.1 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `audio_report.json`, 34 events) | hook clacks; café clicks + blip; parts tick/ping/clacks; thickness clacks, tick, chime; pull scrape, wood tap, clack, ping; push whoosh, wall tap, clack, ping; both-ways clacks, chime, wiggle clicks, bend creak and bonk (timed from the renderer's events in `build/physics.json`); CTA pop/dings; original synthesised score (chord per story beat, no loop) |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail; hook slides in/out) |
| l02 | 2.10 | 2.100 | 0.0 ms | cafe_react (performer wiggles the hook, ↔ "slides") |
| l03 | 5.50 | 5.500 | −0.1 ms | giant_parts ("rivet", "slot") |
| l04 | 8.50 | 8.500 | 0.0 ms | giant_thick (slide bracket = thickness bracket, "same") |
| l05 | 10.90 | 10.900 | 0.0 ms | giant_pull (hooked on a board, pulled; "zero = inside face") |
| l06 | 16.10 | 16.100 | 0.0 ms | giant_push (pushed on a wall; "zero = outside face") |
| l07 | 20.80 | 20.800 | 0.0 ms | giant_both ("true zero"; wiggle; coral bent lip "bent = off") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 16 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 212–868, y 342–565 (title included); y 0–230 clear; labels inside
  the central region (no violations after the fix); no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; colour code holds (lime = cut outlines, free-space glow in the slot and end gap, dashed
  zero line, arrows and brackets; light-steel cut faces; coral only for the bent hook); the café performer wiggles the hook and the ↔
  shows the slide; "rivet" and "slot" tags; the slide bracket equals the thickness bracket ("same"); hooked on the board and pulled, the
  hook slides out and the dashed zero sits on the lip's inside face; pushed on the wall, it slides in and zero sits on the outside face;
  "true zero" across both; the coral bent lip reads "bent = off"; CTA in the café.
- Minor, accepted: in the CTA the Recall pill sits just above the performer's head (same camera and layout as E35–E38).

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- One design is drawn (slots in the hook, rivets fixed in the blade, per Stanley US 4,930,227); blade-slotted (Fisco), oversized-hole
  and hinged hooks exist and are not claimed absent. The hook thickness and slide are drawn several times larger than real, one rivet is
  drawn (real hooks usually have two or three), the blade is drawn flat, and the café wiggle and the bend are exaggerated (see
  `docs/SOURCES.md`).
