# QA — `recall-30s-english36-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-12-english-36/recall-30s-english36-01.mp4`
- **sha256:** `52c087beedc35c17f50316045f087b75a9dc5e581ec1abd315f9dd5f6d3f62fc`
- **Size:** 7,692,141 bytes (~2.0 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english36-01-thumbnail.png`, 1080x1920 PNG, sha256 `4df6147bae7afa07a689a229abbec8fddac2f68135835ac32ea4af4497444dfa`

**Topic note:** the requested toilet-cistern-float topic repeats E27 (2026-11-30); it was replaced by the sink U-bend (trap) water
seal (see `docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted preview stills, and two phone-grid thumbnail
checks. Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (on the final full render).

## Thumbnail / frame 0 (brief: two truthful 160 px cover candidates; the stronger used as frame zero)
| check | result |
|---|---|
| candidates | A — the whole trap at a 3/4 view: a bold blue U of water inside lime cut edges, violet sewer gas pressing on the outlet water, title over the top; B — close-up of the gas cloud sitting on the outlet's water surface, title on dark space. Same hook "WHY IS THIS / PIPE BENT?" |
| comparison | both at 160 px beside E33–E35 (`frame0_candidates_phone_grid.png`) |
| winner | **A**: the blue U reads instantly as the bent pipe the title asks about, and the gas stopped at the water hints at the answer. B's crop hides the bend and reads as an abstract curve. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (as E29–E35); re-checked at 160 px beside E35/E34 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.43/255 (p99 5) — compression only |
| title | "WHY IS THIS / PIPE BENT?" (= the spoken l01), Fredoka, ink x 207–873, down to y 582 (deliberately large); shown 0–2.0 s |
| opening | starts on exactly that frame; the gas keeps murmuring against the water while the camera eases in |

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render 1 (3 workers) | 25/25 checks, narration sync and caption sync passed; WER 0.0 | — |
| visual review | at ~22.5–24.5 s the escaping smell puffs rose out of the basin into the caption band | the escaping gas now leaves the drain sideways over the basin rim (y ≤ 4.2 in scene units) and fades as it drifts left; checked on preview stills |
| full render 2 (final, 3 workers) | 25/25 checks, narration sync and caption sync passed; WER 0.0 | — (all QA below is from this render) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 54.6/75.1/131.9); longest static run 7 frames (0.23 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why is this pipe bent? Your sink drains to the sewer, but it doesn't stink. The secret is this bend. Pour water in, and it pushes the old water out. When it stops, the dip stays full. Sewer gas comes up the drain, but it can't get past the water. So the water is the seal. No valve, no moving parts. Leave it unused, and it can dry out and let the smell in. Run the tap to refill it. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.7 LUFS**, true peak **−1.6 dBTP**, LRA 3.2 LU, **0 clipped samples** |
| voice over bed | +15.2 … +20.2 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `audio_report.json`, 39 events) | café tap, drain gurgle, sniff; giant tap lever, stream, the stream hitting the water and the old water spilling over the weir (timed from the renderer's own water events in `build/physics.json`), level settling, gas murmur and rise, "blocked" and seal accents, evaporation hiss, the seal breaking and the gas rush, refill (lever, stream, the trap filling, lever off) and "sealed again"; original synthesised score (chord per story beat, no loop) |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail) |
| l02 | 2.25 | 2.250 | 0.0 ms | cafe_react (rinse, tap off, sniff — no smell) → cafe_trap ("U-bend") |
| l03 | 6.90 | 6.900 | 0.0 ms | giant_pour (stream in; the old, darker water pushed over the weir; "old water") |
| l04 | 10.00 | 10.000 | 0.0 ms | giant_pour (tap off; the dip stays full; "stays full") |
| l05 | 12.05 | 12.050 | 0.0 ms | giant_gas (gas rises in the stack, enters the arm, stops at the water; "sewer gas", "blocked") |
| l06 | 15.75 | 15.750 | 0.0 ms | giant_seal (weir and dip lines; "water seal") |
| l07 | 19.30 | 19.300 | −0.1 ms | giant_dry → giant_refill (levels sink, gas rushes through, "smell!"; the tap refills it; "sealed again") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 15 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 207–873, y 342–582 (title included); y 0–230 clear; labels inside
  the central region; no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the colour code holds (water blue, old water darker while it is pushed out, gas violet,
  lime = cut edges and seal lines); the pour visibly pushes the dark old water over the weir and the level settles at the weir; the gas
  rises in the stack, enters the arm and stops at the outlet water; the seal lines mark the weir and the top of the dip; drying sinks both
  levels below the dip and only then does the gas pass through and out of the drain (now staying below the caption band); the tap refills
  the trap and the gas stops again; the café face stays below the caption; nothing vital in the bottom/right UI zone.
- Minor, accepted: in the CTA the Recall pill sits just above the performer's head (same camera and layout as E35).

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- Sewer gas is invisible in reality (drawn as violet puffs); the old water is drawn darker only to show the push; the drying is a
  time-lapse and no drying rate is claimed; trap size, seal depth, flow speeds and the level arm are illustrative; the vent is drawn,
  not narrated (see `docs/SOURCES.md`).
