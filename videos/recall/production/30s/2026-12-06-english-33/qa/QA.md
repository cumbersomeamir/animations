# QA — `recall-30s-english33-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-06-english-33/recall-30s-english33-01.mp4`
- **sha256:** `79e048929b432eeceaddb1215e8616e41e91271e98c4a51ec351a47b560e6c68`
- **Size:** 9,678,501 bytes (~2.6 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english33-01-thumbnail.png`, 1080x1920 PNG, sha256 `28b04cedb56e9f365daba1846a2f4c739c69bca1456a0d4b0009f49c663797cd`

**Topic note:** the requested thermos / vacuum-gap topic repeats E18 (2026-11-15); it was replaced by the pin-tumbler lock (see
`docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted frames, and two phone-grid thumbnail checks.
Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Thumbnail / frame 0 (brief: two truthful concepts at 160 px; one focal point, visual tension, spare large text)
| check | result |
|---|---|
| candidates | A — cut-away on a rolled diagonal with the right (lime) key in, every pin stack lifted to the lime shear line; B — the same view with a wrong (grey) key, two drivers across the line marked red. Same hook "WHY ONLY / THIS KEY?" |
| comparison | both at 160 px in a 3-column grid beside E30–E32 (`frame0_candidates_phone_grid.png`); a closer B variant (one red jam) was tried first and read as stripes at 160 px |
| winner | **A**: immediate legibility — the bright lime key silhouette under a row of pins is one strong focal point and reads as "a key in a lock" at 160 px; truthful to "THIS KEY"; the open question is the tension. B had more tension, but its red jams shrank to specks and the grey key blended into the dark brass. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (y 206–270, as E29–E32); re-checked at 160 px beside E31/E32 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.53/255 (p99 7) — compression only |
| title | "WHY ONLY / THIS KEY?" (= the spoken l01), Fredoka ink x 224–856, y 354–591 (deliberately large); pill captions stay within y 342–465 |
| opening | starts on exactly that frame; the camera swings to the plug's face and the plug turns 90° (lime index mark flat → upright) |

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render (3 workers) | 25/25 checks, narration sync and caption sync passed first time; WER 0.0 | — |
| visual review | `cafe_react` (2.15–4.95 s): the caption pill touched the performer's eyebrows | camera pulled back and aimed higher (face fully below the caption, lock box still in frame); **partial re-render of frames 65–148** with the same renderer; the neighbouring frame files 064 and 149 were not rewritten (original render timestamps); layout logs merged (900 entries); re-mux; all QA re-run |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 45.3/72.7/124.3); longest static run 14 frames (0.47 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why only this key? The wrong key won't budge. This one turns. Inside, a plug sits in a fixed shell. Springs push stacks of pins down across the gap between them. Each stack is split in two, and the bottom pins differ in length. The right key lifts every split exactly to the gap. Nothing crosses it, so the plug can turn. A copy with one bad cut leaves a pin across, and it jams. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.7 LUFS**, true peak **−1.6 dBTP**, LRA 2.2 LU, **0 clipped samples** |
| voice over bed | +16.3 … +20.0 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `cue_table.json`) | plug turns with a cam clunk (hook, café, proof), key slides with a tick per pin, jam rattles (café wrong key, pins across, the copy), spring creak, whooshes, blips, ticks; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 = thumbnail; swing to the face, the plug turns) |
| l02 | 2.30 | 2.300 | 0.0 ms | cafe_react (grey key rattles; lime key turns, lid pops) |
| l03 | 5.10 | 5.100 | −0.1 ms | giant_shell ("plug", "shell") |
| l04 | 7.45 | 7.450 | 0.0 ms | giant_springs ("springs"; drivers across, red) |
| l05 | 11.10 | 11.100 | 0.0 ms | giant_lengths ("split"; key pins glow) |
| l06 | 15.05 | 15.050 | 0.0 ms | giant_insert (key slides in; "shear line") |
| l07 | 18.40 | 18.400 | 0.0 ms | giant_turn (plug and cam turn; "cam turns") |
| l08 | 21.30 | 21.300 | 0.0 ms | giant_copy (one pin across, red; "jammed") |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 13 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink y 342–465; y 0–230 clear; labels inside the central region; no
  overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; with no key the drivers sit across the shear line; the key's profile drives every pin
  height as it slides in; the right key leaves every split on the line and the plug turns; the copy leaves exactly one driver across and
  the plug only rattles; nothing vital in the bottom/right UI zone.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- A generic simplified 5-pin lock without security features; pin lengths, cut depths and the copy's error are illustrative (see
  `docs/SOURCES.md`).
