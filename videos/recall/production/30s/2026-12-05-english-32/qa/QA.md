# QA — `recall-30s-english32-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-05-english-32/recall-30s-english32-01.mp4`
- **sha256:** `3e8ff863d5e07b7a42f8ac602f380ba1b5f3558cdbcabfba6893dc986c2d5117`
- **Size:** 6,254,802 bytes (~1.7 Mb/s, x264 CRF 17 as in earlier episodes; flat section views compress well)
- **Thumbnail:** `recall-30s-english32-01-thumbnail.png`, 1080x1920 PNG, sha256 `c059f0df704521a06c9129aa821f56c15dc05abdfd81cf0993a956dd8809a51b`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted frames, and two phone-grid thumbnail checks.
Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** — on the first full render (no re-render needed).

## Thumbnail / frame 0 (brief: two truthful candidates, compared at 160 px; one focal point, visual tension, spare large text)
| check | result |
|---|---|
| candidates | A — gasket cross-section from above: the hollow profile with the striped magnet hovering a gap above the steel, cold air leaking out; B — macro of the magnet's cut end (red/blue stripes, lime field arcs). Same hook "A MAGNET / IN THE SEAL" |
| comparison | both at 160 px in a 3-column grid beside the E29–E31 thumbnails (`frame0_candidates_phone_grid.png`) |
| winner | **A**: one strong focal point (the striped magnet window), immediate tension (the gap and the leak — it is about to clamp), clean dark background behind the 2-line hook. B's pale gasket walls sit behind the title and read busy at 160 px, without the tension. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (y 206–270, as E29–E31); re-checked at 160 px beside E30/E31 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.65/255 (p99 6) — compression only |
| title | "A MAGNET / IN THE SEAL" (= the spoken l01), Fredoka ink x 210–870, y 365–580 (deliberately large for 160 px); pill captions stay within y 342–465 |
| payoff of the promise | the opening shot starts on exactly that frame: the door closes, the magnet clamps onto the steel at 1.25 s and the leak stops |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 61.3/94.1/142.1); longest static run 8 frames (0.27 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "A magnet in the seal. This soft seal holds the door shut. No latch. Inside the hollow rubber runs a flexible magnet strip. Its poles swap in stripes so it only grips up close. Closing, it reaches out and clamps onto the steel. The bellows flexes over every bump to seal in the cold. So why a magnet? American law says fridges must open from the inside. It seals tight, yet a push pops it open. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.7 LUFS**, true peak **−1.5 dBTP**, LRA 2.4 LU, **0 clipped samples** |
| voice over bed | +16.4 … +18.4 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `cue_table.json`) | soft magnetic clamps (hook, café, poles snap-back, reach), seal pops (café, payoff), cold-air hiss, whooshes, N/S blips, a flexing rumble, ticks; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail; clamps at 1.25) |
| l02 | 2.30 | 2.300 | 0.0 ms | cafe_react (door shuts, then pulled open: no latch) |
| l03 | 5.30 | 5.300 | −0.1 ms | giant_strip ("magnet strip" inside the ghosted rubber) |
| l04 | 8.85 | 8.850 | −0.1 ms | giant_poles ("N", "S"; lift → field fades → snaps back) |
| l05 | 12.15 | 12.150 | 0.0 ms | giant_reach (reaches out, clamps; "steel") |
| l06 | 15.00 | 15.000 | 0.0 ms | giant_seal ("bellows" flexing) |
| l07 | 18.20 | 18.200 | 0.0 ms | giant_why (push arrow from inside; "inside") |
| l08 | 23.00 | 23.000 | 0.0 ms | giant_pop (seal pops, door swings away; "push") |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 13 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink y 342–465; y 0–230 clear; labels inside the central region; no
  overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the gasket profile is rebuilt from the door and pocket positions, so the bellows stretches
  as the pocket reaches out and squashes as it clamps; the field arcs fade as the magnet lifts away; the push arrow comes from the cold
  interior; the seal pops before the door swings away; nothing vital in the bottom/right UI zone.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- A simplified generic gasket is shown; profiles and pole layouts vary; gaps, wobble and the push are exaggerated (see `docs/SOURCES.md`).
