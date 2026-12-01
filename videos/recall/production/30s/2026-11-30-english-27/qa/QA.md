# QA — `recall-30s-english27-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-11-30-english-27/recall-30s-english27-01.mp4`
- **sha256:** `660c74b1837a22a1f799c2a2f71fb7c14e56eace5223744eff8210c19fc9bad7`
- **Size:** 13,159,428 bytes (~3.5 Mb/s, x264 CRF 17 as in earlier episodes; the translucent water layers cost bits)
- **Thumbnail:** `recall-30s-english27-01-thumbnail.png`, 1080x1920 PNG, sha256 `3f9b6ea4cf51bca0071d442c4c5825e37fd47dfbd9fcce7f0f98e53ee79edafd`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start) and targeted frames. Raw outputs: `qa_report.json`,
`ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`. Caption area: ink inside x 100–900,
y 230–1500, nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Render history (honest)
| step | result | fix |
|---|---|---|
| first build of the scene (2026-11-30) | lost before any render: the container was reset and the uncommitted folder and gitignored caches were gone | environment rebuilt and verified (E26 narration reproduced byte-identically); scene re-created; two checkpoints pushed before rendering |
| full render (3 workers, 2026-12-01) | 25/25 checks and narration sync passed; **caption sync failed one group**: "a small plunger / with a washer." appeared 0.19 s after its first spoken word ("a" at 12.04 s), because the split was placed at "small" | split moved to the measured start of "a" (12.04 s); only the caption change, no other timeline change (shots, cues and music identical); **partial re-render of frames 356–371** with the same renderer; untouched neighbours 356, 357 and 372 byte-identical (md5); layout logs merged (900 entries); re-mux; all QA re-run → caption sync passes |
| visual review of the boundary sheet + frames | no further defects (hook pour stops on screen, valve close-ups, washer closing, arrows, flush/refill, lower setting) | — |

## First frame (batch rule)
| check | result |
|---|---|
| frame 0 content | giant cistern cut-away in a three-quarter view: water pouring from the brass valve, the lime float on its sloping arm, the lime fill line; title "WHO TURNS / THE WATER OFF?" (= the spoken l01) at full opacity; no logo intro, no fade |
| title bounds | Fredoka title ink x 201–879, y 394–550 (renderer box log, frame 0) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, Recall-pill rows (y 1395–1475) excluded: mean absolute difference 1.59/255 (p99 7) — compression only |
| hook | the pour thins and stops on screen as the float reaches the line (valve shut ~1.5 s, with a shut sound at 1.48 s); narrator starts at 0.05 s (measured 0.050 s) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 81.3/117.9/166.5); longest static run 28 frames (0.93 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script (model re-downloaded and sha256-verified after the reset) |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "who turns the water off. Flush and it refills, then stops at the same line. Inside, a hollow float rides up with the water. It sits on a long arm, hinged at the valve. The other end presses a small plunger with a washer. As the float rises, the washer closes the inlet. The long arm gives it leverage against the water pressure. Flush the float drops and water flows. Set it lower and the tank fills less. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 1.6 LU, **0 clipped samples** |
| voice over bed | +16.0 … +18.5 dB per line (water levels lowered in the mix until every line was ≥ 16 dB) |
| foley (event log `cue_table.json`) | a filling hiss whose level follows the valve opening in each shot and stops with it, flush rush/gurgle, lever clunk, valve-shut knocks (hook, small cistern, inlet closing, lower level), ticks on tags, arrow whooshes; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.2 ms | hook_giant (frame 0 + title; pour stops) |
| l02 | 2.30 | 2.300 | 0.0 ms | flush_react (overhead into the small cistern: flush, refill to the line; "same line") |
| l03 | 5.55 | 5.550 | −0.1 ms | giant_float ("hollow float") |
| l04 | 8.55 | 8.550 | 0.0 ms | giant_arm ("long arm", "hinge") |
| l05 | 11.20 | 11.200 | 0.0 ms | valve_cut ("plunger", "washer") |
| l06 | 14.40 | 14.400 | 0.0 ms | valve_seal (washer closes, stream stops; "inlet") |
| l07 | 17.80 | 17.800 | 0.0 ms | leverage ("small lift", "big push", "water pressure") |
| l08 | 21.20 | 21.200 | 0.0 ms | flush_drop → adjust at 23.90 ("lower") |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 13 caption groups start within 0.00–0.14 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 201–879, y 342–550; y 0–230 clear; labels inside the central
  region; no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the float, arm, plunger and stream stay consistent with the water level in every shot
  (the arm angle is solved from the level; the gap and stream from the arm); the washer meets the nozzle exactly when the stream stops;
  the lower setting stops at the new line; nothing vital in the bottom/right UI zone.
- Known, kept: in the restroom shot only the performer's arm and hand appear (an overhead view is the only angle that shows the water in
  a shallow tank); the performer's face appears in the café CTA.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- A classic float-arm valve is shown, simplified; levels, speeds, the arm ratio and the arrows are illustrative (see `docs/SOURCES.md`).
