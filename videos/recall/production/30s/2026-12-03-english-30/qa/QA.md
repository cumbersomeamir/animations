# QA — `recall-30s-english30-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-03-english-30/recall-30s-english30-01.mp4`
- **sha256:** `f77621d1a19c602e5f89b1f094c6364c99c35eccb72f1c2a49ba47768d81ddb9`
- **Size:** 7,881,952 bytes (~2.1 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english30-01-thumbnail.png`, 1080x1920 PNG, sha256 `c4e312f9ac559a2a2501cf4a593d9f434abcc47955455aa3b462078ef248435f`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted frames, and two phone-grid thumbnail checks.
Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Thumbnail / frame 0 (brief: two distinct candidates, compare at 160 px)
| check | result |
|---|---|
| candidates | A — rolled diagonal macro at the instant of the click: lime spring → plunger → tipped trip block → the pivot arm's striker flashing against the tube wall; B — low three-quarter close-up of the tube end (plunger face, block, arm). Same hook "WHY THE / CLICK?" |
| comparison | both at 160 px in a 3-column grid beside the E27–E29 thumbnails (`frame0_candidates_phone_grid.png`) |
| winner | **A**: one diagonal subject with a bold silhouette, the brightest point exactly at the click (high contrast against ink), depth along the tube, restrained palette (ink, lime, steel, amber block), and the spring the brief asks for. B read as an abstract cylinder with competing bright faces. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (y 206–270, as E29) so it never touches the subject; re-checked at 160 px beside E28/E29 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.39/255 (p99 5) — compression only |
| title | "WHY THE / CLICK?" (= the spoken l01), Fredoka ink x 214–866, y ≈ 354–591 (deliberately large for 160 px); pill captions stay within y 342–465 |
| payoff of the promise | the opening shot animates exactly that framing: the spring resets the block (0.1–0.5 s), then the arm snaps over and strikes the tube again at 1.12 s (flash + click), then the camera reveals the whole wrench |

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render (3 workers) | 24/25 checks: **`no_static_run_over_2s` failed** — a 70-frame (2.3 s) near-still stretch in `giant_straight` (12.27–14.60 s): nothing moved and the slow dolly barely changed a wide frame. Narration sync and caption sync passed | the wrench now turns the bolt a little while it is pulled (the head stays in line; socket and bolt turn with it), with a stronger dolly; label anchors follow the wrench's turn; **partial re-render of frames 360–440** (the shot); untouched neighbours 359 and 441 byte-identical (md5; 360 too, the turn starts from zero); layout logs merged (900 entries); re-mux; all QA re-run → 25/25, longest static run 16 frames |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 27.6/67.2/125.1 — a deliberately dark ink set); longest static run 16 frames (0.53 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why the click? Set it pull and at the right torque it clicks. Then you stop. Inside the tube, a strong spring pushes a plunger. It traps a small block against the end of the head's pivot arm. That holds the head straight, in line with the tube. Above the setting, the arm wins. It tips the block, pivots, and smacks the tube. Click, turning the handle squeezes the spring. So it takes more torque to click. Let go and the spring resets it. Download Recall to turn your study material into lessons." (Per-line ASR during preparation once doubled the final "Click."; the final-mix ASR does not.) |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 2.3 LU, **0 clipped samples** |
| voice over bed | +15.9 … +18.8 dB per line. l02 and l06 sit at 15.9 dB because each contains a long natural pause ("…clicks. Then you stop."; "…the arm wins: it tips…") that lowers the line's voice average; lowering the effects did not change them, so the bed there is the (ducked) score |
| foley (event log `cue_table.json`) | a sharp torque click at each strike (hook, café, the slow-motion break, the reset shot's opening), spring creaks when the spring resets, pushes or is squeezed, ratchet ticks when the handle or café wrench turns, thunks, ticks on tags; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 = thumbnail; reset → click → reveal) |
| l02 | 2.25 | 2.250 | −0.1 ms | cafe_react (pull, click at 3.87, stop) |
| l03 | 5.75 | 5.750 | 0.0 ms | giant_spring ("spring", "plunger") |
| l04 | 8.80 | 8.800 | 0.0 ms | giant_block ("trip block", "pivot arm") |
| l05 | 12.10 | 12.100 | 0.0 ms | giant_straight (dashed axis; the bolt turns, the head stays in line) |
| l06 | 14.85 | 14.850 | 0.0 ms | giant_break (slow tip, strike at 18.57, "CLICK!") |
| l07 | 20.15 | 20.150 | 0.0 ms | giant_adjust ("handle", "more torque") |
| l08 | 24.15 | 24.150 | 0.0 ms | giant_reset (spring drives the parts back) |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 14 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink x 214–866, y 342–465; y 0–230 clear; labels inside the central
  region; no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the block is trapped between plunger and arm and tips only past the setting; the plunger
  is cammed back as it tips; the striker meets the tube wall exactly at the flash; turning the handle moves the spring seat and shortens
  the spring; the reset returns block and arm in line; nothing vital in the bottom/right UI zone (wide shots keep the head inside
  x < 1000, y < 1300).

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- A generic simplified trip-block click wrench is shown (makers name the parts differently; other types exist); the swing angle at the
  click is not given by any source and is exaggerated; proportions compressed (see `docs/SOURCES.md`).
