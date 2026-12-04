# QA — `recall-30s-english31-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-04-english-31/recall-30s-english31-01.mp4`
- **sha256:** `e3ced9c4c3fa2d8ada1e40834af7c2dfb3a7ed0c9b148d1e83f3e6f022b3a1e8`
- **Size:** 9,631,549 bytes (~2.6 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english31-01-thumbnail.png`, 1080x1920 PNG, sha256 `7d325be273d32bbfe9ffafeb1b72cb8167df96ca08ed775d0dd7812b02b6fe1e`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted frames, and two phone-grid thumbnail checks.
Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** — on the first full render (no re-render needed).

## Thumbnail / frame 0 (brief: two visually distinct candidates, chosen at 160 px)
| check | result |
|---|---|
| candidates | A — three-quarter close-up from low right (lock teeth, sensor wheel, pawl, strap behind); B — front-on, set low: the belt strap (turned flat at the guide slot, lime edges) rising at the top, and below it the giant lime pawl biting the ring of teeth with a glow. Same hook "WHY IT / LOCKS" |
| comparison | both at 160 px in a 3-column grid beside the E28–E30 thumbnails (`frame0_candidates_phone_grid.png`); several recomposition passes before the final pair (first versions hid the belt and crowded the title) |
| winner | **B**: immediately legible (round silhouette of teeth + the lime pawl), one striking subject (the catch), bold contrast (lime pawl and glow on dark steel), the belt itself visible, clear space for the 3-word hook. A read as overlapping wheels at 160 px. Only B was exported |
| final thumbnail | frame 0 (B) + Recall pill above the hook (y 206–270, as E29/E30); re-checked at 160 px beside E29/E30 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.42/255 (p99 6) — compression only |
| title | "WHY IT / LOCKS" (= the spoken l01 "Why it locks!"), Fredoka ink x 326–754, y 354–591 (deliberately large for 160 px); pill captions stay within y 342–465 |
| payoff of the promise | the opening shot starts from that framing: the pawl drops out, the belt pays out slowly, then a sharp tug — the sensor wheel lags and the pawl bites again at 1.22 s (glow + clack) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 21.8/76.0/124.7 — a deliberately dark set); longest static run 20 frames (0.67 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.048** (threshold 0.1). Differences are homophones — "tooth" for "toothed", "paw" for "pawl", "break" for "brake" — and one inserted "Take" before the CTA (a recognizer insertion; per-line ASR of l09 is exact). "Why it locks. Pull slowly, it glides. Tug and it stops dead. Inside, the belt wraps around a spool, kept snug by a spring. A tooth wheel turns with it, belt sensitive, tug fast, and that wheel lags behind. The lag swings a big paw into the spool's teeth. Vehicle sensitive, break hard or tilt, and a steel ball rolls. Its arm catches the wheel. Same lag, same lock. Ease off, and it lets go. Take download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 1.7 LU, **0 clipped samples** |
| voice over bed | +15.6 … +20.0 dB per line. l07 (15.9) and l08 (15.6) contain long natural pauses ("…ball rolls. Its arm…"; "…same lock. Ease off…") that lower the line's voice average; lowering the effects in those lines did not change them (the bed there is the ducked score) |
| foley (event log `cue_table.json`) | a hard clack each time the pawl bites (hook, café, belt-sensitive lock, vehicle-sensitive lock), webbing whirs (slow glide, fast tug, rewind, free again), clicks, a thunk for braking, a ball roll, spring creaks, ticks; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 = thumbnail; release → tug → lock) |
| l02 | 2.30 | 2.300 | 0.0 ms | cafe_react (glides, then stops dead) |
| l03 | 5.45 | 5.450 | 0.0 ms | giant_spool ("spool") → giant_spring at 7.59 ("spring", from behind) |
| l04 | 9.35 | 9.350 | −0.2 ms | giant_wheel (sensor wheel glowing) |
| l05 | 10.95 | 10.950 | −0.1 ms | giant_tug ("lag" arc) |
| l06 | 14.50 | 14.500 | 0.0 ms | giant_lock ("pawl"; bites at 16.48) |
| l07 | 17.20 | 17.200 | 0.0 ms | giant_vehicle (tilt, "steel ball", "arm"; lock at 22.75) |
| l08 | 23.05 | 23.050 | −0.1 ms | giant_release (pawl drops out, pays out freely) |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 15 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink y 342–465; y 0–230 clear; labels inside the central region; no
  overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the sensor wheel turns with the spool until the tug, then its mark falls behind (lag
  arc); the pawl only bites after the lag; in the vehicle shot the tilt makes the ball roll and its arm catch the wheel before the pawl
  bites; release drops the pawl and the belt pays out again; belt-sensitive vs vehicle-sensitive are named on screen and in the voice;
  nothing vital in the bottom/right UI zone.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- One simplified mechanism is shown (after NSK Autoliv US 6,726,141); many retractors use a two-stage sensor chain, not all have both
  sensors, thresholds differ by regulation (not narrated), and the lag/tilt/speeds are exaggerated (see `docs/SOURCES.md`).
